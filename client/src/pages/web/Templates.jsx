import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

import romanticElegance from "../../assets/images/templates/romantic-elegance.webp";
import modernMinimal from "../../assets/images/templates/modern-minimal.webp";
import midnightRomance from "../../assets/images/templates/midnight-romance.webp";
import editorialLove from "../../assets/images/templates/editorial-love.webp";
import eternalBloom from "../../assets/images/templates/eternal-bloom.webp";
import { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";
import { toast } from "react-toastify";

const templateCategories = [
    {
        title: "Birthday Websites",
        description:
            "Beautiful personalized websites to make someone's birthday unforgettable.",
        comingSoon: true,
        templates: [],
    },
    {
        title: "Wedding & Love Websites",
        description:
            "Celebrate your love story with a website made just for both of you.",
        templates: [
            {
                name: "Romantic Elegance",
                description: "An elegant design for your love story.",
                image: romanticElegance,
                demo: "/template/romantic-elegance",
            },
            {
                name: "Modern Minimal",
                description: "A clean and modern way to share your memories.",
                image: modernMinimal,
                demo: "/template/modern-minimal",
            },
            {
                name: "Midnight Romance",
                description: "A romantic experience with a dark aesthetic.",
                image: midnightRomance,
                demo: "/template/midnight-romance",
            },
            {
                name: "Editorial Love",
                description: "A timeless editorial-style love story.",
                image: editorialLove,
                demo: "/template/editorial-love",
            },
            {
                name: "Eternal Bloom",
                description: "A soft and elegant design for lasting memories.",
                image: eternalBloom,
                demo: "/template/eternal-bloom",
            },
        ],
    },
];

const fadeUp = {
    hidden: { opacity: 0, y: 25 },
    visible: { opacity: 1, y: 0 },
};

const Templates = () => {

    const { user } = useContext(AuthContext);

    const navigate = useNavigate();

    return (
        <main className="min-h-screen bg-white pb-24 pt-36">
            <div className="mx-auto max-w-7xl px-6 lg:px-10">

                {/* Page Heading */}
                <motion.div
                    initial="hidden"
                    animate="visible"
                    variants={fadeUp}
                    transition={{ duration: 0.6 }}
                    className="mb-20 max-w-2xl"
                >
                    <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#bd8981]">
                        Our Designs
                    </p>

                    <h1 className="mb-5 font-serif text-4xl leading-tight text-[#242424] md:text-5xl">
                        Find the perfect design for your story.
                    </h1>

                    <p className="text-base leading-8 text-gray-500">
                        Explore our collection of personalized websites, thoughtfully
                        designed for birthdays, weddings, love stories and special moments.
                    </p>
                </motion.div>

                {/* Template Categories */}
                <div className="space-y-24">
                    {templateCategories.map((category, categoryIndex) => (
                        <section key={category.title}>

                            {/* Category Heading */}
                            <div className="mb-9 flex flex-col justify-between gap-4 border-b border-gray-100 pb-6 sm:flex-row sm:items-end">
                                <div>
                                    <h2 className="mb-3 font-serif text-3xl text-[#242424] md:text-4xl">
                                        {category.title}
                                    </h2>

                                    <p className="max-w-xl text-sm leading-7 text-gray-500">
                                        {category.description}
                                    </p>
                                </div>

                                <p className="text-sm text-gray-400">
                                    {category.templates.length} Designs
                                </p>
                            </div>

                            {/* Templates Grid */}
                            <div className="grid gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
                                {category.comingSoon ? (
                                    <div className="border border-gray-100 bg-gray-50 px-8 py-12 text-center">
                                        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#bd8981]">
                                            Coming Soon
                                        </p>

                                        <h3 className="mb-3 font-serif text-2xl text-[#242424]">
                                            Something special is on its way.
                                        </h3>

                                        <p className="mx-auto max-w-md text-sm leading-7 text-gray-500">
                                            We're currently creating beautiful birthday website designs.
                                            Stay tuned for something special.
                                        </p>
                                    </div>
                                ) : (
                                    category.templates.map((template, index) => (
                                        <motion.article
                                            key={template.name}
                                            initial="hidden"
                                            whileInView="visible"
                                            viewport={{ once: true, amount: 0.15 }}
                                            variants={fadeUp}
                                            transition={{
                                                duration: 0.5,
                                                delay: index * 0.08,
                                            }}
                                        >
                                            <Link
                                                to={template.demo}
                                                target="_blank"
                                                className="group block overflow-hidden bg-gray-50"
                                            >
                                                <div className="aspect-4/5 overflow-hidden">
                                                    <img
                                                        src={template.image}
                                                        alt={template.name}
                                                        loading="lazy"
                                                        className="h-full w-full object-top object-cover transition-transform duration-700 group-hover:scale-105"
                                                    />
                                                </div>
                                            </Link>

                                            <div className="pt-5">
                                                <h3 className="mb-2 font-serif text-xl text-[#242424]">
                                                    {template.name}
                                                </h3>

                                                <p className="mb-5 text-sm leading-6 text-gray-500">
                                                    {template.description}
                                                </p>

                                                <div className="flex flex-wrap items-center gap-3">
                                                    <Link
                                                        to={template.demo}
                                                        target="_blank"
                                                        className="border border-[#242424] px-5 py-3 text-xs font-medium text-[#242424] transition-colors hover:bg-[#242424] hover:text-white"
                                                    >
                                                        Live Demo
                                                    </Link>

                                                    <button
                                                        onClick={() => {
                                                            if (!user) {
                                                                navigate(`/auth`);
                                                                toast.error("Please log in to proceed.");
                                                                return;
                                                            }

                                                            const msg = `Hi, I'm ${user.fullName} interested in the "${template.name}" template. I want a website built with this template.`;
                                                            window.open(`https://wa.me/94752554500?text=${encodeURIComponent(msg)}`, "_blank");
                                                        }}
                                                        className="bg-[#242424] px-5 py-3 text-xs font-medium text-white transition-colors hover:bg-[#bd8981]"
                                                    >
                                                        I Like It
                                                    </button>
                                                </div>
                                            </div>
                                        </motion.article>
                                    ))
                                )}
                            </div>
                        </section>
                    ))}
                </div>

            </div>
        </main>
    );
};

export default Templates;
