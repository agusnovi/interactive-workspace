'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronUp, SlidersHorizontal, X } from 'lucide-react';

import { useWorkspaceStore } from '@/store/workspace.store';

interface WorkspaceSummaryProps {
  onCustomizeClick?: () => void;
}

export function WorkspaceSummary({ onCustomizeClick }: WorkspaceSummaryProps) {
  const [detailOpen, setDetailOpen] = useState(false);

  const items = useWorkspaceStore((s) => s.items);
  const totalPrice = useWorkspaceStore((s) => s.totalPrice);

  const selectedCount = items.length;

  const groupedItems = Object.values(
    items.reduce<
      Record<
        string,
        {
          id: string;
          name: string;
          category: string;
          price: number;
          quantity: number;
        }
      >
    >((acc, item) => {
      if (!acc[item.id]) {
        acc[item.id] = {
          id: item.id,
          name: item.name,
          category: item.category,
          price: item.price,
          quantity: 0,
        };
      }

      acc[item.id].quantity += 1;

      return acc;
    }, {}),
  );

  const accessories = items.filter(
    (item) =>
      item.category === 'monitor' ||
      item.category === 'lamp' ||
      item.category === 'plant',
  );

  const mood = (() => {
    if (items.length === 0) return 'Empty Workspace';
    if (accessories.length >= 3) return 'Productivity Beast';
    if (items.some((x) => x.category === 'plant')) return 'Cozy Bali Setup';
    return 'Minimal Workspace';
  })();

  return (
    <>
      {/* DESKTOP SUMMARY */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        className="
          glass fixed bottom-5 left-1/2 z-50 hidden w-[95%]
          max-w-6xl -translate-x-1/2 rounded-[32px] p-5 lg:block
        "
      >
        <div className="flex items-center justify-between gap-6">
          <div>
            <div className="inline-flex rounded-full bg-cyan-400/10 px-4 py-2 text-sm text-cyan-300">
              {mood}
            </div>

            <button
              onClick={() => setDetailOpen(true)}
              className="mt-4 flex items-center gap-2 text-sm text-white/70 hover:text-white"
            >
              View details
              <ChevronUp size={16} />
            </button>
          </div>

          <div className="flex items-center gap-6">
            <div>
              <p className="text-sm text-white/50">Monthly Total</p>
              <h2 className="text-5xl font-black text-white">
                ${totalPrice()}
              </h2>
            </div>

            <button className="rounded-2xl bg-cyan-400 px-8 py-4 font-bold text-black hover:bg-cyan-300">
              Rent Workspace
            </button>
          </div>
        </div>
      </motion.div>

      {/* MOBILE ACTION BAR */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        className="
          glass fixed bottom-4 left-1/2 z-50 flex w-[94%]
          -translate-x-1/2 items-center justify-between gap-3 rounded-[28px]
          p-3 lg:hidden
        "
      >
        <button
          onClick={() => setDetailOpen(true)}
          className="min-w-0 text-left"
        >
          <p className="truncate text-xs text-cyan-300">
            {mood} • {selectedCount} items
          </p>

          <div className="mt-1 flex items-end gap-1">
            <span className="text-3xl font-black leading-none">
              ${totalPrice()}
            </span>
            <span className="pb-1 text-xs text-white/50">/mo</span>
          </div>
        </button>

        <button
          onClick={onCustomizeClick}
          className="
            flex shrink-0 items-center gap-2 rounded-2xl bg-cyan-400
            px-4 py-3 text-sm font-bold text-black
          "
        >
          <SlidersHorizontal size={16} />
          Customize
        </button>
      </motion.div>

      {/* DETAIL MODAL / SHEET */}
      <AnimatePresence>
        {detailOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setDetailOpen(false)}
            className="fixed inset-0 z-[120] bg-black/70 backdrop-blur-sm"
          >
            <motion.div
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 40, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="
                glass absolute bottom-0 left-1/2 w-full max-w-xl
                -translate-x-1/2 rounded-t-[32px] p-5
                lg:bottom-24 lg:rounded-[32px]
              "
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-xl font-bold">Workspace Details</h3>
                  <p className="mt-1 text-sm text-white/50">
                    {selectedCount} selected items
                  </p>
                </div>

                <button
                  onClick={() => setDetailOpen(false)}
                  className="rounded-full bg-white/10 p-3 hover:bg-white/20"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="mt-5 max-h-[45vh] space-y-3 overflow-y-auto pr-1">
                {items.length === 0 ? (
                  <p className="rounded-2xl bg-white/5 p-4 text-sm text-white/50">
                    No items selected yet.
                  </p>
                ) : (
                  groupedItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between rounded-2xl bg-white/5 p-4"
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="font-semibold">{item.name}</p>

                          {item.quantity > 1 && (
                            <span className="rounded-full bg-cyan-400/10 px-2 py-0.5 text-xs font-bold text-cyan-300">
                              x{item.quantity}
                            </span>
                          )}
                        </div>

                        <p className="text-xs capitalize text-white/50">
                          {item.category}
                        </p>
                      </div>

                      <div className="text-right">
                        <p className="font-bold text-cyan-300">
                          ${item.price * item.quantity}/mo
                        </p>

                        {item.quantity > 1 && (
                          <p className="text-xs text-white/40">
                            ${item.price}/mo each
                          </p>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-5">
                <p className="text-white/60">Total monthly rent</p>
                <p className="text-3xl font-black">${totalPrice()}</p>
              </div>

              <button className="mt-5 w-full rounded-2xl bg-cyan-400 px-6 py-4 font-bold text-black hover:bg-cyan-300">
                Rent This Setup
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
