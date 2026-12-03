import {
    FaFacebookF,
    FaInstagram,
    FaLinkedinIn,
    FaYoutube
} from "react-icons/fa";

const Footer = () => {
    return (
        <footer className="bg-base-200 border-t border-base-300 mt-20">

            <div className="max-w-[1440px] mx-auto px-4 py-12">

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

                    {/* Brand */}
                    <div>
                        <h2 className="text-2xl font-bold text-primary">
                            ShopSmart
                        </h2>

                        <p className="mt-4 text-sm text-base-content/70 leading-relaxed">
                            Your trusted online shopping destination.
                            Discover quality products, secure payments,
                            and fast delivery across Bangladesh.
                        </p>

                        <div className="flex items-center gap-3 mt-5">
                            <a
                                href="#"
                                className="btn btn-sm btn-circle btn-outline"
                            >
                                <FaFacebookF />
                            </a>

                            <a
                                href="#"
                                className="btn btn-sm btn-circle btn-outline"
                            >
                                <FaInstagram />
                            </a>

                            <a
                                href="#"
                                className="btn btn-sm btn-circle btn-outline"
                            >
                                <FaLinkedinIn />
                            </a>

                            <a
                                href="#"
                                className="btn btn-sm btn-circle btn-outline"
                            >
                                <FaYoutube />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="footer-title">
                            Quick Links
                        </h3>

                        <ul className="space-y-2">
                            <li>
                                <a className="link link-hover">
                                    Home
                                </a>
                            </li>

                            <li>
                                <a className="link link-hover">
                                    Products
                                </a>
                            </li>

                            <li>
                                <a className="link link-hover">
                                    Categories
                                </a>
                            </li>

                            <li>
                                <a className="link link-hover">
                                    Offers
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Customer Service */}
                    <div>
                        <h3 className="footer-title">
                            Customer Service
                        </h3>

                        <ul className="space-y-2">
                            <li>
                                <a className="link link-hover">
                                    Contact Us
                                </a>
                            </li>

                            <li>
                                <a className="link link-hover">
                                    FAQ
                                </a>
                            </li>

                            <li>
                                <a className="link link-hover">
                                    Return Policy
                                </a>
                            </li>

                            <li>
                                <a className="link link-hover">
                                    Shipping Policy
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h3 className="footer-title">
                            Newsletter
                        </h3>

                        <p className="text-sm text-base-content/70 mb-4">
                            Subscribe to get updates on new arrivals
                            and special offers.
                        </p>

                        <div className="join w-full">
                            <input
                                type="email"
                                placeholder="Your email"
                                className="input input-bordered join-item w-full"
                            />

                            <button className="btn btn-primary join-item">
                                Subscribe
                            </button>
                        </div>
                    </div>

                </div>

                {/* Bottom Footer */}
                <div className="border-t border-base-300 mt-10 pt-6">

                    <div className="flex flex-col md:flex-row items-center justify-between gap-4">

                        <p className="text-sm text-base-content/70 text-center md:text-left">
                            © {new Date().getFullYear()} ShopSmart.
                            All rights reserved.
                        </p>

                        <div className="flex flex-wrap justify-center gap-4 text-sm">
                            <a className="link link-hover">
                                Privacy Policy
                            </a>

                            <a className="link link-hover">
                                Terms & Conditions
                            </a>

                            <a className="link link-hover">
                                Refund Policy
                            </a>
                        </div>

                    </div>

                </div>

            </div>

        </footer>
    );
};

export default Footer;