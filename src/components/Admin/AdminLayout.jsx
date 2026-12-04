// src/layouts/AdminLayout.jsx
import { Link, NavLink, Outlet } from "react-router";
import { ArrowLeft, LayoutDashboard, Package, PlusCircle, ShoppingBag } from "lucide-react";

const LINKS = [
    { to: "/admin", label: "Dashboard", icon: LayoutDashboard, end: true },
    { to: "/admin/orders", label: "Orders", icon: ShoppingBag },
    { to: "/admin/products", label: "Products", icon: Package },
    { to: "/admin/add-product", label: "Add product", icon: PlusCircle },
];

export default function AdminLayout() {
    return (
        <div className="mx-auto grid w-full max-w-[1440px] gap-6 px-4 py-6 lg:grid-cols-[220px_1fr]">
            <aside className="lg:self-start">
                <nav aria-label="Admin" className="flex gap-1 overflow-x-auto rounded-xl border border-gray-200 bg-white p-2 lg:flex-col">
                    <p className="hidden px-3 pb-1 pt-2 text-xs font-semibold uppercase tracking-wide text-gray-400 lg:block">
                        Admin panel
                    </p>

                    {LINKS.map(({ to, label, icon: Icon, end }) => (
                        <NavLink
                            key={to}
                            to={to}
                            end={end}
                            className={({ isActive }) =>
                                `flex shrink-0 items-center gap-2 rounded-lg px-3 py-2 text-sm transition-colors ${isActive ? "bg-orange-50 font-medium text-orange-600" : "text-gray-700 hover:bg-gray-50"
                                }`
                            }
                        >
                            <Icon size={16} /> {label}
                        </NavLink>
                    ))}

                    <div className="mx-1 my-1 hidden border-t border-gray-100 lg:block" />

                    <Link to="/" className="flex shrink-0 items-center gap-2 rounded-lg px-3 py-2 text-sm text-gray-500 hover:bg-gray-50">
                        <ArrowLeft size={16} /> Back to store
                    </Link>
                </nav>
            </aside>

            <main className="min-w-0">
                <Outlet />
            </main>
        </div>
    );
}