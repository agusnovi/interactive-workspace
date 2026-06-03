'use client';

import { useEffect, useId, useMemo, useRef } from 'react';
import { buildBlueprintRoom } from './data';
import { PlacedItem, RoomConfig } from './types';

type WorkspaceBlueprintSceneProps = {
  items: PlacedItem[];
  room: RoomConfig;
  onSelect: (id: string | null) => void;
};

export function WorkspaceBlueprintScene({
  items,
  room,
  onSelect,
}: WorkspaceBlueprintSceneProps) {
  const viewerId = useId().replace(/:/g, '');
  const viewerDomId = `blueprint-viewer-${viewerId}`;
  const floorplannerDomId = `blueprint-floorplanner-${viewerId}`;
  const serializedRoom = useMemo(
    () => JSON.stringify(buildBlueprintRoom(room, items)),
    [items, room],
  );
  const serializedRoomRef = useRef(serializedRoom);
  const syncingRoomRef = useRef(false);
  const blueprintRef = useRef<{
    three?: {
      centerCamera?: () => void;
      dispose?: () => void;
      needsUpdate?: () => void;
      itemSelectedCallbacks?: {
        add: (callback: (item: { metadata?: { itemName?: string } }) => void) => void;
        empty: () => void;
      };
      itemUnselectedCallbacks?: {
        add: (callback: () => void) => void;
        empty: () => void;
      };
    };
    model?: {
      loadSerialized: (json: string) => void;
    };
  } | null>(null);

  useEffect(() => {
    serializedRoomRef.current = serializedRoom;
    if (!blueprintRef.current?.model) return;
    syncingRoomRef.current = true;
    blueprintRef.current.model.loadSerialized(serializedRoom);
    blueprintRef.current.three?.needsUpdate?.();
    queueMicrotask(() => {
      syncingRoomRef.current = false;
    });
  }, [serializedRoom]);

  useEffect(() => {
    let cancelled = false;

    async function bootBlueprint() {
      const { Blueprint3d } = await import('@/lib/blueprint3d');
      if (cancelled) return;

      const blueprint = new Blueprint3d({
        floorplannerElement: floorplannerDomId,
        threeElement: `#${viewerDomId}`,
        textureDir: '/models/textures/',
        widget: false,
        enableWheelZoom: true,
        alwaysSpin: false,
        resize: false,
      });

      blueprintRef.current = blueprint;
      blueprint.three.itemSelectedCallbacks.add((item) => {
        onSelect(item.metadata?.itemName ?? null);
      });
      blueprint.three.itemUnselectedCallbacks.add(() => {
        if (syncingRoomRef.current) return;
        onSelect(null);
      });
      blueprint.model.loadSerialized(serializedRoomRef.current);
      blueprint.three.centerCamera();
      blueprint.three.needsUpdate();
    }

    bootBlueprint();

    return () => {
      cancelled = true;
      blueprintRef.current?.three?.itemSelectedCallbacks?.empty();
      blueprintRef.current?.three?.itemUnselectedCallbacks?.empty();
      blueprintRef.current?.three?.dispose?.();
      blueprintRef.current = null;
    };
  }, [floorplannerDomId, onSelect, viewerDomId]);

  return (
    <>
      <div
        id={viewerDomId}
        className="absolute inset-0 [&>canvas]:!block [&>canvas]:!h-full [&>canvas]:!w-full"
      />
      <canvas id={floorplannerDomId} className="hidden" />
    </>
  );
}
