// src/pages/Admin/AdminDashboard.jsx
import { Link } from "react-router";
import { AlertTriangle, Banknote, Clock, Package, ShoppingBag, Users } from "lucide-react";
import { useAdminStats } from "../../hooks/useAdmin";
import { PaymentBadge, STATUS_LABEL, StatusBadge, errorMessage, formatDate, formatPrice } from "../../components/Admin/adminUi";

const compact = (n) => new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 }).format(n);

const weekday = (date) =>
    new Date(`${date}T12:00:00+06:00`).toLocaleDateString("en-GB", { weekday: "short", timeZone: "Asia/Dhaka" });

const BAR_COLOR = {
    pending: "bg-amber-400",
    confirmed: "bg-blue-500",
    shipped: "bg-indigo-500",
    delivered: "bg-green-500",
    cancelled: "bg-red-400",
};

function StatCard({ icon: Icon, label, value, hint, to, tone = "text-orange-600 bg-orange-50" }) {
    const body = (
        <div className="flex h-full items-start gap-4 rounded-xl border border-gray-200 bg-white p-5 transition-shadow hover:shadow-md">
            <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg ${tone}`}>
                <Icon size={20} />
            </span>
            <div className="min-w-0">
                <p className="text-sm text-gray-500">{label}</p>
                <p className="truncate text-2xl font-bold text-gray-900">{value}</p>
                {hint && <p className="mt-0.5 text-xs text-gray-500">{hint}</p>}
            </div>
        </div>
    );
    return to ? <Link to={to}>{body}</Link> : body;
}

function Panel({ title, action, children }) {
    return (
        <section className="rounded-xl border border-gray-200 bg-white">
            <div className="flex items-center justify-between border-b border-gray-100 px-5 py-3.5">
                <h2 className="font-semibold text-gray-900">{title}</h2>
                {action}
            </div>
            <div className="p-5">{children}</div>
        </section>
    );
}

export default function AdminDashboard() {
    const { data, isPending, isError, error } = useAdminStats();

    if (isPending) {
        return (
            <div className="animate-pulse space-y-4">
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    {Array.from({ length: 6 }).map((_, i) => (
                        <div key={i} className="h-24 rounded-xl bg-gray-100" />
                    ))}
                </div>
                <div className="h-64 rounded-xl bg-gray-100" />
            </div>
        );
    }

    if (isError) return <p className="py-16 text-center text-red-600">{errorMessage(error)}</p>;

    const { totals, statusCounts, daily, topProducts, lowStock, recentOrders } = data;
    const maxRevenue = Math.max(...daily.map((d) => d.revenue), 1);
    const weekRevenue = daily.reduce((s, d) => s + d.revenue, 0);
    const weekOrders = daily.reduce((s, d) => s + d.orders, 0);

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>

            {/* Stat cards */}
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                <StatCard
                    icon={Banknote}
                    label="Revenue (paid)"
                    value={formatPrice(totals.revenue)}
                    hint={`${formatPrice(totals.unpaid)} ekhono paoa jayni`}
                    tone="bg-green-50 text-green-600"
                />
                <StatCard
                    icon={ShoppingBag}
                    label="Total orders"
                    value={totals.orders}
                    hint={`Ajke ${totals.todayOrders} ta`}
                    to="/admin/orders"
                />
                <StatCard
                    icon={Clock}
                    label="Pending orders"
                    value={statusCounts.pending}
                    hint="Confirm korar opekkhay"
                    to="/admin/orders?status=pending"
                    tone="bg-amber-50 text-amber-600"
                />
                <StatCard
                    icon={AlertTriangle}
                    label="Payment verify baki"
                    value={totals.awaitingVerification}
                    hint="bKash / Nagad TrxID check koro"
                    to="/admin/orders?status=pending&paymentStatus=pending&method=mobile"
                    tone={totals.awaitingVerification ? "bg-red-50 text-red-600" : "bg-gray-50 text-gray-500"}
                />
                <StatCard icon={Package} label="Products" value={totals.products} to="/admin/products" tone="bg-blue-50 text-blue-600" />
                <StatCard icon={Users} label="Customers" value={totals.customers} tone="bg-indigo-50 text-indigo-600" />
            </div>

            <div className="grid gap-6 xl:grid-cols-3">
                {/* Chart */}
                <div className="xl:col-span-2">
                    <Panel
                        title="Last 7 days"
                        action={
                            <span className="text-sm text-gray-500">
                                {formatPrice(weekRevenue)} · {weekOrders} orders
                            </span>
                        }
                    >
                        <div className="grid grid-cols-7 gap-2 sm:gap-3" role="img" aria-label={`Last 7 days revenue: ${formatPrice(weekRevenue)} from ${weekOrders} orders`}>
                            {daily.map((d) => {
                                const pct = d.revenue ? Math.max((d.revenue / maxRevenue) * 100, 4) : 0;
                                return (
                                    <div
                                        key={d.date}
                                        className="flex flex-col items-center gap-1"
                                        title={`${d.date}: ${d.orders} orders, ${formatPrice(d.revenue)}`}
                                    >
                                        <span className="h-4 text-[11px] text-gray-500">{d.revenue ? compact(d.revenue) : ""}</span>
                                        <div className="flex h-36 w-full items-end border-b border-gray-200">
                                            <div className="w-full rounded-t bg-orange-500" style={{ height: `${pct}%` }} />
                                        </div>
                                        <span className="text-xs text-gray-500">{weekday(d.date)}</span>
                                        <span className="text-[11px] text-gray-400">{d.orders} ord</span>
                                    </div>
                                );
                            })}
                        </div>
                    </Panel>
                </div>

                {/* Status breakdown */}
                <Panel title="Orders by status">
                    <ul className="space-y-3">
                        {Object.entries(statusCounts).map(([status, count]) => (
                            <li key={status}>
                                <Link to={`/admin/orders?status=${status}`} className="block">
                                    <div className="mb-1 flex justify-between text-sm">
                                        <span className="text-gray-700">{STATUS_LABEL[status]}</span>
                                        <span className="font-medium text-gray-900">{count}</span>
                                    </div>
                                    <div className="h-2 rounded-full bg-gray-100">
                                        <div
                                            className={`h-2 rounded-full ${BAR_COLOR[status]}`}
                                            style={{ width: `${totals.orders ? (count / totals.orders) * 100 : 0}%` }}
                                        />
                                    </div>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </Panel>
            </div>

            {/* Recent orders */}
            <Panel
                title="Recent orders"
                action={<Link to="/admin/orders" className="text-sm text-orange-600 hover:underline">View all</Link>}
            >
                {recentOrders.length === 0 ? (
                    <p className="py-6 text-center text-gray-500">Ekhono kono order nei.</p>
                ) : (
                    <div className="-mx-5 overflow-x-auto">
                        <table className="w-full min-w-[640px] text-left text-sm">
                            <thead className="text-xs uppercase text-gray-500">
                                <tr>
                                    <th className="px-5 py-2 font-medium">Order</th>
                                    <th className="px-3 py-2 font-medium">Customer</th>
                                    <th className="px-3 py-2 font-medium">Total</th>
                                    <th className="px-3 py-2 font-medium">Payment</th>
                                    <th className="px-3 py-2 font-medium">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {recentOrders.map((o) => (
                                    <tr key={o._id}>
                                        <td className="px-5 py-3">
                                            <Link to={`/admin/orders?search=${o.orderNumber}`} className="font-medium text-orange-600 hover:underline">
                                                {o.orderNumber}
                                            </Link>
                                            <p className="text-xs text-gray-500">{formatDate(o.createdAt)}</p>
                                        </td>
                                        <td className="px-3 py-3">{o.customer.name}</td>
                                        <td className="px-3 py-3 font-medium">{formatPrice(o.total)}</td>
                                        <td className="px-3 py-3"><PaymentBadge status={o.payment.status} /></td>
                                        <td className="px-3 py-3"><StatusBadge status={o.status} /></td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </Panel>

            <div className="grid gap-6 lg:grid-cols-2">
                {/* Top products */}
                <Panel title="Top selling products">
                    {topProducts.length === 0 ? (
                        <p className="py-4 text-center text-gray-500">Ekhono kono bikri nei.</p>
                    ) : (
                        <ul className="space-y-3">
                            {topProducts.map((p, i) => (
                                <li key={p._id} className="flex items-center gap-3">
                                    <span className="w-5 text-sm font-semibold text-gray-400">{i + 1}</span>
                                    <img src={p.image} alt="" className="h-11 w-11 rounded border bg-gray-50 object-contain" />
                                    <div className="min-w-0 flex-1">
                                        <p className="line-clamp-1 text-sm font-medium text-gray-900">{p.name}</p>
                                        <p className="text-xs text-gray-500">{p.sold} sold</p>
                                    </div>
                                    <span className="text-sm font-semibold">{formatPrice(p.revenue)}</span>
                                </li>
                            ))}
                        </ul>
                    )}
                </Panel>

                {/* Low stock */}
                <Panel
                    title="Low stock alert"
                    action={<Link to="/admin/products" className="text-sm text-orange-600 hover:underline">Manage</Link>}
                >
                    {lowStock.length === 0 ? (
                        <p className="py-4 text-center text-gray-500">Shob product er stock thikmoto ache.</p>
                    ) : (
                        <ul className="space-y-3">
                            {lowStock.map((p) => (
                                <li key={p._id} className="flex items-center gap-3">
                                    <img src={p.image} alt="" className="h-11 w-11 rounded border bg-gray-50 object-contain" />
                                    <div className="min-w-0 flex-1">
                                        <p className="line-clamp-1 text-sm font-medium text-gray-900">{p.name}</p>
                                        <p className={`text-xs font-medium ${p.stock === 0 ? "text-red-600" : "text-amber-600"}`}>
                                            {p.stock === 0 ? "Out of stock" : `Only ${p.stock} left`}
                                        </p>
                                    </div>
                                    <Link
                                        to={`/admin/edit-product/${p._id}`}
                                        className="rounded border border-gray-300 px-3 py-1 text-xs hover:border-orange-500 hover:text-orange-600"
                                    >
                                        Restock
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    )}
                </Panel>
            </div>
        </div>
    );
}