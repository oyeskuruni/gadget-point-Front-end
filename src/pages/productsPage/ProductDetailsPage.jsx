import { useEffect, useMemo, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router";
import { useProduct, useProducts } from "../../hooks/useProducts";
import ProductCard from "../../components/Products/ProductCard";
import { CATEGORIES } from "../../config/productConfig";
import { useWishlistActions } from "../../hooks/useWishlist";
import useAuth from "../../hooks/useAuth";
import { useAddToCart } from "../../hooks/useCart";

const formatPrice = (n) => `৳${Number(n).toLocaleString("en-BD")}`;

/* ---------- helpers ---------- */

// "Screen size (inch)" -> { label: "Screen size", unit: "inch" }
function splitLabel(label) {
    const m = label.match(/^(.*?)\s*\((.*)\)$/);
    return m ? { label: m[1], unit: m[2] } : { label, unit: "" };
}

function formatSpecValue(value, unit) {
    if (Array.isArray(value)) return value.join(", ");
    const str = String(value);
    return unit && /^[\d.]+$/.test(str) ? `${str} ${unit}` : str;
}

// camelCase -> "Camel Case" (config e nei emon purono key er jonno)
const humanize = (key) =>
    key.replace(/([A-Z])/g, " $1").replace(/^./, (c) => c.toUpperCase());

// Category onujayi top highlight spec
const KEY_SPECS = {
    phone: ["chipset", "ram", "storage", "displaySize", "battery", "rearCamera"],
    tablet: ["chipset", "ram", "storage", "displaySize", "battery", "os"],
    laptop: ["processor", "ram", "storage", "gpu", "displaySize", "battery"],
    headphones: ["type", "connectivity", "anc", "batteryLife", "bluetooth", "waterResistance"],
    smartwatch: ["displaySize", "gps", "batteryLife", "waterResistance", "os", "compatibility"],
};

function buildSpecGroups(product) {
    const { category, specs = {} } = product;
    const config = CATEGORIES[category];
    const used = new Set();
    const groups = [];

    // Basic info
    const general = [
        ["Brand", product.brand],
        ["Model", product.model],
        ["Condition", product.condition],
        [
            "Warranty",
            product.warrantyType && product.warrantyType !== "No warranty"
                ? `${product.warrantyType}${product.warrantyMonths ? ` (${product.warrantyMonths} months)` : ""}`
                : product.warrantyType,
        ],
    ].filter(([, v]) => v);
    if (general.length) groups.push({ title: "Basic information", rows: general });

    // Config er group onujayi
    config?.groups.forEach((g) => {
        const rows = g.fields
            .map((f) => {
                used.add(f.name);
                const v = specs[f.name];
                if (v === undefined || v === "" || (Array.isArray(v) && v.length === 0)) return null;
                const { label, unit } = splitLabel(f.label);
                return [label, formatSpecValue(v, unit)];
            })
            .filter(Boolean);
        if (rows.length) groups.push({ title: g.title, rows });
    });

    // Config e nai kintu DB te ache
    const others = Object.entries(specs)
        .filter(([k, v]) => !used.has(k) && v !== "" && !(Array.isArray(v) && v.length === 0))
        .map(([k, v]) => [humanize(k), formatSpecValue(v, "")]);
    if (others.length) groups.push({ title: "Other", rows: others });

    return groups;
}

function buildHighlights(product) {
    const config = CATEGORIES[product.category];
    if (!config) return [];
    const fieldMap = {};
    config.groups.forEach((g) => g.fields.forEach((f) => (fieldMap[f.name] = f)));

    return (KEY_SPECS[product.category] || [])
        .map((name) => {
            const v = product.specs?.[name];
            const f = fieldMap[name];
            if (!f || v === undefined || v === "" || (Array.isArray(v) && !v.length)) return null;
            const { label, unit } = splitLabel(f.label);
            return { label, value: formatSpecValue(v, unit) };
        })
        .filter(Boolean);
}

/* ---------- page ---------- */

export default function ProductDetailsPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const location = useLocation();

    const { data: product, isPending, isError, error } = useProduct(id);

    const { user } = useAuth();
    const addToCart = useAddToCart();

    const [activeImg, setActiveImg] = useState(0);
    const [qty, setQty] = useState(1);
    const [tab, setTab] = useState("specs");
    const { isWishlisted, toggle } = useWishlistActions();
    const liked = product ? isWishlisted(product._id) : false;
    const [added, setAdded] = useState(false);
    const [cartError, setCartError] = useState("");

    // Related product (same category)
    const { data: relatedData } = useProducts(
        { category: product?.category, limit: 5 },
        { enabled: !!product?.category }
    );
    const related = (relatedData?.data ?? []).filter((p) => p._id !== id).slice(0, 4);

    // onno product e gele reset
    useEffect(() => {
        setActiveImg(0);
        setQty(1);
        setTab("specs");
        setAdded(false);
        setCartError("");
        window.scrollTo({ top: 0 });
    }, [id]);

    const gallery = useMemo(() => {
        if (!product) return [];
        return [...new Set([product.image, ...(product.images || [])].filter(Boolean))];
    }, [product]);

    const specGroups = useMemo(() => (product ? buildSpecGroups(product) : []), [product]);
    const highlights = useMemo(() => (product ? buildHighlights(product) : []), [product]);

    /* ---------- states ---------- */
    if (isPending) {
        return (
            <div className="mx-auto max-w-6xl animate-pulse px-4 py-10">
                <div className="mb-6 h-4 w-48 bg-gray-200" />

                <div className="grid gap-8 md:grid-cols-2">
                    <div className="aspect-[4/3] bg-gray-200" />

                    <div className="space-y-4">
                        <div className="h-4 w-24 bg-gray-200" />
                        <div className="h-8 w-3/4 bg-gray-200" />
                        <div className="h-8 w-1/3 bg-gray-200" />
                        <div className="h-32 bg-gray-200" />
                    </div>
                </div>
            </div>
        );
    }

    if (isError) {
        return (
            <p className="py-20 text-center text-red-600">
                {error?.response?.data?.message || error.message}
            </p>
        );
    }

    if (!product) {
        return <p className="py-20 text-center text-gray-500">Product not found.</p>;
    }

    const hasDiscount = product.discountPrice && product.discountPrice < product.price;
    const finalPrice = hasDiscount ? product.discountPrice : product.price;
    const percentOff = hasDiscount ? Math.round(((product.price - product.discountPrice) / product.price) * 100) : 0;
    const saved = hasDiscount ? product.price - product.discountPrice : 0;
    const maxQty = Math.max(1, Math.min(product.stock || 1, 10));
    const hasWarranty = product.warrantyType && product.warrantyType !== "No warranty";

    /* ---------- cart ---------- */

    // Login na thakle /login e pathay, login er por ei page e ferot ashe
    const requireLogin = () => {
        if (user) return false;
        navigate("/login", { state: { from: location } });
        return true;
    };

    const addItem = (onDone) => {
        setCartError("");
        addToCart.mutate(
            { productId: product._id, quantity: qty },
            {
                onSuccess: onDone,
                onError: (err) =>
                    setCartError(err.response?.data?.message || "Cart e add korte problem hoyeche."),
            }
        );
    };

    const handleAddToCart = () => {
        if (requireLogin()) return;
        addItem(() => {
            setAdded(true);
            setTimeout(() => setAdded(false), 2000);
        });
    };

    const handleBuyNow = () => {
        if (requireLogin()) return;
        addItem(() => navigate("/checkout"));
    };

    return (
        <div className="mx-auto max-w-6xl px-4 py-8">
            {/* Breadcrumb */}
            <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-sm text-gray-500">
                <Link to="/" className="hover:text-orange-600">Home</Link>
                <span>/</span>
                <Link to={`/products?category=${product.category}`} className="capitalize hover:text-orange-600">
                    {product.category}
                </Link>
                <span>/</span>
                <span className="line-clamp-1 text-gray-800">{product.name}</span>
            </nav>

            <div className="grid gap-8 md:grid-cols-2 lg:gap-12">

                {/* ---------- Gallery ---------- */}
                <div>
                    <div className="relative overflow-hidden border border-gray-200 bg-white">
                        <div className="aspect-[4/3] w-full">
                            <img
                                src={gallery[activeImg]}
                                alt={product.name}
                                className={`h-full w-full object-cover ${product.inStock ? "" : "opacity-50 grayscale"
                                    }`}
                            />
                        </div>

                        {hasDiscount && (
                            <span className="absolute left-3 top-3 bg-orange-600 px-2.5 py-1 text-sm font-semibold text-white">
                                -{percentOff}%
                            </span>
                        )}
                    </div>

                    {gallery.length > 1 && (
                        <div className="mt-3 flex gap-2 overflow-x-auto">
                            {gallery.map((src, i) => (
                                <button
                                    key={src}
                                    type="button"
                                    onClick={() => setActiveImg(i)}
                                    aria-label={`Image ${i + 1}`}
                                    className={`h-20 w-20 shrink-0 overflow-hidden border bg-white ${i === activeImg
                                        ? "border-orange-600"
                                        : "border-gray-200 hover:border-orange-400"
                                        }`}
                                >
                                    <img
                                        src={src}
                                        alt=""
                                        className="h-full w-full object-cover"
                                    />
                                </button>
                            ))}
                        </div>
                    )}
                </div>


                {/* ---------- Info ---------- */}
                <div>
                    <p className="mb-1 text-sm font-semibold uppercase tracking-wide text-orange-600">
                        {product.brand}
                    </p>
                    <h1 className="mb-2 text-2xl font-bold text-gray-900 sm:text-3xl">{product.name}</h1>
                    {product.model && <p className="mb-4 text-sm text-gray-500">Model: {product.model}</p>}

                    {/* Price */}
                    <div className="mb-5 flex flex-wrap items-baseline gap-3">
                        <span className="text-3xl font-bold text-orange-600">{formatPrice(finalPrice)}</span>
                        {hasDiscount && (
                            <>
                                <span className="text-lg text-gray-400 line-through">{formatPrice(product.price)}</span>
                                <span className="rounded bg-green-100 px-2 py-0.5 text-sm font-medium text-green-700">
                                    Save {formatPrice(saved)}
                                </span>
                            </>
                        )}
                    </div>

                    {/* Status chips */}
                    <div className="mb-5 flex flex-wrap gap-2 text-sm">
                        <span
                            className={`px-3 py-1 font-medium ${product.inStock
                                ? "bg-green-50 text-green-700"
                                : "bg-red-50 text-red-700"
                                }`}
                        >
                            {product.inStock
                                ? product.stock <= 5
                                    ? `Only ${product.stock} left`
                                    : "In Stock"
                                : "Out of Stock"}
                        </span>

                        {product.condition && (
                            <span className="bg-gray-100 px-3 py-1 text-gray-700">
                                {product.condition}
                            </span>
                        )}

                        {hasWarranty && (
                            <span className="bg-gray-100 px-3 py-1 text-gray-700">
                                {product.warrantyType}
                                {product.warrantyMonths
                                    ? ` · ${product.warrantyMonths} months warranty`
                                    : " warranty"}
                            </span>
                        )}
                    </div>

                    {/* Key specs */}
                    {highlights.length > 0 && (
                        <div className="mb-6 border border-gray-200 bg-white">
                            <h2 className="border-b border-gray-200 bg-gray-50 px-4 py-3 text-sm font-semibold text-gray-900">
                                Key features
                            </h2>

                            <dl className="grid gap-x-6 sm:grid-cols-2">
                                {highlights.map((h) => (
                                    <div
                                        key={h.label}
                                        className="flex justify-between gap-3 border-b border-gray-100 px-4 py-3 text-sm"
                                    >
                                        <dt className="text-gray-500">{h.label}</dt>
                                        <dd className="text-right font-medium text-gray-800">
                                            {h.value}
                                        </dd>
                                    </div>
                                ))}
                            </dl>
                        </div>
                    )}

                    {/* Quantity + actions */}
                    {product.inStock && (
                        <div className="mb-4 flex items-center gap-3">
                            <span className="text-sm font-medium text-gray-600">
                                Quantity
                            </span>

                            <div className="flex items-center border border-gray-300 bg-white">
                                <button
                                    type="button"
                                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                                    disabled={qty <= 1}
                                    aria-label="Decrease quantity"
                                    className="h-10 w-10 text-lg hover:bg-gray-100 disabled:opacity-40"
                                >
                                    −
                                </button>

                                <span className="w-10 text-center text-sm" aria-live="polite">
                                    {qty}
                                </span>

                                <button
                                    type="button"
                                    onClick={() => setQty((q) => Math.min(maxQty, q + 1))}
                                    disabled={qty >= maxQty}
                                    aria-label="Increase quantity"
                                    className="h-10 w-10 text-lg hover:bg-gray-100 disabled:opacity-40"
                                >
                                    +
                                </button>
                            </div>
                        </div>
                    )}

                    <div className="flex flex-wrap gap-3">
                        <button
                            type="button"
                            onClick={handleAddToCart}
                            disabled={!product.inStock || addToCart.isPending}
                            className="flex-1 border border-orange-600 bg-white px-6 py-3 text-sm font-semibold text-orange-600 transition-colors hover:bg-orange-50 disabled:cursor-not-allowed disabled:border-gray-200 disabled:text-gray-400"
                        >
                            {added ? "Added ✓" : addToCart.isPending ? "Adding..." : "Add to Cart"}
                        </button>
                        <button
                            type="button"
                            onClick={handleBuyNow}
                            disabled={!product.inStock || addToCart.isPending}
                            className="flex-1 bg-orange-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-orange-700 disabled:cursor-not-allowed disabled:bg-gray-200 disabled:text-gray-500"
                        >
                            Buy Now
                        </button>
                        <button
                            type="button"
                            onClick={() => toggle(product)}
                            aria-pressed={liked}
                            aria-label={liked ? "Remove from wishlist" : "Add to wishlist"}
                            className={`flex h-12 w-12 items-center justify-center border transition-colors ${liked
                                ? "border-red-300 bg-red-50 text-red-500"
                                : "border-gray-300 bg-white text-gray-500 hover:text-red-500"
                                }`}
                        >
                            <svg viewBox="0 0 24 24" className="h-5 w-5" fill={liked ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z" />
                            </svg>
                        </button>
                    </div>

                    {/* Cart feedback */}
                    {added && (
                        <p className="mt-3 text-sm text-green-600" role="status">
                            Cart e add hoyeche.{" "}
                            <Link to="/cart-page" className="font-medium underline">
                                Cart dekho
                            </Link>
                        </p>
                    )}
                    {cartError && (
                        <p className="mt-3 text-sm text-red-600" role="alert">
                            {cartError}
                        </p>
                    )}
                </div>
            </div>

            {/* ---------- Tabs ---------- */}
            <div className="mt-12">
                <div className="flex gap-6 border-b border-gray-200" role="tablist">
                    {[
                        ["specs", "Specifications"],
                        ["description", "Description"],
                    ].map(([key, label]) => (
                        <button
                            key={key}
                            role="tab"
                            aria-selected={tab === key}
                            onClick={() => setTab(key)}
                            className={`-mb-px border-b-2 pb-3 text-sm font-medium ${tab === key
                                ? "border-orange-600 text-orange-600"
                                : "border-transparent text-gray-500 hover:text-gray-800"
                                }`}
                        >
                            {label}
                        </button>
                    ))}
                </div>

                {tab === "specs" ? (
                    <div className="mt-6 space-y-6">
                        {specGroups.map((g) => (
                            <div
                                key={g.title}
                                className="overflow-hidden border border-gray-200 bg-white"
                            >
                                <h3 className="border-b border-gray-200 bg-gray-50 px-4 py-3 text-sm font-semibold text-gray-900">
                                    {g.title}
                                </h3>

                                <dl className="divide-y divide-gray-100">
                                    {g.rows.map(([label, value]) => (
                                        <div
                                            key={label}
                                            className="grid grid-cols-5 gap-4 px-4 py-3 text-sm"
                                        >
                                            <dt className="col-span-2 text-gray-500">
                                                {label}
                                            </dt>
                                            <dd className="col-span-3 text-gray-800">
                                                {value}
                                            </dd>
                                        </div>
                                    ))}
                                </dl>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="mt-6 max-w-3xl whitespace-pre-line text-gray-700">
                        {product.description || "No description available."}
                    </div>
                )}
            </div>

            {/* ---------- Related ---------- */}
            {related.length > 0 && (
                <section className="mt-14">
                    <h2 className="mb-5 text-xl font-bold text-gray-900">Related products</h2>
                    <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                        {related.map((p) => (
                            <ProductCard key={p._id} product={p} />
                        ))}
                    </div>
                </section>
            )}
        </div>
    );
}