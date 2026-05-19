'use client';

import { useMemo, useState, useTransition } from 'react';

import { desks, chairs, accessories } from '@/data/products';
import { ProductCard } from './product-card';
import { useWorkspaceStore } from '@/store/workspace.store';

const tabs = ['desk', 'chair', 'accessory'] as const;

type SidebarVariant = 'desktop' | 'mobile';

interface WorkspaceSidebarProps {
  variant?: SidebarVariant;
}

export function WorkspaceSidebar({
  variant = 'desktop',
}: WorkspaceSidebarProps) {
  const [tab, setTab] = useState<(typeof tabs)[number]>('desk');
  const [, startTransition] = useTransition();

  const desk = useWorkspaceStore((s) => s.desk);
  const chair = useWorkspaceStore((s) => s.chair);
  const selectedAccessories = useWorkspaceStore((s) => s.accessories);

  const setDesk = useWorkspaceStore((s) => s.setDesk);
  const setChair = useWorkspaceStore((s) => s.setChair);
  const toggleAccessory = useWorkspaceStore((s) => s.toggleAccessory);

  const items = useMemo(() => {
    if (tab === 'desk') return desks;
    if (tab === 'chair') return chairs;

    return accessories;
  }, [tab]);

  const isMobile = variant === 'mobile';

  return (
    <aside
      className={`
        glass
        flex
        flex-col
        overflow-hidden

        ${
          isMobile
            ? 'h-full w-full rounded-none border-none bg-transparent p-0 shadow-none'
            : 'hidden h-[760px] w-[360px] shrink-0 rounded-[32px] p-5 lg:flex'
        }
      `}
    >
      <div
        className={`
          grid grid-cols-3 gap-2
          ${isMobile ? 'px-1' : ''}
        `}
      >
        {tabs.map((item) => (
          <button
            key={item}
            onClick={() => {
              startTransition(() => {
                setTab(item);
              });
            }}
            className={`
              rounded-2xl
              py-3
              text-sm
              font-semibold
              capitalize
              transition-all
              md:text-base

              ${
                tab === item
                  ? 'bg-cyan-400 text-black'
                  : 'bg-white/5 text-white/70 hover:bg-white/10'
              }
            `}
          >
            {item}
          </button>
        ))}
      </div>

      <div
        className={`
          hide-scrollbar
          mt-5
          overflow-y-auto
          pr-1

          ${
            isMobile
              ? 'grid grid-cols-2 gap-4 pb-28 sm:grid-cols-3'
              : 'grid grid-cols-2 gap-4'
          }
        `}
      >
        {items.map((product) => {
          const active =
            desk?.id === product.id ||
            chair?.id === product.id ||
            selectedAccessories.some((x) => x.id === product.id);

          return (
            <ProductCard
              key={product.id}
              product={product}
              active={active}
              onClick={() => {
                if (product.category === 'desk') {
                  setDesk(product);
                }

                if (product.category === 'chair') {
                  setChair(product);
                }

                if (
                  product.category === 'monitor' ||
                  product.category === 'lamp' ||
                  product.category === 'plant'
                ) {
                  toggleAccessory(product);
                }
              }}
            />
          );
        })}
      </div>
    </aside>
  );
}
