import { Link } from "react-router";
import { Minus, Plus, ShoppingCart, Trash2 } from "lucide-react";
import {
    useCart,
    useClearCart,
    useRemoveCartItem,
    useUpdateCartItem,
} from "../../hooks/useCart";

const fmt = (n) => Number(n).toLocaleString();

export default function CartPage() {
    const { data: cart, isPending, isError, error } = useCart();
    const update = useUpdateCartItem();
    const remove = useRemoveCartItem();
    const clear = useClearCart();

    const busy = update.isPending || remove.isPending || clear.isPending;
    const actionError =
        update.error?.response?.data?.message ||
        remove.error?.response?.data?.message ||
        clear.error?.response?.data?.message;

    if (isPending) {
        return <p className="py-16 text-center text-gray-500">Loading cart...</p>;
    }

    if (isError) {
        return (
            <p className="py-16 text-center text-red-600" role="alert">
                {error?.response?.data?.message || error.message}
            </p>
        );
    }

    const items = cart?.items ?? [];

    if (items.length === 0) {
        return (
            <div className="mx-auto max-w-md px-4 py-20 text-center">
                <ShoppingCart className="mx-auto mb-3 text-gray-300" size={48} />
                <h1 className="text-xl font-semibold text-gray-900">Tomar cart khali</h1>
                <p className="mt-1 text-sm text-gray-500">Kichu product add kore dekho.</p>
                <Link
                    to="/products"
                    className="mt-5 inline-block rounded-md bg-orange-600 px-6 py-2.5 text-sm font-medium text-white hover:bg-orange-700"
                >
                    Products dekho
                </Link>
            </div>
        );
    }

    // stock shesh hoye gele ba quantity stock er beshi hole checkout block
    const hasIssue = items.some((i) => !i.inStock || i.quantity > i.maxQty);

    return (
        <div className="mx-auto max-w-6xl px-4 py-8">
            <div className="mb-6 flex items-center justify-between">
                <h1 className="text-2xl font-semibold text-gray-900">
                    Shopping cart <span className="text-base font-normal text-gray-500">({cart.totalItems} items)</span>
                </h1>
                <button
                    onClick={() => clear.mutate()}
                    disabled={busy}
                    className="text-sm text-gray-500 hover:text-red-600 disabled:opacity-50"
                >
                    Cart khali koro
                </button>
            </div>

            {actionError && (
                <p className="mb-4 rounded-md bg-red-50 px-4 py-2 text-sm text-red-600" role="alert">
                    {actionError}
                </p>
            )}

            <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
                {/* Items */}
                <ul className="divide-y divide-gray-200 rounded-xl border border-gray-200 bg-white">
                    {items.map(({ product, quantity, unitPrice, lineTotal, inStock, maxQty }) => {
                        const hasDiscount = product.discountPrice && product.discountPrice < product.price;

                        return (
                            <li key={product._id} className="flex gap-4 p-4">
                                <Link
                                    to={`/product/${product._id}`}
                                    className="h-24 w-24 shrink-0 overflow-hidden rounded-lg bg-gray-50"
                                >
                                    <img
                                        src={product.image || product.images?.[0]}
                                        alt={product.name}
                                        className="h-full w-full object-contain"
                                    />
                                </Link>

                                <div className="flex min-w-0 flex-1 flex-col gap-1">
                                    <p className="text-xs uppercase tracking-wide text-gray-500">{product.brand}</p>
                                    <Link
                                        to={`/product/${product._id}`}
                                        className="line-clamp-2 text-sm font-medium text-gray-900 hover:text-orange-600"
                                    >
                                        {product.name}
                                    </Link>

                                    <div className="flex items-baseline gap-2">
                                        <span className="text-sm font-semibold text-gray-900">{fmt(unitPrice)} TK</span>
                                        {hasDiscount && (
                                            <span className="text-xs text-gray-400 line-through">{fmt(product.price)} TK</span>
                                        )}
                                    </div>

                                    {!inStock && (
                                        <p className="text-xs font-medium text-red-600">Out of stock, remove koro</p>
                                    )}
                                    {inStock && quantity > maxQty && (
                                        <p className="text-xs font-medium text-red-600">Matro {maxQty} ta ache</p>
                                    )}

                                    <div className="mt-auto flex items-center justify-between pt-2">
                                        {/* Quantity stepper */}
                                        <div className="inline-flex items-center rounded-md border border-gray-300">
                                            <button
                                                type="button"
                                                aria-label="Quantity komao"
                                                onClick={() => update.mutate({ productId: product._id, quantity: quantity - 1 })}
                                                disabled={busy || quantity <= 1}
                                                className="grid h-8 w-8 place-items-center text-gray-600 hover:bg-gray-50 disabled:opacity-40"
                                            >
                                                <Minus size={14} />
                                            </button>
                                            <span className="w-8 text-center text-sm">{quantity}</span>
                                            <button
                                                type="button"
                                                aria-label="Quantity barao"
                                                onClick={() => update.mutate({ productId: product._id, quantity: quantity + 1 })}
                                                disabled={busy || !inStock || quantity >= maxQty}
                                                className="grid h-8 w-8 place-items-center text-gray-600 hover:bg-gray-50 disabled:opacity-40"
                                            >
                                                <Plus size={14} />
                                            </button>
                                        </div>

                                        <div className="flex items-center gap-4">
                                            <span className="text-sm font-semibold text-gray-900">{fmt(lineTotal)} TK</span>
                                            <button
                                                type="button"
                                                aria-label="Cart theke remove koro"
                                                onClick={() => remove.mutate(product._id)}
                                                disabled={busy}
                                                className="text-gray-400 hover:text-red-600 disabled:opacity-40"
                                            >
                                                <Trash2 size={18} />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </li>
                        );
                    })}
                </ul>

                {/* Summary */}
                <aside className="h-fit rounded-xl border border-gray-200 bg-white p-5">
                    <h2 className="mb-4 font-medium text-gray-900">Order summary</h2>

                    <div className="space-y-2 text-sm">
                        <div className="flex justify-between text-gray-600">
                            <span>Items ({cart.totalItems})</span>
                            <span>{fmt(cart.subtotal)} TK</span>
                        </div>
                        <div className="flex justify-between text-gray-600">
                            <span>Delivery</span>
                            <span className="text-gray-400">Checkout e dekhabe</span>
                        </div>
                    </div>

                    <div className="my-4 border-t border-gray-200" />

                    <div className="flex justify-between text-base font-semibold text-gray-900">
                        <span>Subtotal</span>
                        <span>{fmt(cart.subtotal)} TK</span>
                    </div>

                    {hasIssue ? (
                        <button
                            disabled
                            className="mt-5 w-full cursor-not-allowed rounded-md bg-gray-300 px-4 py-3 text-sm font-medium text-white"
                        >
                            Stock somossa thik koro
                        </button>
                    ) : (
                        <Link
                            to="/checkout"
                            className="mt-5 block w-full rounded-md bg-orange-600 px-4 py-3 text-center text-sm font-medium text-white hover:bg-orange-700"
                        >
                            Checkout e jao
                        </Link>
                    )}

                    <Link to="/products" className="mt-3 block text-center text-sm text-orange-600 hover:underline">
                        Shopping chalie jao
                    </Link>
                </aside>
            </div>
        </div>
    );
}