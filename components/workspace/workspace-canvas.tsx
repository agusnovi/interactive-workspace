'use client';

import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';

import { WORKSPACE_LAYER } from '@/config/workspace-layer-config';
import { useWorkspaceStore } from '@/store/workspace.store';
import { WorkspaceItem } from '@/types/product';

type LayerCategory = 'desk' | 'chair' | 'monitor' | 'lamp' | 'plant';

function getLayer(category: LayerCategory) {
  return WORKSPACE_LAYER[category];
}

function getSameCategoryIndex(
  items: WorkspaceItem[],
  currentItem: WorkspaceItem,
) {
  return items
    .filter((item) => item.category === currentItem.category)
    .findIndex((item) => item.instanceId === currentItem.instanceId);
}

function WorkspaceItemLayer({
  item,
  categoryIndex,
}: {
  item: WorkspaceItem;
  categoryIndex: number;
}) {
  if (
    item.category !== 'desk' &&
    item.category !== 'chair' &&
    item.category !== 'monitor' &&
    item.category !== 'lamp' &&
    item.category !== 'plant'
  ) {
    return null;
  }

  const layer = getLayer(item.category);

  const offsetXMap = {
    desk: 44,
    chair: 34,
    monitor: 28,
    lamp: 22,
    plant: 22,
  };

  const offsetYMap = {
    desk: 0,
    chair: 0,
    monitor: 6,
    lamp: 8,
    plant: 8,
  };

  const offsetX = categoryIndex * offsetXMap[item.category];
  const offsetY = categoryIndex * offsetYMap[item.category];

  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 16,
        scale: 0.9,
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
        bottom: layer.bottom + offsetY,
        left: `calc(${layer.left} + ${offsetX}px)`,
        zIndex: layer.zIndex + categoryIndex,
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
  const items = useWorkspaceStore((s) => s.items);

  const chairs = items.filter((item) => item.category === 'chair');
  const desks = items.filter((item) => item.category === 'desk');
  const accessories = items.filter(
    (item) =>
      item.category === 'monitor' ||
      item.category === 'lamp' ||
      item.category === 'plant',
  );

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

          <AnimatePresence>
            {chairs.map((item) => {
              const categoryIndex = getSameCategoryIndex(items, item);

              return (
                <WorkspaceItemLayer
                  key={item.instanceId}
                  item={item}
                  categoryIndex={categoryIndex}
                />
              );
            })}
          </AnimatePresence>

          <AnimatePresence>
            {desks.map((item) => {
              const categoryIndex = getSameCategoryIndex(items, item);

              return (
                <WorkspaceItemLayer
                  key={item.instanceId}
                  item={item}
                  categoryIndex={categoryIndex}
                />
              );
            })}
          </AnimatePresence>

          <AnimatePresence>
            {accessories.map((item) => {
              const categoryIndex = getSameCategoryIndex(items, item);

              return (
                <WorkspaceItemLayer
                  key={item.instanceId}
                  item={item}
                  categoryIndex={categoryIndex}
                />
              );
            })}
          </AnimatePresence>

          <div
            className="
              pointer-events-none
              absolute
              bottom-10
              left-1/2
              h-20
              w-[500px]
              -translate-x-1/2
              rounded-full
              bg-cyan-400/20
              blur-[80px]
            "
          />
        </div>
      </div>
    </div>
  );
}
