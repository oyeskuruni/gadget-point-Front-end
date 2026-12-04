// src/components/Products/ProductList.jsx
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { X } from "lucide-react";
import { useProducts, useBrands } from "../../hooks/useProducts";
import ProductCard from "./ProductCard";
import { CATEGORY_FILTERS, CATEGORY_TABS } from "../../pages/productsPage/ProductFilter/categoryFilters";

const LIMIT = 12;

const SORT_OPTIONS = [
    { value: "newest", label: "Newest" },
    { value: "price_asc", label: "Price: Low to High" },
    { value: "price_desc", label: "Price: High to Low" },
];

export default function ProductList() {
    const [searchParams, setSearchParams] = useSearchParams();
    const [showFilters, setShowFilters] = useState(false); // mobile drawer

    // ---------- URL = single source of truth ----------
    const category = searchParams.get("category") || "all";
    const sort = searchParams.get("sort") || "newest";
    const page = Number(searchParams.get("page") || 1);
    const urlSearch = searchParams.get("search") || ""; // header er search bar eikhane ashe
    const specFilters = CATEGORY_FILTERS[category] || [];

    const getList = (key) => searchParams.get(key)?.split(",").filter(Boolean) || [];

    const setParam = (key, value) => {
        const next = new URLSearchParams(searchParams);
        value ? next.set(key, value) : next.delete(key);
        if (key !== "page") next.set("page", "1");
        setSearchParams(next);
    };

    // category change korle ager category r spec filter bad jabe
    const changeCategory = (id) => {
        setSearchParams(id === "all" ? {} : { category: id });
    };

    const toggleValue = (key, option) => {
        const current = getList(key);
        const updated = current.includes(option)
            ? current.filter((o) => o !== option)
            : [...current, option];
        setParam(key, updated.join(","));
    };

    // filter clear korle search ta thake, search alada chip theke clear hobe
    const clearFilters = () => {
        const next = new URLSearchParams();
        if (category !== "all") next.set("category", category);
        if (urlSearch) next.set("search", urlSearch);
        setSearchParams(next);
    };

    const clearSearch = () => setParam("search", "");

    // ---------- Price (Apply button diye) ----------
    const [price, setPrice] = useState({
        min: searchParams.get("minPrice") || "",
        max: searchParams.get("maxPrice") || "",
    });

    useEffect(() => {
        setPrice({
            min: searchParams.get("minPrice") || "",
            max: searchParams.get("maxPrice") || "",
        });
    }, [searchParams]);

    const applyPrice = () => {
        const next = new URLSearchParams(searchParams);
        price.min ? next.set("minPrice", price.min) : next.delete("minPrice");
        price.max ? next.set("maxPrice", price.max) : next.delete("maxPrice");
        next.set("page", "1");
        setSearchParams(next);
    };

    // ---------- Data ----------
    const { data, isPending, isError, error, isFetching } = useProducts({
        ...Object.fromEntries(searchParams),
        limit: LIMIT,
    });
    const { data: brands = [] } = useBrands(category);

    const products = data?.data ?? [];
    const total = data?.total ?? 0;
    const pages = data?.pages ?? 1;

    const activeCount = [...searchParams.keys()].filter(
        (k) => k === "brand" || k === "minPrice" || k === "maxPrice" || k.startsWith("spec_")
    ).length;

    // ---------- Filter sidebar ----------
    const filterPanel = (
        <div className="space-y-1">
            <div className="flex items-center justify-between pb-2">
                <h2 className="text-base font-semibold text-gray-900">Filters</h2>
                {activeCount > 0 && (
                    <button onClick={clearFilters} className="text-sm text-orange-600 hover:underline">
                        Clear all
                    </button>
                )}
            </div>

            <details open className="border-t border-gray-200 py-3">
                <summary className="cursor-pointer text-sm font-medium text-gray-800">Price (৳)</summary>
                <div className="mt-3 flex items-center gap-2">
                    <input
                        type="number"
                        min="0"
                        placeholder="Min"
                        value={price.min}
                        onChange={(e) => setPrice({ ...price, min: e.target.value })}
                        className="w-full rounded-md border border-gray-300 px-2 py-1.5 text-sm"
                    />
                    <span className="text-gray-400">-</span>
                    <input
                        type="number"
                        min="0"
                        placeholder="Max"
                        value={price.max}
                        onChange={(e) => setPrice({ ...price, max: e.target.value })}
                        className="w-full rounded-md border border-gray-300 px-2 py-1.5 text-sm"
                    />
                </div>
                <button
                    onClick={applyPrice}
                    className="mt-2 w-full rounded-md bg-orange-600 py-1.5 text-sm text-white hover:bg-orange-700"
                >
                    Apply
                </button>
            </details>

            {brands.length > 0 && (
                <FilterGroup
                    title="Brand"
                    options={brands}
                    selected={getList("brand")}
                    onToggle={(o) => toggleValue("brand", o)}
                />
            )}

            {specFilters.map((f) => (
                <FilterGroup
                    key={`${category}-${f.name}`}
                    title={f.label}
                    options={f.options}
                    selected={getList(`spec_${f.name}`)}
                    onToggle={(o) => toggleValue(`spec_${f.name}`, o)}
                />
            ))}
        </div>
    );

    return (
        <div className="mx-auto w-full max-w-[1440px] px-4 py-8">
            <h1 className="mb-5 text-2xl font-bold capitalize text-gray-900">
                {category === "all" ? "Our Products" : category}
            </h1>

            {/* Category tabs */}
            <div className="mb-8 flex flex-wrap gap-2">
                {CATEGORY_TABS.map((item) => (
                    <button
                        key={item.id}
                        onClick={() => changeCategory(item.id)}
                        className={`rounded-full border px-4 py-2 text-sm ${category === item.id
                            ? "border-orange-600 bg-orange-600 text-white"
                            : "bg-white text-gray-700 hover:border-orange-400"
                            }`}
                    >
                        {item.label}
                    </button>
                ))}
            </div>

            <div className="flex gap-8">
                {/* Desktop sidebar */}
                <aside className="hidden w-64 shrink-0 lg:block">{filterPanel}</aside>

                {/* Mobile drawer */}
                {showFilters && (
                    <div className="fixed inset-0 z-50 lg:hidden">
                        <div className="absolute inset-0 bg-black/40" onClick={() => setShowFilters(false)} />
                        <div className="absolute right-0 top-0 h-full w-80 max-w-[85%] overflow-y-auto bg-white p-5">
                            <button
                                onClick={() => setShowFilters(false)}
                                className="mb-3 text-sm text-gray-500"
                                aria-label="Close filters"
                            >
                                ✕ Close
                            </button>
                            {filterPanel}
                        </div>
                    </div>
                )}

                <main className="min-w-0 flex-1">
                    <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                        <div className="flex flex-wrap items-center gap-2 text-sm text-gray-500">
                            <span>
                                {total} {total === 1 ? "item" : "items"} found
                            </span>

                            {urlSearch && (
                                <span className="inline-flex items-center gap-1 rounded-full border border-orange-600 bg-orange-50 py-0.5 pl-3 pr-1.5 text-orange-600">
                                    “{urlSearch}”
                                    <button
                                        type="button"
                                        onClick={clearSearch}
                                        aria-label="Clear search"
                                        className="rounded-full p-0.5 transition hover:bg-orange-600 hover:text-white"
                                    >
                                        <X size={14} />
                                    </button>
                                </span>
                            )}
                        </div>

                        <div className="flex items-center gap-2">
                            <button
                                onClick={() => setShowFilters(true)}
                                className="rounded-md border border-gray-300 px-3 py-2 text-sm lg:hidden"
                            >
                                Filters{activeCount > 0 && ` (${activeCount})`}
                            </button>
                            <select
                                value={sort}
                                onChange={(e) => setParam("sort", e.target.value)}
                                className="rounded-md border border-gray-300 px-3 py-2 text-sm"
                                aria-label="Sort products"
                            >
                                {SORT_OPTIONS.map((o) => (
                                    <option key={o.value} value={o.value}>
                                        {o.label}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                    {isPending ? (
                        <p className="py-20 text-center text-gray-500">Loading products...</p>
                    ) : isError ? (
                        <p className="py-20 text-center text-red-600">{error.message}</p>
                    ) : products.length === 0 ? (
                        <div className="py-16 text-center text-gray-500">
                            <p>{urlSearch ? `No products found for “${urlSearch}”.` : "No products found."}</p>
                            <div className="mt-2 flex justify-center gap-4">
                                {urlSearch && (
                                    <button onClick={clearSearch} className="text-orange-600 hover:underline">
                                        Clear search
                                    </button>
                                )}
                                {activeCount > 0 && (
                                    <button onClick={clearFilters} className="text-orange-600 hover:underline">
                                        Clear filters
                                    </button>
                                )}
                            </div>
                        </div>
                    ) : (
                        <div
                            className={`grid grid-cols-2 gap-5 md:grid-cols-3 xl:grid-cols-4 ${isFetching ? "opacity-60" : ""
                                }`}
                        >
                            {products.map((product) => (
                                <ProductCard key={product._id} product={product} />
                            ))}
                        </div>
                    )}

                    {/* Pagination */}
                    {pages > 1 && (
                        <div className="mt-10 flex items-center justify-center gap-5">
                            <button
                                disabled={page === 1}
                                onClick={() => setParam("page", String(page - 1))}
                                className="rounded border px-4 py-2 disabled:opacity-40"
                            >
                                Previous
                            </button>
                            <span>
                                Page {data.page} of {pages}
                            </span>
                            <button
                                disabled={page >= pages}
                                onClick={() => setParam("page", String(page + 1))}
                                className="rounded border px-4 py-2 disabled:opacity-40"
                            >
                                Next
                            </button>
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
}

function FilterGroup({ title, options, selected, onToggle }) {
    return (
        <details open={selected.length > 0 || undefined} className="border-t border-gray-200 py-3">
            <summary className="cursor-pointer text-sm font-medium text-gray-800">
                {title}
                {selected.length > 0 && <span className="ml-1 text-orange-600">({selected.length})</span>}
            </summary>
            <div className="mt-2 space-y-1.5">
                {options.map((o) => (
                    <label key={o} className="flex cursor-pointer items-center gap-2 text-sm text-gray-700">
                        <input
                            type="checkbox"
                            checked={selected.includes(o)}
                            onChange={() => onToggle(o)}
                            className="accent-orange-600"
                        />
                        {o}
                    </label>
                ))}
            </div>
        </details>
    );
}