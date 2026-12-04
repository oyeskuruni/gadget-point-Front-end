// src/components/Home/ProductRow.jsx
import ProductCard from "../Products/ProductCard";
import SectionHeader from "./SectionHeader";

// Mobile e side-scroll, desktop e 4 column grid
export default function ProductRow({ title, to, products }) {
    if (!products?.length) return null;

    return (
        <section className="mx-auto w-full max-w-[1440px] px-4 py-8 sm:py-10">
            <SectionHeader title={title} to={to} />

            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
                {products.map((p) => (
                    <li key={p._id} className="w-44 shrink-0 snap-start sm:w-52 md:w-auto">
                        <ProductCard product={p} />
                    </li>
                ))}
            </ul>
        </section>
    );
}

export function ProductRowSkeleton() {
    return (
        <section className="mx-auto w-full max-w-[1440px] animate-pulse px-4 py-8 sm:py-10">
            <div className="mb-8 h-11 w-48 rounded bg-gray-100" />
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                {Array.from({ length: 4 }).map((_, i) => (
                    <div key={i} className="aspect-[3/4] rounded-xl bg-gray-100" />
                ))}
            </div>
        </section>
    );
}