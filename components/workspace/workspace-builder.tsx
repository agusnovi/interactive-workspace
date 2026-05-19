'use client';

import dynamic from 'next/dynamic';

import { WorkspaceCanvas } from './workspace-canvas';

import { WorkspaceSidebar } from './workspace-sidebar';

import { WorkspaceHeader } from './workspace-header';

import { WorkspaceMobileSheet } from './workspace-mobile-sheet';

import { FloatingOrbs } from './floating-orbs';

import { BackgroundGrid } from './background-grid';

/**
 * Dynamic Import
 *
 * Mengurangi initial JS bundle
 */

const WorkspaceSummary = dynamic(
  () => import('./workspace-summary').then((m) => m.WorkspaceSummary),
  {
    ssr: false,
  },
);

export function WorkspaceBuilder() {
  return (
    <main
      className="
        relative
        min-h-screen
        overflow-hidden
        px-4
        pb-40
        pt-10
        lg:px-10
      "
    >
      {/* AMBIENT EFFECT */}
      <FloatingOrbs />

      {/* GRID BACKGROUND */}
      <BackgroundGrid />

      {/* CONTENT */}
      <div
        className="
          relative
          z-10
          mx-auto
          max-w-[1800px]
        "
      >
        {/* HERO */}
        <WorkspaceHeader />

        {/* BUILDER */}
        <div
          className="
            mt-10
            flex
            gap-6
          "
        >
          {/* DESKTOP SIDEBAR */}
          <WorkspaceSidebar />

          {/* LIVE CANVAS */}
          <WorkspaceCanvas />
        </div>
      </div>

      {/* FLOATING SUMMARY */}
      <WorkspaceSummary />

      {/* MOBILE UX */}
      <WorkspaceMobileSheet />
    </main>
  );
}
