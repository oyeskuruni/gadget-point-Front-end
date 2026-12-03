import { useEffect, useState } from "react";
import { ChevronDown, X } from "lucide-react";
import categories from "./categoryData";

// ─── Level 3: leaf link ───────────────────────────────────────────────────────
function SubLinkItem({ label, onClose }) {
    return (
        <a
            href={`#${label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
            onClick={onClose}
            className="block rounded-md px-2.5 py-1.5 text-xs font-medium text-slate-500 transition-all hover:bg-white hover:text-orange-600 hover:shadow-sm"
        >
            {label}
        </a>
    );
}

// ─── Level 2 + 3: subcategory row with its own sub-accordion ─────────────────
function SubcategoryItem({ item, isOpen, onToggle, onClose }) {
    const hasChildren = item.subLinks && item.subLinks.length > 0;

    return (
        <div className="rounded-lg overflow-hidden">
            {/* Level 2 trigger */}
            <button
                type="button"
                onClick={(e) => {
                    e.stopPropagation();
                    if (hasChildren) onToggle();
                }}
                className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm font-semibold transition-colors ${isOpen
                    ? "bg-orange-50/80 text-orange-700"
                    : "text-slate-700 hover:bg-slate-100/80 hover:text-slate-900"
                    }`}
            >
                <span className="flex items-center gap-2">
                    <span
                        className={`h-1.5 w-1.5 rounded-full transition-colors ${isOpen ? "bg-orange-500" : "bg-slate-300"
                            }`}
                    />
                    {item.title}
                </span>
                {hasChildren && (
                    <ChevronDown
                        size={14}
                        className={`text-slate-400 transition-transform duration-300 ${isOpen ? "rotate-180 text-orange-600" : ""
                            }`}
                    />
                )}
            </button>

            {/* Level 3 accordion */}
            {hasChildren && (
                <div
                    className={`grid transition-all duration-300 ease-in-out ${isOpen
                        ? "grid-rows-[1fr] opacity-100 pb-2"
                        : "grid-rows-[0fr] opacity-0 overflow-hidden"
                        }`}
                >
                    <div className="overflow-hidden">
                        <div className="ml-5 mt-1 space-y-1 border-l-2 border-slate-200/80 pl-3">
                            {item.subLinks.map((sub) => (
                                <SubLinkItem key={sub} label={sub} onClose={onClose} />
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

// ─── Level 1 + 2: category row ────────────────────────────────────────────────
function MobileDrawerCategoryItem({ cat, isCategoryOpen, onToggleCategory, onCloseDrawer }) {
    const [activeSub, setActiveSub] = useState(null);

    // Reset Level 2 whenever this category collapses
    useEffect(() => {
        if (!isCategoryOpen) setActiveSub(null);
    }, [isCategoryOpen]);

    return (
        <div className="group">
            {/* Level 1 trigger */}
            <button
                onClick={onToggleCategory}
                aria-expanded={isCategoryOpen}
                className="flex w-full items-center justify-between px-5 py-3.5 text-left text-sm font-bold text-slate-900 transition-colors hover:bg-slate-50"
            >
                <span className="tracking-tight">{cat.name}</span>
                <div
                    className={`flex h-6 w-6 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition-transform duration-300 ${isCategoryOpen ? "rotate-180 bg-orange-50 text-orange-600" : ""
                        }`}
                >
                    <ChevronDown size={14} />
                </div>
            </button>

            {/* Level 2 container */}
            <div
                className={`grid transition-all duration-300 ease-in-out ${isCategoryOpen
                    ? "grid-rows-[1fr] opacity-100"
                    : "grid-rows-[0fr] opacity-0 overflow-hidden"
                    }`}
            >
                <div className="overflow-hidden bg-slate-50/70">
                    {cat.links && (
                        <div className="space-y-1 px-3 py-2">
                            {cat.links.map((item) => (
                                <SubcategoryItem
                                    key={item.id}
                                    item={item}
                                    isOpen={activeSub === item.id}
                                    onToggle={() =>
                                        setActiveSub((prev) => (prev === item.id ? null : item.id))
                                    }
                                    onClose={onCloseDrawer}
                                />
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

// ─── Drawer root ──────────────────────────────────────────────────────────────
export default function MobileDrawer({ isOpen, onClose }) {
    const [openId, setOpenId] = useState(null);

    // Lock background scroll
    useEffect(() => {
        document.body.style.overflow = isOpen ? "hidden" : "";
        return () => { document.body.style.overflow = ""; };
    }, [isOpen]);

    // Close on Escape
    useEffect(() => {
        const onKeyDown = (e) => { if (e.key === "Escape") onClose(); };
        document.addEventListener("keydown", onKeyDown);
        return () => document.removeEventListener("keydown", onKeyDown);
    }, [onClose]);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 md:hidden">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-slate-950/50 backdrop-blur-sm transition-opacity duration-300"
                onClick={onClose}
            />

            {/* Drawer panel */}
            <div className="absolute left-0 top-0 h-full w-80 max-w-[85vw] overflow-y-auto bg-white shadow-2xl transition-transform duration-300 ease-out">
                {/* Header */}
                <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-100 bg-white/95 px-5 py-4 backdrop-blur-md">
                    <span className="text-lg font-bold tracking-tight text-slate-900">
                        Categories
                    </span>
                    <button
                        onClick={onClose}
                        aria-label="Close menu"
                        className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition-colors hover:bg-slate-200"
                    >
                        <X size={18} />
                    </button>
                </div>

                {/* Level 1 list */}
                <div className="divide-y divide-slate-100 py-2">
                    {categories.map((cat) => (
                        <MobileDrawerCategoryItem
                            key={cat.id}
                            cat={cat}
                            isCategoryOpen={openId === cat.id}
                            onToggleCategory={() =>
                                // KEY FIX: one category open at a time — clicking a new one
                                // closes the previous one automatically
                                setOpenId((prev) => (prev === cat.id ? null : cat.id))
                            }
                            onCloseDrawer={onClose}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
}