import { Link } from "react-router-dom";

const NotFound = () => {
    return (
        <div className="min-h-screen bg-white flex items-center justify-center px-6 py-16">

            <div className="w-full max-w-xl text-center">

                {/* Brand */}
                <Link
                    to="/"
                    className="inline-block text-2xl font-serif font-bold tracking-tight text-[#252525] mb-16"
                >
                    Pricton<span className="text-[#C58B85]">S</span>
                </Link>

                {/* 404 */}
                <div className="relative mb-6">
                    <h1 className="text-[120px] sm:text-[160px] leading-none font-serif font-medium tracking-tighter text-[#F3EFED] select-none">
                        404
                    </h1>

                    <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-xs tracking-[0.35em] uppercase text-[#C58B85] font-medium">
                            Page Not Found
                        </span>
                    </div>
                </div>

                {/* Content */}
                <h2 className="text-3xl sm:text-4xl font-serif text-[#252525] mb-5">
                    Lost in the wrong story?
                </h2>

                <p className="text-sm sm:text-base leading-7 text-[#77716F] max-w-md mx-auto mb-9">
                    The page you're looking for doesn't exist or may have been moved.
                    Let's get you back to where your story begins.
                </p>

                {/* Button */}
                <Link
                    to="/"
                    className="inline-flex items-center justify-center gap-3 bg-[#252525] text-white px-8 py-4 text-xs tracking-[0.18em] uppercase font-medium hover:bg-[#C58B85] transition-all duration-300"
                >
                    <span>←</span>
                    Back to Home
                </Link>

                {/* Footer */}
                <div className="mt-20 pt-7 border-t border-[#F0ECEA]">
                    <p className="text-[10px] tracking-[0.2em] uppercase text-[#A49C98]">
                        Made with love, for moments that matter.
                    </p>

                    <p className="text-xs text-[#B5ADAA] mt-3">
                        © {new Date().getFullYear()} PrictonS. All rights reserved.
                    </p>
                </div>

            </div>
        </div>
    );
};

export default NotFound;