export const dynamic = 'force-dynamic';
import { dbConnect } from '@/lib/mongodb';
import Order from '@/models/Order';
import Settings from '@/models/Settings';
import { formatINR } from '@/lib/utils';
import PrintButton from '@/components/PrintButton';

// Shaana Designer Boutique palette: #FF4F9A #C2185B #0B0508 #FFFFFF #FFF0F6 #F7A8C8
const INK = '#0B0508';        // primary text
const INK_SOFT = '#6B5A62';   // secondary text
const WASH = '#FFF0F6';       // accent background
const LINE = '#F7A8C8';       // borders
const PAPER = '#FFFFFF';      // page background
const DEEP_PINK = '#C2185B';  // labels, COD highlight
const FONT_SERIF = "Georgia, 'Times New Roman', serif";

export default async function CourierBillPage({ params }) {
  const { orderId } = await params;
  await dbConnect();
  const order = await Order.findById(orderId).lean();
  const settings = await Settings.findOne({ key: 'global' }).lean();

  if (!order) {
    return (
      <div className="p-10 text-center text-sm" style={{ color: INK_SOFT }}>
        Shipping label not found.
      </div>
    );
  }

  return (
    <div
      className="max-w-md mx-auto p-7 m-6"
      style={{ background: PAPER, border: `1px solid ${LINE}`, borderRadius: '4px', color: INK }}
    >
      <div
        className="flex justify-between items-center pb-4 mb-4"
        style={{ borderBottom: `1px dashed ${LINE}` }}
      >
        <h1 className="text-lg tracking-tight" style={{ fontFamily: FONT_SERIF, color: INK }}>
          Shipping Label
        </h1>
        <span
          className="text-[11px] font-mono px-2.5 py-1"
          style={{ background: WASH, color: DEEP_PINK, borderRadius: '2px' }}
        >
          {order.orderNumber}
        </span>
      </div>

      <p className="text-[11px] font-medium uppercase tracking-[0.18em] mb-1.5" style={{ color: DEEP_PINK }}>
        From
      </p>
      <p className="text-sm" style={{ color: INK }}>{settings?.storeName || 'Shaana Designer Boutique'}</p>
      <p className="text-sm" style={{ color: INK_SOFT }}>{settings?.address || 'Beach Road, Cuddalore - 607001'}</p>
      <p className="text-sm" style={{ color: INK_SOFT }}>{settings?.phone || '8438251806'}</p>

      <p className="text-[11px] font-medium uppercase tracking-[0.18em] mt-5 mb-1.5" style={{ color: DEEP_PINK }}>
        To
      </p>
      <p className="text-sm" style={{ color: INK }}>{order.customer?.name}</p>
      <p className="text-sm" style={{ color: INK_SOFT }}>{order.customer?.phone}</p>
      <p className="text-sm" style={{ color: INK_SOFT }}>
        {[order.shippingAddress?.line1, order.shippingAddress?.line2].filter(Boolean).join(', ')}
      </p>
      <p className="text-sm" style={{ color: INK_SOFT }}>
        {order.shippingAddress?.city}, {order.shippingAddress?.state} - {order.shippingAddress?.pincode}
      </p>
      {order.shippingAddress?.landmark && (
        <p className="text-sm mt-0.5" style={{ color: INK_SOFT }}>
          Landmark: {order.shippingAddress.landmark}
        </p>
      )}

      <div className="mt-5 pt-4 text-sm space-y-2" style={{ borderTop: `1px dashed ${LINE}` }}>
        <div className="flex justify-between">
          <span style={{ color: INK_SOFT }}>Items</span>
          <span style={{ color: INK }}>{order.items.length}</span>
        </div>
        <div className="flex justify-between">
          <span style={{ color: INK_SOFT }}>Payment</span>
          <span
            className={order.paymentMethod === 'cod' ? 'font-semibold' : ''}
            style={{ color: order.paymentMethod === 'cod' ? DEEP_PINK : INK }}
          >
            {order.paymentMethod === 'cod' ? `COD - ${formatINR(order.total)}` : 'Prepaid'}
          </span>
        </div>
        <div className="flex justify-between">
          <span style={{ color: INK_SOFT }}>Courier Partner</span>
          <span style={{ color: INK }}>{order.courier?.partner || '—'}</span>
        </div>
        <div className="flex justify-between">
          <span style={{ color: INK_SOFT }}>AWB / Tracking No.</span>
          <span className="font-mono" style={{ color: INK }}>{order.courier?.awbNumber || '—'}</span>
        </div>
      </div>

      <div className="mt-6">
        <PrintButton label="Print Label" />
      </div>
    </div>
  );
}