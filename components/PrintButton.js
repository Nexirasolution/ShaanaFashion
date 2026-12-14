'use client';

// Shaana Designer Boutique palette: #FF4F9A #0B0508 #FFFFFF #FFF0F6 #F7A8C8
const PINK = '#FF4F9A'; // buttons
const INK = '#0B0508';  // near-black text on pink

export default function PrintButton({ label = 'Print / Save as PDF' }) {
  return (
    <div className="text-center mt-6 print:hidden">
      <button
        onClick={() => window.print()}
        className="rounded-full px-7 py-2.5 text-sm font-semibold tracking-wide transition hover:brightness-95"
        style={{ background: PINK, color: INK }}
      >
        {label}
      </button>
    </div>
  );
}