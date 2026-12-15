'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Package, Phone, Truck } from 'lucide-react';
import { formatINR } from '@/lib/utils';

// Shaana Designer Boutique palette: #FF4F9A #C2185B #0B0508 #FFFFFF #FFF0F6 #F7A8C8
const INK = '#0B0508';          // primary text
const INK_SOFT = '#6B5A62';     // secondary text
const PINK = '#FF4F9A';         // accent: icons, buttons
const PINK_LIGHT = '#FFE3EE';   // accent background
const PINK_WASH = '#FFF0F6';    // image placeholders
const CHIP_WASH = '#FFD9E8';    // pale pink tint (status chips)
const NEUTRAL_WASH = '#F5EEF1'; // neutral status chip background
const LINE = '#F7A8C8';         // borders
const PAPER = '#FFFFFF';        // page background
const DEEP_PINK = '#C2185B';    // prices, success, links
const RUST = '#B0503A';         // errors / cancelled (kept for clear warning color)
const CHIP_DARK = '#9C1250';    // darker pink for readable text on light tints
const FONT_SERIF = "Georgia, 'Times New Roman', serif";

const STATUS_STYLES = {
  placed:    { color: INK_SOFT,  background: NEUTRAL_WASH },
  confirmed: { color: CHIP_DARK, background: CHIP_WASH },
  packed:    { color: CHIP_DARK, background: CHIP_WASH },
  shipped:   { color: INK,       background: PINK_LIGHT },
  delivered: { color: DEEP_PINK, background: '#FCD0E2' },
  cancelled: { color: RUST,      background: '#FBEAE6' },
  returned:  { color: INK_SOFT,  background: NEUTRAL_WASH },
};

export default function OrdersPage() {
  const [phone, setPhone] = useState('');
  const [orders, setOrders] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleLookup(e) {
    e.preventDefault();
    const cleaned = phone.replace(/\D/g, '').slice(-10);
    if (cleaned.length !== 10) {
      setError('Enter a valid 10-digit phone number');
      return;
    }
    setError('');
    setLoading(true);
    setOrders(null);
    try {
      const res = await fetch('/api/orders/by-phone', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone: cleaned })
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Something went wrong');
        return;
      }
      setOrders(data.orders || []);
    } catch {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-xl mx-auto px-5 py-10 sm:py-14 min-h-[60vh]" style={{ background: PAPER }}>
      <h1 className="text-[24px] sm:text-[28px] mb-1.5" style={{ fontFamily: FONT_SERIF, color: INK }}>
        My Orders
      </h1>
      <p className="text-sm mb-7" style={{ color: INK_SOFT }}>
        Enter the phone number you used at checkout to view your orders.
      </p>

      <form onSubmit={handleLookup} className="flex gap-2 mb-2">
        <div className="flex-1 relative">
          <Phone size={14} strokeWidth={1.5} className="absolute left-3.5 top-1/2 -translate-y-1/2" style={{ color: INK_SOFT }} />
          <input
            type="tel"
            inputMode="numeric"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="10-digit phone number"
            maxLength={10}
            className="w-full pl-9 pr-3.5 py-2.5 text-sm outline-none"
            style={{ border: `1px solid ${LINE}`, borderRadius: '3px', color: INK, background: PAPER }}
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="text-sm font-semibold px-5 py-2.5 shrink-0 transition-opacity active:opacity-80 disabled:opacity-50"
          style={{ background: PINK, color: INK, borderRadius: '3px' }}
        >
          {loading ? 'Searching…' : 'Find Orders'}
        </button>
      </form>

      {error && <p className="text-sm mb-4" style={{ color: RUST }}>{error}</p>}

      {orders !== null && orders.length === 0 && !error && (
        <div className="text-center py-16">
          <Package size={26} strokeWidth={1.5} className="mx-auto mb-3" style={{ color: PINK, opacity: 0.6 }} />
          <p className="text-sm" style={{ color: INK_SOFT }}>No orders found for this number</p>
        </div>
      )}

      <div className="space-y-4 mt-6">
        {orders?.map((o) => {
          const statusStyle = STATUS_STYLES[o.status] || { color: INK_SOFT, background: NEUTRAL_WASH };
          return (
            <div key={o._id} className="p-4" style={{ border: `1px solid ${LINE}`, borderRadius: '4px' }}>
              <div className="flex items-center justify-between mb-3.5">
                <span className="text-xs" style={{ color: INK_SOFT }}>#{o.orderNumber}</span>
                <span
                  className="text-[10.5px] font-medium px-2.5 py-1 capitalize"
                  style={{ ...statusStyle, borderRadius: '3px' }}
                >
                  {o.status}
                </span>
              </div>

              <div className="space-y-3 mb-3.5">
                {o.items.map((it, i) => {
                  const variantLabel = [it.sleeveType, it.zipType, it.pantOption?.name, it.shawlOption?.name]
                    .filter(Boolean)
                    .join(' · ');

                  return (
                    <div key={i} className="flex items-center gap-2.5">
                      <div className="w-11 h-11 overflow-hidden shrink-0 relative" style={{ background: PINK_WASH, borderRadius: '3px' }}>
                        {it.image && <Image src={it.image} alt={it.name} fill className="object-cover" />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm truncate" style={{ color: INK }}>{it.name}</p>
                        <p className="text-xs" style={{ color: INK_SOFT }}>
                          Qty {it.qty}{variantLabel ? ` · ${variantLabel}` : ''}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="flex items-center justify-between text-sm pt-3.5" style={{ borderTop: `1px solid ${LINE}` }}>
                <span style={{ color: INK_SOFT }}>
                  {o.items.length} item{o.items.length > 1 ? 's' : ''}
                </span>
                <span className="font-semibold" style={{ color: DEEP_PINK }}>{formatINR(o.total)}</span>
              </div>

              {o.courier?.trackingId && (
                <div className="flex items-center gap-1.5 text-[11px] mt-2" style={{ color: INK_SOFT }}>
                  <Truck size={11} strokeWidth={1.5} style={{ color: PINK }} />
                  {o.courier.partner} · {o.courier.trackingId}
                </div>
              )}

              <p className="text-[11px] mt-1.5" style={{ color: INK_SOFT, opacity: 0.8 }}>
                {new Date(o.createdAt).toLocaleDateString('en-IN', {
                  day: 'numeric',
                  month: 'short',
                  year: 'numeric'
                })}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}