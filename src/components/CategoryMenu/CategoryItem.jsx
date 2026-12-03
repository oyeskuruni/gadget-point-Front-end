import { ChevronDown } from "lucide-react";
import { useState } from "react";

export default function CategoryItem({ category, isOpen, onToggle, onMouseEnter, onMouseLeave }) {

    const [activeSub, setActiveSub] = useState(null);

    return (
        <li className="relative" onMouseEnter={onMouseEnter} onMouseLeave={onMouseLeave}>
            <button
                onClick={onToggle}
                aria-expanded={isOpen}
                className={`group relative flex items-center gap-1 py-3 text-sm font-medium transition-colors duration-200 focus:outline-none ${isOpen ? "text-orange-600" : "text-slate-700 hover:text-orange-600"
                    }`}
            >
                {category.name}
                <ChevronDown
                    size={14}
                    className={`transition-transform duration-200 ${isOpen ? "rotate-180 text-orange-600" : "text-slate-400 group-hover:text-orange-500"
                        }`}
                />

            </button>

            {isOpen && (
                <div className="drop-in absolute left-0 top-full mt-3 z-40 w-56 rounded-sm border border-slate-100 bg-white p-2 shadow-xl shadow-slate-900/5">
                    {category.links.map((item) => (
                        <div
                            key={item.id}
                            className="relative"
                            onMouseEnter={() => setActiveSub(item.title)}
                            onMouseLeave={() => setActiveSub(null)}
                        >
                            <button
                                className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm text-slate-600 hover:bg-orange-50 hover:text-orange-600"
                            >
                                <span>{item.title}</span>
                                {
                                    item.subLinks && item.subLinks.length > 0 && (
                                        <ChevronDown
                                            size={14}
                                            className={`transition-transform duration-200 ${activeSub === item.title ? "rotate-180 text-orange-600" : "text-slate-400 group-hover:text-orange-500"
                                                }`}
                                        />
                                    )
                                }
                            </button>

                            {activeSub === item.title && item.subLinks?.length > 0 && (
                                <div className="absolute left-full top-0 ml-1 w-56 rounded-lg border border-slate-200 bg-white p-2 shadow-xl">
                                    {(item.subLinks || []).map((sub) => (
                                        <a
                                            key={sub}
                                            href="#"
                                            className="block rounded-md px-3 py-2 text-sm text-slate-500 hover:bg-orange-50 hover:text-orange-600"
                                        >
                                            {sub}
                                        </a>
                                    ))}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </li>
    );
}