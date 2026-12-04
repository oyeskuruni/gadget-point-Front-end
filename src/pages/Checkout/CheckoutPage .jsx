// src/pages/Checkout/Checkout.jsx
import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router";
import api from "../../api/axios";
import useAuth from "../../hooks/useAuth";
import { useCart } from "../../hooks/useCart";
import { useQueryClient } from "@tanstack/react-query";

// Server er cart item er shape jei hok (populated `product` object ba flat), duto-i handle kore.
// Tomar /api/cart asole ki return kore dekhe lagle ekhane adjust koro.
const normalizeItem = (i) => {
    const p = i.product && typeof i.product === "object" ? i.product : i;
    return {
        id: String(p._id ?? i.productId ?? i.product),
        name: p.name ?? i.name,
        price: Number(p.price ?? i.price),
        image: p.image ?? p.images?.[0] ?? i.image,
        qty: Number(i.quantity ?? i.qty),
    };
};

const formatPrice = (n) => `৳${Number(n).toLocaleString("en-BD")}`;

const DELIVERY = { dhaka: 60, outside: 120 };

// Merchant numbers shown to customer for bKash/Nagad "Send Money"
const MERCHANT = { bkash: "01XXXXXXXXX", nagad: "01XXXXXXXXX" };

const PAYMENTS = [
    { id: "cod", label: "Cash on Delivery", hint: "Product haate pele taka dibe" },
    { id: "bkash", label: "bKash", hint: "Send Money kore TrxID dao" },
    { id: "nagad", label: "Nagad", hint: "Send Money kore TrxID dao" },
];

const phoneRe = /^01[3-9]\d{8}$/;

const inputCls = (err) =>
    `w-full rounded-lg border px-3 py-2.5 text-sm outline-none transition focus:ring-2 focus:ring-orange-600/30 ${err ? "border-red-500" : "border-gray-300 focus:border-orange-600"
    }`;

export default function CheckoutPage() {
    const navigate = useNavigate();
    const queryClient = useQueryClient();
    const { user } = useAuth();
    const { data: cart, isPending } = useCart();
    const cartItems = useMemo(() => (cart?.items ?? []).map(normalizeItem), [cart]);

    const [form, setForm] = useState({
        name: "",
        phone: "",
        email: "",
        area: "dhaka",
        address: "",
        note: "",
        payment: "cod",
        senderNumber: "",
        trxId: "",
    });
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [serverError, setServerError] = useState("");

    const subtotal = useMemo(
        () => cartItems.reduce((s, i) => s + i.price * i.qty, 0),
        [cartItems]
    );
    const deliveryCharge = DELIVERY[form.area];
    const total = subtotal + deliveryCharge;

    const set = (key) => (e) => {
        setForm((f) => ({ ...f, [key]: e.target.value }));
        setErrors((er) => ({ ...er, [key]: undefined }));
    };

    const isMobilePay = form.payment !== "cod";

    const validate = () => {
        const e = {};
        if (form.name.trim().length < 3) e.name = "Purmo naam likho";
        if (!phoneRe.test(form.phone)) e.phone = "Valid BD number dao (01XXXXXXXXX)";
        if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) e.email = "Email thik na";
        if (form.address.trim().length < 10) e.address = "Details address likho";
        if (isMobilePay) {
            if (!phoneRe.test(form.senderNumber)) e.senderNumber = "Sender number thik na";
            if (form.trxId.trim().length < 6) e.trxId = "TrxID dao";
        }
        setErrors(e);
        return Object.keys(e).length === 0;
    };

    const handleSubmit = async (ev) => {
        ev.preventDefault();
        setServerError("");
        if (!cartItems.length) return setServerError("Tomar cart khali");
        if (!validate()) return;

        setLoading(true);
        try {
            // price client theke pathai na, server DB theke nibe
            // auth token (thakle) tomar axios interceptor ei pathabe, guest hole chhara jabe
            const res = await api.post("/api/orders", {
                items: cartItems.map((i) => ({ product: i.id, qty: i.qty })),
                customer: {
                    name: form.name.trim(),
                    phone: form.phone,
                    email: form.email.trim(),
                },
                shipping: {
                    area: form.area,
                    address: form.address.trim(),
                    note: form.note.trim(),
                },
                payment: {
                    method: form.payment,
                    senderNumber: isMobilePay ? form.senderNumber : undefined,
                    trxId: isMobilePay ? form.trxId.trim() : undefined,
                },
            });

            const { orderNumber } = res.data.data;
            queryClient.invalidateQueries({ queryKey: ["cart"] });
            queryClient.invalidateQueries({ queryKey: ["products"] });
            queryClient.invalidateQueries({ queryKey: ["product"] });
            queryClient.invalidateQueries({ queryKey: ["orders"] });
            queryClient.invalidateQueries({ queryKey: ["wishlist"] });

            navigate(`/order-success/${orderNumber}`, { replace: true });

        } catch (err) {
            setServerError(err.response?.data?.message || "Order korte problem hoyeche");
        } finally {
            setLoading(false);
        }
    };

    // Tomar cart sudhu logged-in user er jonno (useCart: enabled: !!user)
    if (!user) {
        return (
            <div className="mx-auto max-w-xl px-4 py-20 text-center">
                <h1 className="text-2xl font-semibold">Checkout korte login koro</h1>
                <Link
                    to="/login"
                    className="mt-6 inline-block rounded-lg bg-orange-600 px-6 py-2.5 font-medium text-white hover:bg-orange-700"
                >
                    Login
                </Link>
            </div>
        );
    }
    if (isPending) return <p className="py-20 text-center text-gray-500">Loading...</p>;

    if (!cartItems.length) {
        return (
            <div className="mx-auto max-w-xl px-4 py-20 text-center">
                <h1 className="text-2xl font-semibold">Tomar cart khali</h1>
                <button
                    onClick={() => navigate("/products")}
                    className="mt-6 rounded-lg border border-orange-600 px-6 py-2.5 text-orange-600 transition hover:bg-orange-600 hover:text-white"
                >
                    Shopping kori
                </button>
            </div>
        );
    }

    return (
        <div className="mx-auto max-w-6xl px-4 py-10">
            <h1 className="mb-8 text-3xl font-bold">
                <span className="text-orange-600">Checkout</span>
            </h1>

            <form
                onSubmit={handleSubmit}
                noValidate
                className="grid gap-8 lg:grid-cols-[1fr_380px]"
            >
                {/* LEFT */}
                <div className="space-y-8">
                    {/* Shipping */}
                    <section className="rounded-xl border border-gray-200 p-6">
                        <h2 className="mb-5 border-b border-orange-600 pb-2 text-lg font-semibold text-orange-600">
                            Delivery Information
                        </h2>

                        <div className="grid gap-4 sm:grid-cols-2">
                            <Field label="Purmo naam *" error={errors.name}>
                                <input className={inputCls(errors.name)} value={form.name} onChange={set("name")} placeholder="Tomar naam" />
                            </Field>
                            <Field label="Phone *" error={errors.phone}>
                                <input className={inputCls(errors.phone)} value={form.phone} onChange={set("phone")} placeholder="01XXXXXXXXX" inputMode="numeric" maxLength={11} />
                            </Field>
                            <Field label="Email (optional)" error={errors.email} full>
                                <input type="email" className={inputCls(errors.email)} value={form.email} onChange={set("email")} placeholder="you@example.com" />
                            </Field>
                        </div>

                        <div className="mt-5">
                            <p className="mb-2 text-sm font-medium">Delivery area *</p>
                            <div className="grid gap-3 sm:grid-cols-2">
                                {[
                                    { id: "dhaka", label: "Dhaka er bhitore", price: DELIVERY.dhaka },
                                    { id: "outside", label: "Dhaka er baire", price: DELIVERY.outside },
                                ].map((o) => (
                                    <label
                                        key={o.id}
                                        className={`flex cursor-pointer items-center justify-between rounded-lg border px-4 py-3 text-sm transition ${form.area === o.id
                                            ? "border-orange-600 bg-orange-50 text-orange-600"
                                            : "border-gray-300 hover:border-orange-600"
                                            }`}
                                    >
                                        <span className="flex items-center gap-2">
                                            <input type="radio" name="area" value={o.id} checked={form.area === o.id} onChange={set("area")} className="accent-orange-600" />
                                            {o.label}
                                        </span>
                                        <span className="font-semibold">{formatPrice(o.price)}</span>
                                    </label>
                                ))}
                            </div>
                        </div>

                        <div className="mt-5 space-y-4">
                            <Field label="Full address *" error={errors.address}>
                                <textarea rows={3} className={inputCls(errors.address)} value={form.address} onChange={set("address")} placeholder="Bari/Road, Thana, District" />
                            </Field>
                            <Field label="Order note (optional)">
                                <textarea rows={2} className={inputCls()} value={form.note} onChange={set("note")} placeholder="Kono special instruction thakle" />
                            </Field>
                        </div>
                    </section>

                    {/* Payment */}
                    <section className="rounded-xl border border-gray-200 p-6">
                        <h2 className="mb-5 border-b border-orange-600 pb-2 text-lg font-semibold text-orange-600">
                            Payment Method
                        </h2>

                        <div className="space-y-3">
                            {PAYMENTS.map((p) => (
                                <label
                                    key={p.id}
                                    className={`flex cursor-pointer items-center gap-3 rounded-lg border px-4 py-3 transition ${form.payment === p.id
                                        ? "border-orange-600 bg-orange-50"
                                        : "border-gray-300 hover:border-orange-600"
                                        }`}
                                >
                                    <input type="radio" name="payment" value={p.id} checked={form.payment === p.id} onChange={set("payment")} className="accent-orange-600" />
                                    <div>
                                        <p className={`text-sm font-medium ${form.payment === p.id ? "text-orange-600" : ""}`}>{p.label}</p>
                                        <p className="text-xs text-gray-500">{p.hint}</p>
                                    </div>
                                </label>
                            ))}
                        </div>

                        {isMobilePay && (
                            <div className="mt-5 rounded-lg border border-orange-600 bg-orange-50 p-4 text-sm">
                                <p>
                                    <span className="font-semibold text-orange-600">{formatPrice(total)}</span> ei number e{" "}
                                    <b>Send Money</b> koro:{" "}
                                    <span className="font-semibold text-orange-600">{MERCHANT[form.payment]}</span>
                                </p>
                                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                                    <Field label={`Tomar ${form.payment} number *`} error={errors.senderNumber}>
                                        <input className={inputCls(errors.senderNumber)} value={form.senderNumber} onChange={set("senderNumber")} placeholder="01XXXXXXXXX" maxLength={11} />
                                    </Field>
                                    <Field label="Transaction ID *" error={errors.trxId}>
                                        <input className={inputCls(errors.trxId)} value={form.trxId} onChange={set("trxId")} placeholder="8N7A6D5E4C" />
                                    </Field>
                                </div>
                            </div>
                        )}
                    </section>
                </div>

                {/* RIGHT: summary */}
                <aside className="h-fit rounded-xl border border-orange-600 p-6 lg:sticky lg:top-6">
                    <h2 className="mb-4 text-lg font-semibold text-orange-600">Order Summary</h2>

                    <ul className="max-h-72 space-y-4 overflow-y-auto pr-1">
                        {cartItems.map((i) => (
                            <li key={i.id} className="flex gap-3">
                                <img src={i.image} alt="" className="h-14 w-14 rounded-md border border-gray-200 bg-gray-50 object-contain" />
                                <div className="min-w-0 flex-1 text-sm">
                                    <p className="line-clamp-2 font-medium">{i.name}</p>
                                    <p className="text-gray-500">Qty: {i.qty}</p>
                                </div>
                                <p className="text-sm font-semibold">{formatPrice(i.price * i.qty)}</p>
                            </li>
                        ))}
                    </ul>

                    <dl className="mt-5 space-y-2 border-t border-gray-200 pt-4 text-sm">
                        <Row label="Subtotal" value={formatPrice(subtotal)} />
                        <Row label="Delivery charge" value={formatPrice(deliveryCharge)} />
                        <div className="flex justify-between border-t border-gray-200 pt-3 text-base font-bold">
                            <dt>Total</dt>
                            <dd className="text-orange-600">{formatPrice(total)}</dd>
                        </div>
                    </dl>

                    {serverError && (
                        <p className="mt-4 rounded-md border border-red-500 bg-red-50 px-3 py-2 text-sm text-red-600">
                            {serverError}
                        </p>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="mt-5 w-full rounded-lg bg-orange-600 py-3 font-semibold text-white transition hover:bg-orange-700 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        {loading ? "Order hocche..." : `Place Order • ${formatPrice(total)}`}
                    </button>
                    <p className="mt-3 text-center text-xs text-gray-500">
                        Order korle tumi amader terms e agree korcho
                    </p>
                </aside>
            </form>
        </div>
    );
}

function Field({ label, error, children, full }) {
    return (
        <div className={full ? "sm:col-span-2" : ""}>
            <label className="mb-1.5 block text-sm font-medium">{label}</label>
            {children}
            {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
        </div>
    );
}

function Row({ label, value }) {
    return (
        <div className="flex justify-between">
            <dt className="text-gray-600">{label}</dt>
            <dd>{value}</dd>
        </div>
    );
}