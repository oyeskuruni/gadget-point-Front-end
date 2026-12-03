// src/hooks/useWishlist.js
import { useMemo } from "react";
import { useLocation, useNavigate } from "react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import api from "../api/axios";
import useAuth from "./useAuth";

// Cache key e user id: ek user logout kore onno user login korle purono wishlist dekha jabe na
const wishlistKey = (userId) => ["wishlist", userId];

// tomar user object e id "_id" ba "id" je naam-ei thakuk kaj korbe
const getUserId = (user) => user?._id || user?.id;

// Wishlist er product list (WishlistPage e use hoy)
export function useWishlist() {
    const { user } = useAuth();
    const userId = getUserId(user);

    return useQuery({
        queryKey: wishlistKey(userId),
        queryFn: async () => (await api.get("/wishlist")).data.data,
        enabled: Boolean(userId), // login na thakle request-i jabe na
    });
}

// Heart button er jonno: isWishlisted(id) ar toggle(product)
export function useWishlistActions() {
    const { user } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const queryClient = useQueryClient();
    const key = wishlistKey(getUserId(user));

    const { data: items = [] } = useWishlist();
    const ids = useMemo(() => new Set(items.map((p) => p._id)), [items]);

    const mutation = useMutation({
        mutationFn: ({ product, add }) =>
            add ? api.post(`/wishlist/${product._id}`) : api.delete(`/wishlist/${product._id}`),

        // Optimistic update: server er jonno na theke age-i UI te heart bodle dei
        onMutate: async ({ product, add }) => {
            await queryClient.cancelQueries({ queryKey: key });
            const previous = queryClient.getQueryData(key);

            queryClient.setQueryData(key, (old = []) =>
                add
                    ? [product, ...old.filter((p) => p._id !== product._id)]
                    : old.filter((p) => p._id !== product._id)
            );

            return { previous };
        },

        // Server e fail korle ager obostha e ferot
        onError: (_error, _vars, context) => {
            if (context?.previous) queryClient.setQueryData(key, context.previous);
        },

        // Shesh e server er asol data diye sync
        onSettled: () => queryClient.invalidateQueries({ queryKey: key }),
    });

    const isWishlisted = (productId) => ids.has(productId);

    const toggle = (product) => {
        // Login na thakle login page e pathao, login er por abar ei page e ferot ashbe
        if (!user) {
            navigate("/login", { state: { from: location } });
            return;
        }
        mutation.mutate({ product, add: !ids.has(product._id) });
    };

    return { isWishlisted, toggle, count: items.length };
}