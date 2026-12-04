
import { Link } from "react-router";
import { useWishlistActions } from "../../hooks/useWishlist";

const formatPrice = (n) => `৳${Number(n).toLocaleString("en-BD")}`;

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
        image,
        price,
        discountPrice,
        condition,
        inStock,
        stock,
        warrantyType,
        warrantyMonths,
    } = product;

    const { isWishlisted, toggle } = useWishlistActions();
    const liked = isWishlisted(_id);

    const hasDiscount =
        discountPrice && Number(discountPrice) < Number(price);

    const percentOff = hasDiscount
        ? Math.round(((price - discountPrice) / price) * 100)
        : 0;

    const hasWarranty =
        warrantyType && warrantyType !== "No warranty";

    const lowStock = inStock && stock > 0 && stock <= 5;

    return (
        <article className="group relative flex h-full flex-col overflow-hidden border border-gray-200 bg-white p-0 transition-all duration-300 hover:shadow-lg">

            {/* Discount */}
            {hasDiscount && (
                <span className="absolute left-2.5 top-2.5 z-10 rounded-md bg-orange-600 px-2 py-1 text-xs font-semibold text-white">
                    -{percentOff}%
                </span>
            )}

            {/* Wishlist */}
            <button
                type="button"
                onClick={() => toggle(product)}
                aria-label={liked ? "Remove from wishlist" : "Add to wishlist"}
                aria-pressed={liked}
                className={`absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 shadow-sm transition-colors ${liked
                    ? "text-red-500"
                    : "text-gray-400 hover:text-red-500"
                    }`}
            >
                <HeartIcon filled={liked} />
            </button>

            {/* Product Image */}
            <Link
                to={`/product/${_id}`}
                className="block overflow-hidden bg-gray-50"
            >
                <div className="aspect-[4/3] w-full">
                    <img
                        src={image}
                        alt={name}
                        loading="lazy"
                        className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 ${inStock ? "" : "opacity-40 grayscale"
                            }`}
                    />
                </div>
            </Link>

            {/* Condition */}
            <div className="mt-3 min-h-7 px-3">
                {condition && condition !== "New" && (
                    <span className="inline-flex rounded-md bg-gray-700 px-2 py-1 text-xs font-medium text-white">
                        {condition}
                    </span>
                )}

                {!inStock && (
                    <span className="ml-1 inline-flex rounded-md bg-red-600 px-2 py-1 text-xs font-medium text-white">
                        Out of Stock
                    </span>
                )}
            </div>

            {/* Product Info */}
            <div className="flex flex-1 flex-col px-3 pb-3">

                <p className="mt-2 text-xs font-semibold uppercase tracking-wide text-orange-600">
                    {brand}
                </p>

                <h3 className="mt-1 line-clamp-2 min-h-10 text-sm font-medium leading-5 text-gray-900">
                    <Link
                        to={`/product/${_id}`}
                        className="transition-colors hover:text-orange-600"
                    >
                        {name}
                    </Link>
                </h3>

                {/* Price */}
                <div className="mt-3 flex flex-wrap items-baseline gap-x-2">
                    {hasDiscount ? (
                        <>
                            <span className="text-lg font-bold text-orange-600">
                                {formatPrice(discountPrice)}
                            </span>

                            <span className="text-xs text-gray-400 line-through">
                                {formatPrice(price)}
                            </span>
                        </>
                    ) : (
                        <span className="text-lg font-bold text-orange-600">
                            {formatPrice(price)}
                        </span>
                    )}
                </div>

                {/* Warranty */}
                <div className="mt-2 flex flex-wrap items-center justify-between gap-1 text-xs text-gray-500">
                    {hasWarranty ? (
                        <span>
                            {warrantyType}
                            {warrantyMonths
                                ? ` · ${warrantyMonths} months`
                                : ""}
                        </span>
                    ) : (
                        <span />
                    )}

                    {lowStock && (
                        <span className="font-medium text-red-600">
                            Only {stock} left
                        </span>
                    )}
                </div>
            </div>
        </article>
    );
}
