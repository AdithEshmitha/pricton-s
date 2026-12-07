
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
    Heart,
    LayoutTemplate,
    Sparkles,
    Clock3,
    ArrowRight,
    Check,
} from "lucide-react";

const fadeUp = {
    hidden: { opacity: 0, y: 25 },
    visible: { opacity: 1, y: 0 },
};

const features = [
    {
        icon: Heart,
        title: "Made Personal",
        description:
            "Every website is created around your memories, people and special moments.",
    },
    {
        icon: LayoutTemplate,
        title: "Thoughtful Designs",
        description:
            "Choose from carefully designed templates that make every story feel special.",
    },
    {
        icon: Sparkles,
        title: "A Unique Experience",
        description:
            "More than a simple webpage. A personal digital experience worth keeping.",
    },
    {
        icon: Clock3,
        title: "Quick Delivery",
        description:
            "Our standard template-based websites can be ready within two days.",
    },
];

const steps = [
    "Choose your preferred website design.",
    "Share your photos, details and memories with us.",
    "We create and prepare your personalized website.",
    "Receive your website link and share it with someone special.",
];

const About = () => {
    return (
        <main className="bg-white pt-19.5">

            {/* Hero Section */}
            <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-28 lg:px-10">

                <motion.div
                    initial="hidden"
                    animate="visible"
                    variants={fadeUp}
                    transition={{ duration: 0.6 }}
                >
                    <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-[#bd8981]">
                        About PrictonS
                    </p>

                    <h1 className="mb-7 font-serif text-4xl leading-tight text-[#242424] md:text-5xl lg:text-6xl">
                        Every special moment deserves its own story.
                    </h1>

                    <p className="max-w-xl text-base leading-8 text-gray-500">
                        At PrictonS, we turn meaningful moments into personalized
                        websites. From love stories to unforgettable celebrations,
                        we create digital spaces where your memories can live forever.
                    </p>

                    <div className="mt-9 flex flex-wrap gap-4">
                        <Link
                            to="/templates"
                            className="inline-flex items-center gap-3 bg-[#242424] px-7 py-4 text-sm font-medium text-white transition-colors hover:bg-[#bd8981]"
                        >
                            Explore Designs
                            <ArrowRight size={17} />
                        </Link>

                        <Link
                            to="/contact"
                            className="border border-gray-200 px-7 py-4 text-sm font-medium text-[#242424] transition-colors hover:border-[#bd8981]"
                        >
                            Get in Touch
                        </Link>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 25 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    className="relative"
                >
                    <img
                        src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=85"
                        alt="A beautiful wedding celebration"
                        className="h-107.5 w-full object-cover md:h-137.5"
                    />

                    <div className="absolute -bottom-6 -left-4 bg-white p-6 shadow-sm md:-left-8 md:p-8">
                        <p className="font-serif text-2xl text-[#242424]">
                            Your moments.
                        </p>
                        <p className="font-serif text-2xl text-[#bd8981]">
                            Your story.
                        </p>
                    </div>
                </motion.div>
            </section>

            {/* Our Story */}
            <section className="bg-[#f9f8f6] py-24">
                <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 md:grid-cols-2 lg:px-10">

                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={fadeUp}
                        transition={{ duration: 0.6 }}
                    >
                        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#bd8981]">
                            Our Story
                        </p>

                        <h2 className="mb-7 font-serif text-3xl leading-tight text-[#242424] md:text-4xl">
                            Not just websites. A place for your memories.
                        </h2>

                        <div className="space-y-5 text-sm leading-8 text-gray-500">
                            <p>
                                Some moments deserve more than a photograph or a simple
                                message. They deserve a place where every detail can come
                                together and tell a beautiful story.
                            </p>

                            <p>
                                That's the idea behind PrictonS. We create personalized
                                websites that help people celebrate their relationships,
                                preserve their memories and make special occasions more
                                meaningful.
                            </p>

                            <p>
                                Whether it's a love story or a birthday surprise, our goal
                                is to make every website feel personal, thoughtful and
                                memorable.
                            </p>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 25 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                    >
                        <img
                            src="https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=1200&q=85"
                            alt="A couple sharing a special moment"
                            className="h-105 w-full object-cover"
                            loading="lazy"
                        />
                    </motion.div>
                </div>
            </section>

            {/* Mission */}
            <section className="mx-auto max-w-4xl px-6 py-24 text-center">
                <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-[#bd8981]">
                    Our Mission
                </p>

                <h2 className="font-serif text-3xl leading-relaxed text-[#242424] md:text-5xl">
                    To make meaningful moments last longer through personalized
                    digital experiences.
                </h2>

                <div className="mx-auto mt-8 h-px w-16 bg-[#bd8981]" />
            </section>

            {/* What Makes Us Different */}
            <section className="bg-[#f9f8f6] py-24">
                <div className="mx-auto max-w-7xl px-6 lg:px-10">

                    <div className="mb-14 max-w-2xl">
                        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#bd8981]">
                            Why PrictonS
                        </p>

                        <h2 className="mb-5 font-serif text-3xl text-[#242424] md:text-4xl">
                            Designed with meaning in every detail.
                        </h2>

                        <p className="text-sm leading-7 text-gray-500">
                            We focus on creating a smooth and personal experience
                            from choosing a design to receiving your finished website.
                        </p>
                    </div>

                    <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
                        {features.map((feature, index) => {
                            const Icon = feature.icon;

                            return (
                                <motion.div
                                    key={feature.title}
                                    initial="hidden"
                                    whileInView="visible"
                                    viewport={{ once: true }}
                                    variants={fadeUp}
                                    transition={{ duration: 0.5, delay: index * 0.08 }}
                                    className="border-t border-gray-200 pt-7"
                                >
                                    <Icon size={25} strokeWidth={1.5} className="mb-6 text-[#bd8981]" />

                                    <h3 className="mb-3 font-serif text-xl text-[#242424]">
                                        {feature.title}
                                    </h3>

                                    <p className="text-sm leading-7 text-gray-500">
                                        {feature.description}
                                    </p>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* How We Work */}
            <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10">

                <div className="mb-14 text-center">
                    <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#bd8981]">
                        Our Process
                    </p>

                    <h2 className="mb-5 font-serif text-3xl text-[#242424] md:text-4xl">
                        Simple from start to finish.
                    </h2>

                    <p className="mx-auto max-w-xl text-sm leading-7 text-gray-500">
                        Creating your personalized website doesn't have to be
                        complicated. We make the process easy.
                    </p>
                </div>

                <div className="mx-auto grid max-w-4xl gap-8 md:grid-cols-2">
                    {steps.map((step, index) => (
                        <motion.div
                            key={step}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            variants={fadeUp}
                            transition={{ duration: 0.5, delay: index * 0.08 }}
                            className="flex gap-5 border-b border-gray-100 pb-7"
                        >
                            <span className="font-serif text-3xl text-[#bd8981]">
                                0{index + 1}
                            </span>

                            <p className="pt-1 text-sm leading-7 text-gray-600">
                                {step}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Closing CTA */}
            <section className="bg-[#242424] px-6 py-24 text-center">
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={fadeUp}
                    transition={{ duration: 0.6 }}
                    className="mx-auto max-w-2xl"
                >
                    <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-[#d6aaa3]">
                        Let's Create Something Special
                    </p>

                    <h2 className="mb-6 font-serif text-3xl leading-tight text-white md:text-5xl">
                        Your story deserves a beautiful place.
                    </h2>

                    <p className="mb-9 text-sm leading-7 text-gray-400">
                        Explore our designs and let us turn your special moments
                        into a personalized website.
                    </p>

                    <Link
                        to="/templates"
                        className="inline-flex items-center gap-3 bg-white px-8 py-4 text-sm font-medium text-[#242424] transition-colors hover:bg-[#bd8981] hover:text-white"
                    >
                        Explore Our Templates
                        <ArrowRight size={17} />
                    </Link>
                </motion.div>
            </section>

        </main>
    );
};

export default About;