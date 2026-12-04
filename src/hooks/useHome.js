// src/hooks/useHome.js
import { useQuery } from "@tanstack/react-query";
import api from "../api/axios";

// Key "products" diye shuru, tai ProductForm theke notun product add korle home o refresh hoy
export function useHomeData() {
    return useQuery({
        queryKey: ["products", "home"],
        queryFn: async () => (await api.get("/api/products/home")).data.data, // { deals, newArrivals, byCategory, brands }
        staleTime: 60_000,
    });
}