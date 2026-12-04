
import { useHomeData } from "../../hooks/useHome";
import ProductRow, { ProductRowSkeleton } from "./ProductRow";

export default function HomeSections() {
    const { data, isPending, isError } = useHomeData();

    if (isPending) return <ProductRowSkeleton />;
    if (isError) return null;

    const newArrivals = data?.newArrivals || [];

    if (!newArrivals.length) {
        return (
            <p className="py-16 text-center text-gray-500">
                Products shigroi ashche. Abar ashbe!
            </p>
        );
    }

    return (
        <ProductRow
            title="New Arrivals"
            to="/products"
            products={newArrivals}
        />
    );
}
