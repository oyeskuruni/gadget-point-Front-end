// src/components/Layout/Footer.jsx
import { Link } from "react-router";
import { FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa";
import { Mail, MapPin, Phone, Smartphone, Truck } from "lucide-react";

/* ---------- Eikhane tomar asol info boshao ---------- */
const SITE_NAME = { first: "Apple", second: "Gadgets" };
const CONTACT = {
    phone: { label: "01XXX-XXXXXX", href: "tel:+8801XXXXXXXXX" }, // TODO: asol number
    email: "support@example.com", // TODO: asol email
    address: "Dhaka, Bangladesh", // TODO: dokan er thikana
};
const SOCIALS = [
    { name: "Facebook", href: "https://facebook.com/", Icon: FaFacebookF }, // TODO: tomar page
    { name: "Instagram", href: "https://instagram.com/", Icon: FaInstagram }, // TODO
    { name: "YouTube", href: "https://youtube.com/", Icon: FaYoutube }, // TODO
];

const SHOP_LINKS = [
    { label: "All Products", to: "/products" },
    { label: "Phone", to: "/products?category=phone" },
    { label: "Tablet", to: "/products?category=tablet" },
    { label: "Laptop", to: "/products?category=laptop" },
    { label: "Headphones", to: "/products?category=headphones" },
    { label: "Smartwatch", to: "/products?category=smartwatch" },
];

const ACCOUNT_LINKS = [
    { label: "My Profile", to: "/profile" },
    { label: "My Orders", to: "/order-history" },
    { label: "Track Order", to: "/order-tracking" },
    { label: "Wishlist", to: "/profile?tab=wishlist" },
    { label: "Cart", to: "/cart-page" },
];

const PAYMENTS = ["Cash on Delivery", "bKash", "Nagad"];

const linkCls = "text-sm text-slate-300 transition-colors hover:text-orange-400";
const headingCls = "mb-4 text-base font-semibold text-white";

function LinkList({ title, links }) {
    return (
        <div>
            <h3 className={headingCls}>{title}</h3>
            <ul className="space-y-2.5">
                {links.map((l) => (
                    <li key={l.to}>
                        <Link to={l.to} className={linkCls}>
                            {l.label}
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default function Footer() {
    return (
        <footer className="mt-20 bg-slate-900 text-slate-300">
            <div className="mx-auto max-w-[1440px] px-4 py-12">
                <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
                    {/* Brand */}
                    <div>
                        <Link
                            to="/"
                            className="inline-flex items-center gap-2"
                            aria-label={`${SITE_NAME.first}${SITE_NAME.second} home`}
                        >
                            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-orange-500 text-white">
                                <Smartphone size={20} />
                            </span>
                            <span className="text-xl font-bold tracking-tight text-white">
                                {SITE_NAME.first}
                                <span className="text-orange-400">{SITE_NAME.second}</span>
                            </span>
                        </Link>

                        <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-400">
                            Phone, tablet, laptop, headphones ar smartwatch. Shob Bangladesh e delivery, cash on delivery
                            ba bKash/Nagad e payment.
                        </p>

                        <div className="mt-5 flex items-center gap-3">
                            {SOCIALS.map(({ name, href, Icon }) => (
                                <a
                                    key={name}
                                    href={href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={name}
                                    className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-600 text-slate-300 transition-colors hover:border-orange-500 hover:bg-orange-500 hover:text-white"
                                >
                                    <Icon size={15} />
                                </a>
                            ))}
                        </div>
                    </div>

                    <LinkList title="Shop" links={SHOP_LINKS} />
                    <LinkList title="My Account" links={ACCOUNT_LINKS} />

                    {/* Contact + delivery */}
                    <div>
                        <h3 className={headingCls}>Contact</h3>
                        <ul className="space-y-3 text-sm">
                            <li>
                                <a href={CONTACT.phone.href} className={`${linkCls} flex items-center gap-2.5`}>
                                    <Phone size={16} className="shrink-0 text-orange-400" />
                                    {CONTACT.phone.label}
                                </a>
                            </li>
                            <li>
                                <a href={`mailto:${CONTACT.email}`} className={`${linkCls} flex items-center gap-2.5`}>
                                    <Mail size={16} className="shrink-0 text-orange-400" />
                                    {CONTACT.email}
                                </a>
                            </li>
                            <li className="flex items-start gap-2.5 text-slate-300">
                                <MapPin size={16} className="mt-0.5 shrink-0 text-orange-400" />
                                {CONTACT.address}
                            </li>
                        </ul>

                        <div className="mt-5 rounded-lg border border-slate-700 p-3 text-sm">
                            <p className="mb-1.5 flex items-center gap-2 font-medium text-white">
                                <Truck size={16} className="text-orange-400" /> Delivery charge
                            </p>
                            <p className="text-slate-400">Dhaka er bhitore ৳60</p>
                            <p className="text-slate-400">Dhaka er baire ৳120</p>
                        </div>
                    </div>
                </div>

                {/* Bottom bar */}
                <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-slate-700 pt-6 md:flex-row">
                    <p className="text-center text-sm text-slate-400 md:text-left">
                        © {new Date().getFullYear()} {SITE_NAME.first}
                        {SITE_NAME.second}. All rights reserved.
                    </p>

                    <div className="flex flex-wrap items-center justify-center gap-2">
                        <span className="mr-1 text-sm text-slate-400">We accept</span>
                        {PAYMENTS.map((p) => (
                            <span
                                key={p}
                                className="rounded-md border border-slate-600 px-2.5 py-1 text-xs font-medium text-slate-200"
                            >
                                {p}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
}