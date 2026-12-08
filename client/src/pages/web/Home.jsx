import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Check, Clock, MousePointerClick, GlobeIcon } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import romanticElegance from "../../assets/images/templates/romantic-elegance.webp";
import modernMinimal from "../../assets/images/templates/modern-minimal.webp";
import midnightRomance from "../../assets/images/templates/midnight-romance.webp";
import { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";

const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, ease: "easeOut" },
    },
};

const templates = [
    {
        name: "Romantic Elegance",
        category: "CLASSIC ROMANCE",
        image: romanticElegance,
        demo: "/template/romantic-elegance",
    },
    {
        name: "Modern Minimal",
        category: "MODERN & MINIMAL",
        image: modernMinimal,
        demo: "/template/modern-minimal",
    },
    {
        name: "Midnight Romance",
        category: "DARK & LUXURIOUS",
        image: midnightRomance,
        demo: "/template/midnight-romance",
    },
];

const Home = () => {

    const { user } = useContext(AuthContext);

    const navigate = useNavigate();

    return (
        <main className="bg-white text-[#242424]">

            {/* HERO SECTION */}
            <section className="px-6 pb-24 pt-36 sm:pt-44 lg:px-10 lg:pb-32">
                <div className="mx-auto max-w-7xl">
                    <motion.div
                        initial="hidden"
                        animate="visible"
                        variants={{
                            visible: { transition: { staggerChildren: 0.15 } },
                        }}
                    >
                        <motion.p
                            variants={fadeUp}
                            className="mb-7 text-xs font-medium uppercase tracking-[0.22em] text-[#b1847d]"
                        >
                            Personalized Websites for Special Moments
                        </motion.p>

                        <motion.h1
                            variants={fadeUp}
                            className="max-w-5xl font-serif text-5xl leading-[1.12] tracking-tight sm:text-6xl lg:text-[82px]"
                        >
                            Your memories deserve
                            <br className="hidden sm:block" />
                            a place <span className="italic text-[#bd8981]">of their own.</span>
                        </motion.h1>

                        <motion.div
                            variants={fadeUp}
                            className="mt-8 flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between"
                        >
                            <p className="max-w-lg text-sm leading-7 text-[#777777] sm:text-base">
                                Turn your favourite moments into a beautiful personalized
                                website. Perfect for couples, birthdays, anniversaries and
                                unforgettable gifts.
                            </p>

                            <a
                                href="/templates"
                                className="inline-flex w-fit items-center gap-3 bg-[#242424] px-7 py-4 text-xs font-medium uppercase tracking-wider text-white transition-colors hover:bg-[#bd8981]"
                            >
                                Explore Templates
                                <ArrowRight size={16} />
                            </a>
                        </motion.div>
                    </motion.div>
                </div>
            </section>

            {/* WHAT WE OFFER */}
            <section className="border-y border-[#eeeeee] bg-[#fafafa] px-6 py-20 lg:px-10">
                <div className="mx-auto max-w-7xl">
                    <motion.div
                        variants={fadeUp}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                    >
                        <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#bd8981]">
                            What We Offer
                        </p>

                        <h2 className="mt-4 max-w-2xl font-serif text-4xl leading-tight sm:text-5xl">
                            Personal websites for moments that matter.
                        </h2>
                    </motion.div>

                    <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
                        {[
                            {
                                number: "01",
                                title: "Couple Websites",
                                description:
                                    "Turn your love story, photos and special memories into one beautiful website.",
                            },
                            {
                                number: "02",
                                title: "Birthday Websites",
                                description:
                                    "Create a unique digital birthday surprise for someone special.",
                            },
                            {
                                number: "03",
                                title: "Anniversary Gifts",
                                description:
                                    "Celebrate your journey together with a personalized digital gift.",
                            },
                            {
                                number: "04",
                                title: "Custom Websites",
                                description:
                                    "Have a different idea? We can create a website around your vision.",
                            },
                        ].map((item) => (
                            <motion.div
                                key={item.number}
                                variants={fadeUp}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true }}
                                className="border-t border-[#dedede] pt-6"
                            >
                                <span className="text-xs text-[#bd8981]">{item.number}</span>
                                <h3 className="mt-5 font-serif text-xl">{item.title}</h3>
                                <p className="mt-3 text-sm leading-7 text-[#777777]">
                                    {item.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* OUR TEMPLATES */}
            <section id="templates" className="px-6 py-24 lg:px-10 lg:py-28">
                <div className="mx-auto max-w-7xl">
                    <motion.div
                        variants={fadeUp}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end"
                    >
                        <div>
                            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#bd8981]">
                                Our Collection
                            </p>
                            <h2 className="mt-4 font-serif text-4xl sm:text-5xl">
                                Choose your design.
                            </h2>
                        </div>

                        <p className="max-w-sm text-sm leading-7 text-[#777777]">
                            Explore our designs and find the perfect style for your special
                            moments.
                        </p>
                    </motion.div>

                    <div className="mt-14 grid gap-9 sm:grid-cols-2 lg:grid-cols-3">
                        {templates.map((template, index) => (
                            <motion.article
                                key={template.name}
                                variants={fadeUp}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <div className="aspect-4/5 overflow-hidden bg-[#f3f0ee]">
                                    <img
                                        src={template.image}
                                        alt={template.name}
                                        className="h-full w-full object-top object-cover transition-transform duration-700 hover:scale-105"
                                    />
                                </div>

                                <div className="mt-5">
                                    <p className="text-[10px] font-medium tracking-[0.18em] text-[#bd8981]">
                                        {template.category}
                                    </p>

                                    <h3 className="mt-2 font-serif text-2xl">
                                        {template.name}
                                    </h3>

                                    <div className="mt-5 flex flex-wrap gap-3">
                                        <Link
                                            to={template.demo}
                                            target="_blank"
                                            className="inline-flex items-center gap-2 border border-[#242424] px-5 py-3 text-[10px] font-medium uppercase tracking-wider transition-colors hover:bg-[#242424] hover:text-white"
                                        >
                                            Live Demo
                                            <ArrowUpRight size={14} />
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
                        ))}
                    </div>
                </div>
            </section>

            {/* HOW IT WORKS */}
            <section
                id="how-it-works"
                className="bg-[#fafafa] px-6 py-24 lg:px-10 lg:py-28"
            >
                <div className="mx-auto max-w-7xl">
                    <motion.div
                        variants={fadeUp}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        className="max-w-2xl"
                    >
                        <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#bd8981]">
                            How It Works
                        </p>

                        <h2 className="mt-4 font-serif text-4xl sm:text-5xl">
                            Simple from start to finish.
                        </h2>

                        <p className="mt-5 text-sm leading-7 text-[#777777]">
                            Getting your personalized website is easier than you think.
                            Just three simple steps.
                        </p>
                    </motion.div>

                    <div className="mt-14 grid gap-10 md:grid-cols-3">
                        {[
                            {
                                number: "01",
                                title: "Choose & Order",
                                description:
                                    "Select your favourite design and place your order.",
                                icon: MousePointerClick,
                            },
                            {
                                number: "02",
                                title: "Share Your Details",
                                description:
                                    "Send us your photos, names, dates and special memories.",
                                icon: Check,
                            },
                            {
                                number: "03",
                                title: "Receive Your Website",
                                description:
                                    "We create your website and send you the personal link.",
                                icon: GlobeIcon,
                            },
                        ].map((step) => {
                            const Icon = step.icon;

                            return (
                                <motion.div
                                    key={step.number}
                                    variants={fadeUp}
                                    initial="hidden"
                                    whileInView="visible"
                                    viewport={{ once: true }}
                                    className="border-t border-[#dedede] pt-7"
                                >
                                    <div className="flex items-center justify-between">
                                        <span className="font-serif text-3xl text-[#bd8981]">
                                            {step.number}
                                        </span>
                                        <Icon size={21} strokeWidth={1.4} className="text-[#bd8981]" />
                                    </div>

                                    <h3 className="mt-8 font-serif text-2xl">{step.title}</h3>

                                    <p className="mt-3 max-w-sm text-sm leading-7 text-[#777777]">
                                        {step.description}
                                    </p>
                                </motion.div>
                            );
                        })}
                    </div>

                    <div className="mt-16 flex flex-col gap-4 border border-[#e8e3e0] bg-white p-7 sm:flex-row sm:items-center sm:justify-between sm:p-9">
                        <div className="flex items-center gap-4">
                            <Clock size={25} strokeWidth={1.4} className="text-[#bd8981]" />
                            <div>
                                <h3 className="font-serif text-xl">Ready in just 2 days.</h3>
                                <p className="mt-1 text-xs text-[#777777]">
                                    Your personalized website, created with care.
                                </p>
                            </div>
                        </div>

                        <Link
                            to="/order"
                            className="inline-flex w-fit items-center gap-3 bg-[#242424] px-6 py-4 text-[10px] font-medium uppercase tracking-wider text-white transition-colors hover:bg-[#bd8981]"
                        >
                            Place Your Order
                            <ArrowRight size={15} />
                        </Link>
                    </div>
                </div>
            </section>

        </main>
    );
};

export default Home;