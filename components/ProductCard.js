'use client';

import { memo, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Heart } from 'lucide-react';
import { formatINR } from '@/lib/utils';
import { getVariantTotalStock } from '@/lib/stock';
import { useWishlist } from '@/components/WhishlistContext'; // adjust path as needed

function ProductCard({ product, priority = false }) {
  const variant = product.variants?.[0];
  const image = variant?.images?.[0] || '/placeholder.png';

  // Discount section: toCardProduct(p, { discount: true }) adds `discountPrice`
  // and an `href` ending in ?src=discount. Elsewhere the original price shows.
  const regularPrice = product.basePrice || variant?.price || 0;
  const isDiscount = product.discountPrice != null && product.discountPrice < regularPrice;
  const price = isDiscount ? product.discountPrice : regularPrice;
  const compareAt = isDiscount ? regularPrice : (variant?.compareAtPrice || 0);
  const hasOffer = compareAt > price;
  const discountPct = hasOffer ? Math.round(((compareAt - price) / compareAt) * 100) : 0;

  const totalStock = getVariantTotalStock(variant);
  const outOfStock = totalStock <= 0;
  const lowStock = !outOfStock && totalStock <= 5;

  const wishId = product.id ?? product._id ?? product.slug;
  const { isWishlisted, toggleWishlist } = useWishlist();
  const wishlisted = isWishlisted(wishId);

  const handleWishlistClick = useCallback(
    (e) => {
      e.preventDefault();
      e.stopPropagation();
      toggleWishlist(wishId);
    },
    [toggleWishlist, wishId]
  );

  const badge = outOfStock
    ? ['Out of stock', 'bg-[#6B5A62] text-white']
    : lowStock
      ? [`${totalStock} left`, 'bg-[#3D0A24] text-white']
      : discountPct > 0
        ? [`${discountPct}% off`, 'bg-[#FF5FA2] text-[#111]']
        : null;

  return (
    <div className="group relative text-left">
      <button
        type="button"
        onClick={handleWishlistClick}
        aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
        aria-pressed={wishlisted}
        className="absolute top-2 right-2 z-10 flex items-center justify-center w-8 h-8 rounded-full bg-white/90 active:scale-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C2185B]"
      >
        <Heart
          className={`w-4 h-4 ${wishlisted ? 'text-[#C2185B]' : 'text-[#111]'}`}
          fill={wishlisted ? '#FF5FA2' : 'none'}
        />
      </button>

      <Link href={product.href || `/product/${product.slug}`} prefetch={false} className="block">
        <div className="relative aspect-[3/4] overflow-hidden rounded-t-[48px] rounded-b-xl bg-[#FFF0F6]">
          <Image
            src={image}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 62vw, (max-width: 1024px) 33vw, 25vw"
            quality={75}
            priority={priority}
            className={`object-cover transition-transform duration-500 group-hover:scale-105 ${outOfStock ? 'grayscale opacity-70' : ''}`}
          />
          {badge && (
            <span className={`absolute bottom-2 left-2 rounded-full px-3 py-1 text-xs font-bold ${badge[1]}`}>
              {badge[0]}
            </span>
          )}
        </div>

        <div className="pt-3 px-1">
          <h3 className="text-sm font-medium leading-snug line-clamp-2 min-h-[2.5rem] text-[#111]">
            {product.name}
          </h3>
          <div className="mt-1 flex flex-wrap items-baseline gap-x-2">
            <span className="text-lg font-bold text-[#C2185B]">{formatINR(price)}</span>
            {hasOffer && <s className="text-sm text-[#6B5A62]">{formatINR(compareAt)}</s>}
          </div>
          {hasOffer && <p className="text-xs text-[#6B5A62]">You save {formatINR(compareAt - price)}</p>}
        </div>
      </Link>
    </div>
  );
}

export default memo(ProductCard);