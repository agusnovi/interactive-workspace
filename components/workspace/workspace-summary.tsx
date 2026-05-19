'use client';

import { motion } from 'framer-motion';

import { useWorkspaceStore } from '@/store/workspace.store';

export function WorkspaceSummary() {
  const desk = useWorkspaceStore((s) => s.desk);

  const chair = useWorkspaceStore((s) => s.chair);

  const accessories = useWorkspaceStore((s) => s.accessories);

  const totalPrice = useWorkspaceStore((s) => s.totalPrice);

  const mood = (() => {
    if (accessories.length >= 3) {
      return 'Productivity Beast';
    }

    if (accessories.find((x) => x.category === 'plant')) {
      return 'Cozy Bali Setup';
    }

    return 'Minimal Workspace';
  })();

  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 40,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      className="
        glass
        fixed
        bottom-5
        left-1/2
        z-50
        w-[95%]
        max-w-6xl
        -translate-x-1/2
        rounded-[32px]
        p-5
      "
    >
      <div
        className="
          flex
          flex-col
          gap-6
          lg:flex-row
          lg:items-center
          lg:justify-between
        "
      >
        {/* LEFT */}
        <div>
          <div
            className="
              inline-flex
              rounded-full
              bg-cyan-400/10
              px-4
              py-2
              text-sm
              text-cyan-300
            "
          >
            {mood}
          </div>

          <div
            className="
              mt-4
              flex
              flex-wrap
              gap-2
              text-sm
              text-white/60
            "
          >
            {desk && <span>{desk.name}</span>}

            {chair && <span>{chair.name}</span>}

            {accessories.map((item) => (
              <span key={item.id}>{item.name}</span>
            ))}
          </div>
        </div>

        {/* RIGHT */}
        <div
          className="
            flex
            items-center
            justify-between
            gap-6
            lg:justify-normal
          "
        >
          <div>
            <p className="text-sm text-white/50">Monthly Total</p>

            <h2
              className="
                text-5xl
                font-black
                text-white
              "
            >
              ${totalPrice()}
            </h2>
          </div>

          <button
            className="
              rounded-2xl
              bg-cyan-400
              px-8
              py-4
              font-bold
              text-black
              transition-all
              hover:scale-105
              hover:bg-cyan-300
            "
          >
            Rent Workspace
          </button>
        </div>
      </div>
    </motion.div>
  );
}
