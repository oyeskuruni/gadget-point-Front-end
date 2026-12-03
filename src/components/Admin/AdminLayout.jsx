import { NavLink, Outlet } from "react-router";

const links = [
    { to: "/admin", label: "Dashboard", end: true },
    { to: "/admin/orders", label: "Orders" },
    { to: "/admin/products", label: "Products" },
    { to: "/admin/add-product", label: "Add Product" },
];

export default function AdminLayout() {
    return (
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-8 md:grid-cols-[200px_1fr]">
            <aside className="h-fit rounded-xl border border-gray-200 p-3">
                <p className="mb-3 px-3 text-sm font-semibold text-orange-600">Admin Panel</p>
                <nav className="space-y-1">
                    {links.map((l) => (
                        <NavLink
                            key={l.to}
                            to={l.to}
                            end={l.end}
                            className={({ isActive }) =>
                                `block rounded-lg px-3 py-2 text-sm transition ${isActive ? "bg-orange-600 text-white" : "hover:bg-orange-50"
                                }`
                            }
                        >
                            {l.label}
                        </NavLink>
                    ))}
                </nav>
            </aside>

            <main className="min-w-0">
                <Outlet />
            </main>
        </div>
    );
}