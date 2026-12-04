
import { Link } from "react-router";
import SectionHeader from "./SectionHeader";

const categories = [
    {
        id: "all",
        name: "All Products",
        image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?q=80&w=300&auto=format&fit=crop",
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
];

function CategoryCard({ category }) {
    return (
        <Link
            to={
                category.id === "all"
                    ? "/products"
                    : `/products?category=${category.id}`
            }
            className="group flex min-h-[145px] flex-col items-center justify-center gap-2 border-r border-b border-gray-200 bg-white px-2 py-4 text-center transition-colors hover:bg-gray-50 sm:min-h-[155px] sm:gap-2.5"
        >
            {/* Category Image */}
            <div className="flex h-[75px] w-[75px] items-center justify-center overflow-hidden sm:h-[85px] sm:w-[85px]">
                <img
                    src={category.image}
                    alt={category.name}
                    loading="lazy"
                    className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-110"
                />
            </div>

            {/* Category Name */}
            <h3 className="line-clamp-2 min-h-10 text-sm font-medium leading-5 text-gray-800 transition-colors group-hover:text-orange-600 sm:text-[15px]">
                {category.name}
            </h3>
        </Link>
    );
}

export default function CategoriesSection() {
    return (
        <section className="mx-auto w-full max-w-[1440px] px-4 py-8 sm:py-10">

            <SectionHeader title="Shop by Category" />

            <div className="grid grid-cols-2 overflow-hidden border-l border-t border-gray-200 bg-white sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                {categories.map((category) => (
                    <CategoryCard
                        key={category.id}
                        category={category}
                    />
                ))}
            </div>

        </section>
    );
}
