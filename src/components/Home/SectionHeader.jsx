// src/components/Home/SectionHeader.jsx
import { Link } from "react-router";

export default function SectionHeader({ title, to, linkLabel = "View all" }) {
    return (
        <div className="relative mb-6 sm:mb-8">
            <div
                className="inline-block bg-orange-600 px-6 py-2.5 pr-10 text-lg font-bold text-white sm:text-xl"
                style={{ clipPath: "polygon(0 0, 88% 0, 100% 100%, 0 100%)" }}
            >
                {title}
            </div>

            {to && (
                <Link
                    to={to}
                    className="absolute bottom-2 right-0 text-sm font-medium text-orange-600 hover:underline"
                >
                    {linkLabel} →
                </Link>
            )}

            <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-orange-600" />
        </div>
    );
}