// src/components/Admin/AdminProductList/AdminProductList.jsx
import { useState } from "react";
import { Link } from "react-router-dom";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useProducts } from "../../../hooks/useProducts";
import api from "../../../api/axios";

const formatPrice = (n) => `৳${Number(n).toLocaleString("en-BD")}`;

export default function AdminProductList() {
    const queryClient = useQueryClient();
    const [page, setPage] = useState(1);
    const [search, setSearch] = useState("");

    const { data, isPending, isError, error, isFetching } = useProducts({
        page,
        limit: 10,
        search: search || undefined,
    });

    const deleteProduct = useMutation({
        mutationFn: (id) => api.delete(`/products/${id}`),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["products"] });
            queryClient.invalidateQueries({ queryKey: ["category-counts"] });
            queryClient.invalidateQueries({ queryKey: ["brands"] });
        },
    });

    const handleDelete = (product) => {
        if (window.confirm(`"${product.name}" delete korbe? Eta ar ferot ashbe na.`)) {
            deleteProduct.mutate(product._id);
        }
    };

    const products = data?.data ?? [];
    const pages = data?.pages ?? 1;

    return (
        <div className="mx-auto max-w-6xl px-4 py-8">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                <h1 className="text-2xl font-semibold text-gray-900">
                    Manage products {data && <span className="text-base font-normal text-gray-500">({data.total})</span>}
                </h1>
                <Link
                    to="/admin/add-product"
                    className="rounded-md bg-orange-600 px-4 py-2 text-sm font-medium text-white hover:bg-orange-700"
                >
                    + Add product
                </Link>
            </div>

            <input
                type="search"
                placeholder="Search by name, brand, model..."
                value={search}
                onChange={(e) => {
                    setSearch(e.target.value);
                    setPage(1);
                }}
                className="mb-5 w-full rounded-lg border border-gray-300 p-3 text-sm"
            />

            {deleteProduct.isError && (
                <p className="mb-3 text-sm text-red-600" role="alert">
                    {deleteProduct.error.response?.data?.message || "Delete korte problem hoyeche."}
                </p>
            )}

            {isPending ? (
                <p className="py-16 text-center text-gray-500">Loading...</p>
            ) : isError ? (
                <p className="py-16 text-center text-red-600">{error.message}</p>
            ) : products.length === 0 ? (
                <p className="py-16 text-center text-gray-500">No products found.</p>
            ) : (
                <div className={`overflow-x-auto rounded-lg border border-gray-200 ${isFetching ? "opacity-60" : ""}`}>
                    <table className="w-full min-w-[640px] text-left text-sm">
                        <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                            <tr>
                                <th className="px-4 py-3">Product</th>
                                <th className="px-4 py-3">Category</th>
                                <th className="px-4 py-3">Price</th>
                                <th className="px-4 py-3">Stock</th>
                                <th className="px-4 py-3 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {products.map((p) => (
                                <tr key={p._id}>
                                    <td className="px-4 py-3">
                                        <div className="flex items-center gap-3">
                                            <img src={p.image} alt="" className="h-12 w-12 rounded border bg-gray-50 object-contain" />
                                            <div className="min-w-0">
                                                <p className="line-clamp-1 font-medium text-gray-900">{p.name}</p>
                                                <p className="text-xs text-gray-500">{p.brand}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-4 py-3 capitalize">{p.category}</td>
                                    <td className="px-4 py-3">
                                        {formatPrice(p.discountPrice || p.price)}
                                        {p.discountPrice ? (
                                            <span className="ml-1 text-xs text-gray-400 line-through">{formatPrice(p.price)}</span>
                                        ) : null}
                                    </td>
                                    <td className="px-4 py-3">
                                        <span className={p.stock > 0 ? "text-gray-800" : "font-medium text-red-600"}>
                                            {p.stock > 0 ? p.stock : "Out"}
                                        </span>
                                    </td>
                                    <td className="px-4 py-3 text-right">
                                        <Link
                                            to={`/admin/edit-product/${p._id}`}
                                            className="mr-2 rounded border border-gray-300 px-3 py-1 text-xs hover:border-orange-500 hover:text-orange-600"
                                        >
                                            Edit
                                        </Link>
                                        <button
                                            type="button"
                                            onClick={() => handleDelete(p)}
                                            disabled={deleteProduct.isPending}
                                            className="rounded border border-red-200 px-3 py-1 text-xs text-red-600 hover:bg-red-50 disabled:opacity-50"
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {pages > 1 && (
                <div className="mt-6 flex items-center justify-center gap-5">
                    <button
                        disabled={page === 1}
                        onClick={() => setPage((p) => p - 1)}
                        className="rounded border px-4 py-2 text-sm disabled:opacity-40"
                    >
                        Previous
                    </button>
                    <span className="text-sm">
                        Page {page} of {pages}
                    </span>
                    <button
                        disabled={page >= pages}
                        onClick={() => setPage((p) => p + 1)}
                        className="rounded border px-4 py-2 text-sm disabled:opacity-40"
                    >
                        Next
                    </button>
                </div>
            )}
        </div>
    );
}