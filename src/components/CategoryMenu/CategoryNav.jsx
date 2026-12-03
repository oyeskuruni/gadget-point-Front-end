import { useEffect, useRef, useCallback } from "react";
import categories from "./categoryData";
import CategoryItem from "./CategoryItem";

export default function CategoryNav({ openId, setOpenId }) {
    const containerRef = useRef(null);
    const closeTimer = useRef(null);

    const openNow = useCallback(
        (id) => {
            if (closeTimer.current) clearTimeout(closeTimer.current);
            setOpenId(id);
        },
        [setOpenId]
    );

    const scheduleClose = useCallback(() => {
        if (closeTimer.current) clearTimeout(closeTimer.current);
        closeTimer.current = setTimeout(() => setOpenId(null), 150);
    }, [setOpenId]);

    useEffect(() => {
        function onClickOutside(e) {
            if (containerRef.current && !containerRef.current.contains(e.target)) {
                setOpenId(null);
            }
        }
        function onKeyDown(e) {
            if (e.key === "Escape") setOpenId(null);
        }
        document.addEventListener("mousedown", onClickOutside);
        document.addEventListener("keydown", onKeyDown);
        return () => {
            document.removeEventListener("mousedown", onClickOutside);
            document.removeEventListener("keydown", onKeyDown);
            if (closeTimer.current) clearTimeout(closeTimer.current);
        };
    }, [setOpenId]);

    return (
        <nav
            ref={containerRef}
            aria-label="Product categories"
            className="max-w-[1440px] md:w-full sm:w-full mx-auto px-4 py-3 sm:px-6"
        >
            <ul className="flex items-center gap-4 whitespace-nowrap md:gap-5 lg:gap-6 xl:gap-8">
                {categories.map((cat) => (
                    <CategoryItem
                        key={cat.id}
                        category={cat}
                        isOpen={openId === cat.id}
                        onToggle={() => setOpenId(openId === cat.id ? null : cat.id)}
                        onMouseEnter={() => openNow(cat.id)}
                        onMouseLeave={scheduleClose}
                    />
                ))}
            </ul>
        </nav>
    );
}