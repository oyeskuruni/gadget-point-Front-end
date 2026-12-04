
import { Link } from "react-router";
import { FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa";
import {
    Mail,
    MapPin,
    Phone,
    Smartphone,
    Truck,
    ArrowUpRight,
} from "lucide-react";

const SITE_NAME = {
    first: "Apple",
    second: "Gadgets",
};

const CONTACT = {
    phone: {
        label: "01XXX-XXXXXX",
        href: "tel:+8801XXXXXXXXX",
    },
    email: "support@example.com",
    address: "Dhaka, Bangladesh",
};

const SOCIALS = [
    { name: "Facebook", href: "https://facebook.com/", Icon: FaFacebookF },
    { name: "Instagram", href: "https://instagram.com/", Icon: FaInstagram },
    { name: "YouTube", href: "https://youtube.com/", Icon: FaYoutube },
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

const headingCls =
    "mb-5 text-sm font-bold uppercase tracking-wider text-white";

const linkCls =
    "group inline-flex items-center gap-1 text-sm text-slate-400 transition-colors duration-200 hover:text-orange-400";

function LinkList({ title, links }) {
    return (
        <div>
            <h3 className={headingCls}>{title}</h3>

            <ul className="space-y-3">
                {links.map((item) => (
                    <li key={item.to}>
                        <Link to={item.to} className={linkCls}>
                            <span>{item.label}</span>
                            <ArrowUpRight
                                size={13}
                                className="opacity-0 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                            />
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default function Footer() {
    return (
        <footer className="mt-20 bg-[#111827] text-slate-300">

            {/* Top Accent */}
            <div className="h-1 w-full bg-gradient-to-r from-orange-400 via-orange-600 to-orange-400" />

            <div className="mx-auto max-w-[1440px] px-4">

                {/* Main Footer */}
                <div className="grid grid-cols-1 gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.4fr] lg:gap-12 lg:py-16">

                    {/* Brand Section */}
                    <div>
                        <Link
                            to="/"
                            className="inline-flex items-center gap-3"
                            aria-label={`${SITE_NAME.first}${SITE_NAME.second} home`}
                        >
                            <span className="flex h-11 w-11 items-center justify-center bg-orange-600 text-white">
                                <Smartphone size={23} />
                            </span>

                            <span className="text-2xl font-extrabold tracking-tight text-white">
                                {SITE_NAME.first}
                                <span className="text-orange-500">
                                    {SITE_NAME.second}
                                </span>
                            </span>
                        </Link>

                        <p className="mt-5 max-w-sm text-sm leading-7 text-slate-400">
                            Your trusted destination for smartphones,
                            laptops, tablets, headphones and smartwatches.
                            Quality products and convenient shopping
                            experience across Bangladesh.
                        </p>

                        {/* Social Links */}
                        <div className="mt-6 flex items-center gap-3">
                            {SOCIALS.map(({ name, href, Icon }) => (
                                <a
                                    key={name}
                                    href={href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={name}
                                    className="flex h-10 w-10 items-center justify-center border border-slate-700 text-slate-300 transition-all duration-200 hover:border-orange-500 hover:bg-orange-600 hover:text-white"
                                >
                                    <Icon size={16} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Shop Links */}
                    <LinkList
                        title="Shop"
                        links={SHOP_LINKS}
                    />

                    {/* Account Links */}
                    <LinkList
                        title="My Account"
                        links={ACCOUNT_LINKS}
                    />

                    {/* Contact Section */}
                    <div>
                        <h3 className={headingCls}>Contact Us</h3>

                        <ul className="space-y-4">

                            <li>
                                <a
                                    href={CONTACT.phone.href}
                                    className="group flex items-start gap-3"
                                >
                                    <span className="flex h-9 w-9 shrink-0 items-center justify-center bg-slate-800 text-orange-400 transition-colors group-hover:bg-orange-600 group-hover:text-white">
                                        <Phone size={16} />
                                    </span>

                                    <span>
                                        <span className="block text-xs text-slate-500">
                                            Call Us
                                        </span>
                                        <span className="mt-1 block text-sm text-slate-300 group-hover:text-orange-400">
                                            {CONTACT.phone.label}
                                        </span>
                                    </span>
                                </a>
                            </li>

                            <li>
                                <a
                                    href={`mailto:${CONTACT.email}`}
                                    className="group flex items-start gap-3"
                                >
                                    <span className="flex h-9 w-9 shrink-0 items-center justify-center bg-slate-800 text-orange-400 transition-colors group-hover:bg-orange-600 group-hover:text-white">
                                        <Mail size={16} />
                                    </span>

                                    <span>
                                        <span className="block text-xs text-slate-500">
                                            Email Address
                                        </span>
                                        <span className="mt-1 block break-all text-sm text-slate-300 group-hover:text-orange-400">
                                            {CONTACT.email}
                                        </span>
                                    </span>
                                </a>
                            </li>

                            <li className="flex items-start gap-3">
                                <span className="flex h-9 w-9 shrink-0 items-center justify-center bg-slate-800 text-orange-400">
                                    <MapPin size={16} />
                                </span>

                                <span>
                                    <span className="block text-xs text-slate-500">
                                        Our Location
                                    </span>
                                    <span className="mt-1 block text-sm text-slate-300">
                                        {CONTACT.address}
                                    </span>
                                </span>
                            </li>
                        </ul>

                        {/* Delivery Card */}
                        <div className="mt-6 border border-slate-700 bg-slate-800/50 p-4">
                            <div className="flex items-center gap-2">
                                <Truck size={18} className="text-orange-400" />
                                <h4 className="text-sm font-semibold text-white">
                                    Delivery Information
                                </h4>
                            </div>

                            <div className="mt-4 space-y-3">
                                <div className="flex items-center justify-between text-sm">
                                    <span className="text-slate-400">
                                        Inside Dhaka
                                    </span>
                                    <span className="font-semibold text-white">
                                        ৳60
                                    </span>
                                </div>

                                <div className="h-px bg-slate-700" />

                                <div className="flex items-center justify-between text-sm">
                                    <span className="text-slate-400">
                                        Outside Dhaka
                                    </span>
                                    <span className="font-semibold text-white">
                                        ৳120
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Footer */}
                <div className="border-t border-slate-700 py-6">

                    <div className="flex flex-col items-center justify-between gap-5 lg:flex-row">

                        {/* Copyright */}
                        <p className="text-center text-xs leading-6 text-slate-500 sm:text-sm lg:text-left">
                            © {new Date().getFullYear()}{" "}
                            <span className="font-semibold text-white">
                                {SITE_NAME.first}{SITE_NAME.second}
                            </span>
                            . All rights reserved.
                        </p>

                        {/* Payment Methods */}
                        <div className="flex flex-wrap items-center justify-center gap-2">
                            <span className="mr-1 text-xs text-slate-500">
                                We Accept:
                            </span>

                            {PAYMENTS.map((payment) => (
                                <span
                                    key={payment}
                                    className="border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-300"
                                >
                                    {payment}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
