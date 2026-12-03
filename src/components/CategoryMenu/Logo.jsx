import { Smartphone } from "lucide-react";
import { FONT_DISPLAY } from "./fonts";

export default function Logo() {
    return (
        <a href="#" className="flex shrink-0 items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-orange-500 text-white transition-transform duration-200 hover:scale-105">
                <Smartphone size={15} strokeWidth={2.5} />
            </span>
            <span
                className="hidden text-base font-bold text-white sm:inline"
                style={{ fontFamily: FONT_DISPLAY }}
            >
                AppleGadgets
            </span>
        </a>
    );
}
