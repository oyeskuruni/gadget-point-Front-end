import { Menu } from "lucide-react";
import Logo from "./Logo";
import SearchBar from "./SearchBar";
import IconActions from "./IconActions";

export default function UtilityBar({ onOpenMobileMenu }) {
    return (
        <div className="max-w-[1440px] md:w-full sm:w-full mx-auto">
            <div className="flex items-center gap-4 px-4 py-6 sm:px-6">
                {/* Hamburger — small screens only */}
                <button
                    onClick={onOpenMobileMenu}
                    aria-label="Open menu"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-white transition-colors duration-150 hover:bg-white/10 md:hidden"
                >
                    <Menu size={20} />
                </button>

                <Logo />
                <SearchBar />
                <IconActions />
            </div>
        </div>

    );
}
