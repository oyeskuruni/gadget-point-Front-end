// src/hooks/useAdmin.js
import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import api from "../api/axios";

export function useAdminStats() {
    return useQuery({
        queryKey: ["admin", "stats"],
        queryFn: async () => (await api.get("/api/admin/stats")).data.data,
        refetchInterval: 60_000, // ekta minute por por nijei refresh
    });
}

export function useAdminOrders(params) {
    return useQuery({
        queryKey: ["admin", "orders", params],
        queryFn: async () => (await api.get("/api/admin/orders", { params })).data, // { data, counts, page, pages, total }
        placeholderData: keepPreviousData,
    });
}

// Order bodlale dashboard, order list, customer er order page, stock shob refresh hoy
function useOrderMutation(mutationFn) {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["admin"] });
            queryClient.invalidateQueries({ queryKey: ["orders"] });
            queryClient.invalidateQueries({ queryKey: ["order"] });
            queryClient.invalidateQueries({ queryKey: ["products"] }); // cancel e stock ferot ashe
            queryClient.invalidateQueries({ queryKey: ["product"] });
        },
    });
}

export const useUpdateOrderStatus = () =>
    useOrderMutation(({ id, status }) => api.patch(`/api/admin/orders/${id}/status`, { status }).then((r) => r.data));

export const useUpdatePaymentStatus = () =>
    useOrderMutation(({ id, paymentStatus }) =>
        api.patch(`/api/admin/orders/${id}/payment`, { paymentStatus }).then((r) => r.data)
    );