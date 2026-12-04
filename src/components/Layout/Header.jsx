// src/components/Layout/Header.jsx  (tomar RootLayout e ager Navbar er jaygay <Header /> boshao)
import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate, useSearchParams } from "react-router";
import {
    ChevronDown,
    Heart,
    LayoutDashboard,
    LogOut,
    Menu,
    Package,
    Phone,
    Plus,
    Search,
    ShoppingBag,
    Smartphone,
    User,
    X,
} from "lucide-react";
import useAuth from "../../hooks/useAuth";
import { useCart } from "../../hooks/useCart";
import { useWishlist } from "../../hooks/useWishlist";

/* ---------- Eikhane tomar asol info boshao ---------- */
const SITE_NAME = { first: "Apple", second: "Gadgets" };
const SUPPORT_PHONE = { label: "01XXX-XXXXXX", href: "tel:+8801XXXXXXXXX" }; // TODO: asol number
const SOCIALS = [
    { name: "Facebook", href: "https://facebook.com/", path: "M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" }, // TODO: tomar page
    { name: "Instagram", href: "https://instagram.com/", shapes: true }, // TODO
    { name: "YouTube", href: "https://youtube.com/", youtube: true }, // TODO
];
const CATEGORIES = [
    { id: "phone", label: "Phone" },
    { id: "tablet", label: "Tablet" },
    { id: "laptop", label: "Laptop" },
    { id: "headphones", label: "Headphones" },
    { id: "smartwatch", label: "Smartwatch" },
];

const formatPrice = (n) => `৳${Number(n).toLocaleString("en-BD")}`;

/* ---------- Chhoto helper component ---------- */
function Badge({ children }) {
    return (
        <span className="absolute -right-2 -top-2 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-orange-500 px-1 text-[11px] font-semibold leading-none text-white">
            {children}
        </span>
    );
}

function SocialIcon({ item }) {
    return (
        <a
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={item.name}
            className="text-slate-300 transition-colors hover:text-orange-400"
        >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                {item.path && <path d={item.path} />}
                {item.shapes && (
                    <>
                        <rect x="3" y="3" width="18" height="18" rx="5" />
                        <circle cx="12" cy="12" r="4" />
                        <circle cx="17.5" cy="6.5" r=".5" />
                    </>
                )}
                {item.youtube && (
                    <>
                        <rect x="2" y="5" width="20" height="14" rx="4" />
                        <path d="m10 9 5 3-5 3z" />
                    </>
                )}
            </svg>
        </a>
    );
}

function Logo({ onClick }) {
    return (
        <Link to="/" onClick={onClick} className="flex shrink-0 items-center gap-2" aria-label={`${SITE_NAME.first}${SITE_NAME.second} home`}>
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-orange-500 text-white">
                <Smartphone size={20} />
            </span>
            <span className="text-xl font-bold tracking-tight text-white">
                {SITE_NAME.first}
                <span className="text-orange-400">{SITE_NAME.second}</span>
            </span>
        </Link>
    );
}

const menuItemCls = "flex w-full items-center gap-2 px-4 py-2.5 text-left text-sm text-gray-700 hover:bg-gray-50";

export default function Header() {
    const { user, isAdmin, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const [searchParams] = useSearchParams();

    const { data: cart } = useCart(); // login na thakle data undefined, tai 0 dekhabe
    const { data: wishlist = [] } = useWishlist();

    const [query, setQuery] = useState(searchParams.get("search") || "");
    const [menuOpen, setMenuOpen] = useState(false); // mobile drawer
    const [userOpen, setUserOpen] = useState(false); // desktop user dropdown
    const userRef = useRef(null);

    /* ---------- Counts ---------- */
    const cartCount =
        cart?.totalItems ?? (cart?.items ?? []).reduce((s, i) => s + Number(i.quantity ?? i.qty ?? 0), 0);
    const cartTotal = Number(cart?.subtotal) || 0;
    const wishlistCount = wishlist.length;

    /* ---------- Active link ---------- */
    const onProducts = location.pathname === "/products";
    const activeCategory = onProducts ? new URLSearchParams(location.search).get("category") : null;

    const navLinks = [
        { label: "Home", to: "/", active: location.pathname === "/" },
        { label: "All Products", to: "/products", active: onProducts && !activeCategory },
        ...CATEGORIES.map((c) => ({
            label: c.label,
            to: `/products?category=${c.id}`,
            active: onProducts && activeCategory === c.id,
        })),
    ];

    /* ---------- Effects ---------- */
    // Products page e URL er search ta input e dekhao, onno page e khali
    useEffect(() => {
        setQuery(onProducts ? searchParams.get("search") || "" : "");
    }, [onProducts, searchParams]);

    // Page bodlale menu bondho
    useEffect(() => {
        setMenuOpen(false);
        setUserOpen(false);
    }, [location.pathname, location.search]);

    // Dropdown: bairey click ba Esc e bondho
    useEffect(() => {
        if (!userOpen) return;
        const onClick = (e) => {
            if (userRef.current && !userRef.current.contains(e.target)) setUserOpen(false);
        };
        const onKey = (e) => e.key === "Escape" && setUserOpen(false);
        document.addEventListener("mousedown", onClick);
        document.addEventListener("keydown", onKey);
        return () => {
            document.removeEventListener("mousedown", onClick);
            document.removeEventListener("keydown", onKey);
        };
    }, [userOpen]);

    // Mobile drawer: Esc e bondho + background scroll bondho
    useEffect(() => {
        if (!menuOpen) return;
        const onKey = (e) => e.key === "Escape" && setMenuOpen(false);
        document.addEventListener("keydown", onKey);
        document.body.style.overflow = "hidden";
        return () => {
            document.removeEventListener("keydown", onKey);
            document.body.style.overflow = "";
        };
    }, [menuOpen]);

    /* ---------- Actions ---------- */
    const handleSearch = (e) => {
        e.preventDefault();
        const q = query.trim();
        navigate(q ? `/products?search=${encodeURIComponent(q)}` : "/products");
    };

    const handleLogout = () => {
        setMenuOpen(false);
        setUserOpen(false);
        logout();
        navigate("/");
    };

    const searchForm = (
        <form onSubmit={handleSearch} role="search" className="relative w-full">
            <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" aria-hidden="true" />
            <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search for phones, laptops, gadgets..."
                aria-label="Search products"
                className="h-10 w-full rounded-lg border border-transparent bg-slate-800 pl-9 pr-3 text-sm text-white placeholder:text-slate-400 focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500"
            />
        </form>
    );

    const initial = (user?.name || "U").trim()[0]?.toUpperCase();
    const avatar = user?.avatar ? (
        <img src={user.avatar} alt="" className="h-7 w-7 rounded-full object-cover" referrerPolicy="no-referrer" />
    ) : (
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-orange-500 text-xs font-semibold text-white">{initial}</span>
    );

    return (
        <>
            {/* ===== Layer 1: utility bar (desktop only) ===== */}
            <div className="hidden bg-slate-950 text-xs text-slate-300 md:block">
                <div className="mx-auto flex h-9 max-w-[1440px] items-center justify-between px-4">
                    <a href={SUPPORT_PHONE.href} className="flex items-center gap-2 hover:text-orange-400">
                        <Phone size={14} aria-hidden="true" />
                        Need help? Call us 24/7: <span className="font-medium text-white">{SUPPORT_PHONE.label}</span>
                    </a>

                    <div className="flex items-center gap-4">
                        <span className="hidden lg:inline">Free delivery on orders over ৳5,000</span>
                        <span className="hidden h-4 w-px bg-white/15 lg:block" />
                        <div className="flex items-center gap-3">
                            {SOCIALS.map((s) => (
                                <SocialIcon key={s.name} item={s} />
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* ===== Layer 2 + 3: sticky ===== */}
            <header className="sticky top-0 z-40 bg-slate-900 shadow-md">
                {/* Layer 2: logo / search / cart */}
                <div className="mx-auto flex max-w-[1440px] items-center gap-3 px-4 py-3 sm:gap-6">
                    <button
                        type="button"
                        onClick={() => setMenuOpen(true)}
                        aria-label="Open menu"
                        aria-expanded={menuOpen}
                        aria-controls="mobile-menu"
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-white hover:bg-white/10 lg:hidden"
                    >
                        <Menu size={22} />
                    </button>

                    <Logo />

                    <div className="mx-auto hidden w-full max-w-xl md:block">{searchForm}</div>

                    <div className="ml-auto flex shrink-0 items-center gap-4 sm:gap-5 md:ml-0">
                        <Link
                            to="/profile?tab=wishlist"
                            aria-label={`Wishlist, ${wishlistCount} items`}
                            className="relative text-slate-100 transition-colors hover:text-orange-400"
                        >
                            <Heart size={22} />
                            {wishlistCount > 0 && <Badge>{wishlistCount}</Badge>}
                        </Link>

                        <Link
                            to="/cart-page"
                            aria-label={`Cart, ${cartCount} items`}
                            className="flex items-center gap-3 text-slate-100 transition-colors hover:text-orange-400"
                        >
                            <span className="relative">
                                <ShoppingBag size={22} />
                                <Badge>{cartCount}</Badge>
                            </span>
                            <span className="hidden text-left leading-tight sm:block">
                                <span className="block text-xs text-slate-300">Your cart</span>
                                <span className="block text-sm font-semibold text-white">{formatPrice(cartTotal)}</span>
                            </span>
                        </Link>
                    </div>
                </div>

                {/* Mobile search (md er niche) */}
                <div className="px-4 pb-3 md:hidden">{searchForm}</div>

                {/* Layer 3: navigation (desktop) */}
                <div className="hidden border-t border-white/10 lg:block">
                    <div className="mx-auto flex h-12 max-w-[1440px] items-center justify-between px-4">
                        <nav aria-label="Main" className="flex items-center gap-7">
                            {navLinks.map((l) => (
                                <Link
                                    key={l.to}
                                    to={l.to}
                                    aria-current={l.active ? "page" : undefined}
                                    className={`text-sm transition-colors hover:text-orange-400 ${l.active ? "font-semibold text-orange-400" : "text-slate-200"
                                        }`}
                                >
                                    {l.label}
                                </Link>
                            ))}
                        </nav>

                        {user ? (
                            <div ref={userRef} className="relative">
                                <button
                                    type="button"
                                    onClick={() => setUserOpen((v) => !v)}
                                    aria-expanded={userOpen}
                                    aria-controls="user-menu"
                                    className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm text-slate-100 hover:bg-white/10"
                                >
                                    {avatar}
                                    <span className="max-w-[140px] truncate">{user.name}</span>
                                    <ChevronDown size={16} className={`transition-transform ${userOpen ? "rotate-180" : ""}`} />
                                </button>

                                {userOpen && (
                                    <div id="user-menu" className="absolute right-0 top-full z-50 mt-2 w-56 overflow-hidden rounded-lg bg-white py-1 shadow-lg ring-1 ring-black/5">
                                        {isAdmin && (
                                            <>
                                                <Link to="/admin" className={`${menuItemCls} font-semibold text-orange-600`}>
                                                    <LayoutDashboard size={16} /> Admin dashboard
                                                </Link>
                                                <div className="my-1 border-t border-gray-100" />
                                            </>
                                        )}

                                        <Link to="/profile" className={menuItemCls}><User size={16} /> My profile</Link>
                                        <Link to="/order-history" className={menuItemCls}><Package size={16} /> My orders</Link>
                                        <Link to="/profile?tab=wishlist" className={menuItemCls}><Heart size={16} /> Wishlist</Link>

                                        <div className="my-1 border-t border-gray-100" />
                                        <button type="button" onClick={handleLogout} className={`${menuItemCls} text-red-600 hover:bg-red-50`}>
                                            <LogOut size={16} /> Logout
                                        </button>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <div className="flex items-center text-sm">
                                <Link to="/login" className="text-slate-200 hover:text-orange-400">Sign In</Link>
                                <span className="mx-3 h-4 w-px bg-white/20" aria-hidden="true" />
                                <Link to="/register" className="text-slate-200 hover:text-orange-400">Sign Up</Link>
                            </div>
                        )}
                    </div>
                </div>
            </header>

            {/* ===== Mobile drawer ===== */}
            {menuOpen && (
                <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Menu">
                    <div className="absolute inset-0 bg-black/60" onClick={() => setMenuOpen(false)} />

                    <aside id="mobile-menu" className="absolute left-0 top-0 flex h-full w-80 max-w-[85%] flex-col overflow-y-auto bg-slate-900 text-slate-100">
                        <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
                            <Logo onClick={() => setMenuOpen(false)} />
                            <button
                                type="button"
                                autoFocus
                                onClick={() => setMenuOpen(false)}
                                aria-label="Close menu"
                                className="flex h-9 w-9 items-center justify-center rounded-lg hover:bg-white/10"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <nav aria-label="Mobile" className="flex-1 px-2 py-3">
                            {navLinks.map((l) => (
                                <Link
                                    key={l.to}
                                    to={l.to}
                                    aria-current={l.active ? "page" : undefined}
                                    className={`block rounded-lg px-3 py-2.5 text-sm ${l.active ? "bg-white/10 font-semibold text-orange-400" : "text-slate-200 hover:bg-white/5"
                                        }`}
                                >
                                    {l.label}
                                </Link>
                            ))}

                            <div className="my-3 border-t border-white/10" />

                            {user ? (
                                <>
                                    <div className="flex items-center gap-3 px-3 py-2">
                                        {avatar}
                                        <div className="min-w-0">
                                            <p className="truncate text-sm font-medium text-white">{user.name}</p>
                                            {user.email && <p className="truncate text-xs text-slate-400">{user.email}</p>}
                                        </div>
                                    </div>
                                    <Link to="/profile" className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm hover:bg-white/5"><User size={16} /> My profile</Link>
                                    <Link to="/order-history" className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm hover:bg-white/5"><Package size={16} /> My orders</Link>
                                    <Link to="/profile?tab=wishlist" className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm hover:bg-white/5"><Heart size={16} /> Wishlist</Link>
                                    {isAdmin && (
                                        <Link to="/admin" className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-semibold text-orange-400 hover:bg-white/5">
                                            <LayoutDashboard size={16} /> Admin dashboard
                                        </Link>
                                    )}
                                    <button type="button" onClick={handleLogout} className="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-sm text-red-400 hover:bg-white/5">
                                        <LogOut size={16} /> Logout
                                    </button>
                                </>
                            ) : (
                                <div className="grid grid-cols-2 gap-3 px-3">
                                    <Link to="/login" className="rounded-lg border border-white/20 py-2.5 text-center text-sm hover:bg-white/5">Sign In</Link>
                                    <Link to="/register" className="rounded-lg bg-orange-500 py-2.5 text-center text-sm font-medium text-white hover:bg-orange-600">Sign Up</Link>
                                </div>
                            )}
                        </nav>

                        <a href={SUPPORT_PHONE.href} className="flex items-center gap-2 border-t border-white/10 px-5 py-4 text-sm text-slate-300 hover:text-orange-400">
                            <Phone size={16} /> {SUPPORT_PHONE.label}
                        </a>
                    </aside>
                </div>
            )}
        </>
    );
}