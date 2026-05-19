'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';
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

function getDefaultPosition({
  item,
  categoryIndex,
  canvasWidth,
}: {
  item: WorkspaceItem;
  categoryIndex: number;
  canvasWidth: number;
}) {
  const layer = getLayer(item.category as LayerCategory);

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

  const leftPercent =
    typeof layer.left === 'string'
      ? Number(layer.left.replace('%', '')) / 100
      : 0.5;

  const baseX =
    canvasWidth * leftPercent -
    layer.width / 2 +
    categoryIndex * offsetXMap[item.category as LayerCategory];

  const baseY =
    620 -
    layer.bottom -
    layer.height -
    categoryIndex * offsetYMap[item.category as LayerCategory];

  return {
    x: baseX,
    y: baseY,
  };
}

function WorkspaceItemLayer({
  item,
  categoryIndex,
  canvasWidth,
  isSelected,
  onPointerDown,
}: {
  item: WorkspaceItem;
  categoryIndex: number;
  canvasWidth: number;
  isSelected: boolean;
  onPointerDown: (
    event: React.PointerEvent<HTMLDivElement>,
    item: WorkspaceItem,
    position: { x: number; y: number },
  ) => void;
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

  const defaultPosition = getDefaultPosition({
    item,
    categoryIndex,
    canvasWidth,
  });

  const x = item.x ?? defaultPosition.x;
  const y = item.y ?? defaultPosition.y;

return (
  <motion.div
    initial={{
      opacity: 0,
      y: y + 16,
      scale: 0.9,
    }}
    animate={{
      opacity: 1,
      y,
      scale: item.scale,
    }}
    exit={{
      opacity: 0,
      scale: 0.9,
    }}
    transition={{
      type: 'spring',
      stiffness: 160,
      damping: 18,
    }}
    onPointerDown={(event) =>
      onPointerDown(event, item, {
        x,
        y,
      })
    }
    className="
      absolute
      touch-none
      cursor-grab
      active:cursor-grabbing
    "
    style={{
      left: x,
      top: y,
      width: layer.width,
      height: layer.height,
      zIndex: layer.zIndex + categoryIndex,
    }}
  >
    {isSelected && (
      <>
        <div
          className="
            pointer-events-none
            absolute
            inset-0
            rounded-3xl
            border-2
            border-cyan-300
            shadow-[0_0_35px_rgba(34,211,238,0.45)]
          "
        />

        <div
          className="
            pointer-events-none
            absolute
            -top-8
            left-1/2
            -translate-x-1/2
            rounded-full
            bg-cyan-400
            px-3
            py-1
            text-xs
            font-bold
            text-black
            shadow-lg
          "
        >
          Selected
        </div>

        <div className="pointer-events-none absolute -left-1.5 -top-1.5 h-3 w-3 rounded-full bg-cyan-300" />
        <div className="pointer-events-none absolute -right-1.5 -top-1.5 h-3 w-3 rounded-full bg-cyan-300" />
        <div className="pointer-events-none absolute -bottom-1.5 -left-1.5 h-3 w-3 rounded-full bg-cyan-300" />
        <div className="pointer-events-none absolute -bottom-1.5 -right-1.5 h-3 w-3 rounded-full bg-cyan-300" />
      </>
    )}

    <Image
      src={item.image}
      alt={item.name}
      width={layer.width}
      height={layer.height}
      draggable={false}
      className="
        pointer-events-none
        select-none
        object-contain
      "
    />
  </motion.div>
);
}

export function WorkspaceCanvas() {
  const canvasRef = useRef<HTMLDivElement | null>(null);

  const items = useWorkspaceStore((s) => s.items);
  const selectedId = useWorkspaceStore((s) => s.selectedId);

  const setSelectedId = useWorkspaceStore((s) => s.setSelectedId);
  const updateItemPosition = useWorkspaceStore((s) => s.updateItemPosition);
  const updateItemScale = useWorkspaceStore((s) => s.updateItemScale);
  const removeItem = useWorkspaceStore((s) => s.removeItem);

  const [dragging, setDragging] = useState<{
    instanceId: string;
    offsetX: number;
    offsetY: number;
  } | null>(null);

  // eslint-disable-next-line react-hooks/refs
  const canvasWidth = canvasRef.current?.clientWidth ?? 1000;

  const selectedItem = items.find((item) => item.instanceId === selectedId);

  const chairs = items.filter((item) => item.category === 'chair');
  const desks = items.filter((item) => item.category === 'desk');
  const accessories = items.filter(
    (item) =>
      item.category === 'monitor' ||
      item.category === 'lamp' ||
      item.category === 'plant',
  );

  const orderedItems = [...chairs, ...desks, ...accessories];

  function handlePointerDown(
    event: React.PointerEvent<HTMLDivElement>,
    item: WorkspaceItem,
    position: { x: number; y: number },
  ) {
    event.stopPropagation();

    const rect = canvasRef.current?.getBoundingClientRect();

    if (!rect) return;

    setSelectedId(item.instanceId);

    setDragging({
      instanceId: item.instanceId,
      offsetX: event.clientX - rect.left - position.x,
      offsetY: event.clientY - rect.top - position.y,
    });

    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function handlePointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (!dragging) return;

    const rect = canvasRef.current?.getBoundingClientRect();

    if (!rect) return;

    const nextX = event.clientX - rect.left - dragging.offsetX;
    const nextY = event.clientY - rect.top - dragging.offsetY;

    updateItemPosition(dragging.instanceId, {
      x: nextX,
      y: nextY,
    });
  }

  function handlePointerUp() {
    setDragging(null);
  }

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
          ref={canvasRef}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
          onPointerDown={() => setSelectedId(null)}
          className="
            relative
            h-[620px]
            w-full
            max-w-[1000px]
            select-none
          "
        >
          <Image
            src="/assets/room/base-room.png"
            alt="Room"
            fill
            priority
            draggable={false}
            className="
              pointer-events-none
              select-none
              object-contain
            "
          />

          <AnimatePresence>
            {
              // eslint-disable-next-line react-hooks/refs
              orderedItems.map((item) => {
                const categoryIndex = getSameCategoryIndex(items, item);

                return (
                  <WorkspaceItemLayer
                    key={item.instanceId}
                    item={item}
                    categoryIndex={categoryIndex}
                    canvasWidth={canvasWidth}
                    isSelected={selectedId === item.instanceId}
                    onPointerDown={handlePointerDown}
                  />
                );
              })
            }
          </AnimatePresence>

          {selectedItem && (
            <div
              onPointerDown={(e) => e.stopPropagation()}
              onClick={(e) => e.stopPropagation()}
              className="
                absolute
                right-4
                top-4
                z-[999]
                flex
                items-center
                gap-2
                rounded-2xl
                bg-black/50
                p-2
                backdrop-blur-xl
              "
            >
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  updateItemScale(
                    selectedItem.instanceId,
                    selectedItem.scale - 0.1,
                  );
                }}
                className="rounded-xl bg-white/10 px-3 py-2 text-sm font-bold hover:bg-white/20"
              >
                -
              </button>

              <span className="min-w-12 text-center text-xs text-white/70">
                {Math.round(selectedItem.scale * 100)}%
              </span>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  updateItemScale(
                    selectedItem.instanceId,
                    selectedItem.scale + 0.1,
                  );
                }}
                className="rounded-xl bg-white/10 px-3 py-2 text-sm font-bold hover:bg-white/20"
              >
                +
              </button>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  removeItem(selectedItem.instanceId);
                }}
                className="rounded-xl bg-red-500/20 px-3 py-2 text-xs font-bold text-red-200 hover:bg-red-500/30"
              >
                Delete
              </button>
            </div>
          )}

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
