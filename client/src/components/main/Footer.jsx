import { Link } from "react-router-dom";

const Footer = () => {
    return (
        <footer className="border-t border-gray-200 bg-white">
            <div className="mx-auto max-w-7xl px-6 md:px-0">

                {/* Main Footer */}
                <div className="grid grid-cols-1 gap-12 py-16 sm:grid-cols-2 lg:grid-cols-4 lg:gap-16">

                    {/* Brand */}
                    <div className="lg:col-span-2">
                        <Link
                            to="/"
                            className="font-serif text-[30px] font-semibold tracking-tight text-[#242424]"
                        >
                            Pricton<span className="text-[#bd8981]">S</span>
                        </Link>

                        <p className="mt-5 max-w-sm text-[14px] leading-7 text-gray-500">
                            We create personalized websites that turn your special moments
                            into beautiful digital experiences. Made to be shared,
                            remembered and cherished.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-[13px] font-semibold uppercase tracking-wider text-[#242424]">
                            Quick Links
                        </h3>

                        <ul className="mt-6 space-y-4">
                            <li>
                                <Link to="/" className="text-[14px] text-gray-500 transition-colors hover:text-[#bd8981]">
                                    Home
                                </Link>
                            </li>
                            <li>
                                <Link to="/templates" className="text-[14px] text-gray-500 transition-colors hover:text-[#bd8981]">
                                    Templates
                                </Link>
                            </li>
                            <li>
                                <Link to="/about" className="text-[14px] text-gray-500 transition-colors hover:text-[#bd8981]">
                                    About Us
                                </Link>
                            </li>
                            <li>
                                <Link to="/contact" className="text-[14px] text-gray-500 transition-colors hover:text-[#bd8981]">
                                    Contact
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h3 className="text-[13px] font-semibold uppercase tracking-wider text-[#242424]">
                            Our Services
                        </h3>

                        <ul className="mt-6 space-y-4">
                            <li>
                                <span className="text-[14px] text-gray-500">
                                    Couple Websites
                                </span>
                            </li>
                            <li>
                                <span className="text-[14px] text-gray-500">
                                    Birthday Websites
                                </span>
                            </li>
                            <li>
                                <span className="text-[14px] text-gray-500">
                                    Anniversary Websites
                                </span>
                            </li>
                            <li>
                                <span className="text-[14px] text-gray-500">
                                    Custom Websites
                                </span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Footer */}
                <div className="flex flex-col gap-4 border-t border-gray-100 py-7 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-[12px] text-gray-400">
                        © {new Date().getFullYear()} PrictonS. All rights reserved.
                    </p>

                    <div className="flex items-center gap-6">
                        <Link
                            to="/privacy-policy"
                            className="text-[12px] text-gray-400 transition-colors hover:text-[#bd8981]"
                        >
                            Privacy Policy
                        </Link>

                        <Link
                            to="/terms"
                            className="text-[12px] text-gray-400 transition-colors hover:text-[#bd8981]"
                        >
                            Terms & Conditions
                        </Link>
                    </div>

                    <p className="text-[12px] text-gray-400">
                        Designed by PrictonS
                    </p>
                </div>

            </div>
        </footer>
    );
};

export default Footer;