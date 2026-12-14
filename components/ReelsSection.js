'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Play, Instagram } from 'lucide-react';

// Shaana Designer Boutique palette: #FF4F9A #C2185B #0B0508 #FFF0F6 #F7A8C8
const PINK = '#FF4F9A';       // small details and underlines
const DEEP_PINK = '#C2185B';  // title, play icon, links
const INK = '#0B0508';        // main text
const INK_FAINT = '#6B5A62';  // secondary text
const HAIRLINE = '#F7A8C8';   // soft pink borders
const WASH = '#FFF0F6';       // thumbnail placeholder
const PAPER = '#FFFFFF';      // section background
const FONT_SANS = "'Helvetica Neue', Helvetica, Arial, sans-serif";
const FONT_SERIF = "Georgia, 'Times New Roman', serif";

// Add Shaana's Instagram profile URL here; the follow link stays hidden while empty
const INSTAGRAM_URL = '';

export default function ReelsSection({ reels }) {
  if (!reels?.length) return null;

  return (
    <section
      className="py-16 border-t"
      style={{ background: PAPER, borderColor: HAIRLINE, fontFamily: FONT_SANS }}
    >
      <div className="max-w-6xl mx-auto px-4">
        {/* Heading: quiet eyebrow, serif title, thin divider, text link */}
        <div className="text-center mb-10">
          <p
            className="text-[11px] font-semibold uppercase tracking-[4px]"
            style={{ color: INK_FAINT }}
          >
            Watch &amp; Shop
          </p>
          <h2
            className="mt-3 text-2xl sm:text-3xl font-normal tracking-tight"
            style={{ color: DEEP_PINK, fontFamily: FONT_SERIF }}
          >
            Shop by Reels
          </h2>

          <div className="flex items-center justify-center gap-3 mt-5">
            <span style={{ width: '28px', height: '1px', background: HAIRLINE }} />
            <span className="w-1 h-1 rounded-full" style={{ background: PINK }} />
            <span style={{ width: '28px', height: '1px', background: HAIRLINE }} />
          </div>

          {INSTAGRAM_URL && (
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 mt-5 text-[12px] tracking-[1.5px] uppercase transition-colors hover:opacity-70"
              style={{ color: INK }}
            >
              <Instagram size={14} strokeWidth={1.5} />
              <span style={{ borderBottom: `1px solid ${PINK}` }}>Follow us on Instagram</span>
            </a>
          )}
        </div>

        {/* Reels row: square-cornered tiles, caption sits below the image */}
        <div className="flex gap-4 sm:gap-5 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-2">
          {reels.map((reel) => (
            <div
              key={reel._id}
              className="min-w-[150px] sm:min-w-[180px] shrink-0 snap-start group"
            >
              <div
                className="relative aspect-[9/16] overflow-hidden"
                style={{ background: WASH, border: `1px solid ${HAIRLINE}` }}
              >
                <Image
                  src={reel.thumbnail || '/placeholder.png'}
                  alt={reel.title || 'Reel'}
                  fill
                  sizes="(max-width: 640px) 150px, 180px"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />

                {/* Play button: small, flat, centered */}
                <a
                  href={reel.instagramLink || '#'}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Watch ${reel.title || 'reel'}`}
                  className="absolute inset-0 flex items-center justify-center"
                  onClick={(e) => e.stopPropagation()}
                >
                  <span
                    className="w-10 h-10 rounded-full flex items-center justify-center transition-transform group-hover:scale-110"
                    style={{ background: 'rgba(255,255,255,0.92)', color: DEEP_PINK }}
                  >
                    <Play size={14} fill="currentColor" strokeWidth={0} className="ml-0.5" />
                  </span>
                </a>
              </div>

              {/* Caption + text CTA */}
              <div className="pt-3 text-center">
                {reel.product?.name && (
                  <p
                    className="text-[12px] font-medium tracking-wide line-clamp-1"
                    style={{ color: INK }}
                  >
                    {reel.product.name}
                  </p>
                )}
                {reel.product?.slug && (
                  <Link
                    href={`/product/${reel.product.slug}`}
                    className="inline-block mt-1.5 text-[11px] font-bold tracking-[1.5px] uppercase transition-colors hover:opacity-70"
                    style={{ color: DEEP_PINK, borderBottom: `1px solid ${PINK}` }}
                  >
                    Shop now
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}