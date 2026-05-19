'use client';

import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';

import { WORKSPACE_LAYER } from '@/config/workspace-layer-config';
import { useWorkspaceStore } from '@/store/workspace.store';
import { Product } from '@/types/product';

type AccessoryCategory = 'monitor' | 'lamp' | 'plant';

function getAccessoryLayer(category: AccessoryCategory) {
  return WORKSPACE_LAYER[category];
}

function AccessoryLayer({ item }: { item: Product }) {
  if (
    item.category !== 'monitor' &&
    item.category !== 'lamp' &&
    item.category !== 'plant'
  ) {
    return null;
  }

  const layer = getAccessoryLayer(item.category);

  return (
    <motion.div
      key={item.id}
      initial={{
        opacity: 0,
        y: 10,
        scale: 0.85,
      }}
      animate={{
        opacity: 1,
        y: 0,
        scale: 1,
      }}
      exit={{
        opacity: 0,
        scale: 0.9,
      }}
      transition={{
        type: 'spring',
        stiffness: 140,
        damping: 16,
      }}
      className="absolute"
      style={{
        bottom: layer.bottom,
        left: layer.left,
        transform: `translateX(${layer.translateX})`,
        zIndex: layer.zIndex,
      }}
    >
      <Image
        src={item.image}
        alt={item.name}
        width={layer.width}
        height={layer.height}
        className="object-contain"
        priority={false}
      />
    </motion.div>
  );
}

export function WorkspaceCanvas() {
  const desk = useWorkspaceStore((s) => s.desk);
  const chair = useWorkspaceStore((s) => s.chair);
  const accessories = useWorkspaceStore((s) => s.accessories);

  return (
    <div
      className="
        glass
        glow
        relative
        flex-1
        overflow-hidden
        rounded-[40px]
        min-h-[700px]
      "
    >
      <div
        className="
          absolute
          inset-0
          bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.15),transparent_50%)]
        "
      />

      <div
        className="
          absolute
          inset-0
          flex
          items-center
          justify-center
          p-6
        "
      >
        <div
          className="
            relative
            h-[620px]
            w-full
            max-w-[1000px]
          "
        >
          <Image
            src="/assets/room/base-room.png"
            alt="Room"
            width={WORKSPACE_LAYER.room.width}
            height={700}
            priority
            className="object-contain"
          />

          <AnimatePresence mode="wait">
            {chair && (
              <motion.div
                key={chair.id}
                initial={{
                  opacity: 0,
                  y: 30,
                  scale: 0.9,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                  scale: 1,
                }}
                exit={{
                  opacity: 0,
                }}
                transition={{
                  type: 'spring',
                  stiffness: 120,
                  damping: 14,
                }}
                className="absolute inset-0"
              >
                <Image
                  src={chair.image}
                  alt={chair.name}
                  width={WORKSPACE_LAYER.chair.width}
                  height={WORKSPACE_LAYER.chair.height}
                  className="absolute object-contain"
                  style={{
                    bottom: WORKSPACE_LAYER.chair.bottom,
                    left: WORKSPACE_LAYER.chair.left,
                    transform: `translateX(${WORKSPACE_LAYER.chair.translateX})`,
                    zIndex: WORKSPACE_LAYER.chair.zIndex,
                  }}
                />
              </motion.div>
            )}
          </AnimatePresence>

          <AnimatePresence mode="wait">
            {desk && (
              <motion.div
                key={desk.id}
                initial={{
                  opacity: 0,
                  y: 20,
                  scale: 0.95,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                  scale: 1,
                }}
                exit={{
                  opacity: 0,
                }}
                transition={{
                  type: 'spring',
                  stiffness: 120,
                  damping: 14,
                }}
                className="absolute inset-0"
              >
                <Image
                  src={desk.image}
                  alt={desk.name}
                  width={WORKSPACE_LAYER.desk.width}
                  height={WORKSPACE_LAYER.desk.height}
                  className="absolute object-contain"
                  style={{
                    bottom: WORKSPACE_LAYER.desk.bottom,
                    left: WORKSPACE_LAYER.desk.left,
                    transform: `translateX(${WORKSPACE_LAYER.desk.translateX})`,
                    zIndex: WORKSPACE_LAYER.desk.zIndex,
                  }}
                />
              </motion.div>
            )}
          </AnimatePresence>

          <AnimatePresence>
            {accessories.map((item) => (
              <AccessoryLayer key={item.id} item={item} />
            ))}
          </AnimatePresence>

          <div
            className="
              absolute
              bottom-10
              left-1/2
              h-20
              w-[500px]
              -translate-x-1/2
              rounded-full
              bg-cyan-400/20
              blur-[80px]
              pointer-events-none
            "
          />
        </div>
      </div>
    </div>
  );
}
