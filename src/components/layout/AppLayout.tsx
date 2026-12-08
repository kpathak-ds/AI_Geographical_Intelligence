import React, { useState } from 'react';
import { ChevronRight, Clock, X } from 'lucide-react';

interface AppLayoutProps {
  header: React.ReactNode;
  sidebar: React.ReactNode;
  workspacePanel: React.ReactNode;
  mapContainer: React.ReactNode;
  inspectorPanel: React.ReactNode;
  timeline: React.ReactNode;
  statusBar: React.ReactNode;
  sidebarCollapsed: boolean;
  workspaceOpen: boolean;
  inspectorOpen: boolean;
  mobileSidebarOpen?: boolean;
  onOpenMobileSidebar?: () => void;
  onCloseMobilePanels?: () => void;
}

export const AppLayout: React.FC<AppLayoutProps> = ({
  header,
  sidebar,
  workspacePanel,
  mapContainer,
  inspectorPanel,
  timeline,
  statusBar,
  sidebarCollapsed,
  workspaceOpen,
  inspectorOpen,
  mobileSidebarOpen = false,
  onOpenMobileSidebar,
  onCloseMobilePanels,
}) => {
  void sidebarCollapsed;
  const [mobileTimelineOpen, setMobileTimelineOpen] = useState(false);
  const mobileLeftOpen = mobileSidebarOpen || workspaceOpen;

  return (
    <div className="relative w-screen h-[100dvh] overflow-hidden bg-[#07090e] select-none text-slate-100 font-sans">
      {/* Map Container - absolute, filling screen */}
      <div className="absolute inset-0 z-10">
        {mapContainer}
      </div>

      {/* Header - fixed at top */}
      <div className="absolute top-0 left-0 right-0 h-[72px] z-[100] pointer-events-auto">
        {header}
      </div>

      {/* Mobile Pull-Tab Handle when left drawers are closed */}
      {!mobileLeftOpen && onOpenMobileSidebar && (
        <button
          type="button"
          onClick={onOpenMobileSidebar}
          className="md:hidden fixed left-0 top-[88px] z-[96] flex items-center gap-1 pl-1.5 pr-2.5 py-2 rounded-r-xl bg-slate-950/90 border border-l-0 border-cyan-500/40 text-cyan-400 shadow-xl backdrop-blur-md active:scale-95 transition-transform"
          aria-label="Open feature sidebar"
        >
          <ChevronRight className="w-4 h-4" />
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider">Menu</span>
        </button>
      )}

      {/* Mobile Backdrop behind open sidebar / workspace drawer */}
      {mobileLeftOpen && onCloseMobilePanels && (
        <div
          onClick={onCloseMobilePanels}
          className="md:hidden fixed inset-0 top-[72px] bottom-[28px] bg-slate-950/60 backdrop-blur-[2px] z-[92]"
          aria-hidden="true"
        />
      )}

      {/* Left Panel Group (Sidebar & Workspace Panel) */}
      <div
        className={`absolute left-0 top-[72px] bottom-[28px] z-[95] flex pointer-events-none group/left transition-transform duration-300 ease-in-out ${
          mobileLeftOpen ? 'translate-x-0' : '-translate-x-full'
        } md:translate-x-0`}
      >
        {/* Sidebar (hidden on mobile when WorkspacePanel is open so WorkspacePanel fits cleanly) */}
        <div
          className={`${
            workspaceOpen ? 'hidden md:block' : 'block'
          } pointer-events-auto transition-all duration-300 ease-in-out shadow-2xl h-full ${
            workspaceOpen
              ? 'md:translate-x-0'
              : 'md:-translate-x-[calc(100%-12px)] md:group-hover/left:translate-x-0'
          }`}
        >
          {sidebar}
        </div>

        {/* Workspace Panel */}
        {workspaceOpen && (
          <div
            className="pointer-events-auto transition-all duration-300 ease-in-out shadow-2xl ml-0 md:ml-[-12px] h-full w-[calc(100vw-16px)] max-w-[420px] md:w-[460px] md:max-w-[90vw] md:translate-x-0"
          >
            {workspacePanel}
          </div>
        )}
      </div>

      {/* Inspector Panel - visible on the right if inspectorOpen is true */}
      {inspectorOpen && (
        <div className="absolute right-0 top-[72px] bottom-[28px] w-[94vw] sm:w-[440px] md:w-[480px] max-w-[94vw] z-[90] pointer-events-auto shadow-2xl">
          {inspectorPanel}
        </div>
      )}

      {/* Mobile Timeline Toggle Pill (keeps mobile bottom clean and tap-accessible) */}
      {!mobileTimelineOpen && !inspectorOpen && !mobileLeftOpen && (
        <button
          type="button"
          onClick={() => setMobileTimelineOpen(true)}
          className="md:hidden fixed left-1/2 -translate-x-1/2 bottom-[36px] z-[86] flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-950/90 border border-slate-700/80 text-sky-400 text-[10px] font-mono font-bold uppercase tracking-wider shadow-xl backdrop-blur-md"
        >
          <Clock className="w-3.5 h-3.5" /> Timeline
        </button>
      )}

      {/* Timeline - hover auto-hide on desktop, tap toggle on mobile */}
      <div
        className={`fixed md:absolute left-2 right-2 md:left-[80px] md:right-[80px] bottom-[28px] z-[85] pointer-events-auto transition-all duration-300 ease-in-out shadow-2xl ${
          mobileTimelineOpen
            ? 'translate-y-0 opacity-100'
            : 'translate-y-[120%] opacity-0 pointer-events-none md:pointer-events-auto md:opacity-100 md:h-20 md:translate-y-[calc(100%-12px)] md:hover:translate-y-0'
        }`}
      >
        {mobileTimelineOpen && (
          <button
            type="button"
            onClick={() => setMobileTimelineOpen(false)}
            className="md:hidden absolute -top-8 right-1 p-1.5 rounded-full bg-slate-900 border border-slate-700 text-slate-300 hover:text-white shadow-lg"
            aria-label="Close timeline"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
        {timeline}
      </div>

      {/* Status Bar - fixed at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-[28px] z-[100] pointer-events-auto">
        {statusBar}
      </div>
    </div>
  );
};
export default AppLayout;
