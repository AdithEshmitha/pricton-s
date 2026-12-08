import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Eye, EyeOff, ArrowLeft } from "lucide-react";
import { toast } from "react-toastify";
import { AuthContext } from "../../context/AuthContext";

const Auth = () => {
    const [activeTab, setActiveTab] = useState("login");
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");

    const { login, register } = useContext(AuthContext);
    const navigate = useNavigate();

    const isLogin = activeTab === "login";

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        if (error) setError("");
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!isLogin && formData.password !== formData.confirmPassword) {
            toast.error("Passwords do not match");
            return;
        }

        try {
            if (isLogin) {
                await login(formData.email, formData.password);
                toast.success("Login successful");
            } else {
                await register({
                    fullName: formData.name,
                    email: formData.email,
                    password: formData.password,
                });

                toast.success("Registration successful");
            }

            navigate("/");
        } catch (err) {
            const message =
                err?.response?.data?.message ||
                (isLogin
                    ? "Login failed. Please check your credentials."
                    : "Registration failed. Please try again.");
            toast.error(message);
            setError(message);
        }
    };

    const switchTab = (tab) => {
        setActiveTab(tab);
        setShowPassword(false);
        setError("");
    };

    return (
        <main className="flex min-h-screen items-center justify-center bg-[#fafafa] px-5 py-16">
            <div className="w-full max-w-md">
                {/* Back to Home */}
                <Link
                    to="/"
                    className="mb-10 inline-flex items-center gap-2 text-sm text-gray-500 transition-colors hover:text-[#bd8981]"
                >
                    <ArrowLeft size={16} />
                    Back to Home
                </Link>

                {/* Brand */}
                <div className="mb-9 text-center">
                    <Link
                        to="/"
                        className="font-serif text-3xl font-semibold tracking-tight text-[#242424]"
                    >
                        Pricton<span className="text-[#bd8981]">S</span>
                    </Link>

                    <p className="mt-3 text-sm text-gray-500">
                        Your memories deserve a place of their own.
                    </p>
                </div>

                {/* Auth Card */}
                <div className="border border-gray-100 bg-white p-7 shadow-sm sm:p-9">
                    {/* Tabs */}
                    <div className="mb-9 grid grid-cols-2 border-b border-gray-100">
                        <button
                            type="button"
                            onClick={() => switchTab("login")}
                            className={`relative py-4 text-sm font-medium transition-colors ${isLogin
                                ? "text-[#242424]"
                                : "text-gray-400 hover:text-gray-600"
                                }`}
                        >
                            Login
                            {isLogin && (
                                <span className="absolute bottom-0 left-0 h-0.5 w-full bg-[#bd8981]" />
                            )}
                        </button>

                        <button
                            type="button"
                            onClick={() => switchTab("register")}
                            className={`relative py-4 text-sm font-medium transition-colors ${!isLogin
                                ? "text-[#242424]"
                                : "text-gray-400 hover:text-gray-600"
                                }`}
                        >
                            Create Account
                            {!isLogin && (
                                <span className="absolute bottom-0 left-0 h-0.5 w-full bg-[#bd8981]" />
                            )}
                        </button>
                    </div>

                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeTab}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.2 }}
                        >
                            {/* Heading */}
                            <div className="mb-7">
                                <h1 className="font-serif text-2xl text-[#242424]">
                                    {isLogin ? "Welcome Back" : "Create Your Account"}
                                </h1>

                                <p className="mt-2 text-sm leading-6 text-gray-500">
                                    {isLogin
                                        ? "Sign in to continue to your PrictonS account."
                                        : "Join PrictonS and manage your personalized websites."}
                                </p>
                            </div>

                            {/* Form */}
                            <form onSubmit={handleSubmit} className="space-y-5">
                                {!isLogin && (
                                    <div>
                                        <label
                                            htmlFor="name"
                                            className="mb-2 block text-sm font-medium text-[#333]"
                                        >
                                            Full Name
                                        </label>

                                        <input
                                            id="name"
                                            type="text"
                                            name="name"
                                            onChange={handleChange}
                                            value={formData.name}
                                            placeholder="Enter your full name"
                                            autoComplete="name"
                                            required
                                            className="w-full border border-gray-200 px-4 py-3.5 text-sm outline-none transition-colors focus:border-[#bd8981]"
                                        />
                                    </div>
                                )}

                                <div>
                                    <label
                                        htmlFor="email"
                                        className="mb-2 block text-sm font-medium text-[#333]"
                                    >
                                        Email Address
                                    </label>

                                    <input
                                        id="email"
                                        type="email"
                                        name="email"
                                        onChange={handleChange}
                                        value={formData.email}
                                        placeholder="Enter your email address"
                                        autoComplete="email"
                                        required
                                        className="w-full border border-gray-200 px-4 py-3.5 text-sm outline-none transition-colors focus:border-[#bd8981]"
                                    />
                                </div>

                                <div>
                                    <div className="mb-2 flex items-center justify-between">
                                        <label
                                            htmlFor="password"
                                            className="block text-sm font-medium text-[#333]"
                                        >
                                            Password
                                        </label>

                                        {isLogin && (
                                            <button
                                                type="button"
                                                className="text-xs text-[#bd8981] hover:underline"
                                            >
                                                Forgot Password?
                                            </button>
                                        )}
                                    </div>

                                    <div className="relative">
                                        <input
                                            id="password"
                                            type={showPassword ? "text" : "password"}
                                            name="password"
                                            onChange={handleChange}
                                            value={formData.password}
                                            placeholder="Enter your password"
                                            autoComplete={
                                                isLogin ? "current-password" : "new-password"
                                            }
                                            minLength={8}
                                            required
                                            className="w-full border border-gray-200 px-4 py-3.5 pr-12 text-sm outline-none transition-colors focus:border-[#bd8981]"
                                        />

                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            aria-label={
                                                showPassword ? "Hide password" : "Show password"
                                            }
                                            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700"
                                        >
                                            {showPassword ? (
                                                <EyeOff size={18} />
                                            ) : (
                                                <Eye size={18} />
                                            )}
                                        </button>
                                    </div>
                                </div>

                                {!isLogin && (
                                    <div>
                                        <label
                                            htmlFor="confirmPassword"
                                            className="mb-2 block text-sm font-medium text-[#333]"
                                        >
                                            Confirm Password
                                        </label>

                                        <input
                                            id="confirmPassword"
                                            type={showPassword ? "text" : "password"}
                                            name="confirmPassword"
                                            onChange={handleChange}
                                            value={formData.confirmPassword}
                                            placeholder="Confirm your password"
                                            autoComplete="new-password"
                                            minLength={8}
                                            required
                                            className="w-full border border-gray-200 px-4 py-3.5 text-sm outline-none transition-colors focus:border-[#bd8981]"
                                        />
                                    </div>
                                )}

                                <button
                                    type="submit"
                                    className="mt-3 w-full bg-[#242424] px-6 py-4 text-sm font-medium text-white transition-colors hover:bg-[#bd8981]"
                                >
                                    {isLogin ? "Login to Account" : "Create Account"}
                                </button>
                            </form>

                            {/* Switch */}
                            <div className="mt-7 text-center text-sm text-gray-500">
                                {isLogin ? (
                                    <>
                                        Don't have an account?{" "}
                                        <button
                                            type="button"
                                            onClick={() => switchTab("register")}
                                            className="font-medium text-[#bd8981] hover:underline"
                                        >
                                            Register
                                        </button>
                                    </>
                                ) : (
                                    <>
                                        Already have an account?{" "}
                                        <button
                                            type="button"
                                            onClick={() => switchTab("login")}
                                            className="font-medium text-[#bd8981] hover:underline"
                                        >
                                            Login
                                        </button>
                                    </>
                                )}
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>

                {/* Footer */}
                <p className="mt-8 text-center text-xs text-gray-400">
                    © {new Date().getFullYear()} PrictonS. All rights reserved.
                </p>
            </div>
        </main>
    );
};

export default Auth;