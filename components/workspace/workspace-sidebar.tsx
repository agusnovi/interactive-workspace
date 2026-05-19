'use client';

import { useMemo, useState, useTransition } from 'react';

import { desks, chairs, accessories } from '@/data/products';

import { ProductCard } from './product-card';

import { useWorkspaceStore } from '@/store/workspace.store';

const tabs = ['desk', 'chair', 'accessory'];

export function WorkspaceSidebar() {
  const [tab, setTab] = useState('desk');

  const [, startTransition] = useTransition();

  const {
    desk,
    chair,
    accessories: selectedAccessories,
    setDesk,
    setChair,
    toggleAccessory,
  } = useWorkspaceStore();

  const items = useMemo(() => {
    if (tab === 'desk') return desks;

    if (tab === 'chair') return chairs;

    return accessories;
  }, [tab]);

  return (
    <div
      className="
        glass
        hidden
        h-[850px]
        w-[360px]
        shrink-0
        flex-col
        overflow-hidden
        rounded-[32px]
        p-5
        lg:flex
      "
    >
      <div className="grid grid-cols-3 gap-2">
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
              font-semibold
              capitalize
              transition-all

              ${
                tab === item
                  ? 'bg-cyan-400 text-black'
                  : 'bg-white/5 text-white/70'
              }
            `}
          >
            {item}
          </button>
        ))}
      </div>

      <div
        className="
          hide-scrollbar
          pt-5
          grid
          grid-cols-2
          gap-4
          overflow-y-auto
          pr-1
          pl-1
        "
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
    </div>
  );
}
