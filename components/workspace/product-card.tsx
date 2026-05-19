'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Product } from '@/types/product';

interface Props {
  product: Product;
  active?: boolean;
  onClick: () => void;
}

export function ProductCard({ product, active, onClick }: Props) {
  return (
    <motion.button
      whileHover={{
        scale: 1.03,
        y: -3,
      }}
      whileTap={{
        scale: 0.98,
      }}
      onClick={onClick}
      className={`
        group
        glass
        rounded-3xl
        p-4
        text-left
        transition-all
        duration-300

        ${
          active
            ? 'border-cyan-400 shadow-[0_0_40px_rgba(34,211,238,0.25)]'
            : ''
        }
      `}
    >
      <div
        className="
          relative
          aspect-square
          overflow-hidden
          rounded-2xl
          bg-white/5
        "
      >
        <Image
          src={product.thumbnail}
          alt={product.name}
          fill
          className="
            object-contain
            p-5
            transition-transform
            duration-500
            group-hover:scale-105
          "
        />
      </div>

      <div className="mt-4">
        <h3 className="font-semibold">{product.name}</h3>

        <p className="mt-1 text-cyan-300">${product.price}/mo</p>
      </div>
    </motion.button>
  );
}
