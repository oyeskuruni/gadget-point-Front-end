import { useInfiniteQuery } from "@tanstack/react-query";
import api from "../../api/axios";
import ProductCard from "../Products/ProductCard";

const PAGE_SIZE = 8; // prothome koyta, ar prottek click e koyta kore aro dekhabe

function SkeletonCard() {
    return (
        <div className="animate-pulse overflow-hidden rounded-lg border border-gray-200 bg-white">
            <div className="aspect-square bg-gray-100" />
            <div className="space-y-2 p-3">
                <div className="h-3 w-1/2 rounded bg-gray-100" />
                <div className="h-4 w-full rounded bg-gray-100" />
                <div className="h-4 w-1/3 rounded bg-gray-100" />
            </div>
        </div>
    );
}

export default function AllProductsSection() {
    const {
        data,
        isPending,
        isError,
        error,
        fetchNextPage,
        hasNextPage,
        isFetchingNextPage,
    } = useInfiniteQuery({
        // "products" diye shuru, tai ProductForm theke add korle auto refresh hobe
        queryKey: ["products", "home-list"],
        initialPageParam: 1,
        queryFn: async ({ pageParam }) => {
            const { data } = await api.get("/api/products", {
                params: { page: pageParam, limit: PAGE_SIZE, sort: "newest" },
            });
            return data; // { data, page, pages, total }
        },
        getNextPageParam: (lastPage) =>
            lastPage.page < lastPage.pages ? lastPage.page + 1 : undefined,
    });

    // shob page er product ek array te
    const products = data?.pages.flatMap((page) => page.data) ?? [];
    const total = data?.pages[0]?.total ?? 0;
    const remaining = total - products.length;

    return (
        <section className="mx-auto w-full max-w-[1440px] px-4 py-10 sm:py-14">
            {/* Header */}
            <div className="relative mb-6 sm:mb-8">
                <div
                    className="inline-block bg-orange-600 px-6 py-2.5 pr-10 text-lg font-bold text-white sm:text-xl"
                    style={{ clipPath: "polygon(0 0, 88% 0, 100% 100%, 0 100%)" }}
                >
                    All Products
                </div>
                <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-orange-600" />
            </div>

            {isPending ? (
                <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
                    {Array.from({ length: PAGE_SIZE }).map((_, i) => (
                        <SkeletonCard key={i} />
                    ))}
                </div>
            ) : isError ? (
                <p className="py-10 text-center text-red-600" role="alert">
                    {error?.response?.data?.message || error.message}
                </p>
            ) : products.length === 0 ? (
                <p className="py-10 text-center text-gray-500">No products found.</p>
            ) : (
                <>
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
                        {products.map((product) => (
                            <ProductCard key={product._id} product={product} />
                        ))}
                    </div>

                    {hasNextPage && (
                        <div className="mt-10 flex justify-center">
                            <button
                                onClick={() => fetchNextPage()}
                                disabled={isFetchingNextPage}
                                className="rounded-md bg-orange-600 px-8 py-3 text-sm font-medium text-white transition-colors hover:bg-orange-700 disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {isFetchingNextPage
                                    ? "Loading..."
                                    : `See More Products (${remaining} more)`}
                            </button>
                        </div>
                    )}
                </>
            )}
        </section>
    );
}