import { ProductCategory } from '@/data/catalog';
import { cn } from '@/lib/utils';

type ProductVisualProps = {
  category: ProductCategory;
  accent: string;
  compact?: boolean;
};

export function ProductVisual({ category, accent, compact }: ProductVisualProps) {
  return (
    <div
      className={cn(
        'relative mx-auto flex items-center justify-center overflow-hidden rounded-sm bg-[#15120f]',
        compact ? 'h-20 w-24' : 'h-full min-h-28 w-full',
      )}
      style={{
        boxShadow: `inset 0 0 0 1px ${accent}55`,
      }}
    >
      <div
        className="absolute inset-x-4 bottom-4 h-4 rounded-full blur-xl"
        style={{ backgroundColor: `${accent}55` }}
      />
      <div
        className={cn(
          'relative grid place-items-center',
          compact ? 'scale-75' : 'scale-100',
        )}
      >
        {category === 'desk' && (
          <div className="relative h-16 w-28">
            <div
              className="absolute left-0 top-2 h-5 w-28 rounded-sm"
              style={{ backgroundColor: accent }}
            />
            <div className="absolute left-3 top-7 h-11 w-2 bg-[#36302a]" />
            <div className="absolute right-3 top-7 h-11 w-2 bg-[#36302a]" />
            <div className="absolute left-8 top-10 h-2 w-12 bg-[#211d19]" />
          </div>
        )}
        {category === 'chair' && (
          <div className="relative h-20 w-20">
            <div
              className="absolute left-5 top-1 h-10 w-10 rounded-t-xl"
              style={{ backgroundColor: accent }}
            />
            <div
              className="absolute left-3 top-11 h-4 w-14 rounded-sm"
              style={{ backgroundColor: accent }}
            />
            <div className="absolute left-9 top-12 h-9 w-2 bg-[#36302a]" />
            <div className="absolute left-3 top-[72px] h-2 w-14 bg-[#36302a]" />
          </div>
        )}
        {category === 'monitor' && (
          <div className="relative h-20 w-28">
            <div className="absolute left-1 top-2 h-12 w-[104px] rounded-sm border border-white/20 bg-[#0b1118]" />
            <div
              className="absolute left-3 top-4 h-8 w-[88px] rounded-sm"
              style={{ backgroundColor: `${accent}88` }}
            />
            <div className="absolute left-[52px] top-14 h-5 w-2 bg-[#36302a]" />
            <div className="absolute left-9 top-[74px] h-2 w-10 bg-[#36302a]" />
          </div>
        )}
        {category === 'lighting' && (
          <div className="relative h-20 w-20">
            <div className="absolute left-7 top-7 h-11 w-2 bg-[#3b332b]" />
            <div className="absolute left-3 top-[72px] h-2 w-14 bg-[#3b332b]" />
            <div
              className="absolute left-5 top-1 h-8 w-10 rounded-full"
              style={{ backgroundColor: accent }}
            />
          </div>
        )}
        {category === 'audio' && (
          <div className="relative h-16 w-28">
            <div
              className="absolute left-2 top-5 h-8 w-24 rounded-full"
              style={{ backgroundColor: accent }}
            />
            <div className="absolute left-8 top-8 h-1 w-2 rounded-full bg-black/60" />
            <div className="absolute left-[52px] top-8 h-1 w-2 rounded-full bg-black/60" />
            <div className="absolute left-[72px] top-8 h-1 w-2 rounded-full bg-black/60" />
          </div>
        )}
        {category === 'storage' && (
          <div className="relative h-20 w-20">
            <div
              className="absolute left-5 top-2 h-16 w-10 rounded-sm"
              style={{ backgroundColor: accent }}
            />
            <div className="absolute left-7 top-5 h-1 w-6 bg-black/35" />
            <div className="absolute left-7 top-9 h-1 w-6 bg-black/35" />
            <div className="absolute left-7 top-[52px] h-1 w-6 bg-black/35" />
          </div>
        )}
        {category === 'plant' && (
          <div className="relative h-20 w-20">
            <div className="absolute left-7 top-12 h-8 w-7 rounded-b-lg bg-[#7c4f32]" />
            <div
              className="absolute left-2 top-5 h-8 w-9 rounded-full"
              style={{ backgroundColor: accent }}
            />
            <div
              className="absolute right-3 top-2 h-10 w-8 rounded-full"
              style={{ backgroundColor: accent }}
            />
          </div>
        )}
      </div>
    </div>
  );
}
