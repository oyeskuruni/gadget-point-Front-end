import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import api from "../../api/axios";

const taka = (n) => `৳${Number(n || 0).toLocaleString("en-BD")}`;
const STATUSES = ["pending", "confirmed", "processing", "shipped", "delivered", "cancelled"];
const NEXT = {
    pending: ["confirmed", "cancelled"],
    confirmed: ["processing", "cancelled"],
    processing: ["shipped", "cancelled"],
    shipped: ["delivered", "cancelled"],
    delivered: [],
    cancelled: [],
};

export default function AdminOrders() {
    const qc = useQueryClient();
    const [status, setStatus] = useState("");
    const [search, setSearch] = useState("");
    const [page, setPage] = useState(1);

    const { data, isPending, isError } = useQuery({
        queryKey: ["admin", "orders", { status, search, page }],
        queryFn: async () => (await api.get("/api/admin/orders", { params: { status, search, page } })).data,
        placeholderData: (prev) => prev,
    });

    const refresh = () => {
        qc.invalidateQueries({ queryKey: ["admin"] });
        qc.invalidateQueries({ queryKey: ["orders"] });
        qc.invalidateQueries({ queryKey: ["products"] }); // cancel hole stock ferot ashe
    };
    const onError = (err) => alert(err.response?.data?.message || "Kaj hoyni");

    const statusMutation = useMutation({
        mutationFn: ({ id, status }) => api.patch(`/api/admin/orders/${id}/status`, { status }),
        onSuccess: refresh,
        onError,
    });
    const paymentMutation = useMutation({
        mutationFn: ({ id, status }) => api.patch(`/api/admin/orders/${id}/payment`, { status }),
        onSuccess: refresh,
        onError,
    });

    const orders = data?.data ?? [];

    return (
        <div className="space-y-5">
            <h1 className="text-2xl font-bold">Orders</h1>

            <div className="flex flex-wrap gap-3">
                <input
                    value={search}
                    onChange={(e) => { setSearch(e.target.value); setPage(1); }}
                    placeholder="Order no / naam / phone"
                    className="w-64 rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-orange-600"
                />
                <select
                    value={status}
                    onChange={(e) => { setStatus(e.target.value); setPage(1); }}
                    className="rounded-lg border border-gray-300 px-3 py-2 text-sm capitalize"
                >
                    <option value="">All status</option>
                    {STATUSES.map((s) => (
                        <option key={s} value={s}>{s}</option>
                    ))}
                </select>
            </div>

            {isPending && <p className="py-10 text-center text-gray-500">Loading...</p>}
            {isError && <p className="py-10 text-center text-red-600">Orders load korte problem hoyeche</p>}

            {!isPending && !isError && (
                <div className="overflow-x-auto rounded-xl border border-gray-200">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-gray-50 text-gray-600">
                            <tr>
                                <th className="p-3">Order</th>
                                <th className="p-3">Customer</th>
                                <th className="p-3">Total</th>
                                <th className="p-3">Payment</th>
                                <th className="p-3">Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {orders.map((o) => (
                                <tr key={o._id} className="border-t border-gray-100 align-top">
                                    <td className="p-3">
                                        <p className="font-semibold">{o.orderNumber}</p>
                                        <p className="text-xs text-gray-500">{new Date(o.createdAt).toLocaleString()}</p>
                                        <p className="text-xs text-gray-500">{o.items.reduce((s, i) => s + i.qty, 0)} item</p>
                                    </td>
                                    <td className="p-3">
                                        <p>{o.customer?.name}</p>
                                        <p className="text-xs text-gray-500">{o.customer?.phone}</p>
                                        <p className="max-w-[220px] text-xs text-gray-500">{o.shipping?.address}</p>
                                    </td>
                                    <td className="p-3 font-semibold">{taka(o.total)}</td>
                                    <td className="p-3">
                                        <p className="uppercase">{o.payment?.method}</p>
                                        {o.payment?.method !== "cod" && (
                                            <p className="text-xs text-gray-500">
                                                {o.payment?.senderNumber} · {o.payment?.trxId}
                                            </p>
                                        )}
                                        <p className="text-xs capitalize">{o.payment?.status}</p>
                                        {o.payment?.method !== "cod" && o.payment?.status === "pending" && (
                                            <button
                                                onClick={() => paymentMutation.mutate({ id: o._id, status: "paid" })}
                                                className="mt-1 rounded border border-orange-600 px-2 py-0.5 text-xs text-orange-600 hover:bg-orange-600 hover:text-white"
                                            >
                                                Mark paid
                                            </button>
                                        )}
                                    </td>
                                    <td className="p-3">
                                        <select
                                            value={o.status}
                                            disabled={statusMutation.isPending || !NEXT[o.status]?.length}
                                            onChange={(e) => statusMutation.mutate({ id: o._id, status: e.target.value })}
                                            className="rounded-lg border border-gray-300 px-2 py-1.5 text-sm capitalize disabled:opacity-60"
                                        >
                                            <option value={o.status}>{o.status}</option>
                                            {(NEXT[o.status] || []).map((s) => (
                                                <option key={s} value={s}>{s}</option>
                                            ))}
                                        </select>
                                    </td>
                                </tr>
                            ))}
                            {!orders.length && (
                                <tr>
                                    <td colSpan={5} className="p-10 text-center text-gray-500">No orders found</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            )}

            {data?.pagination?.pages > 1 && (
                <div className="flex items-center justify-center gap-3 text-sm">
                    <button disabled={page <= 1} onClick={() => setPage((p) => p - 1)} className="rounded border px-3 py-1 disabled:opacity-40">Prev</button>
                    <span>{page} / {data.pagination.pages}</span>
                    <button disabled={page >= data.pagination.pages} onClick={() => setPage((p) => p + 1)} className="rounded border px-3 py-1 disabled:opacity-40">Next</button>
                </div>
            )}
        </div>
    );
}