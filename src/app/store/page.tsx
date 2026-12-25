"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2, Minus, Plus, ShoppingBag, Sparkles, X } from "lucide-react";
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
  const filtered =
    category === "All"
      ? STORE_PRODUCTS
      : STORE_PRODUCTS.filter((p) => p.category === category);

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
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between rounded-3xl bg-gradient-to-r from-[#26070d] via-[#4a1017] to-[#641923] p-8 text-white shadow-lg">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[#e8b84f]">
            <Sparkles className="h-3.5 w-3.5" /> Energized Sacred Essentials
          </span>
          <h1 className="mt-1 font-[var(--font-inria)] text-3xl font-bold sm:text-4xl">
            Siddha Store
          </h1>
          <p className="mt-1 text-sm text-[#f8e8cf]">
            Consecrated Rudraksha, Yantras, temple Prasad boxes &amp; Vedic samagri
            — orders backed directly by Supabase.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setDrawerTab("cart");
            setDrawerOpen(true);
          }}
          className="inline-flex items-center gap-2 self-start sm:self-center rounded-full bg-gradient-to-r from-[#e8b84f] to-[#b77a28] px-6 py-3 text-sm font-semibold text-[#26070d] shadow-md"
        >
          <ShoppingBag className="h-4 w-4" />
          Cart ({cartCount})
        </button>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {cats.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCategory(c)}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
              category === c
                ? "bg-[#641923] text-[#fff4df]"
                : "border border-[#e7c7a1] bg-[#fffaf1] text-[#4a171b] hover:bg-[#f8e8cf]"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((p, idx) => {
          const qty = cart[p.id] || 0;
          return (
            <div
              key={p.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-[#e7c7a1] bg-[#fffaf1] shadow-sm hover:border-[#b77a28] transition-all"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#f2eee8]">
                <SafeImage
                  fallbackSrc={pickFallbackImage(`${p.name} ${p.category}`, idx, "store")}
                  alt={p.name}
                  className="h-full w-full object-cover"
                />
                {p.badge && (
                  <span className="absolute right-3 top-3 rounded-full bg-[#641923] px-2.5 py-0.5 text-[10px] font-semibold text-[#e8b84f]">
                    {p.badge}
                  </span>
                )}
              </div>
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-start justify-between gap-2">
                  <span className="rounded-full bg-[#f8e8cf] px-3 py-1 text-[11px] font-semibold text-[#641923]">
                    {p.category}
                  </span>
                </div>
                <h2 className="mt-3 font-[var(--font-inria)] text-lg font-bold text-[#4a171b]">
                  {p.name}
                </h2>
                <p className="mt-2 flex-1 text-xs leading-relaxed text-[#795b54]">
                  {p.description}
                </p>
                <div className="mt-5 pt-4 border-t border-[#e7c7a1]/60 flex items-center justify-between">
                  <span className="text-lg font-bold text-[#641923]">
                    ₹{p.priceRupees.toLocaleString("en-IN")}
                  </span>
                  {qty === 0 ? (
                    <button
                      type="button"
                      onClick={() => add(p)}
                      className="rounded-full bg-[#641923] px-4 py-2 text-xs font-semibold text-[#fff4df] hover:bg-[#b77a28] hover:text-[#26070d] transition-colors"
                    >
                      + Add
                    </button>
                  ) : (
                    <div className="flex items-center gap-2 rounded-full border border-[#641923] bg-white px-2 py-1">
                      <button type="button" onClick={() => dec(p.id)} className="p-0.5">
                        <Minus className="h-3.5 w-3.5 text-[#641923]" />
                      </button>
                      <span className="text-xs font-bold text-[#4a171b] w-4 text-center">
                        {qty}
                      </span>
                      <button type="button" onClick={() => add(p)} className="p-0.5">
                        <Plus className="h-3.5 w-3.5 text-[#641923]" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {drawerOpen && (
        <div className="fixed inset-0 z-[70] flex justify-end bg-[#26070d]/60">
          <div className="flex h-full w-full max-w-md flex-col bg-[#fffaf1] shadow-2xl border-l border-[#e7c7a1]">
            <div className="flex items-center justify-between border-b border-[#e7c7a1] p-5">
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setDrawerTab("cart")}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold ${
                    drawerTab === "cart"
                      ? "bg-[#641923] text-[#fff4df]"
                      : "bg-[#f8e8cf] text-[#4a171b]"
                  }`}
                >
                  Cart ({cartCount})
                </button>
                <button
                  type="button"
                  onClick={() => setDrawerTab("orders")}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold ${
                    drawerTab === "orders"
                      ? "bg-[#641923] text-[#fff4df]"
                      : "bg-[#f8e8cf] text-[#4a171b]"
                  }`}
                >
                  Orders ({orders.length})
                </button>
              </div>
              <button type="button" onClick={() => setDrawerOpen(false)}>
                <X className="h-5 w-5 text-[#795b54]" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {drawerTab === "orders" ? (
                !user ? (
                  <div className="py-12 text-center space-y-3">
                    <p className="text-sm text-[#4a171b]">
                      Sign in to view your Siddha Store orders saved in Supabase.
                    </p>
                    <Link
                      href="/profile"
                      onClick={() => setDrawerOpen(false)}
                      className="inline-block rounded-full bg-[#641923] px-5 py-2 text-xs font-semibold text-[#fff4df]"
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
                      className="rounded-xl border border-[#e7c7a1] bg-white p-4 space-y-1.5"
                    >
                      <div className="flex justify-between text-xs font-bold text-[#641923]">
                        <span>{o.orderRef}</span>
                        <span className="rounded-full bg-[#f8e8cf] px-2 py-0.5 text-[10px]">
                          {o.status}
                        </span>
                      </div>
                      <p className="text-xs text-[#4a171b]">
                        {o.customerName} · {o.phone}
                      </p>
                      <p className="text-[11px] text-[#795b54]">{o.address}</p>
                      <div className="pt-2 border-t border-[#e7c7a1]/50 text-xs text-[#4a171b] space-y-0.5">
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
                      <p className="pt-1 text-right text-sm font-bold text-[#641923]">
                        Total: ₹{o.totalRupees.toLocaleString("en-IN")}
                      </p>
                    </div>
                  ))
                )
              ) : lastOrderRef ? (
                <div className="py-10 text-center space-y-3">
                  <CheckCircle2 className="mx-auto h-12 w-12 text-[#2D5A43]" />
                  <h4 className="font-[var(--font-inria)] text-2xl font-bold text-[#4a171b]">
                    Order Saved in Supabase
                  </h4>
                  <p className="text-sm font-semibold text-[#641923]">
                    Ref: {lastOrderRef}
                  </p>
                  <p className="text-xs text-[#795b54]">
                    Your order is stored securely under your account. Status will
                    update when Razorpay payment is wired.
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
                      className="flex items-center justify-between gap-3 rounded-xl border border-[#e7c7a1] bg-white p-3"
                    >
                      <div>
                        <p className="text-sm font-semibold text-[#4a171b]">
                          {product.name}
                        </p>
                        <p className="text-xs text-[#795b54]">
                          ₹{product.priceRupees} × {qty}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button type="button" onClick={() => dec(product.id)}>
                          <Minus className="h-4 w-4 text-[#641923]" />
                        </button>
                        <span className="text-sm font-semibold">{qty}</span>
                        <button type="button" onClick={() => add(product)}>
                          <Plus className="h-4 w-4 text-[#641923]" />
                        </button>
                      </div>
                    </div>
                  ))}
                  {!user ? (
                    <div className="rounded-xl border border-[#e7c7a1] bg-[#f8e8cf]/50 p-4 text-center space-y-2">
                      <p className="text-xs text-[#4a171b]">
                        Sign in to save your order in Supabase.
                      </p>
                      <Link
                        href="/profile"
                        onClick={() => setDrawerOpen(false)}
                        className="inline-block rounded-full bg-[#641923] px-5 py-2 text-xs font-semibold text-[#fff4df]"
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
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#641923]">
                        Delivery Details
                      </p>
                      <input
                        type="text"
                        required
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="Full Name"
                        className="w-full rounded-xl border border-[#e7c7a1] bg-white px-3 py-2 text-sm"
                      />
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Phone Number"
                        className="w-full rounded-xl border border-[#e7c7a1] bg-white px-3 py-2 text-sm"
                      />
                      <textarea
                        rows={2}
                        required
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        placeholder="Full Delivery Address & PIN code"
                        className="w-full rounded-xl border border-[#e7c7a1] bg-white px-3 py-2 text-sm"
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
              <div className="border-t border-[#e7c7a1] p-5 space-y-3">
                <div className="flex justify-between text-base font-bold text-[#4a171b]">
                  <span>Total</span>
                  <span>₹{cartTotal.toLocaleString("en-IN")}</span>
                </div>
                <button
                  type="submit"
                  form="store-order-form"
                  disabled={submitting}
                  className="w-full rounded-full bg-gradient-to-r from-[#641923] to-[#4a1017] py-3 text-sm font-semibold text-[#fff4df] disabled:opacity-60"
                >
                  {submitting ? "Saving Order..." : "Confirm Order in Supabase"}
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
