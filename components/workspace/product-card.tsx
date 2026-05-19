'use client';

import Image from 'next/image';

import { motion } from 'framer-motion';

import { Product } from '@/types/product';

interface ProductCardProps {
  product: Product;

  active?: boolean;

  onClick?: () => void;
}

export function ProductCard({ product, active, onClick }: ProductCardProps) {
  return (
    <motion.button
      whileTap={{ scale: 0.98 }}
      whileHover={{ y: -4 }}
      transition={{
        type: 'spring',
        stiffness: 260,
        damping: 18,
      }}
      onClick={onClick}
      className={`
        group
        glass
        flex
        min-h-[270px]
        flex-col
        rounded-[28px]
        border
        p-3
        text-left
        transition-all
        duration-300
        md:min-h-[290px]
        md:p-4

        ${
          active
            ? 'border-cyan-400 shadow-[0_0_40px_rgba(34,211,238,0.25)]'
            : 'border-white/5 hover:border-white/10'
        }
      `}
    >
      {/* IMAGE */}
      <div
        className="
          relative
          flex
          aspect-square
          items-center
          justify-center
          overflow-hidden
          rounded-[22px]
          bg-white/[0.03]
          p-3
        "
      >
        <Image
          src={product.thumbnail}
          alt={product.name}
          fill
          className="
            object-contain
            p-3
            transition-transform
            duration-500
            group-hover:scale-105
            md:p-4
          "
        />

        <div
          className="
            absolute
            inset-x-0
            bottom-0
            h-20
            bg-gradient-to-t
            from-cyan-400/10
            to-transparent
            opacity-0
            transition-opacity
            duration-300
            group-hover:opacity-100
          "
        />
      </div>

      {/* CONTENT */}
      <div className="mt-4 flex flex-1 flex-col">
        {/* TITLE AREA */}
        <div className="min-h-[48px]">
          <h3
            className="
              line-clamp-2
              text-sm
              font-semibold
              leading-snug
              text-white
              md:text-base
            "
          >
            {product.name}
          </h3>
        </div>

        {/* CATEGORY */}
        <p
          className="
            mt-1
            text-xs
            capitalize
            tracking-wide
            text-white/40
          "
        >
          {product.category}
        </p>

        {/* PRICE */}
        <div className="mt-auto pt-4">
          <div className="flex items-end gap-1">
            <span
              className="
                text-2xl
                font-black
                text-cyan-300
              "
            >
              ${product.price}
            </span>

            <span
              className="
                pb-1
                text-xs
                text-white/40
              "
            >
              /mo
            </span>
          </div>
        </div>
      </div>
    </motion.button>
  );
}
