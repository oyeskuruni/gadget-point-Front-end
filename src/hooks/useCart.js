import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import api from "../api/axios";
import useAuth from "./useAuth";

export function useCart() {
    const { user } = useAuth();
    return useQuery({
        queryKey: ["cart", user?.id],
        queryFn: async () => {
            const { data } = await api.get("/api/cart");
            return data.data; 
        },
        enabled: !!user,
    });
}

// Mutation er response e puro notun cart ashe, tai seta-i cache e boshiye dei
function useCartMutation(mutationFn) {
    const queryClient = useQueryClient();
    const { user } = useAuth();

    return useMutation({
        mutationFn,
        onSuccess: (cart) => queryClient.setQueryData(["cart", user?.id], cart),
    });
}

export const useAddToCart = () =>
    useCartMutation(({ productId, quantity = 1 }) =>
        api.post("/api/cart", { productId, quantity }).then((r) => r.data.data)
    );

export const useUpdateCartItem = () =>
    useCartMutation(({ productId, quantity }) =>
        api.put(`/api/cart/${productId}`, { quantity }).then((r) => r.data.data)
    );

export const useRemoveCartItem = () =>
    useCartMutation((productId) =>
        api.delete(`/api/cart/${productId}`).then((r) => r.data.data)
    );

export const useClearCart = () =>
    useCartMutation(() => api.delete("/api/cart").then((r) => r.data.data));