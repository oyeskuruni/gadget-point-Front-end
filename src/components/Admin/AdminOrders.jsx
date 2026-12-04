// src/pages/Admin/AdminOrders.jsx
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router";
import { Search, X } from "lucide-react";
import { useAdminOrders, useUpdateOrderStatus, useUpdatePaymentStatus } from "../../hooks/useAdmin";
import {
    PAYMENT_LABEL,
    PaymentBadge,
    STATUS_LABEL,
    StatusBadge,
    errorMessage,
    formatDate,
    formatPrice,
} from "../../components/Admin/adminUi";

const TABS = ["all", "pending", "confirmed", "shipped", "delivered", "cancelled"];

// Backend er NEXT er sathe mile thakte hobe
const NEXT = {
    pending: ["confirmed"],
    confirmed: ["shipped"],
    shipped: ["delivered"],
    delivered: [],
    cancelled: [],
};
const NEXT_LABEL = { confirmed: "Confirm order", shipped: "Mark as shipped", delivered: "Mark as delivered" };
const CAN_CANCEL = ["pending", "confirmed", "shipped"];

const selectCls = "rounded-md border border-gray-300 bg-white px-3 py-2 text-sm";

/* ---------------- Order details drawer ---------------- */
function OrderDrawer({ order, onClose, onChange }) {
    const statusMutation = useUpdateOrderStatus();
    const paymentMutation = useUpdatePaymentStatus();

    const busy = statusMutation.isPending || paymentMutation.isPending;
    const error = statusMutation.error || paymentMutation.error;
    const isMobilePay = order.payment.method !== "cod";
    const needsPayment = isMobilePay && order.payment.status !== "paid";

    useEffect(() => {
        const onKey = (e) => e.key === "Escape" && onClose();
        document.addEventListener("keydown", onKey);
        return () => document.removeEventListener("keydown", onKey);
    }, [onClose]);

    const changeStatus = (status) => {
        statusMutation.mutate({ id: order._id, status }, { onSuccess: (res) => onChange(res.data) });
    };

    const changePayment = (paymentStatus) => {
        paymentMutation.mutate({ id: order._id, paymentStatus }, { onSuccess: (res) => onChange(res.data) });
    };

    const handleCancel = () => {
        const paidNote = order.payment.status === "paid" ? "\n\nPayment already paid, refund tomake alada kore dite hobe." : "";
        if (window.confirm(`${order.orderNumber} cancel korbe? Stock ferot jabe.${paidNote}`)) changeStatus("cancelled");
    };

    return (
        <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label={`Order ${order.orderNumber}`}>
            <div className="absolute inset-0 bg-black/40" onClick={onClose} />

            <aside className="absolute right-0 top-0 flex h-full w-full max-w-lg flex-col bg-white shadow-xl">
                <div className="flex items-start justify-between gap-3 border-b border-gray-200 px-5 py-4">
                    <div>
                        <h2 className="text-lg font-semibold text-gray-900">{order.orderNumber}</h2>
                        <p className="text-sm text-gray-500">{formatDate(order.createdAt)}</p>
                    </div>
                    <button type="button" autoFocus onClick={onClose} aria-label="Close" className="rounded-lg p-2 hover:bg-gray-100">
                        <X size={18} />
                    </button>
                </div>

                <div className="flex-1 space-y-6 overflow-y-auto px-5 py-5 text-sm">
                    <div className="flex flex-wrap gap-2">
                        <StatusBadge status={order.status} />
                        <PaymentBadge status={order.payment.status} />
                    </div>

                    {/* Customer */}
                    <section>
                        <h3 className="mb-2 font-semibold text-gray-900">Customer</h3>
                        <p className="font-medium">{order.customer.name}</p>
                        <p>
                            <a href={`tel:${order.customer.phone}`} className="text-orange-600 hover:underline">{order.customer.phone}</a>
                        </p>
                        {order.customer.email && <p className="text-gray-600">{order.customer.email}</p>}
                        <p className="mt-2 text-gray-700">{order.shipping.address}</p>
                        <p className="text-gray-500">
                            {order.shipping.area === "dhaka" ? "Dhaka er bhitore" : "Dhaka er baire"}
                        </p>
                        {order.shipping.note && (
                            <p className="mt-2 rounded-md bg-amber-50 px-3 py-2 text-amber-900">Note: {order.shipping.note}</p>
                        )}
                    </section>

                    {/* Items */}
                    <section>
                        <h3 className="mb-2 font-semibold text-gray-900">Items</h3>
                        <ul className="divide-y divide-gray-100 rounded-lg border border-gray-200">
                            {order.items.map((i) => (
                                <li key={i.product} className="flex items-center gap-3 p-3">
                                    <img src={i.image} alt="" className="h-12 w-12 rounded border bg-gray-50 object-contain" />
                                    <div className="min-w-0 flex-1">
                                        <p className="line-clamp-2 font-medium text-gray-900">{i.name}</p>
                                        <p className="text-gray-500">{formatPrice(i.price)} × {i.qty}</p>
                                    </div>
                                    <p className="font-semibold">{formatPrice(i.price * i.qty)}</p>
                                </li>
                            ))}
                        </ul>
                        <dl className="mt-3 space-y-1">
                            <div className="flex justify-between"><dt className="text-gray-600">Subtotal</dt><dd>{formatPrice(order.subtotal)}</dd></div>
                            <div className="flex justify-between"><dt className="text-gray-600">Delivery</dt><dd>{formatPrice(order.deliveryCharge)}</dd></div>
                            <div className="flex justify-between border-t border-gray-100 pt-2 text-base font-bold">
                                <dt>Total</dt><dd className="text-orange-600">{formatPrice(order.total)}</dd>
                            </div>
                        </dl>
                    </section>

                    {/* Payment */}
                    <section>
                        <h3 className="mb-2 font-semibold text-gray-900">Payment</h3>
                        <dl className="space-y-1">
                            <div className="flex justify-between"><dt className="text-gray-600">Method</dt><dd>{PAYMENT_LABEL[order.payment.method]}</dd></div>
                            {isMobilePay && (
                                <>
                                    <div className="flex justify-between"><dt className="text-gray-600">Sender number</dt><dd>{order.payment.senderNumber}</dd></div>
                                    <div className="flex justify-between"><dt className="text-gray-600">TrxID</dt><dd className="font-mono font-medium">{order.payment.trxId}</dd></div>
                                </>
                            )}
                        </dl>

                        {order.status !== "cancelled" && (
                            <div className="mt-3 flex flex-wrap gap-2">
                                {order.payment.status !== "paid" && (
                                    <button
                                        type="button"
                                        disabled={busy}
                                        onClick={() => changePayment("paid")}
                                        className="rounded-md bg-green-600 px-3 py-1.5 text-white hover:bg-green-700 disabled:opacity-50"
                                    >
                                        Mark as paid
                                    </button>
                                )}
                                {isMobilePay && order.payment.status === "pending" && (
                                    <button
                                        type="button"
                                        disabled={busy}
                                        onClick={() => changePayment("failed")}
                                        className="rounded-md border border-red-300 px-3 py-1.5 text-red-600 hover:bg-red-50 disabled:opacity-50"
                                    >
                                        Mark as failed
                                    </button>
                                )}
                                {order.payment.status !== "pending" && !["shipped", "delivered"].includes(order.status) && (
                                    <button
                                        type="button"
                                        disabled={busy}
                                        onClick={() => changePayment("pending")}
                                        className="rounded-md border border-gray-300 px-3 py-1.5 hover:bg-gray-50 disabled:opacity-50"
                                    >
                                        Reset to pending
                                    </button>
                                )}
                            </div>
                        )}
                    </section>
                </div>

                {/* Status actions */}
                <div className="space-y-3 border-t border-gray-200 px-5 py-4">
                    {needsPayment && order.status === "pending" && (
                        <p className="rounded-md bg-amber-50 px-3 py-2 text-sm text-amber-900">
                            Taka {PAYMENT_LABEL[order.payment.method]} e ashche kina check kore age <b>Mark as paid</b> koro.
                        </p>
                    )}
                    {error && <p role="alert" className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">{errorMessage(error)}</p>}

                    <div className="flex flex-wrap gap-2">
                        {NEXT[order.status].map((s) => (
                            <button
                                key={s}
                                type="button"
                                disabled={busy || needsPayment}
                                onClick={() => changeStatus(s)}
                                className="rounded-md bg-orange-600 px-4 py-2 text-sm font-medium text-white hover:bg-orange-700 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                {NEXT_LABEL[s]}
                            </button>
                        ))}
                        {CAN_CANCEL.includes(order.status) && (
                            <button
                                type="button"
                                disabled={busy}
                                onClick={handleCancel}
                                className="rounded-md border border-red-300 px-4 py-2 text-sm text-red-600 hover:bg-red-50 disabled:opacity-50"
                            >
                                Cancel order
                            </button>
                        )}
                        {NEXT[order.status].length === 0 && !CAN_CANCEL.includes(order.status) && (
                            <p className="text-sm text-gray-500">Ei order er status ar bodlano jabe na.</p>
                        )}
                    </div>
                </div>
            </aside>
        </div>
    );
}

/* ---------------- Page ---------------- */
export default function AdminOrders() {
    const [searchParams, setSearchParams] = useSearchParams();
    const [selected, setSelected] = useState(null);

    const status = searchParams.get("status") || "all";
    const paymentStatus = searchParams.get("paymentStatus") || "";
    const method = searchParams.get("method") || "";
    const urlSearch = searchParams.get("search") || "";
    const page = Number(searchParams.get("page") || 1);

    const setParam = (key, value) => {
        const next = new URLSearchParams(searchParams);
        value && value !== "all" ? next.set(key, value) : next.delete(key);
        if (key !== "page") next.set("page", "1");
        setSearchParams(next);
    };

    // Search (debounce)
    const [searchInput, setSearchInput] = useState(urlSearch);
    useEffect(() => {
        const t = setTimeout(() => {
            if (searchInput.trim() !== urlSearch) setParam("search", searchInput.trim());
        }, 400);
        return () => clearTimeout(t);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [searchInput]);
    useEffect(() => setSearchInput(urlSearch), [urlSearch]);

    const { data, isPending, isError, error, isFetching } = useAdminOrders({
        status: status === "all" ? undefined : status,
        paymentStatus: paymentStatus || undefined,
        method: method || undefined,
        search: urlSearch || undefined,
        page,
        limit: 15,
    });

    const orders = data?.data ?? [];
    const counts = data?.counts ?? {};
    const pages = data?.pages ?? 1;

    // Drawer e list er notun data dekhao (status bodlale list refetch hobe)
    // List er version ar mutation er version er moddhe je notun (updatedAt) seta nao, nahole kichukkhon purono status dekhay
    const fromList = selected ? orders.find((o) => o._id === selected._id) : null;
    const liveSelected =
        selected && fromList && new Date(fromList.updatedAt) > new Date(selected.updatedAt) ? fromList : selected;

    const hasFilters = paymentStatus || method || urlSearch;

    return (
        <div className="space-y-5">
            <h1 className="text-2xl font-bold text-gray-900">Orders</h1>

            {/* Status tabs */}
            <div className="flex gap-2 overflow-x-auto pb-1" role="tablist" aria-label="Order status">
                {TABS.map((t) => (
                    <button
                        key={t}
                        role="tab"
                        aria-selected={status === t}
                        onClick={() => setParam("status", t)}
                        className={`flex shrink-0 items-center gap-2 rounded-full border px-4 py-1.5 text-sm ${status === t
                            ? "border-orange-600 bg-orange-600 text-white"
                            : "border-gray-300 bg-white text-gray-700 hover:border-orange-400"
                            }`}
                    >
                        {t === "all" ? "All" : STATUS_LABEL[t]}
                        <span className={`rounded-full px-1.5 text-xs ${status === t ? "bg-white/25" : "bg-gray-100 text-gray-600"}`}>
                            {counts[t] ?? 0}
                        </span>
                    </button>
                ))}
            </div>

            {/* Filters */}
            <div className="flex flex-wrap items-center gap-3">
                <div className="relative min-w-[240px] flex-1">
                    <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" aria-hidden="true" />
                    <input
                        type="search"
                        value={searchInput}
                        onChange={(e) => setSearchInput(e.target.value)}
                        placeholder="Order number, naam, phone ba TrxID..."
                        aria-label="Search orders"
                        className="w-full rounded-md border border-gray-300 py-2 pl-9 pr-3 text-sm"
                    />
                </div>

                <select value={paymentStatus} onChange={(e) => setParam("paymentStatus", e.target.value)} className={selectCls} aria-label="Payment status">
                    <option value="">All payments</option>
                    <option value="pending">Payment pending</option>
                    <option value="paid">Paid</option>
                    <option value="failed">Failed</option>
                </select>

                <select value={method} onChange={(e) => setParam("method", e.target.value)} className={selectCls} aria-label="Payment method">
                    <option value="">All methods</option>
                    <option value="cod">Cash on Delivery</option>
                    <option value="mobile">bKash / Nagad</option>
                    <option value="bkash">bKash</option>
                    <option value="nagad">Nagad</option>
                </select>

                {hasFilters && (
                    <button
                        type="button"
                        onClick={() => setSearchParams(status !== "all" ? { status } : {})}
                        className="text-sm text-orange-600 hover:underline"
                    >
                        Clear filters
                    </button>
                )}
            </div>

            {/* Table */}
            {isPending ? (
                <p className="py-16 text-center text-gray-500">Loading orders...</p>
            ) : isError ? (
                <p className="py-16 text-center text-red-600">{errorMessage(error)}</p>
            ) : orders.length === 0 ? (
                <p className="py-16 text-center text-gray-500">Kono order pawa jayni.</p>
            ) : (
                <div className={`overflow-x-auto rounded-xl border border-gray-200 bg-white ${isFetching ? "opacity-60" : ""}`}>
                    <table className="w-full min-w-[820px] text-left text-sm">
                        <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                            <tr>
                                <th className="px-4 py-3 font-medium">Order</th>
                                <th className="px-4 py-3 font-medium">Customer</th>
                                <th className="px-4 py-3 font-medium">Items</th>
                                <th className="px-4 py-3 font-medium">Total</th>
                                <th className="px-4 py-3 font-medium">Payment</th>
                                <th className="px-4 py-3 font-medium">Status</th>
                                <th className="px-4 py-3 text-right font-medium">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {orders.map((o) => (
                                <tr key={o._id} className="hover:bg-gray-50">
                                    <td className="px-4 py-3">
                                        <p className="font-medium text-gray-900">{o.orderNumber}</p>
                                        <p className="text-xs text-gray-500">{formatDate(o.createdAt)}</p>
                                    </td>
                                    <td className="px-4 py-3">
                                        <p>{o.customer.name}</p>
                                        <p className="text-xs text-gray-500">{o.customer.phone}</p>
                                    </td>
                                    <td className="px-4 py-3">
                                        <div className="flex -space-x-2">
                                            {o.items.slice(0, 3).map((i) => (
                                                <img key={i.product} src={i.image} alt="" title={i.name} className="h-8 w-8 rounded-full border-2 border-white bg-gray-50 object-contain" />
                                            ))}
                                            {o.items.length > 3 && (
                                                <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-gray-100 text-xs text-gray-600">
                                                    +{o.items.length - 3}
                                                </span>
                                            )}
                                        </div>
                                    </td>
                                    <td className="px-4 py-3 font-medium">{formatPrice(o.total)}</td>
                                    <td className="px-4 py-3">
                                        <p className="mb-1 text-xs text-gray-600">{PAYMENT_LABEL[o.payment.method]}</p>
                                        <PaymentBadge status={o.payment.status} />
                                    </td>
                                    <td className="px-4 py-3"><StatusBadge status={o.status} /></td>
                                    <td className="px-4 py-3 text-right">
                                        <button
                                            type="button"
                                            onClick={() => setSelected(o)}
                                            className="rounded border border-gray-300 px-3 py-1 text-xs hover:border-orange-500 hover:text-orange-600"
                                        >
                                            View
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {/* Pagination */}
            {pages > 1 && (
                <div className="flex items-center justify-center gap-5">
                    <button disabled={page === 1} onClick={() => setParam("page", String(page - 1))} className="rounded border px-4 py-2 text-sm disabled:opacity-40">
                        Previous
                    </button>
                    <span className="text-sm">Page {page} of {pages}</span>
                    <button disabled={page >= pages} onClick={() => setParam("page", String(page + 1))} className="rounded border px-4 py-2 text-sm disabled:opacity-40">
                        Next
                    </button>
                </div>
            )}

            {liveSelected && (
                <OrderDrawer order={liveSelected} onClose={() => setSelected(null)} onChange={setSelected} />
            )}
        </div>
    );
}