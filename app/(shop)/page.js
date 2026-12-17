import { dbConnect } from '@/lib/mongodb';
import Banner from '@/models/Banner';
import Product from '@/models/Product';
import Review from '@/models/Review';
import Combo from '@/models/Combo';
import Category from '@/models/Category';
import Settings from '@/models/Settings';
import Reel from '@/models/Reel';
import Link from 'next/link';
import BannerCarousel from '@/components/BannerCarousel';
import ReviewSection from '@/components/ReviewSection';
import LiveSection from '@/components/LiveSection';
import ReelsSection from '@/components/ReelsSection';
import { Categories, NewArrivals, Bestsellers, TopSellers, Offers, Combos } from '@/components/home/Sections';
import { liveDiscountQuery } from '@/lib/discount';

export const revalidate = 600;

const newest = (filter, limit) =>
  Product.find({ isActive: true, ...filter }).sort({ createdAt: -1 }).limit(limit).lean();

// Same rule as /api/products?flag=newarrival: last 30 days, else 90, else any
async function newArrivals(limit) {
  for (const days of [30, 90]) {
    const cutoff = new Date(Date.now() - days * 24 * 60 * 60 * 1000);
    const found = await newest({ createdAt: { $gte: cutoff } }, limit);
    if (found.length) return found;
  }
  return newest({}, limit);
}

const mostSold = (filter, limit) =>
  Product.find({ isActive: true, ...filter }).sort({ soldCount: -1, createdAt: -1 }).limit(limit).lean();

// Admin-ticked bestsellers; if none are ticked, products with the most sales
async function bestsellers(limit) {
  const ticked = await mostSold({ isBestSeller: true }, limit);
  return ticked.length ? ticked : mostSold({ soldCount: { $gt: 0 } }, limit);
}

async function getData() {
  await dbConnect();
  const data = await Promise.all([
    Banner.find({ isActive: true }).sort({ sortOrder: 1 }).lean(),
    newArrivals(8),
    bestsellers(4),
    mostSold({ isTopSeller: true }, 3),
    Product.find({ isActive: true, ...liveDiscountQuery() }).sort({ createdAt: -1 }).limit(4).lean(),
    Review.find({ isApproved: true, isFeatured: true }).populate('product', 'name').limit(10).lean(),
    Combo.find({ isActive: true }).limit(5).lean(),
    Category.find({ isActive: true, parent: null }).sort({ sortOrder: 1, name: 1 }).limit(24).lean(),
    Reel.find({ isActive: true }).sort({ createdAt: -1 }).populate('product', 'name slug').limit(10).lean(),
    Settings.findOne({ key: 'global' }).select('liveStreams').lean(),
  ]);
  return JSON.parse(JSON.stringify(data));
}

export default async function HomePage() {
  const [banners, arrivals, best, top, offers, reviews, combos, categories, reels, settings] = await getData();

  return (
    <div className="overflow-x-hidden bg-[#FFF7FA]">
      {/* <h1 className="sr-only">The Tirupur Clothing Hub</h1> */}
      <BannerCarousel banners={banners} />
      {/* <LiveSection streams={settings?.liveStreams || null} /> */}
      <Categories items={categories} />
      <NewArrivals products={arrivals} />
      <Bestsellers products={best} />
      <TopSellers products={top} />
      {/* <Offers products={offers} />
      <Combos combos={combos} />
      <ReviewSection reviews={reviews} />
      <ReelsSection reels={reels} /> */}

      <div className="px-4 py-16 text-center">
        <Link
          href="/products"
          className="inline-block rounded-full bg-[#C2185B] px-10 py-4 text-sm font-bold text-white transition-colors hover:bg-[#3D0A24]"
        >
          Explore all collections
        </Link>
      </div>
    </div>
  );
}