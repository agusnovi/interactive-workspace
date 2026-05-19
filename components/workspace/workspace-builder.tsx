'use client';

import dynamic from 'next/dynamic';
import { useState } from 'react';

import { WorkspaceCanvas } from './workspace-canvas';
import { WorkspaceHeader } from './workspace-header';
import { WorkspaceSidebar } from './workspace-sidebar';
import { WorkspaceMobileSheet } from './workspace-mobile-sheet';

const WorkspaceSummary = dynamic(
  () => import('./workspace-summary').then((m) => m.WorkspaceSummary),
  {
    ssr: false,
  },
);

export function WorkspaceBuilder() {
  const [mobileSheetOpen, setMobileSheetOpen] = useState(false);

  return (
    <main className="relative min-h-screen overflow-hidden px-4 pb-32 pt-8 lg:px-10 lg:pb-40 lg:pt-10">
      <div className="grid-background absolute inset-0 opacity-30" />

      <div className="absolute left-[-220px] top-[-220px] h-[520px] w-[520px] rounded-full bg-cyan-500/20 blur-[140px]" />

      <div className="absolute bottom-[-220px] right-[-220px] h-[520px] w-[520px] rounded-full bg-blue-500/20 blur-[140px]" />

      <div className="relative z-10 mx-auto max-w-[1800px]">
        <WorkspaceHeader />

        <div className="mt-8 flex min-h-[620px] gap-6 lg:mt-10">
          <WorkspaceSidebar variant="desktop" />
          <WorkspaceCanvas />
        </div>
      </div>

      <WorkspaceSummary onCustomizeClick={() => setMobileSheetOpen(true)} />

      <WorkspaceMobileSheet
        open={mobileSheetOpen}
        onClose={() => setMobileSheetOpen(false)}
      />
    </main>
  );
}
