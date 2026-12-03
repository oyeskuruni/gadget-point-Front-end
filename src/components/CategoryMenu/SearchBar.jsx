import { Search } from "lucide-react";

export default function SearchBar() {
    return (
        <div className="relative mx-auto w-full max-w-xl flex-1">
            <Search
                size={16}
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
                type="text"
                placeholder="Search for phones, laptops, gadgets..."
                className="w-full rounded-full border-0 bg-slate-100 py-2.5 pl-10 pr-4 text-sm text-slate-700 placeholder:text-slate-400 transition-shadow duration-200 focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
        </div>
    );
}
