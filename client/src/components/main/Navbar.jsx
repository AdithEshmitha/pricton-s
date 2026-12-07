
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

const navLinks = [
    { name: "Home", path: "/" },
    { name: "Templates", path: "/templates" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
];

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <motion.header
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="fixed left-0 top-0 z-50 w-full border-b border-gray-100 bg-white"
        >
            <nav className="mx-auto flex h-19.5 max-w-7xl items-center justify-between px-6 md:px-0">

                {/* Logo */}
                <Link
                    to="/"
                    onClick={() => setIsOpen(false)}
                    className="font-serif text-[29px] font-semibold tracking-tight text-[#242424]"
                >
                    Pricton<span className="text-[#bd8981]">S</span>
                </Link>

                {/* Desktop Navigation */}
                <div className="hidden items-center gap-10 md:flex">
                    {navLinks.map((link) => (
                        <NavLink
                            key={link.name}
                            to={link.path}
                            className={({ isActive }) =>
                                `text-[14px] font-medium transition-colors duration-200 ${isActive
                                    ? "text-[#bd8981]"
                                    : "text-[#555555] hover:text-[#bd8981]"
                                }`
                            }
                        >
                            {link.name}
                        </NavLink>
                    ))}
                </div>

                {/* Desktop CTA */}
                <Link
                    to="/auth"
                    className="hidden bg-[#242424] px-7 py-3.5 text-[12px] font-medium tracking-wide text-white transition-colors duration-200 hover:bg-[#bd8981] md:inline-flex"
                >
                    Get Started
                </Link>

                {/* Mobile Menu Button */}
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    aria-label={isOpen ? "Close menu" : "Open menu"}
                    aria-expanded={isOpen}
                    className="flex h-10 w-10 items-center justify-center text-[#242424] md:hidden"
                >
                    {isOpen ? <X size={25} /> : <Menu size={25} />}
                </button>
            </nav>

            {/* Mobile Navigation */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden border-t border-gray-100 bg-white md:hidden"
                    >
                        <div className="flex flex-col px-6 py-5">
                            {navLinks.map((link) => (
                                <NavLink
                                    key={link.name}
                                    to={link.path}
                                    onClick={() => setIsOpen(false)}
                                    className={({ isActive }) =>
                                        `border-b border-gray-100 py-4 text-[15px] font-medium ${isActive ? "text-[#bd8981]" : "text-[#555555]"
                                        }`
                                    }
                                >
                                    {link.name}
                                </NavLink>
                            ))}

                            <Link
                                to="/contact"
                                onClick={() => setIsOpen(false)}
                                className="mt-5 bg-[#242424] py-4 text-center text-[12px] font-medium uppercase tracking-wider text-white"
                            >
                                Get Started
                            </Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.header>
    );
};

export default Navbar;
