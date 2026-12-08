import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";
import { toast } from "react-toastify";

const navLinks = [
    { name: "Home", path: "/" },
    { name: "Templates", path: "/templates" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
];

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    const { user, loading, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            await logout();
            toast.success("Logged out");
            setIsOpen(false);
            navigate("/");
        } catch (err) {
            toast.error("Logout failed");
        }
    };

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

                {/* Desktop Right Side (Auth-aware) */}
                <div className="hidden items-center gap-4 md:flex">
                    {loading ? null : user ? (
                        <>
                            <Link
                                to="/profile"
                                className="text-[14px] font-medium text-[#555555] transition-colors hover:text-[#bd8981]"
                            >
                                My Profile
                            </Link>

                            <button
                                onClick={handleLogout}
                                className="bg-[#242424] px-7 py-3.5 text-[12px] font-medium tracking-wide text-white transition-colors duration-200 hover:bg-[#bd8981]"
                            >
                                Logout
                            </button>
                        </>
                    ) : (
                        <Link
                            to="/auth"
                            className="bg-[#242424] px-7 py-3.5 text-[12px] font-medium tracking-wide text-white transition-colors duration-200 hover:bg-[#bd8981]"
                        >
                            Get Started
                        </Link>
                    )}
                </div>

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

                            {loading ? null : user ? (
                                <>
                                    <Link
                                        to="/profile"
                                        onClick={() => setIsOpen(false)}
                                        className="mt-5 border-b border-gray-100 py-4 text-[15px] font-medium text-[#555555]"
                                    >
                                        My Profile
                                    </Link>

                                    <button
                                        onClick={handleLogout}
                                        className="mt-5 bg-[#242424] py-4 text-center text-[12px] font-medium uppercase tracking-wider text-white"
                                    >
                                        Logout
                                    </button>
                                </>
                            ) : (
                                <Link
                                    to="/auth"
                                    onClick={() => setIsOpen(false)}
                                    className="mt-5 bg-[#242424] py-4 text-center text-[12px] font-medium uppercase tracking-wider text-white"
                                >
                                    Get Started
                                </Link>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.header>
    );
};

export default Navbar;