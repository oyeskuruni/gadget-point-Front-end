// src/components/Products/ProductCard.jsx
import { Link } from "react-router";
import { useWishlistActions } from "../../hooks/useWishlist";

const formatPrice = (n) => `৳${Number(n).toLocaleString("en-BD")}`;

/* ---------------------------------------------------------
   Category onujayi card e short spec line
   (specs er key gulo ProductForm er name er sathe mile)
--------------------------------------------------------- */
const hasValue = (v) => v && v !== "None" && v !== "No";

const SPEC_LINE = {
    phone: (s) => [s.ram, s.storage, s.network],
    tablet: (s) => [s.ram, s.storage, s.displaySize && `${s.displaySize}"`],
    laptop: (s) => [s.processor, s.ram, s.storage],
    headphones: (s) => [
        s.connectivity,
        hasValue(s.anc) && "ANC",
        s.batteryLife && `${s.batteryLife}h`,
    ],
    smartwatch: (s) => [
        s.displaySize && `${s.displaySize}"`,
        hasValue(s.gps) && "GPS",
        s.batteryLife && `${s.batteryLife} days`,
    ],
};

function getSpecLine(category, specs = {}) {
    const build = SPEC_LINE[category];
    if (!build) return "";
    return build(specs).filter(Boolean).join(" · ");
}

function HeartIcon({ filled }) {
    return (
        <svg
            viewBox="0 0 24 24"
            className="h-5 w-5"
            fill={filled ? "currentColor" : "none"}
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
        >
            <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z" />
        </svg>
    );
}

export default function ProductCard({ product }) {
    const {
        _id,
        name,
        brand,
        category,
        image,
        price,
        discountPrice,
        condition,
        inStock,
        stock,
        specs,
        warrantyType,
        warrantyMonths,
    } = product;

    const { isWishlisted, toggle } = useWishlistActions();
    const liked = isWishlisted(_id);

    const hasDiscount = discountPrice && discountPrice < price;
    const percentOff = hasDiscount ? Math.round(((price - discountPrice) / price) * 100) : 0;
    const specLine = getSpecLine(category, specs);
    const hasWarranty = warrantyType && warrantyType !== "No warranty";
    const lowStock = inStock && stock > 0 && stock <= 5;

    return (
        // relative: niche "stretched link" ei card er sapekkhe poora card cover kore
        <div className="group relative flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white transition-all hover:-translate-y-0.5 hover:shadow-lg">
            {/* Wishlist: z-10, tai link er upore thake */}
            <button
                type="button"
                onClick={() => toggle(product)}
                aria-label={liked ? "Remove from wishlist" : "Add to wishlist"}
                aria-pressed={liked}
                className={`absolute right-2.5 top-2.5 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white shadow transition-colors ${liked ? "text-red-500" : "text-gray-400 hover:text-red-500"
                    }`}
            >
                <HeartIcon filled={liked} />
            </button>

            {/* Image + badges */}
            <div className="relative aspect-square bg-gray-50">
                <img
                    src={image}
                    alt=""
                    loading="lazy"
                    className={`h-full w-full object-contain p-5 transition-transform duration-300 group-hover:scale-105 ${inStock ? "" : "opacity-40 grayscale"
                        }`}
                />

                {hasDiscount && (
                    <span className="absolute left-2.5 top-2.5 rounded-md bg-orange-600 px-2 py-1 text-xs font-semibold text-white">
                        -{percentOff}%
                    </span>
                )}

                {condition && condition !== "New" && (
                    <span className="absolute bottom-2.5 left-2.5 rounded-md bg-gray-800/90 px-2 py-1 text-xs text-white">
                        {condition}
                    </span>
                )}

                {!inStock && (
                    <span className="absolute inset-x-0 bottom-0 bg-gray-900/70 py-1.5 text-center text-xs font-medium text-white">
                        Out of Stock
                    </span>
                )}
            </div>

            {/* Info */}
            <div className="flex flex-1 flex-col gap-1.5 p-3.5">
                <p className="text-xs font-semibold uppercase tracking-wide text-orange-600">{brand}</p>

                <h3 className="line-clamp-2 min-h-[2.5rem] text-sm font-medium leading-5 text-gray-900">
                    {/* Ei ekta Link-ei pura card clickable kore (after:absolute after:inset-0) */}
                    <Link
                        to={`/product/${_id}`}
                        className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:after:rounded-xl focus-visible:after:ring-2 focus-visible:after:ring-orange-600"
                    >
                        {name}
                    </Link>
                </h3>

                {specLine && <p className="line-clamp-1 text-xs text-gray-500">{specLine}</p>}

                <div className="mt-auto pt-2">
                    {hasDiscount ? (
                        <div className="flex flex-wrap items-baseline gap-x-2">
                            <span className="text-lg font-bold text-orange-600">{formatPrice(discountPrice)}</span>
                            <span className="text-xs text-gray-400 line-through">{formatPrice(price)}</span>
                        </div>
                    ) : (
                        <span className="text-lg font-bold text-gray-900">{formatPrice(price)}</span>
                    )}

                    <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs">
                        {hasWarranty && (
                            <span className="text-gray-500">
                                {warrantyType}
                                {warrantyMonths ? ` · ${warrantyMonths} months` : ""}
                            </span>
                        )}
                        {lowStock && <span className="font-medium text-red-600">Only {stock} left</span>}
                    </div>
                </div>
            </div>
        </div>
    );
}