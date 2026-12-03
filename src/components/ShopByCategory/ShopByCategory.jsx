import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import api from "../../api/axios";

const categories = [
    {
        id: "all",
        name: "All",
        image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?q=80&w=300&auto=format&fit=crop",
    },
    {
        id: "headphones",
        name: "Headphones",
        image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?q=80&w=300&auto=format&fit=crop",
    },
    {
        id: "smartwatch",
        name: "Smartwatch",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=300&auto=format&fit=crop",
    },
    {
        id: "phone",
        name: "Phone",
        image: "https://images.unsplash.com/photo-1592286927505-1def25115558?q=80&w=300&auto=format&fit=crop",
    },
    {
        id: "tablet",
        name: "Tablet",
        image: "https://images.unsplash.com/photo-1561154464-82e9adf32764?q=80&w=300&auto=format&fit=crop",
    },
    {
        id: "laptop",
        name: "Laptop",
        image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=300&auto=format&fit=crop",
    },
];

function CategoryCard({ category, count }) {
    return (
        <Link
            to={
                category.id === "all"
                    ? "/products"
                    : `/products?category=${category.id}`
            }
            className="w-full"
        >
            <div className="flex flex-col items-center justify-start border-b border-r border-gray-200 bg-white p-4 transition-shadow hover:shadow-md">

                <div className="mb-3 flex h-24 w-24 items-center justify-center sm:h-28 sm:w-28">
                    <img
                        src={category.image}
                        alt={category.name}
                        className="max-h-full max-w-full object-contain"
                    />
                </div>

                <h3 className="text-center text-sm font-medium leading-tight text-gray-800 sm:text-base">
                    {category.name}
                </h3>

                <p className="mt-1 text-xs text-gray-400">
                    {count} Items
                </p>
            </div>
        </Link>
    );
}

export default function CategoriesSection() {
    const { data: counts = {}, isPending } = useQuery({
        queryKey: ["category-counts"],
        queryFn: async () => {
            const { data } = await api.get("/api/products/category-counts");
            return data.data; // { all: 20, phone: 8, ... }
        },
    });

    return (
        <section className="mx-auto w-full max-w-[1440px] px-4 py-10 sm:py-14">

            <div className="relative mb-6 sm:mb-8">
                <div
                    className="inline-block bg-orange-600 px-6 py-2.5 pr-10 text-lg font-bold text-white sm:text-xl"
                    style={{
                        clipPath: "polygon(0 0, 88% 0, 100% 100%, 0 100%)",
                    }}
                >
                    Categories
                </div>

                <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-orange-600" />
            </div>

            <div className="grid grid-cols-2 border-l border-t border-gray-200 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8">
                {categories.map((category) => (
                    <CategoryCard
                        key={category.id}
                        category={category}
                        count={isPending ? "..." : counts[category.id] ?? 0}
                    />
                ))}
            </div>
        </section>
    );
}