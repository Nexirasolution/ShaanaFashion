import Link from 'next/link';
import ProductCard from '@/components/ProductCard';
import { toCardProduct } from '@/lib/cardProduct';
import { formatINR } from '@/lib/utils';

const SERIF = { fontFamily: "Georgia, 'Times New Roman', serif" };

function Head({ title, note, href, cta, light }) {
  return (
    <div className="flex items-end justify-between gap-4 mb-8">
      <div>
        <h2 className={`text-3xl sm:text-5xl leading-tight ${light ? 'text-white' : 'text-[#3D0A24]'}`} style={SERIF}>{title}</h2>
        {note && <p className={`mt-2 text-sm ${light ? 'text-[#F8C8DC]' : 'text-[#6B5A62]'}`}>{note}</p>}
      </div>
      {href && (
        <Link href={href} className={`shrink-0 text-sm font-bold underline underline-offset-8 decoration-2 decoration-[#FF5FA2] ${light ? 'text-white' : 'text-[#111]'}`}>
          {cta}
        </Link>
      )}
    </div>
  );
}

/* Arched doorways, swiped sideways on mobile */
export function Categories({ items }) {
  if (!items?.length) return null;
  return (
    <section className="max-w-6xl mx-auto px-4 py-14">
      <Head title="Shop by category" />
      <div className="grid grid-flow-col auto-cols-[38%] overflow-x-auto snap-x gap-3 pb-3 md:grid-flow-row md:grid-cols-6 md:overflow-visible">
        {items.map((c) => (
          <Link key={c._id} href={`/category/${c.slug}`} className="group snap-start text-center">
            <div className="aspect-[3/4] rounded-t-full overflow-hidden bg-[#F8C8DC]">
              {c.image && <img src={c.image} alt="" loading="lazy" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />}
            </div>
            <span className="block mt-2 text-sm font-bold text-[#111]">{c.name}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

/* Tall editorial panel beside a swipeable rail */
export function NewArrivals({ products }) {
  if (!products.length) return null;
  return (
    <section className="max-w-6xl mx-auto px-4 py-10">
      <div className="grid md:grid-cols-[280px_1fr] gap-5">
        <div className="bg-[#C2185B] text-white rounded-tr-[90px] p-8 flex flex-col justify-end min-h-[220px]">
          <h2 className="text-4xl sm:text-5xl leading-none" style={SERIF}>New arrivals</h2>
          <p className="mt-3 text-sm">Fresh from Tirupur, India’s textile capital.</p>
          <Link href="/products" className="mt-6 self-start bg-white text-[#111] px-6 py-3 text-sm font-bold">Shop all products</Link>
        </div>
        <div className="min-w-0 flex gap-4 overflow-x-auto snap-x pb-3">
          {products.map((p) => (
            <div key={p._id} className="snap-start shrink-0 w-[62%] sm:w-[240px]"><ProductCard product={toCardProduct(p)} /></div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* Ranked shelf with oversized outlined numerals */
export function Bestsellers({ products }) {
  if (!products.length) return null;
  return (
    <section className="bg-[#F8C8DC] py-16">
      <div className="max-w-6xl mx-auto px-4">
        <Head title="Bestsellers" note="Ranked by pieces ordered" href="/products" cta="See all products" />
        <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
          {products.map((p, i) => (
            <li key={p._id} className="flex items-end">
              <span aria-hidden="true" className="text-[96px] leading-[0.8] -mr-3 relative z-10 text-white" style={{ ...SERIF, WebkitTextStroke: '2px #C2185B' }}>{i + 1}</span>
              <div className="flex-1 min-w-0 bg-white p-2"><ProductCard product={toCardProduct(p)} /></div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* Podium: number one stands tallest in the middle on desktop */
export function TopSellers({ products }) {
  if (!products.length) return null;
  const place = ['md:order-2', 'md:order-1 md:mt-16', 'md:order-3 md:mt-28'];
  return (
    <section className="max-w-4xl mx-auto px-4 py-16">
      <Head title="Top sellers this month" note="Most ordered in the last 30 days" />
      <div className="grid grid-cols-2 md:grid-cols-3 gap-5 items-start">
        {products.slice(0, 3).map((p, i) => (
          <div key={p._id} className={`${place[i]} ${i === 0 ? 'col-span-2 md:col-span-1' : ''}`}>
            <ProductCard product={toCardProduct(p)} />
            <p className={`mt-2 py-3 text-center font-bold ${i === 0 ? 'bg-[#C2185B] text-white' : 'bg-[#F8C8DC] text-[#3D0A24]'}`}>No. {i + 1}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Offers({ products }) {
  if (!products?.length) return null;
  return (
    <section className="max-w-6xl mx-auto px-4 py-12">
      <div className="border-2 border-dashed border-[#C2185B] rounded-3xl p-4 sm:p-8">
        <Head title="Offers on now" href="/discounts" cta="View all offers" />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {products.map((p) => <ProductCard key={p._id} product={toCardProduct(p, { discount: true })} />)}
        </div>
      </div>
    </section>
  );
}

/* Bento: the first combo gets a large tile */
export function Combos({ combos }) {
  if (!combos?.length) return null;
  return (
    <section className="bg-[#3D0A24] py-16">
      <div className="max-w-6xl mx-auto px-4">
        <Head light title="Combo offers" note="Buy together, save together" href="/combo" cta="View all combos" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {combos.map((c, i) => {
            const pack = c.type === 'color-pack';
            const low = pack && c.packOptions?.length ? c.packOptions.reduce((a, b) => (b.price < a.price ? b : a)) : null;
            const price = pack ? low?.price ?? 0 : c.comboPrice;
            const was = pack ? low?.originalPrice ?? 0 : c.originalPrice;
            const cover = c.images?.[0] || c.image;
            return (
              <Link key={c._id} href={`/combo/${c.slug}`} className={`group relative overflow-hidden rounded-2xl bg-[#F8C8DC] ${i === 0 ? 'col-span-2 row-span-2 aspect-square' : 'aspect-[4/5] md:aspect-square'}`}>
                {cover && <img src={cover} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />}
                <div className="absolute inset-x-2 bottom-2 rounded-xl bg-white p-2 sm:p-3 text-[#111]">
                  <p className="text-xs sm:text-sm font-bold line-clamp-1">{c.name}</p>
                  <p className="text-xs sm:text-sm">
                    <b className="text-[#C2185B]">{pack && 'From '}{formatINR(price)}</b>
                    {was > price && <s className="ml-2 text-[#6B5A62]">{formatINR(was)}</s>}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}