'use client';

import { useState } from 'react';

import { ChevronUp } from 'lucide-react';

import { WorkspaceSidebar } from './workspace-sidebar';

export function WorkspaceMobileSheet() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* OPEN BUTTON */}
      <button
        onClick={() => setOpen(true)}
        className="
          glass
          fixed
          bottom-32
          left-1/2
          z-50
          flex
          -translate-x-1/2
          items-center
          gap-2
          rounded-full
          px-6
          py-4
          font-semibold
          lg:hidden
        "
      >
        Customize Workspace
        <ChevronUp size={18} />
      </button>

      {/* SHEET */}
      {open && (
        <div
          className="
            fixed
            inset-0
            z-[100]
            bg-black/70
            lg:hidden
          "
        >
          <div
            className="
              absolute
              bottom-0
              h-[85vh]
              w-full
              rounded-t-[40px]
              bg-[#081120]
              p-4
            "
          >
            {/* HANDLE */}
            <div className="mb-4 flex justify-center">
              <button
                onClick={() => setOpen(false)}
                className="
                  h-2
                  w-24
                  rounded-full
                  bg-white/20
                "
              />
            </div>

            <div className="h-full overflow-hidden">
              <WorkspaceSidebar />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
