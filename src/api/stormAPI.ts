import type { GlobalStorm } from '../mockData';

/**
 * Fetch GDACS through our backend only. Browser-side requests to gdacs.org are
 * blocked by CORS, and a failed GDACS request must never disable local weather
 * hazard evaluation.
 */
export async function fetchActiveStorms(): Promise<GlobalStorm[]> {
  const apiBase = import.meta.env.VITE_WEATHER_API_BASE || '';
  const url = `${apiBase}/api/v1/gdacs/storms`;

  try {
    const response = await fetch(url, { cache: 'no-store' });
    if (!response.ok) {
      console.warn(`[GDACS] backend returned ${response.status}; continuing without cyclone telemetry.`);
      return [];
    }

    const data = await response.json();
    const storms: GlobalStorm[] = [];
    const features = Array.isArray(data?.features) ? data.features : [];

    for (const feature of features) {
      const props = feature?.properties;
      if (!props || props.eventtype !== 'TC') continue;

      const coordinates = feature?.geometry?.coordinates;
      const lng = Number(coordinates?.[0] ?? 90);
      const lat = Number(coordinates?.[1] ?? 15);
      const rawName = String(props.eventname || 'Unnamed Cyclone');
      const severityValue = props.severitydata?.severity ?? (props.alertlevel === 'red' ? 4 : props.alertlevel === 'orange' ? 2 : 1);
      const severity = Math.round(Number(severityValue));
      const windSpeed = Math.round(Number(props.severitydata?.value ?? 120));
      const pressure = Math.round(Number(props.severitydata?.pressure ?? 970));
      const id = String(props.eventid || rawName.toLowerCase().replace(/\s+/g, '-'));
      const name = /cyclone|typhoon|hurricane/i.test(rawName) ? rawName : `Cyclone ${rawName}`;

      const track = [
        { timeOffset: -24, label: '24h Ago', position: { lat: lat - 1, lng: lng - 1.2 }, pressure: pressure + 15, maxWindSpeed: Math.round(windSpeed * .8), gusts: Math.round(windSpeed), direction: 'NW', speed: 15, radius: 240 },
        { timeOffset: -12, label: '12h Ago', position: { lat: lat - .5, lng: lng - .6 }, pressure: pressure + 8, maxWindSpeed: Math.round(windSpeed * .9), gusts: Math.round(windSpeed * 1.15), direction: 'NW', speed: 16, radius: 270 },
        { timeOffset: 0, label: 'Now', position: { lat, lng }, pressure, maxWindSpeed: windSpeed, gusts: Math.round(windSpeed * 1.3), direction: 'NW', speed: 18, radius: 300 },
        { timeOffset: 6, label: '+6 Hours', position: { lat: lat + .3, lng: lng + .4 }, pressure: pressure - 5, maxWindSpeed: Math.round(windSpeed * 1.05), gusts: Math.round(windSpeed * 1.35), direction: 'NW', speed: 19, radius: 310 },
        { timeOffset: 12, label: '+12 Hours', position: { lat: lat + .6, lng: lng + .8 }, pressure: pressure + 5, maxWindSpeed: Math.round(windSpeed * .95), gusts: Math.round(windSpeed * 1.25), direction: 'NW', speed: 20, radius: 290 },
        { timeOffset: 24, label: '+24 Hours', position: { lat: lat + 1.2, lng: lng + 1.6 }, pressure: pressure + 15, maxWindSpeed: Math.round(windSpeed * .8), gusts: Math.round(windSpeed), direction: 'NW', speed: 22, radius: 220 },
      ];

      storms.push({
        id,
        name,
        category: Math.min(5, Math.max(0, severity)),
        type: severity >= 4 ? (lng > 100 && lng < 180 ? 'Typhoon' : 'Cyclone') : 'Cyclone',
        probability: Math.round(Number(props.severitydata?.probability ?? 95)),
        forecastMovement: `${props.severitydata?.direction || 'NW'} at ${Math.round(Number(props.severitydata?.speed || 18))} km/h`,
        track,
      });
    }

    return storms;
  } catch (error) {
    console.warn('[GDACS] unavailable; local weather alerts remain active.', error);
    return [];
  }
}
