
import { Phone, ShieldCheck, Truck, Wallet } from "lucide-react";

const ITEMS = [
    {
        icon: Truck,
        title: "Fast Delivery",
        text: "Dhaka ৳60 · Outside Dhaka ৳120",
    },
    {
        icon: ShieldCheck,
        title: "Warranty",
        text: "Official warranty on eligible products",
    },
    {
        icon: Wallet,
        title: "Easy Payment",
        text: "Cash on Delivery, bKash, Nagad",
    },
    {
        icon: Phone,
        title: "Need Help?",
        text: "Call us, we're happy to help",
    },
];

export default function TrustStrip() {
    return (
        <section
            aria-label="Why shop with us"
            className="mx-auto w-full max-w-[1440px] px-4 pt-6"
        >
            <ul className="grid grid-cols-2 overflow-hidden border-l border-t border-gray-200 bg-white lg:grid-cols-4">
                {ITEMS.map(({ icon: Icon, title, text }) => (
                    <li
                        key={title}
                        className="group flex min-h-[105px] items-center gap-3 border-b border-r border-gray-200 px-3 py-5 transition-colors hover:bg-gray-50 sm:gap-4 sm:px-5"
                    >
                        {/* Icon */}
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-orange-50 text-orange-600 transition-colors group-hover:bg-orange-100 sm:h-12 sm:w-12">
                            <Icon size={22} strokeWidth={1.7} />
                        </div>

                        {/* Content */}
                        <div className="min-w-0">
                            <h3 className="text-sm font-semibold text-gray-900 sm:text-base">
                                {title}
                            </h3>

                            <p className="mt-1 text-xs leading-relaxed text-gray-500 sm:text-sm">
                                {text}
                            </p>
                        </div>
                    </li>
                ))}
            </ul>
        </section>
    );
}
