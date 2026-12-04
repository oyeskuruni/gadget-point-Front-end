import { Fragment, useState } from "react";
import { Link } from "react-router";
import { useQuery } from "@tanstack/react-query";
import api from "../../api/axios";

const formatPrice = (n) => `৳${Number(n || 0).toLocaleString("en-BD")}`;

const STATUS_STYLE = {
    pending: "border-yellow-500 bg-yellow-50 text-yellow-700",
    confirmed: "border-orange-600 bg-orange-50 text-orange-600",
    processing: "border-orange-600 bg-orange-50 text-orange-600",
    shipped: "border-orange-600 bg-orange-50 text-orange-600",
    delivered: "border-green-600 bg-green-50 text-green-700",
    cancelled: "border-red-500 bg-red-50 text-red-600",
};

const OrderHistoryPage = () => {
    const [openId, setOpenId] = useState(null);

    const { data: orders = [], isLoading, isError } = useQuery({
        queryKey: ["orders"],
        queryFn: async () => {
            const res = await api.get("/api/orders");
            const list = res.data?.data ?? res.data;
            return Array.isArray(list) ? list : [];
        },
    });

    if (isLoading) return <p className="py-20 text-center text-gray-500">Loading...</p>;

    if (isError) {
        return <p className="py-20 text-center text-red-600">Orders load korte problem hoyeche</p>;
    }

    // cancel hoya order hishab e dhorchi na
    const activeOrders = orders.filter((o) => (o.status || "pending") !== "cancelled");
    const totalQty = activeOrders.reduce(
        (sum, o) => sum + (o.items?.reduce((s, i) => s + i.qty, 0) || 0),
        0
    );
    const totalAmount = activeOrders.reduce((sum, o) => sum + (o.total || 0), 0);

    const summary = [
        { label: "Total Orders", value: activeOrders.length },
        { label: "Total Qty", value: totalQty },
        { label: "Total Amount", value: formatPrice(totalAmount) },
    ];

    if (orders.length === 0) {
        return (
            <div className="mx-auto max-w-xl px-4 py-20 text-center">
                <h1 className="text-2xl font-semibold">Kono order nei</h1>
                <p className="mt-2 text-gray-500">Tumi ekhono kono order koro ni.</p>
                <Link
                    to="/products"
                    className="mt-6 inline-block rounded-lg border border-orange-600 px-6 py-2.5 text-orange-600 transition hover:bg-orange-600 hover:text-white"
                >
                    Shopping kori
                </Link>
            </div>
        );
    }

    return (
        <div className="mx-auto max-w-6xl px-4 py-10">
            <h1 className="mb-2 text-3xl font-bold">
                <span className="text-orange-600">Order History</span>
            </h1>
            <p className="mb-8 text-gray-500">Tomar shob purono order</p>

            {/* Summary */}
            <div className="mb-8 grid gap-4 sm:grid-cols-3">
                {summary.map((s) => (
                    <div key={s.label} className="rounded-xl border border-gray-200 p-5">
                        <p className="text-sm text-gray-500">{s.label}</p>
                        <p className="mt-1 text-2xl font-bold text-orange-600">{s.value}</p>
                    </div>
                ))}
            </div>

            {/* Table */}
            <div className="overflow-x-auto rounded-xl border border-gray-200">
                <table className="w-full text-left text-sm">
                    <thead className="border-b border-orange-600 bg-orange-50 text-orange-600">
                        <tr>
                            <th className="p-3 font-semibold">SI</th>
                            <th className="p-3 font-semibold">Date</th>
                            <th className="p-3 font-semibold">Order Number</th>
                            <th className="p-3 font-semibold">Status</th>
                            <th className="p-3 font-semibold">Qty</th>
                            <th className="p-3 font-semibold">Total</th>
                            <th className="p-3 font-semibold">Items</th>
                            <th className="p-3 font-semibold">Action</th>
                        </tr>
                    </thead>

                    <tbody>
                        {orders.map((order, index) => {
                            const qty = order.items?.reduce((sum, item) => sum + item.qty, 0) || 0;
                            const status = (order.status || "pending").toLowerCase();
                            const isOpen = openId === order._id;

                            return (
                                <Fragment key={order._id}>
                                    <tr className="border-t border-gray-200 transition hover:bg-orange-50/50">
                                        <td className="p-3">{index + 1}</td>

                                        <td className="p-3">
                                            {new Date(order.createdAt).toLocaleDateString()}
                                        </td>

                                        <td className="p-3 font-semibold">{order.orderNumber}</td>

                                        <td className="p-3">
                                            <span
                                                className={`inline-block rounded-full border px-3 py-0.5 text-xs font-medium capitalize ${STATUS_STYLE[status] || STATUS_STYLE.pending
                                                    }`}
                                            >
                                                {status}
                                            </span>
                                        </td>

                                        <td className="p-3">{qty}</td>

                                        <td className="p-3 font-bold text-orange-600">
                                            {formatPrice(order.total)}
                                        </td>

                                        <td className="p-3">
                                            <button
                                                onClick={() => setOpenId(isOpen ? null : order._id)}
                                                className={`rounded-lg border border-orange-600 px-3 py-1 text-xs font-medium transition ${isOpen
                                                    ? "bg-orange-600 text-white"
                                                    : "text-orange-600 hover:bg-orange-600 hover:text-white"
                                                    }`}
                                            >
                                                {isOpen ? "Hide" : "View"}
                                            </button>
                                        </td>

                                        <td className="p-3">
                                            <div className="flex gap-2">
                                                <button>{isOpen ? "Hide" : "View"}</button>

                                                <Link
                                                    to={`/order-tracking?order=${order.orderNumber}`}
                                                    className="rounded-lg bg-orange-600 px-3 py-1 text-xs font-medium text-white transition hover:bg-orange-700"
                                                >
                                                    Track
                                                </Link>
                                            </div>
                                        </td>

                                    </tr>

                                    {
                                        isOpen && (
                                            <tr className="border-t border-gray-200 bg-orange-50/40">
                                                <td colSpan={7} className="p-4">
                                                    <ul className="divide-y divide-gray-200">
                                                        {order.items?.map((item) => (
                                                            <li
                                                                key={item._id || item.product}
                                                                className="flex items-center gap-3 py-3"
                                                            >
                                                                <img
                                                                    src={item.image}
                                                                    alt=""
                                                                    className="h-14 w-14 rounded-md border border-gray-200 bg-gray-50 object-contain"
                                                                />

                                                                <div className="min-w-0 flex-1">
                                                                    <Link
                                                                        to={`/product/${item.product}`}
                                                                        className="line-clamp-2 font-medium transition hover:text-orange-600 hover:underline"
                                                                    >
                                                                        {item.name}
                                                                    </Link>
                                                                    <p className="text-xs text-gray-500">
                                                                        {formatPrice(item.price)} × {item.qty}
                                                                    </p>
                                                                </div>

                                                                <p className="hidden text-sm font-semibold sm:block">
                                                                    {formatPrice(item.price * item.qty)}
                                                                </p>

                                                                <Link
                                                                    to={`/product/${item.product}`}
                                                                    className="rounded-lg bg-orange-600 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-orange-700"
                                                                >
                                                                    Buy again
                                                                </Link>
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </td>
                                            </tr>
                                        )
                                    }
                                </Fragment>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </div >
    );
};

export default OrderHistoryPage;