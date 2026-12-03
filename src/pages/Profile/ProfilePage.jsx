// src/pages/Profile/ProfilePage.jsx
import { Heart, LayoutDashboard, Lock, LogOut, MapPin, Package, Plus, User } from "lucide-react";
import { Link, Navigate, useNavigate, useSearchParams } from "react-router";
import useAuth from "../../hooks/useAuth";
import { useProfile } from "../../hooks/useProfile";
import ProfileInfo from "./ProfileInfo";
import Addresses from "./Addresses";
import Security from "./Security";
import { errorMessage } from "./ui";
import { useWishlist } from "../../hooks/useWishlist";
import ProductCard from "../../components/Products/ProductCard";


const TABS = [
    { id: "info", label: "Profile", icon: User },
    { id: "addresses", label: "Addresses", icon: MapPin },
    { id: "security", label: "Security", icon: Lock },
    { id: "wishlist", label: "Wishlist", icon: Heart },
];

const navItemCls =
    "flex shrink-0 items-center gap-2 rounded-md px-3 py-2 text-sm transition-colors";

const initials = (name = "") =>
    name.split(" ").filter(Boolean).map((w) => w[0]).slice(0, 2).join("").toUpperCase() || "U";

export default function ProfilePage() {
    const { user, isAdmin, logout, loading: authLoading } = useAuth();
    const navigate = useNavigate();
    const [searchParams, setSearchParams] = useSearchParams();


    const { data: profile, isPending, isError, error } = useProfile();

    const tab = TABS.some((t) => t.id === searchParams.get("tab")) ? searchParams.get("tab") : "info";

    if (authLoading) return <p className="py-20 text-center text-gray-500">Loading...</p>;
    if (!user) return <Navigate to="/login" replace state={{ from: { pathname: "/profile" } }} />;

    const handleLogout = () => {
        logout();
        navigate("/");
    };

    if (isPending) {
        return (
            <div className="mx-auto max-w-5xl animate-pulse px-4 py-8">
                <div className="mb-6 h-28 rounded-xl bg-gray-100" />
                <div className="grid gap-6 lg:grid-cols-[240px_1fr]">
                    <div className="h-48 rounded-xl bg-gray-100" />
                    <div className="h-72 rounded-xl bg-gray-100" />
                </div>
            </div>
        );
    }

    if (isError) {
        return <p className="py-20 text-center text-red-600">{errorMessage(error, "Profile load korte problem hoyeche.")}</p>;
    }

    const memberSince = profile.createdAt
        ? new Date(profile.createdAt).toLocaleDateString("en-GB", { month: "long", year: "numeric" })
        : null;

    return (
        <div className="mx-auto max-w-5xl px-4 py-8">
            {/* Header */}
            <div className="mb-6 flex flex-wrap items-center gap-4 rounded-xl border border-gray-200 bg-white p-5">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-full bg-orange-100">
                    {profile.avatar ? (
                        <img
                            src={profile.avatar}
                            alt={profile.name || "User"}
                            className="h-full w-full object-cover"
                            referrerPolicy="no-referrer"
                        />
                    ) : (
                        <span className="text-xl font-semibold text-orange-600">
                            {initials(profile.name)}
                        </span>
                    )}
                </div>

                <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                        <h1 className="truncate text-xl font-bold text-gray-900">{profile.name}</h1>
                        <span
                            className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${profile.role === "admin" ? "bg-orange-100 text-orange-700" : "bg-gray-100 text-gray-600"
                                }`}
                        >
                            {profile.role === "admin" ? "Admin" : "Customer"}
                        </span>
                    </div>
                    <p className="truncate text-sm text-gray-500">{profile.email}</p>
                    {memberSince && <p className="mt-0.5 text-xs text-gray-400">Member since {memberSince}</p>}
                </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-[240px_1fr]">
                {/* Sidebar */}
                <nav aria-label="Account" className="flex gap-1 overflow-x-auto rounded-xl border border-gray-200 bg-white p-2 lg:flex-col lg:self-start">
                    {TABS.map(({ id, label, icon: Icon }) => (
                        <button
                            key={id}
                            type="button"
                            onClick={() => setSearchParams({ tab: id })}
                            aria-current={tab === id ? "page" : undefined}
                            className={`${navItemCls} ${tab === id ? "bg-orange-50 font-medium text-orange-600" : "text-gray-700 hover:bg-gray-50"
                                }`}
                        >
                            <Icon size={16} /> {label}
                        </button>
                    ))}

                    <div className="mx-1 my-1 hidden border-t border-gray-100 lg:block" />

                    <Link to="/order-history" className={`${navItemCls} text-gray-700 hover:bg-gray-50`}>
                        <Package size={16} /> My orders
                    </Link>


                    {isAdmin && (
                        <>
                            <div className="mx-1 my-1 hidden border-t border-gray-100 lg:block" />
                            <Link to="/admin/products" className={`${navItemCls} text-gray-700 hover:bg-gray-50`}>
                                <LayoutDashboard size={16} /> Manage products
                            </Link>
                            <Link to="/admin/add-product" className={`${navItemCls} text-gray-700 hover:bg-gray-50`}>
                                <Plus size={16} /> Add product
                            </Link>
                        </>
                    )}

                    <div className="mx-1 my-1 hidden border-t border-gray-100 lg:block" />

                    <button type="button" onClick={handleLogout} className={`${navItemCls} text-red-600 hover:bg-red-50`}>
                        <LogOut size={16} /> Logout
                    </button>
                </nav>

                {/* Content */}
                <div className="min-w-0">
                    {tab === "info" && <ProfileInfo profile={profile} />}
                    {tab === "addresses" && <Addresses profile={profile} />}
                    {tab === "security" && <Security />}
                    {tab === "wishlist" && <WishlistTab />}
                </div>
            </div>
        </div>
    );
}


function WishlistTab() {
    const { data: items = [], isPending, isError, error } = useWishlist();

    if (isPending) {
        return <p className="py-10 text-center">Loading wishlist...</p>;
    }

    if (isError) {
        return <p className="py-10 text-center text-red-500">
            {error?.message || "Failed to load wishlist"}
        </p>;
    }

    if (items.length === 0) {
        return (
            <div className="rounded-xl border bg-white py-16 text-center">
                <Heart className="mx-auto mb-3 text-gray-300" size={40} />
                <p>Your wishlist is empty</p>

                <Link
                    to="/products"
                    className="mt-3 inline-block text-sm text-orange-600 hover:underline"
                >
                    Browse products
                </Link>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-2 gap-4 xl:grid-cols-3">
            {items.map((product) => (
                <ProductCard key={product._id} product={product} />
            ))}
        </div>
    );
}