
import { User, Plus } from "lucide-react";
import { Link } from "react-router-dom";
import useAuth from "../../hooks/useAuth";
import { Heart } from "lucide-react";
import { useWishlistActions } from "../../hooks/useWishlist";
import { useCart } from "../../hooks/useCart";

export default function IconActions() {
    const { user, isAdmin } = useAuth();
    const { data: cart } = useCart();

    const { count } = useWishlistActions();


    return (
        <div className="flex shrink-0 items-center gap-2">

            {user ? (
                <>
                    {isAdmin && (
                        <Link
                            to="/admin/add-product"
                            className="flex items-center gap-1 rounded-full bg-orange-500 px-3 py-2 text-sm text-white hover:bg-orange-600"
                        >
                            <Plus size={16} />
                            Add Product
                        </Link>
                    )}

                    {/* Profile Link */}
                    <Link
                        to="/profile"
                        aria-label="My Profile"
                        className="hidden items-center gap-2 text-sm text-white hover:text-orange-400 sm:flex"
                    >
                        <span className="flex h-8 w-8 items-center justify-center overflow-hidden rounded-full text-xs font-semibold">
                            {user.avatar ? (
                                <img
                                    src={user.avatar}
                                    alt={user.name || "User"}
                                    referrerPolicy="no-referrer"
                                    className="h-full w-full object-cover"
                                />
                            ) : (
                                <span>{user.name?.[0]?.toUpperCase()}</span>
                            )}
                        </span>

                        {user.name}
                    </Link>
                    <Link
                        to="/profile?tab=wishlist"
                        aria-label="Wishlist"
                        className="relative flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
                    >
                        <Heart size={16} />

                        {count > 0 && (
                            <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-orange-500 px-1 text-[10px]">
                                {count}
                            </span>
                        )}
                    </Link>
                </>
            ) : (
                <>
                    <Link
                        to="/login"
                        aria-label="Login"
                        className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
                    >
                        <User size={16} />
                    </Link>

                    <Link
                        to="/register"
                        className="hidden text-sm text-white hover:text-orange-400 sm:block"
                    >
                        Register
                    </Link>
                </>
            )}

            {/* Cart */}
            <Link to="/cart-page" className="relative">
                Cart
                {cart?.totalItems > 0 && (
                    <span className="absolute -right-3 -top-2 grid h-5 min-w-5 place-items-center rounded-full bg-orange-600 px-1 text-[10px] font-semibold text-white">
                        {cart.totalItems}
                    </span>
                )}
            </Link>

        </div>
    );
}
