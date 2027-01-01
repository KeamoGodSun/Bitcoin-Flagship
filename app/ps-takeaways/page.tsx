'use client';

import { useMemo, useState } from 'react';

type MenuItem = {
  id: number;
  name: string;
  price: number | null; // null = Enquire / Market Price
  category: 'Kotas' | 'Extras & Combos' | 'Special Kotas & Combos';
};

const RECIPIENTS = [
  { name: 'Chuku', phone: '27846683645' },
  { name: 'Ntombana', phone: '27817989354' },
] as const;

const MENU_ITEMS: MenuItem[] = [
  // Kotas (0–16)
  { id: 0, name: 'French & Liver', price: 17.0, category: 'Kotas' },
  { id: 1, name: 'Russian, French & Cheese', price: 24.0, category: 'Kotas' },
  { id: 2, name: 'Russian & Cheese', price: 22.0, category: 'Kotas' },
  { id: 3, name: 'Russian & Special', price: 23.0, category: 'Kotas' },
  { id: 4, name: 'Russian & Vienna', price: 22.0, category: 'Kotas' },
  { id: 5, name: 'Russian, 2 Ondos & Liver', price: 22.0, category: 'Kotas' },
  { id: 6, name: 'Russian & Egg', price: 25.0, category: 'Kotas' },
  { id: 7, name: 'Ham & Cheese', price: 22.0, category: 'Kotas' },
  { id: 8, name: 'Burger & Cheese', price: 26.0, category: 'Kotas' },
  { id: 9, name: 'Cheese, Egg, French & 2 Ondos', price: 25.0, category: 'Kotas' },
  { id: 10, name: 'Russian, Special & Cheese', price: 26.0, category: 'Kotas' },
  { id: 11, name: 'French, Liver & Ondo', price: 20.0, category: 'Kotas' },
  { id: 12, name: 'Burger, Cheese, Bacon, Egg, Mayo & Lettuce', price: 34.0, category: 'Kotas' },
  { id: 13, name: 'Burger, Cheese, Bacon, Mayo & Lettuce', price: 33.0, category: 'Kotas' },
  { id: 14, name: 'Chicken Burger, Cheese, Bacon, Egg, Mayo & Lettuce', price: 37.0, category: 'Kotas' },
  { id: 15, name: 'Fried Cheese, Ham, Egg & 4 Ondos', price: 27.0, category: 'Kotas' },
  { id: 16, name: 'Chicken Burger, Cheese, Bacon, Mayo & Lettuce', price: 32.0, category: 'Kotas' },

  // Extras & Combos (17–31)
  { id: 17, name: 'Chips', price: null, category: 'Extras & Combos' },
  { id: 18, name: 'Egg', price: 5.0, category: 'Extras & Combos' },
  { id: 19, name: 'Ham', price: 6.0, category: 'Extras & Combos' },
  { id: 20, name: 'Beef Burger', price: 17.0, category: 'Extras & Combos' },
  { id: 21, name: 'Russian', price: 18.0, category: 'Extras & Combos' },
  { id: 22, name: 'Chicken Burger', price: 16.0, category: 'Extras & Combos' },
  { id: 23, name: 'Vienna', price: 5.0, category: 'Extras & Combos' },
  { id: 24, name: 'Special', price: 5.0, category: 'Extras & Combos' },
  { id: 25, name: 'French', price: 4.0, category: 'Extras & Combos' },
  { id: 26, name: '2 x Liver', price: 6.0, category: 'Extras & Combos' },
  { id: 27, name: '3 x Ondos', price: 4.0, category: 'Extras & Combos' },
  { id: 28, name: 'Cheese', price: 4.5, category: 'Extras & Combos' },
  { id: 29, name: 'Russian + Packet Chips', price: null, category: 'Extras & Combos' },
  { id: 30, name: '2 x Vienna + Packet Chips', price: null, category: 'Extras & Combos' },
  { id: 31, name: '2 x Special + Packet Chips', price: null, category: 'Extras & Combos' },

  // Special Kotas & Combos (34–50)
  { id: 34, name: 'Lettuce, Bacon, Egg, Cheese & Mayonnaise', price: 30.0, category: 'Special Kotas & Combos' },
  { id: 35, name: 'Lettuce, Egg, Cheese, Russian & Mayonnaise', price: 31.0, category: 'Special Kotas & Combos' },
  { id: 36, name: 'Lettuce, Russian & Mayonnaise', price: 21.0, category: 'Special Kotas & Combos' },
  { id: 37, name: 'Lettuce, 2 x Special, Egg & Mayonnaise', price: 24.0, category: 'Special Kotas & Combos' },
  { id: 38, name: 'Lettuce, 2 x Special, Cheese & Mayonnaise', price: 23.0, category: 'Special Kotas & Combos' },
  { id: 39, name: 'Lettuce, Vienna, Cheese & Mayo', price: 21.0, category: 'Special Kotas & Combos' },
  { id: 40, name: 'Lettuce, 2 x Vienna & Mayo', price: 20.0, category: 'Special Kotas & Combos' },
  { id: 41, name: 'Lettuce, Egg, Cheese & Mayo', price: 24.0, category: 'Special Kotas & Combos' },
  { id: 42, name: 'Lettuce, Ham, Cheese, Egg & Mayo', price: 30.0, category: 'Special Kotas & Combos' },
  { id: 43, name: 'Lettuce, French, Cheese, Egg & Mayo', price: 28.0, category: 'Special Kotas & Combos' },
  { id: 44, name: '2 x Special or 2 x Vienna', price: 20.0, category: 'Special Kotas & Combos' },
  { id: 45, name: '1 x Vienna & 1 x Special', price: 20.0, category: 'Special Kotas & Combos' },
  { id: 46, name: 'Egg & Cheese', price: 22.0, category: 'Special Kotas & Combos' },
  { id: 47, name: 'Russian, Egg & Cheese', price: 28.0, category: 'Special Kotas & Combos' },
  { id: 48, name: '2 x Vienna & Egg', price: 26.0, category: 'Special Kotas & Combos' },
  { id: 49, name: 'Ham, Cheese & Egg', price: 27.0, category: 'Special Kotas & Combos' },
  { id: 50, name: 'Chicken Burger & Cheese', price: 27.0, category: 'Special Kotas & Combos' },
];

const CATEGORIES: Array<MenuItem['category']> = ['Kotas', 'Extras & Combos', 'Special Kotas & Combos'];

function formatZar(amount: number): string {
  return `R ${amount.toFixed(2)}`;
}

export default function PSTakeawaysPage() {
  const [recipientIndex, setRecipientIndex] = useState(0);
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState<'All' | MenuItem['category']>('All');
  const [quantities, setQuantities] = useState<Record<number, number>>({});

  const recipient = RECIPIENTS[recipientIndex];

  const filteredItems = useMemo(() => {
    const q = search.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
      const matchesSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        String(item.id).includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [search, activeCategory]);

  const selectedItems = useMemo(
    () => MENU_ITEMS.filter((item) => (quantities[item.id] || 0) > 0),
    [quantities]
  );

  const subtotal = useMemo(
    () =>
      selectedItems.reduce((sum, item) => {
        const qty = quantities[item.id] || 0;
        return sum + (item.price !== null ? item.price * qty : 0);
      }, 0),
    [selectedItems, quantities]
  );

  const setQty = (id: number, next: number) => {
    setQuantities((prev) => {
      const clamped = Math.max(0, next);
      if (clamped === 0) {
        const { [id]: _, ...rest } = prev;
        return rest;
      }
      return { ...prev, [id]: clamped };
    });
  };

  const orderText = useMemo(() => {
    if (selectedItems.length === 0) {
      return 'Hi P.S. Takeaways, I would like to place an order.';
    }
    const lines = selectedItems.map((item) => {
      const qty = quantities[item.id] || 0;
      const priceLabel = item.price !== null ? formatZar(item.price * qty) : 'Enquire / Market Price';
      return `- #${item.id} ${item.name} x${qty} (${priceLabel})`;
    });
    const hasEnquire = selectedItems.some((item) => item.price === null);
    const totalLine = hasEnquire
      ? `Subtotal (priced items): ${formatZar(subtotal)} + enquire items`
      : `Total: ${formatZar(subtotal)}`;
    return [
      'Hi P.S. Takeaways, I would like to place an order:',
      '',
      ...lines,
      '',
      totalLine,
      '',
      `Please confirm availability and pickup/delivery details. Thank you.`,
    ].join('\n');
  }, [selectedItems, quantities, subtotal]);

  const cleanPhone = recipient.phone.replace(/\D/g, '');
  const whatsappHref = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(orderText)}`;

  return (
    <div
      className="bg-[#050505] text-[#FFF3E0]"
      style={{
        backgroundColor: '#050505',
        color: '#FFF3E0',
        ['--background' as string]: '0 0% 2%',
        ['--foreground' as string]: '36 100% 94%',
        ['--border' as string]: '45 100% 50%',
        ['--card' as string]: '0 0% 4%',
        ['--muted-foreground' as string]: '36 60% 80%',
        ['--accent' as string]: '24 89% 54%',
      }}
    >
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-[#FFC400]/35" style={{ borderColor: '#FFC400' }}>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(224,180,74,0.18),_transparent_55%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,_rgba(0,0,0,0.2),_transparent_35%,_rgba(0,0,0,0.55))]" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#F26522]">
            Randfontein · West Rand
          </p>
          <h1 className="mt-5 font-display text-4xl font-bold tracking-tight text-[#FFF3E0] sm:text-5xl lg:text-6xl" style={{ color: '#FFF3E0' }}>
            P.S. <span className="text-[#F26522]">Takeaways</span>
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#FFF3E0]/75 sm:text-lg">
            Fresh kotas, extras, and specials made to order. Build your order below and send it straight to us on WhatsApp.
          </p>
          <p className="mt-3 text-base font-bold uppercase tracking-[0.14em] sm:text-xl" style={{ color: '#F26522' }}>
            Pay via B.A.S.E. Get 250MB FREE Wi-Fi.
          </p>
          <p className="mt-2 text-xs text-[#FFF3E0]/75 sm:text-sm">
            Sats from any wallet • Voucher • PayShap
          </p>
          <div className="mt-8 flex flex-wrap gap-3 text-xs uppercase tracking-[0.18em] text-[#FFF3E0]/75">
            <span className="rounded-full border border-[#FFC400]/30 bg-[#F26522]/5 px-4 py-2 text-[#F26522]">Made to order</span>
            <span className="rounded-full border border-[#FFC400]/35 bg-[#0d0d0d]/80 px-4 py-2">Order via WhatsApp</span>
            <span className="rounded-full border border-[#FFC400]/35 bg-[#0d0d0d]/80 px-4 py-2">Local favourite</span>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <div className="grid gap-8 lg:grid-cols-[1fr_360px] lg:items-start">
          {/* Menu */}
          <div>
            <div className="flex flex-col gap-4 rounded-2xl border border-[#FFC400]/35 bg-[#0d0d0d]/80 p-4 backdrop-blur sm:flex-row sm:items-end sm:justify-between" style={{ borderColor: '#FFC400' }}>
              <div className="w-full sm:max-w-sm">
                <label htmlFor="menu-search" className="block text-xs font-semibold uppercase tracking-[0.18em] text-[#FFF3E0]/75">
                  Search menu
                </label>
                <input
                  id="menu-search"
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search by name or number..."
                  className="mt-2 w-full rounded-xl border border-[#FFC400]/35 bg-[#050505] px-4 py-3 text-sm text-[#FFF3E0] placeholder:text-[#FFF3E0]/70 outline-none transition focus:border-[#FFC400]/60 focus:ring-1 focus:ring-[#FFC400]/40"
                />
              </div>
              <div className="flex flex-wrap gap-2">
                {(['All', ...CATEGORIES] as const).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] transition ${
                      activeCategory === cat
                        ? 'border-[#FFC400] bg-[#F26522]/10 text-[#F26522]'
                        : 'border-[#FFC400]/35 bg-[#0a0a0a]/80 text-[#FFF3E0]/75 hover:border-[#FFC400]/40 hover:text-[#FFF3E0]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-8 space-y-10">
              {CATEGORIES.map((category) => {
                const items = filteredItems.filter((item) => item.category === category);
                if (items.length === 0) return null;
                return (
                  <div key={category}>
                    <div className="mb-4 flex items-end justify-between gap-4 border-b border-[#FFC400]/35 pb-3">
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F26522]">Menu</p>
                        <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-[#FFF3E0] sm:text-3xl" style={{ color: '#F26522' }}>
                          {category}
                        </h2>
                      </div>
                      <span className="text-xs text-[#FFF3E0]/75">{items.length} items</span>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      {items.map((item) => {
                        const qty = quantities[item.id] || 0;
                        return (
                          <div
                            key={item.id}
                            className={`group rounded-2xl border p-4 transition-all ${
                              qty > 0
                                ? 'border-[#FFC400]/50 bg-[#F26522]/[0.06] shadow-lg shadow-[#F26522]/10'
                                : 'border-[#FFC400]/35 bg-[#0d0d0d]/80 hover:border-[#FFC400]/30'
                            }`}
                          >
                            <div className="flex items-start justify-between gap-3">
                              <div className="min-w-0">
                                <div className="flex items-center gap-2">
                                  <span className="inline-flex h-7 min-w-[1.75rem] items-center justify-center rounded-md border border-[#FFC400]/30 bg-[#F26522]/10 px-1.5 text-[11px] font-bold text-[#F26522]">
                                    #{item.id}
                                  </span>
                                  <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#FFF3E0]/75">
                                    {category === 'Kotas' ? 'Kota' : category === 'Extras & Combos' ? 'Extra / Combo' : 'Special'}
                                  </span>
                                </div>
                                <h3 className="mt-3 text-base font-semibold leading-snug text-[#FFF3E0]">
                                  {item.name}
                                </h3>
                              </div>
                              <div className="shrink-0 text-right">
                                {item.price !== null ? (
                                  <p className="text-lg font-bold text-[#F26522]">{formatZar(item.price)}</p>
                                ) : (
                                  <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#F26522]/90">
                                    Enquire / Market Price
                                  </p>
                                )}
                              </div>
                            </div>

                            <div className="mt-4 flex items-center justify-between gap-3">
                              <p className="text-xs text-[#FFF3E0]/75">
                                {qty > 0
                                  ? item.price !== null
                                    ? `Line: ${formatZar(item.price * qty)}`
                                    : 'Added (price on enquiry)'
                                  : 'Add to order'}
                              </p>
                              <div className="flex items-center gap-2">
                                <button
                                  type="button"
                                  aria-label={`Decrease ${item.name}`}
                                  onClick={() => setQty(item.id, qty - 1)}
                                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#FFC400]/35 bg-[#050505] text-[#FFF3E0] transition hover:border-[#FFC400]/50 hover:text-[#F26522] disabled:opacity-40"
                                  disabled={qty === 0}
                                >
                                  −
                                </button>
                                <span className="min-w-[1.5rem] text-center text-sm font-semibold tabular-nums text-[#FFF3E0]">
                                  {qty}
                                </span>
                                <button
                                  type="button"
                                  aria-label={`Increase ${item.name}`}
                                  onClick={() => setQty(item.id, qty + 1)}
                                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#FFC400]/40 bg-[#F26522]/10 text-[#F26522] transition hover:bg-[#F26522] hover:text-[#050505]"
                                >
                                  +
                                </button>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}

              {filteredItems.length === 0 && (
                <div className="rounded-2xl border border-dashed border-[#FFC400]/35 bg-[#0d0d0d]/70 p-10 text-center">
                  <p className="text-lg font-semibold text-[#FFF3E0]">No menu items found</p>
                  <p className="mt-2 text-sm text-[#FFF3E0]/75">Try a different search or category filter.</p>
                </div>
              )}
            </div>
          </div>

          {/* Order panel */}
          <aside className="rounded-2xl border border-[#FFC400]/35 bg-[#0d0d0d]/90 p-5 shadow-xl shadow-black/20 backdrop-blur lg:sticky lg:top-24" style={{ borderColor: '#FFC400' }}>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F26522]">Your order</p>
            <h2 className="mt-2 font-display text-2xl font-bold text-[#FFF3E0]" style={{ color: '#F26522' }}>Order on WhatsApp</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#FFF3E0]/75">
              Choose who to message, build your order, then send it in one tap.
            </p>

            <div className="mt-6">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#FFF3E0]/75">Send order to</p>
              <div className="mt-3 grid grid-cols-2 gap-2">
                {RECIPIENTS.map((r, idx) => (
                  <button
                    key={r.name}
                    type="button"
                    onClick={() => setRecipientIndex(idx)}
                    className={`rounded-xl border px-3 py-3 text-sm font-semibold transition ${
                      recipientIndex === idx
                        ? 'border-[#FFC400] bg-[#F26522] text-[#050505]'
                        : 'border-[#FFC400]/35 bg-[#0a0a0a]/80 text-[#FFF3E0] hover:border-[#FFC400]/40'
                    }`}
                  >
                    {r.name}
                  </button>
                ))}
              </div>
              <p className="mt-2 text-xs text-[#FFF3E0]/75">
                Selected: <span className="font-medium text-[#FFF3E0]">{recipient.name}</span>
              </p>
            </div>

            <div className="mt-6 border-t border-[#FFC400]/35 pt-5">
              <div className="flex items-center justify-between gap-3">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#FFF3E0]/75">Items</p>
                <span className="text-xs text-[#FFF3E0]/75">
                  {selectedItems.reduce((n, i) => n + (quantities[i.id] || 0), 0)} selected
                </span>
              </div>

              {selectedItems.length === 0 ? (
                <p className="mt-4 rounded-xl border border-dashed border-[#FFC400]/35 bg-[#0a0a0a]/70 px-4 py-5 text-sm text-[#FFF3E0]/75">
                  No items selected yet. Use the <span className="text-[#F26522]">+</span> buttons to add items.
                </p>
              ) : (
                <ul className="mt-4 space-y-3">
                  {selectedItems.map((item) => {
                    const qty = quantities[item.id] || 0;
                    return (
                      <li key={item.id} className="flex items-start justify-between gap-3 text-sm">
                        <div className="min-w-0">
                          <p className="font-medium text-[#FFF3E0]">
                            <span className="text-[#F26522]">#{item.id}</span> {item.name}
                          </p>
                          <p className="text-xs text-[#FFF3E0]/75">
                            {qty} x {item.price !== null ? formatZar(item.price) : 'Enquire / Market Price'}
                          </p>
                        </div>
                        <div className="shrink-0 text-right font-medium text-[#FFF3E0]">
                          {item.price !== null ? formatZar(item.price * qty) : <span className="text-xs text-[#FFF3E0]/75">Enquire</span>}
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            <div className="mt-5 space-y-2 border-t border-[#FFC400]/35 pt-5">
              <div className="flex items-center justify-between text-sm">
                <span className="text-[#FFF3E0]/75">Subtotal (priced items)</span>
                <span className="font-semibold text-[#FFF3E0]">{formatZar(subtotal)}</span>
              </div>
              {selectedItems.some((i) => i.price === null) && (
                <p className="text-xs text-[#F26522]/90">
                  * Some selected items are “Enquire / Market Price” and are not included in the subtotal.
                </p>
              )}
            </div>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#F26522] px-5 py-3.5 text-sm font-semibold text-[#050505] transition hover:bg-[#ff7a3a] focus:outline-none focus:ring-2 focus:ring-[#FFC400]/50"
              style={{ backgroundColor: '#F26522', color: '#050505', borderColor: '#FFC400' }}
            >
              Order via WhatsApp ({recipient.name})
            </a>

            <p className="mt-3 text-center text-[11px] leading-relaxed text-[#FFF3E0]/75">
              You’ll review the message in WhatsApp before sending.
            </p>

            {selectedItems.length > 0 && (
              <button
                type="button"
                onClick={() => setQuantities({})}
                className="mt-4 w-full rounded-xl border border-[#FFC400]/35 bg-transparent px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#FFF3E0]/75 transition hover:border-[#FFC400]/40 hover:text-[#FFF3E0]"
              >
                Clear order
              </button>
            )}
          </aside>
        </div>
      </section>

      {/* Mobile sticky order bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#FFC400]/40 bg-[#050505]/95 p-3 backdrop-blur lg:hidden">
        <div className="mx-auto flex max-w-7xl items-center gap-3 px-1">
          <div className="min-w-0 flex-1">
            <p className="text-[11px] uppercase tracking-[0.14em] text-[#FFF3E0]/75">Subtotal</p>
            <p className="truncate text-sm font-semibold text-[#FFF3E0]">
              {formatZar(subtotal)}
              {selectedItems.some((i) => i.price === null) ? <span className="text-[#F26522]"> + enquire</span> : null}
            </p>
          </div>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center justify-center rounded-xl bg-[#F26522] px-4 py-3 text-sm font-semibold text-[#050505] transition hover:bg-[#ff7a3a]"
            style={{ backgroundColor: '#F26522', color: '#050505', borderColor: '#FFC400' }}
          >
            WhatsApp {recipient.name}
          </a>
        </div>
      </div>
      <div className="h-20 lg:hidden" aria-hidden="true" />
    </div>
  );
}
