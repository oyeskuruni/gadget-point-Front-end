import { useQuery } from "@tanstack/react-query";
import api from "../../api/axios";

const taka = (n) => `৳${Number(n || 0).toLocaleString("en-BD")}`;

export default function AdminDashboard() {
    const { data, isPending, isError } = useQuery({
        queryKey: ["admin", "stats"],
        queryFn: async () => (await api.get("/api/admin/stats")).data.data,
    });

    if (isPending) return <p className="py-20 text-center text-gray-500">Loading...</p>;
    if (isError) return <p className="py-20 text-center text-red-600">Stats load korte problem hoyeche</p>;

    const cards = [
        { label: "Revenue (delivered)", value: taka(data.revenue) },
        { label: "Pending amount", value: taka(data.pendingAmount) },
        { label: "Total orders", value: data.totalOrders },
        { label: "Customers", value: data.totalUsers },
        { label: "Products", value: data.totalProducts },
        { label: "Low stock (≤5)", value: data.lowStock },
    ];
    const max = Math.max(1, ...data.daily.map((d) => d.revenue));

    return (
        <div className="space-y-8">
            <h1 className="text-2xl font-bold">Dashboard</h1>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {cards.map((c) => (
                    <div key={c.label} className="rounded-xl border border-gray-200 p-5">
                        <p className="text-sm text-gray-500">{c.label}</p>
                        <p className="mt-1 text-2xl font-bold text-orange-600">{c.value}</p>
                    </div>
                ))}
            </div>

            <section className="rounded-xl border border-gray-200 p-5">
                <h2 className="mb-4 font-semibold">Last 7 days sales</h2>
                <div className="flex h-48 items-end gap-3">
                    {data.daily.map((d) => (
                        <div key={d.date} className="flex flex-1 flex-col items-center gap-1">
                            <span className="text-[10px] text-gray-500">{d.revenue ? taka(d.revenue) : ""}</span>
                            <div
                                className="w-full rounded-t bg-orange-600"
                                style={{ height: `${(d.revenue / max) * 100}%`, minHeight: d.revenue ? 4 : 0 }}
                                title={`${d.orders} orders`}
                            />
                            <span className="text-xs text-gray-600">{d.date.slice(5)}</span>
                        </div>
                    ))}
                </div>
            </section>

            <section className="rounded-xl border border-gray-200 p-5">
                <h2 className="mb-3 font-semibold">Orders by status</h2>
                <div className="flex flex-wrap gap-2">
                    {["pending", "confirmed", "processing", "shipped", "delivered", "cancelled"].map((s) => (
                        <span key={s} className="rounded-full border border-gray-300 px-3 py-1 text-sm capitalize">
                            {s}: <b>{data.statusCount[s] || 0}</b>
                        </span>
                    ))}
                </div>
            </section>

            <section className="rounded-xl border border-gray-200 p-5">
                <h2 className="mb-3 font-semibold">Recent orders</h2>
                <ul className="divide-y divide-gray-100 text-sm">
                    {data.recentOrders.map((o) => (
                        <li key={o._id} className="flex justify-between py-2">
                            <span>
                                <b>{o.orderNumber}</b> · {o.customer?.name}
                            </span>
                            <span className="capitalize">
                                {o.status} · {taka(o.total)}
                            </span>
                        </li>
                    ))}
                </ul>
            </section>
        </div>
    );
}