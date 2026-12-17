import { dbConnect } from '@/lib/mongodb';
import Banner from '@/models/Banner';
import Product from '@/models/Product';
import Review from '@/models/Review';
import Combo from '@/models/Combo';
import Category from '@/models/Category';
import Settings from '@/models/Settings';
import Reel from '@/models/Reel';
import Order from '@/models/Order'; // assumed: { items: [{ product, quantity }], status, createdAt }
import BannerCarousel from '@/components/BannerCarousel';
import ReviewSection from '@/components/ReviewSection';
import LiveSection from '@/components/LiveSection';
import ReelsSection from '@/components/ReelsSection';
import { Categories, NewArrivals, Bestsellers, TopSellers, Offers, Combos } from '@/components/home/Sections';
import { liveDiscountQuery } from '@/lib/discount';

export const revalidate = 600;

// Products ordered most, optionally only since a given date
async function mostOrdered(limit, since) {
  const match = { status: { $nin: ['cancelled', 'Cancelled', 'returned', 'Returned'] } };
  if (since) match.createdAt = { $gte: since };
  const ranked = await Order.aggregate([
    { $match: match },
    { $unwind: '$items' },
    { $match: { 'items.product': { $ne: null } } },
    { $group: { _id: '$items.product', sold: { $sum: '$items.quantity' } } },
    { $sort: { sold: -1, _id: 1 } },
    { $limit: 40 },
  ]);
  const found = await Product.find({ _id: { $in: ranked.map((r) => r._id) }, isActive: true, isActiveSeller: true }).lean();
  const byId = new Map(found.map((p) => [String(p._id), p]));
  return ranked.map((r) => byId.get(String(r._id))).filter(Boolean).slice(0, limit);
}

async function getData() {
  await dbConnect();
  const monthAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
  const data = await Promise.all([
    Banner.find({ isActive: true }).sort({ sortOrder: 1 }).lean(),
    Product.find({ isActive: true, isActiveSeller: true }).sort({ createdAt: -1 }).limit(8).lean(),
    mostOrdered(4),
    mostOrdered(3, monthAgo),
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
    </div>
  );
}