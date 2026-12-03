// src/hooks/useProducts.js
import { useQuery, keepPreviousData } from "@tanstack/react-query";
import api from "../api/axios";

// params e URL er shob filter thake (category, brand, spec_ram, page ...)
export function useProducts(params, options = {}) {
    return useQuery({
        queryKey: ["products", params],
        queryFn: async () => {
            const { data } = await api.get("/api/products", { params });
            return data; // { success, data, page, pages, total }
        },
        placeholderData: keepPreviousData, // filter change e flicker hobe na
        ...options, // jemon { enabled: false }
    });
}

// Sidebar er Brand filter: oi category te je brand gulo ache
export function useBrands(category) {
    return useQuery({
        queryKey: ["brands", category || "all"],
        queryFn: async () => {
            const { data } = await api.get("/api/products/brands", {
                params: category && category !== "all" ? { category } : {},
            });
            return data.data; // ["Apple", "Samsung", ...]
        },
    });
}

// Single product (ProductDetailsPage e use hoy)
export function useProduct(id) {
    return useQuery({
        queryKey: ["product", id],
        queryFn: async () => {
            const { data } = await api.get(`/api/products/${id}`);
            return data.data; // product object
        },
        enabled: !!id,
    });
}