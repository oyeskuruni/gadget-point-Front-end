import { useState } from "react";
import { Link, useSearchParams } from "react-router";
import { useQuery } from "@tanstack/react-query";
import {
    FaSearch,
    FaBox,
    FaMapMarkerAlt,
    FaCheckCircle,
    FaRegCircle,
    FaTimesCircle,
} from "react-icons/fa";
import api from "../../api/axios";

const formatPrice = (n) => `৳${Number(n || 0).toLocaleString("en-BD")}`;

const formatDate = (d) =>
    d
        ? new Date(d).toLocaleString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
        })
        : "-";

const STEPS = [
    { key: "pending", title: "Order Placed", hint: "Tomar order peyechi" },
    { key: "confirmed", title: "Confirmed", hint: "Order confirm kora hoyeche" },
    { key: "processing", title: "Processing", hint: "Product packing hocche" },
    { key: "shipped", title: "Shipped", hint: "Delivery er jonno pathano hoyeche" },
    { key: "delivered", title: "Delivered", hint: "Product pouche gechhe" },
];

const OrderTrackingPage = () => {
    const [params, setParams] = useSearchParams();
    const orderNumber = params.get("order")?.trim() || "";
    const [input, setInput] = useState(orderNumber);

    const { data: order, isFetching, isError, error } = useQuery({
        queryKey: ["order-tracking", orderNumber],
        queryFn: async () =>
            (await api.get(`/api/orders/${encodeURIComponent(orderNumber)}`)).data.data,
        enabled: !!orderNumber,
        retry: false,
        // delivered/cancelled na hoya porjonto 30 sec por por nijei refresh hobe
        refetchInterval: (query) =>
            ["delivered", "cancelled"].includes(query.state.data?.status) ? false : 30000,
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        const v = input.trim().toUpperCase();
        if (v) setParams({ order: v });
    };

    // ---------- timeline hishab ----------
    const status = order?.status || "pending";
    const cancelled = status === "cancelled";
    const history = order?.statusHistory || [];
    const dateOf = (key) =>
        key === "pending" ? order?.createdAt : history.find((h) => h.status === key)?.at;
    const currentIdx = STEPS.findIndex((s) => s.key === status);

    const steps = STEPS.map((s, i) => ({
        ...s,
        done: cancelled ? Boolean(dateOf(s.key)) : i <= currentIdx,
        current: !cancelled && i === currentIdx,
        date: dateOf(s.key),
    }));
    if (cancelled) {
        // shudhu jei dhap gulo hoyechilo segulo + cancelled
        const reached = steps.filter((s) => s.done);
        steps.length = 0;
        steps.push(...reached, {
            key: "cancelled",
            title: "Cancelled",
            hint: "Ei order ti cancel kora hoyeche",
            done: true,
            current: true,
            date: dateOf("cancelled"),
            isCancel: true,
        });
    }

    return (
        <div className="mx-auto max-w-6xl px-4 py-10">
            <div className="mb-8 text-center">
                <h1 className="text-3xl font-bold">
                    <span className="text-orange-600">Track Your Order</span>
                </h1>
                <p className="mt-2 text-gray-500">Tomar order number dao</p>
            </div>

            {/* Search */}
            <form
                onSubmit={handleSubmit}
                className="mb-8 flex flex-col gap-3 rounded-xl border border-gray-200 p-5 md:flex-row"
            >
                <input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="ORD-XXXXXXXX-XXXXXX"
                    className="w-full flex-1 rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none transition focus:border-orange-600 focus:ring-2 focus:ring-orange-600/30"
                />
                <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-orange-600 px-6 py-2.5 font-medium text-white transition hover:bg-orange-700"
                >
                    <FaSearch /> Track Order
                </button>
            </form>

            {!orderNumber && (
                <p className="py-10 text-center text-gray-500">
                    Order number dile ekhane tracking dekhabe. Order number tomar{" "}
                    <Link to="/order-history" className="text-orange-600 hover:underline">
                        Order History
                    </Link>{" "}
                    e pabe.
                </p>
            )}

            {orderNumber && isFetching && !order && (
                <p className="py-10 text-center text-gray-500">Loading...</p>
            )}

            {orderNumber && isError && (
                <p className="rounded-md border border-red-500 bg-red-50 px-4 py-3 text-center text-sm text-red-600">
                    {error.response?.data?.message || "Order khuje pawa jayni"}
                </p>
            )}

            {order && (
                <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
                    {/* LEFT */}
                    <div className="space-y-6">
                        {/* Order details */}
                        <section className="rounded-xl border border-gray-200 p-6">
                            <div className="mb-5 flex items-center gap-3 border-b border-orange-600 pb-2">
                                <FaBox className="text-orange-600" size={20} />
                                <h2 className="text-lg font-semibold text-orange-600">Order Details</h2>
                            </div>

                            <div className="grid gap-4 text-sm sm:grid-cols-2">
                                <div>
                                    <p className="text-gray-500">Order Number</p>
                                    <p className="font-bold">{order.orderNumber}</p>
                                </div>
                                <div>
                                    <p className="text-gray-500">Current Status</p>
                                    <span
                                        className={`inline-block rounded-full border px-3 py-0.5 text-xs font-medium capitalize ${cancelled
                                            ? "border-red-500 bg-red-50 text-red-600"
                                            : status === "delivered"
                                                ? "border-green-600 bg-green-50 text-green-700"
                                                : "border-orange-600 bg-orange-50 text-orange-600"
                                            }`}
                                    >
                                        {status}
                                    </span>
                                </div>
                                <div>
                                    <p className="text-gray-500">Order Date</p>
                                    <p className="font-medium">{formatDate(order.createdAt)}</p>
                                </div>
                                <div>
                                    <p className="text-gray-500">Total Amount</p>
                                    <p className="font-bold text-orange-600">{formatPrice(order.total)}</p>
                                </div>
                                <div>
                                    <p className="text-gray-500">Payment</p>
                                    <p className="font-medium uppercase">
                                        {order.payment?.method}{" "}
                                        <span className="text-xs font-normal capitalize text-gray-500">
                                            ({order.payment?.status})
                                        </span>
                                    </p>
                                </div>
                            </div>
                        </section>

                        {/* Timeline */}
                        <section className="rounded-xl border border-gray-200 p-6">
                            <h2 className="mb-5 border-b border-orange-600 pb-2 text-lg font-semibold text-orange-600">
                                Tracking Progress
                            </h2>

                            <ol>
                                {steps.map((s, i) => {
                                    const last = i === steps.length - 1;
                                    const nextDone = steps[i + 1]?.done;
                                    return (
                                        <li key={s.key} className="relative flex gap-4 pb-8 last:pb-0">
                                            {!last && (
                                                <span
                                                    className={`absolute left-[11px] top-7 -bottom-1 w-0.5 ${nextDone ? "bg-orange-600" : "bg-gray-200"
                                                        }`}
                                                />
                                            )}

                                            <span className="z-10 mt-0.5 bg-white">
                                                {s.isCancel ? (
                                                    <FaTimesCircle className="text-red-500" size={24} />
                                                ) : s.done ? (
                                                    <FaCheckCircle className="text-orange-600" size={24} />
                                                ) : (
                                                    <FaRegCircle className="text-gray-300" size={24} />
                                                )}
                                            </span>

                                            <div>
                                                <p
                                                    className={`font-semibold ${s.isCancel
                                                        ? "text-red-600"
                                                        : s.current
                                                            ? "text-orange-600"
                                                            : s.done
                                                                ? ""
                                                                : "text-gray-400"
                                                        }`}
                                                >
                                                    {s.title}
                                                </p>
                                                <p className="text-xs text-gray-500">
                                                    {s.done ? formatDate(s.date) : s.hint}
                                                </p>
                                            </div>
                                        </li>
                                    );
                                })}
                            </ol>
                        </section>
                    </div>

                    {/* RIGHT */}
                    <aside className="space-y-6">
                        <section className="rounded-xl border border-gray-200 p-6">
                            <h2 className="mb-4 text-lg font-semibold text-orange-600">Delivery Address</h2>
                            <div className="flex gap-3 text-sm">
                                <FaMapMarkerAlt className="mt-1 shrink-0 text-orange-600" />
                                <div>
                                    <p className="font-semibold">{order.customer?.name}</p>
                                    <p className="text-gray-500">{order.customer?.phone}</p>
                                    <p className="text-gray-500">{order.shipping?.address}</p>
                                </div>
                            </div>
                        </section>

                        <section className="rounded-xl border border-orange-600 p-6">
                            <h2 className="mb-4 text-lg font-semibold text-orange-600">Order Summary</h2>

                            <ul className="max-h-60 space-y-3 overflow-y-auto pr-1">
                                {order.items?.map((i) => (
                                    <li key={i._id || i.product} className="flex gap-3">
                                        <img
                                            src={i.image}
                                            alt=""
                                            className="h-12 w-12 rounded-md border border-gray-200 bg-gray-50 object-contain"
                                        />
                                        <div className="min-w-0 flex-1 text-sm">
                                            <Link
                                                to={`/product/${i.product}`}
                                                className="line-clamp-2 font-medium hover:text-orange-600 hover:underline"
                                            >
                                                {i.name}
                                            </Link>
                                            <p className="text-xs text-gray-500">Qty: {i.qty}</p>
                                        </div>
                                        <p className="text-sm font-semibold">{formatPrice(i.price * i.qty)}</p>
                                    </li>
                                ))}
                            </ul>

                            <dl className="mt-4 space-y-2 border-t border-gray-200 pt-4 text-sm">
                                <div className="flex justify-between">
                                    <dt className="text-gray-600">Subtotal</dt>
                                    <dd>{formatPrice(order.subtotal)}</dd>
                                </div>
                                <div className="flex justify-between">
                                    <dt className="text-gray-600">Delivery charge</dt>
                                    <dd>{formatPrice(order.deliveryCharge)}</dd>
                                </div>
                                <div className="flex justify-between border-t border-gray-200 pt-3 text-base font-bold">
                                    <dt>Total</dt>
                                    <dd className="text-orange-600">{formatPrice(order.total)}</dd>
                                </div>
                            </dl>
                        </section>
                    </aside>
                </div>
            )}
        </div>
    );
};

export default OrderTrackingPage;