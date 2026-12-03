import { useQuery } from "@tanstack/react-query";
import api from "../../api/axios";

const OrderHistoryPage = () => {

    const { data: orders = [], isLoading, isError } = useQuery({
        queryKey: ["orders"],
        queryFn: async () => {
            const res = await api.get("/api/orders");
            const list = res.data?.data ?? res.data;
            return Array.isArray(list) ? list : [];
        },
    });

    if (isLoading) {
        return (
            <div className="flex justify-center py-20">
                <span className="loading loading-spinner loading-lg"></span>
            </div>
        );
    }

    return (
        <div className="max-w-[1440px] mx-auto px-4 py-8">

            <div className="mb-6">
                <h1 className="text-3xl font-bold">
                    Order History
                </h1>

                <p className="text-base-content/70">
                    View all your previous orders
                </p>
                <div className="text-base-content/70">
                    Total Qty: {orders.reduce((sum, o) => sum + (o.items?.reduce((s, i) => s + i.qty, 0) || 0), 0)},
                    Total Amount: ৳{orders.reduce((sum, o) => sum + (o.total || 0), 0).toLocaleString()}
                </div>
            </div>

            <div className="overflow-x-auto bg-base-100 rounded-2xl shadow">

                <table className="table w-full border border-base-300">

                    <thead className="bg-base-200">
                        <tr>
                            <th className="border border-base-300">SI</th>
                            <th className="border border-base-300">Date</th>
                            <th className="border border-base-300">Order Number</th>
                            <th className="border border-base-300">Status</th>
                            <th className="border border-base-300">Qty</th>
                            <th className="border border-base-300">Total</th>
                        </tr>
                    </thead>

                    <tbody>
                        {orders.map((order, index) => {

                            const totalQty = order.items?.reduce((sum, item) => sum + item.qty, 0) || 0;
                            const status = (order.status || "pending").toLowerCase();

                            return (
                                <tr key={order._id}>
                                    <td className="border border-base-300">
                                        {index + 1}
                                    </td>

                                    <td className="border border-base-300">
                                        {new Date(order.createdAt).toLocaleDateString()}
                                    </td>

                                    <td className="border border-base-300 font-semibold">
                                        #{order._id.slice(-6)}
                                    </td>

                                    <td className="border border-base-300">
                                        <div
                                            className={`badge ${status === "delivered"
                                                ? "badge-success"
                                                : status === "cancelled"
                                                    ? "badge-error"
                                                    : status === "processing"
                                                        ? "badge-info"
                                                        : "badge-warning"
                                                }`}
                                        >
                                            {status}
                                        </div>
                                    </td>

                                    <td className="border border-base-300">
                                        {totalQty}
                                    </td>

                                    <td className="border border-base-300 font-bold text-primary">
                                        ৳{Number(order.total).toLocaleString()}
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>

                </table>

            </div>

            {orders.length === 0 && (
                <div className="text-center py-16">

                    <h2 className="text-2xl font-bold">
                        No Orders Found
                    </h2>

                    <p className="text-base-content/70 mt-2">
                        You haven't placed any orders yet.
                    </p>

                </div>
            )}

        </div>
    );
};

export default OrderHistoryPage;