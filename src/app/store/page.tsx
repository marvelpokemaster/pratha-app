"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2, Minus, Plus, Search, ShoppingBag, X } from "lucide-react";
import { STORE_PRODUCTS, type StoreProduct } from "@/lib/panchang";
import {
  createStoreOrder,
  getMyStoreOrders,
  type StoreOrderRecord,
} from "@/lib/api";
import { useAuth } from "@/components/pratha/AuthContext";
import { pickFallbackImage } from "@/lib/images";
import { SafeImage } from "@/components/pratha/SafeImage";

function makeOrderRef(): string {
  return `PRT-ST-${Date.now().toString(36).toUpperCase()}`;
}

export default function StorePage() {
  const { user } = useAuth();
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [cart, setCart] = useState<Record<string, number>>({});
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerTab, setDrawerTab] = useState<"cart" | "orders">("cart");
  const [orders, setOrders] = useState<StoreOrderRecord[]>([]);
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [lastOrderRef, setLastOrderRef] = useState("");

  useEffect(() => {
    if (!user) return;
    getMyStoreOrders()
      .then((rows) => setOrders(rows))
      .catch(() => {
        // non-fatal
      });
  }, [user]);

  const cats = ["All", "Rudraksha", "Yantra", "Prasad", "Samagri"];
  const q = query.trim().toLowerCase();
  const filtered = STORE_PRODUCTS.filter((p) => {
    const catOk = category === "All" || p.category === category;
    const qOk =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q);
    return catOk && qOk;
  });

  const cartItems = STORE_PRODUCTS.filter((p) => (cart[p.id] || 0) > 0).map(
    (p) => ({ product: p, qty: cart[p.id] })
  );
  const cartCount = cartItems.reduce((sum, i) => sum + i.qty, 0);
  const cartTotal = cartItems.reduce(
    (sum, i) => sum + i.product.priceRupees * i.qty,
    0
  );

  function add(p: StoreProduct) {
    setCart((c) => ({ ...c, [p.id]: (c[p.id] || 0) + 1 }));
    setLastOrderRef("");
    setError("");
  }
  function dec(id: string) {
    setCart((c) => {
      const next = { ...c };
      if ((next[id] || 0) <= 1) delete next[id];
      else next[id] -= 1;
      return next;
    });
  }

  async function placeOrder(e: React.FormEvent) {
    e.preventDefault();
    if (cartItems.length === 0) return;
    setError("");
    setSubmitting(true);
    try {
      const created = await createStoreOrder({
        orderRef: makeOrderRef(),
        customerName: customerName.trim(),
        phone: phone.trim(),
        address: address.trim(),
        items: cartItems.map(({ product, qty }) => ({
          name: product.name,
          qty,
          priceRupees: product.priceRupees,
        })),
        totalRupees: cartTotal,
      });
      setOrders((prev) => [created, ...prev]);
      setLastOrderRef(created.orderRef);
      setCart({});
      setCustomerName("");
      setPhone("");
      setAddress("");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Could not place order. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-transparent pb-12">
      {/* Top Search Bar + Category Chips (Exact Utsav Siddha Store Layout) */}
      <div className="page-x pt-4 pb-2 space-y-3">
        <div className="flex items-center gap-2.5">
          <div className="relative flex-1">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search for Rudraksha, Yantra, Prasad"
              className="w-full h-11 rounded-full border border-[#e7c7a1] bg-white pl-4 pr-11 font-[var(--font-quicksand)] text-[14px] font-medium text-[#4a171b] placeholder:text-[#795b54]/75 shadow-[0_1px_4px_rgba(15,2,6,0.04)] focus:border-[#b77a28] focus:outline-none"
            />
            <Search className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#795b54]" />
          </div>

          <button
            type="button"
            onClick={() => {
              setDrawerTab("cart");
              setDrawerOpen(true);
            }}
            aria-label="Open cart"
            className="relative flex h-11 shrink-0 items-center justify-center gap-1.5 rounded-full border border-[#e7c7a1] bg-white px-4 font-[var(--font-poppins)] text-[13px] font-semibold text-[#4a171b] shadow-[0_1px_4px_rgba(15,2,6,0.04)] hover:border-[#b77a28] transition-colors"
          >
            <ShoppingBag className="h-4 w-4 text-[#641923]" />
            <span className="hidden sm:inline">Cart</span>
            <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-gradient-to-r from-[#f6cf6b] to-[#e0a838] px-1 text-[10px] font-bold text-[#26070d]">
              {cartCount}
            </span>
          </button>
        </div>

        {/* Horizontal scrollable category chips */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          {cats.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCategory(c)}
              className={`shrink-0 rounded-full px-4 py-1.5 font-[var(--font-poppins)] text-[12px] font-semibold transition-all ${
                category === c
                  ? "bg-gradient-to-r from-[#f6cf6b] to-[#e0a838] text-[#26070d] shadow-xs"
                  : "border border-[#e7c7a1] bg-white text-[#4a171b] hover:border-[#b77a28]"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Product Grid: 2 Columns on Mobile, 3 on Tablet, 4 on Desktop (Exact Utsav Store) */}
      <div className="page-x pt-2">
        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-[#e7c7a1] bg-white p-10 text-center font-[var(--font-quicksand)] text-[14px] text-[#795b54]">
            No products match your search.
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
            {filtered.map((p, idx) => {
              const qty = cart[p.id] || 0;
              return (
                <article
                  key={p.id}
                  className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-card-raised hover:shadow-card-raised-hover transition-shadow"
                >
                  {/* Square Product Image */}
                  <div className="relative aspect-square w-full overflow-hidden bg-[#e7c7a1]">
                    <SafeImage
                      fallbackSrc={pickFallbackImage(`${p.name} ${p.category}`, idx, "store")}
                      alt={p.name}
                      className="h-full w-full object-cover"
                    />
                    {p.badge && (
                      <span className="absolute left-2 top-2 rounded-full bg-[#3a281d]/85 px-2.5 py-0.5 font-[var(--font-poppins)] text-[9px] sm:text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur-xs">
                        {p.badge}
                      </span>
                    )}
                    <div
                      aria-hidden="true"
                      className="absolute right-2 bottom-2 flex items-center gap-1 rounded-full bg-black/25 px-1.5 py-1 backdrop-blur-xs"
                    >
                      <span className="h-1 w-2.5 rounded-full bg-white" />
                      <span className="h-1 w-1 rounded-full bg-white/60" />
                      <span className="h-1 w-1 rounded-full bg-white/60" />
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col p-2.5 sm:p-3.5">
                    <h2 className="line-clamp-2 font-[var(--font-poppins)] text-[13px] sm:text-[15px] leading-[18px] sm:leading-[21px] font-semibold text-[#4a171b]">
                      {p.name}
                    </h2>
                    <p className="mt-1 line-clamp-2 font-[var(--font-quicksand)] text-[11px] sm:text-[12px] leading-[15px] sm:leading-[17px] font-medium text-[#795b54]">
                      {p.description}
                    </p>

                    <div className="mt-auto pt-2.5">
                      <p className="mb-2.5 font-[var(--font-poppins)] text-[15px] sm:text-[16px] font-bold text-[#4a171b]">
                        ₹{p.priceRupees.toLocaleString("en-IN")}
                      </p>

                      {qty === 0 ? (
                        <button
                          type="button"
                          onClick={() => add(p)}
                          className="flex w-full items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-[#f6cf6b] to-[#e0a838] py-2 font-[var(--font-poppins)] text-[12px] sm:text-[13px] font-semibold text-[#26070d] hover:brightness-105 transition-all"
                        >
                          <ShoppingBag className="h-3.5 w-3.5" />
                          <span>Buy Now</span>
                        </button>
                      ) : (
                        <div className="flex w-full items-center justify-between rounded-full bg-gradient-to-r from-[#f6cf6b] to-[#e0a838] px-2.5 py-1.5 text-[#26070d]">
                          <button
                            type="button"
                            aria-label="Decrease quantity"
                            onClick={() => dec(p.id)}
                            className="flex h-6 w-6 items-center justify-center rounded-full bg-white/20 hover:bg-white/30"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="font-[var(--font-poppins)] text-[13px] font-bold">
                            {qty}
                          </span>
                          <button
                            type="button"
                            aria-label="Increase quantity"
                            onClick={() => add(p)}
                            className="flex h-6 w-6 items-center justify-center rounded-full bg-white/20 hover:bg-white/30"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Cart & Orders Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-[120] flex justify-end bg-black/50 backdrop-blur-[2px]">
          <div className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#e7c7a1] p-4">
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setDrawerTab("cart")}
                  className={`rounded-full px-4 py-1.5 font-[var(--font-poppins)] text-[12px] font-semibold ${
                    drawerTab === "cart"
                      ? "bg-gradient-to-r from-[#f6cf6b] to-[#e0a838] text-[#26070d]"
                      : "bg-[#f5e7d2] text-[#4a171b]"
                  }`}
                >
                  Cart ({cartCount})
                </button>
                <button
                  type="button"
                  onClick={() => setDrawerTab("orders")}
                  className={`rounded-full px-4 py-1.5 font-[var(--font-poppins)] text-[12px] font-semibold ${
                    drawerTab === "orders"
                      ? "bg-gradient-to-r from-[#f6cf6b] to-[#e0a838] text-[#26070d]"
                      : "bg-[#f5e7d2] text-[#4a171b]"
                  }`}
                >
                  Orders ({orders.length})
                </button>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="rounded-lg p-1.5 text-[#795b54] hover:bg-[#f5e7d2]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#fff8ed]">
              {drawerTab === "orders" ? (
                !user ? (
                  <div className="py-12 text-center space-y-3">
                    <p className="text-sm text-[#4a171b]">
                      Sign in to view your Siddha Store orders saved in Supabase.
                    </p>
                    <Link
                      href="/profile"
                      onClick={() => setDrawerOpen(false)}
                      className="inline-block rounded-full bg-gradient-to-r from-[#f6cf6b] to-[#e0a838] px-6 py-2.5 font-[var(--font-poppins)] text-xs font-semibold text-[#26070d]"
                    >
                      Sign In
                    </Link>
                  </div>
                ) : orders.length === 0 ? (
                  <p className="py-12 text-center text-sm text-[#795b54]">
                    No orders placed yet.
                  </p>
                ) : (
                  orders.map((o) => (
                    <div
                      key={o.id}
                      className="rounded-2xl border border-[#e7c7a1] bg-white p-4 space-y-1.5 shadow-2xs"
                    >
                      <div className="flex justify-between font-[var(--font-poppins)] text-xs font-bold text-[#641923]">
                        <span>{o.orderRef}</span>
                        <span className="rounded-full bg-[#fff4df] px-2.5 py-0.5 text-[10px]">
                          {o.status}
                        </span>
                      </div>
                      <p className="text-xs font-medium text-[#4a171b]">
                        {o.customerName} · {o.phone}
                      </p>
                      <p className="text-[11px] text-[#795b54]">{o.address}</p>
                      <div className="pt-2 border-t border-[#e7c7a1] text-xs text-[#4a171b] space-y-0.5">
                        {o.items.map((it) => (
                          <div key={it.name} className="flex justify-between">
                            <span>
                              {it.name} × {it.qty}
                            </span>
                            <span>
                              ₹{(it.priceRupees * it.qty).toLocaleString("en-IN")}
                            </span>
                          </div>
                        ))}
                      </div>
                      <p className="pt-1 text-right font-[var(--font-poppins)] text-sm font-bold text-[#4a171b]">
                        Total: ₹{o.totalRupees.toLocaleString("en-IN")}
                      </p>
                    </div>
                  ))
                )
              ) : lastOrderRef ? (
                <div className="py-10 text-center space-y-3">
                  <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
                  <h4 className="font-[var(--font-poppins)] text-xl font-bold text-[#4a171b]">
                    Order Saved
                  </h4>
                  <p className="text-sm font-semibold text-[#641923]">
                    Ref: {lastOrderRef}
                  </p>
                  <p className="text-xs text-[#795b54]">
                    Your order is stored securely under your account.
                  </p>
                </div>
              ) : cartItems.length === 0 ? (
                <p className="py-12 text-center text-sm text-[#795b54]">
                  Your cart is empty.
                </p>
              ) : (
                <>
                  {cartItems.map(({ product, qty }) => (
                    <div
                      key={product.id}
                      className="flex items-center justify-between gap-3 rounded-2xl border border-[#e7c7a1] bg-white p-3 shadow-2xs"
                    >
                      <div>
                        <p className="font-[var(--font-poppins)] text-[13px] font-semibold text-[#4a171b]">
                          {product.name}
                        </p>
                        <p className="text-xs text-[#795b54]">
                          ₹{product.priceRupees} × {qty}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 rounded-full bg-[#fff4df] px-2 py-1">
                        <button type="button" onClick={() => dec(product.id)}>
                          <Minus className="h-3.5 w-3.5 text-[#641923]" />
                        </button>
                        <span className="font-[var(--font-poppins)] text-xs font-bold text-[#4a171b]">
                          {qty}
                        </span>
                        <button type="button" onClick={() => add(product)}>
                          <Plus className="h-3.5 w-3.5 text-[#641923]" />
                        </button>
                      </div>
                    </div>
                  ))}
                  {!user ? (
                    <div className="rounded-2xl border border-[#e7c7a1] bg-white p-4 text-center space-y-2.5">
                      <p className="text-xs text-[#795b54]">
                        Sign in to save your order in Supabase.
                      </p>
                      <Link
                        href="/profile"
                        onClick={() => setDrawerOpen(false)}
                        className="inline-block rounded-full bg-gradient-to-r from-[#f6cf6b] to-[#e0a838] px-6 py-2 font-[var(--font-poppins)] text-xs font-semibold text-[#26070d]"
                      >
                        Sign In / Register
                      </Link>
                    </div>
                  ) : (
                    <form
                      id="store-order-form"
                      onSubmit={placeOrder}
                      className="pt-3 space-y-3 border-t border-[#e7c7a1]"
                    >
                      <p className="font-[var(--font-poppins)] text-[11px] font-semibold uppercase tracking-wider text-[#795b54]">
                        Delivery Details
                      </p>
                      <input
                        type="text"
                        required
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="Full Name"
                        className="w-full rounded-xl border border-[#e7c7a1] bg-white px-3.5 py-2.5 text-sm text-[#4a171b] focus:border-[#b77a28] focus:outline-none"
                      />
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Phone Number"
                        className="w-full rounded-xl border border-[#e7c7a1] bg-white px-3.5 py-2.5 text-sm text-[#4a171b] focus:border-[#b77a28] focus:outline-none"
                      />
                      <textarea
                        rows={2}
                        required
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        placeholder="Full Delivery Address & PIN code"
                        className="w-full rounded-xl border border-[#e7c7a1] bg-white px-3.5 py-2.5 text-sm text-[#4a171b] focus:border-[#b77a28] focus:outline-none"
                      />
                      {error && (
                        <p className="rounded-xl bg-red-50 border border-red-200 px-3 py-2 text-xs text-red-700">
                          {error}
                        </p>
                      )}
                    </form>
                  )}
                </>
              )}
            </div>
            {drawerTab === "cart" && cartItems.length > 0 && !lastOrderRef && user && (
              <div className="border-t border-[#e7c7a1] bg-white p-4 space-y-3">
                <div className="flex justify-between font-[var(--font-poppins)] text-base font-bold text-[#4a171b]">
                  <span>Total</span>
                  <span>₹{cartTotal.toLocaleString("en-IN")}</span>
                </div>
                <button
                  type="submit"
                  form="store-order-form"
                  disabled={submitting}
                  className="w-full rounded-full bg-gradient-to-r from-[#f6cf6b] to-[#e0a838] py-3 font-[var(--font-poppins)] text-sm font-semibold text-[#26070d] disabled:opacity-60"
                >
                  {submitting ? "Saving Order..." : "Confirm Order"}
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
