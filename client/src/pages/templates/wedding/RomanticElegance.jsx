import { useEffect, useState } from "react";
import Reveal from "../../../components/animation/Reveal";
import { weddingData } from "../../../data/templateWeddingData";

const RomanticElegance = () => {
    const couple = weddingData[0];
    const [letterOpen, setLetterOpen] = useState(false);

    useEffect(() => {
        document.title = couple.pageTitle;
    }, [couple.pageTitle]);

    const scrollToSection = (id) => {
        document.getElementById(id)?.scrollIntoView({
            behavior: "smooth",
        });
    };

    return (
        <main className="min-h-screen bg-[#F8F1ED] text-[#59433F] overflow-hidden">

            {/* Navigation */}
            <nav className="fixed top-0 left-0 z-50 w-full px-6 py-5 flex justify-between items-center bg-[#F8F1ED]/80 backdrop-blur-md">
                <a
                    href="#home"
                    className="font-serif text-xl tracking-widest"
                >
                    {couple.name1} <span className="text-[#C49A83]">&</span>{" "}
                    {couple.name2}
                </a>

                <button
                    onClick={() => scrollToSection("memories")}
                    className="text-xs tracking-[0.2em] uppercase border-b border-[#C49A83] pb-1 hover:text-[#C49A83] transition"
                >
                    Our Memories
                </button>
            </nav>

            {/* Hero Section */}
            <Reveal>
                <section
                    id="home"
                    className="relative min-h-screen flex items-center justify-center text-center px-6"
                >
                    <img
                        src={couple.hero.image}
                        alt={`${couple.name1} and ${couple.name2}`}
                        className="absolute inset-0 w-full h-full object-cover object-center"
                    />

                    <div className="absolute inset-0 bg-black/45" />

                    <div className="relative z-10 max-w-3xl text-white">
                        <p className="text-xs md:text-sm tracking-[0.4em] mb-8">
                            {couple.hero.subtitle}
                        </p>

                        <h1 className="font-serif text-5xl md:text-8xl leading-tight mb-6">
                            {couple.name1}
                            <span className="block italic text-[#EBD5D5]">&</span>
                            {couple.name2}
                        </h1>

                        <p className="font-serif italic text-xl md:text-2xl mb-10 text-white/90">
                            {couple.hero.title}
                        </p>

                        <p className="text-sm md:text-base text-white/80 max-w-xl mx-auto">
                            {couple.hero.description}
                        </p>

                        <button
                            onClick={() => scrollToSection("beginning")}
                            className="mt-14 border border-white/60 px-8 py-4 text-xs tracking-[0.3em] uppercase hover:bg-white hover:text-[#59433F] transition duration-500"
                        >
                            Discover Our Story
                        </button>
                    </div>

                    <div className="absolute bottom-8 text-white/70 text-[10px] tracking-[0.3em]">
                        {couple.hero.scrollText}
                    </div>
                </section>
            </Reveal>

            {/* Our Beginning */}
            <Reveal>
                <section
                    id="beginning"
                    className="py-28 md:py-40 px-6 max-w-7xl mx-auto"
                >
                    <div className="grid md:grid-cols-2 gap-16 items-center">

                        <div>
                            <p className="text-xs tracking-[0.35em] text-[#C49A83] mb-6">
                                {couple.beginning.label}
                            </p>

                            <h2 className="font-serif text-5xl md:text-6xl mb-8 leading-tight">
                                {couple.beginning.title}
                            </h2>

                            <p className="text-sm tracking-widest text-[#C49A83] mb-6">
                                {couple.beginning.date}
                            </p>

                            <p className="text-[#806D67] leading-8 text-base">
                                {couple.beginning.description}
                            </p>

                            <div className="w-20 h-px bg-[#C49A83] mt-10" />
                        </div>

                        <div className="relative">
                            <div className="absolute -top-5 -right-5 w-full h-full border border-[#C49A83]" />

                            <img
                                src={couple.beginning.image}
                                alt="Our beginning"
                                className="relative w-full h-125 object-cover"
                                loading="lazy"
                            />
                        </div>

                    </div>
                </section>
            </Reveal>

            {/* Timeline */}

            <section className="bg-[#EFE3DC] py-28 px-6">
                <div className="max-w-5xl mx-auto">

                    <Reveal>
                        <div className="text-center mb-20">
                            <p className="text-xs tracking-[0.35em] text-[#C49A83] mb-5">
                                EVERY MOMENT MATTERS
                            </p>

                            <h2 className="font-serif text-5xl md:text-6xl">
                                Our Journey
                            </h2>

                            <p className="text-[#806D67] mt-5">
                                Every chapter brought us closer.
                            </p>
                        </div>
                    </Reveal>

                    <div className="relative">
                        <div className="absolute left-3 md:left-1/2 top-0 bottom-0 w-px bg-[#C49A83]/50" />

                        <div className="space-y-16">
                            {couple.timeline.map((item, index) => (
                                <Reveal
                                    key={index}
                                    delay={index * 0.1}
                                >
                                    <div
                                        className={`relative pl-12 md:pl-0 flex flex-col md:flex-row gap-8 items-center ${index % 2 === 0
                                            ? "md:flex-row"
                                            : "md:flex-row-reverse"
                                            }`}
                                    >
                                        <div className="absolute left-1.75 md:left-1/2 md:-translate-x-1/2 top-5 w-3 h-3 rounded-full bg-[#C49A83] border-2 border-[#F8F1ED] z-10" />

                                        <div className="w-full md:w-1/2">
                                            <img
                                                src={item.image}
                                                alt={item.title}
                                                loading="lazy"
                                                className="w-full h-64 md:h-72 object-cover shadow-lg"
                                            />
                                        </div>

                                        <div className="w-full md:w-1/2">
                                            <p className="text-xs tracking-widest text-[#C49A83] mb-4">
                                                {item.date}
                                            </p>

                                            <h3 className="font-serif text-3xl mb-4">
                                                {item.title}
                                            </h3>

                                            <p className="text-[#806D67] leading-7">
                                                {item.description}
                                            </p>
                                        </div>
                                    </div>
                                </Reveal>
                            ))}
                        </div>
                    </div>

                </div>
            </section>


            {/* Wedding Day */}
            <Reveal>
                <section className="py-28 md:py-40 px-6">
                    <div className="max-w-6xl mx-auto text-center">

                        <p className="text-xs tracking-[0.35em] text-[#C49A83] mb-6">
                            {couple.wedding.label}
                        </p>

                        <h2 className="font-serif text-5xl md:text-7xl mb-6">
                            {couple.wedding.title}
                        </h2>

                        <p className="text-sm tracking-widest text-[#C49A83] mb-8">
                            {couple.wedding.date}
                        </p>

                        <p className="max-w-2xl mx-auto text-[#806D67] leading-8 mb-16">
                            {couple.wedding.description}
                        </p>

                        <div className="grid md:grid-cols-3 gap-5">
                            {couple.wedding.images.map((image, index) => (
                                <div key={index} className="overflow-hidden group">
                                    <img
                                        src={image}
                                        alt={`Wedding memory ${index + 1}`}
                                        loading="lazy"
                                        className="w-full h-100 object-cover transition duration-700 group-hover:scale-105"
                                    />
                                </div>
                            ))}
                        </div>

                    </div>
                </section>
            </Reveal>

            {/* Memories Gallery */}
            <Reveal>
                <section
                    id="memories"
                    className="bg-[#EFE3DC] py-28 px-6"
                >
                    <div className="max-w-7xl mx-auto">

                        <div className="text-center mb-16">
                            <p className="text-xs tracking-[0.35em] text-[#C49A83] mb-5">
                                {couple.gallery.label}
                            </p>

                            <h2 className="font-serif text-5xl md:text-6xl mb-6">
                                {couple.gallery.title}
                            </h2>

                            <p className="text-[#806D67]">
                                {couple.gallery.description}
                            </p>
                        </div>

                        <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
                            {couple.gallery.images.map((item, index) => (
                                <div
                                    key={index}
                                    className="relative group overflow-hidden break-inside-avoid"
                                >
                                    <img
                                        src={item.src}
                                        alt={item.caption}
                                        loading="lazy"
                                        className="w-full object-cover transition duration-700 group-hover:scale-105"
                                    />

                                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition duration-500 flex items-end p-6">
                                        <p className="text-white font-serif text-xl opacity-0 group-hover:opacity-100 transition duration-500">
                                            {item.caption}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>

                    </div>
                </section>
            </Reveal>

            {/* Little Things We Love */}
            <Reveal>
                <section className="py-28 md:py-36 px-6">
                    <div className="max-w-7xl mx-auto">

                        <div className="text-center mb-16">
                            <p className="text-xs tracking-[0.35em] text-[#C49A83] mb-5">
                                {couple.littleThings.label}
                            </p>

                            <h2 className="font-serif text-5xl md:text-6xl mb-6">
                                {couple.littleThings.title}
                            </h2>

                            <p className="text-[#806D67] max-w-xl mx-auto">
                                {couple.littleThings.description}
                            </p>
                        </div>

                        <div className="grid md:grid-cols-3 gap-8">
                            {couple.littleThings.items.map((item, index) => (
                                <article key={index} className="group">
                                    <div className="overflow-hidden mb-7">
                                        <img
                                            src={item.image}
                                            alt={item.title}
                                            loading="lazy"
                                            className="w-full h-72 object-cover transition duration-700 group-hover:scale-105"
                                        />
                                    </div>

                                    <h3 className="font-serif text-2xl mb-4">
                                        {item.title}
                                    </h3>

                                    <p className="text-sm text-[#806D67] leading-7">
                                        {item.description}
                                    </p>
                                </article>
                            ))}
                        </div>

                    </div>
                </section>
            </Reveal>

            {/* Love Letter */}
            <Reveal>
                <section className="bg-[#59433F] text-[#F8F1ED] py-28 px-6">
                    <div className="max-w-3xl mx-auto text-center">

                        <p className="text-xs tracking-[0.35em] text-[#D9B9A8] mb-6">
                            {couple.loveLetter.label}
                        </p>

                        <h2 className="font-serif text-5xl md:text-6xl mb-8">
                            {couple.loveLetter.title}
                        </h2>

                        <p className="text-[#D9B9A8] italic mb-12">
                            {couple.loveLetter.envelopeText}
                        </p>

                        <button
                            onClick={() => setLetterOpen(!letterOpen)}
                            className="border border-[#D9B9A8] px-10 py-5 text-xs tracking-[0.3em] uppercase hover:bg-[#D9B9A8] hover:text-[#59433F] transition duration-500"
                        >
                            {letterOpen ? "Close Letter" : "Open Your Letter"}
                        </button>

                        {letterOpen && (
                            <div className="mt-12 bg-[#F8F1ED] text-[#59433F] p-8 md:p-14 text-left shadow-2xl animate-[fadeIn_0.6s_ease]">

                                <h3 className="font-serif text-3xl mb-8">
                                    {couple.loveLetter.recipient}
                                </h3>

                                <p className="leading-8 whitespace-pre-line text-[#806D67]">
                                    {couple.loveLetter.message}
                                </p>

                                <p className="font-serif italic text-2xl mt-10 text-right">
                                    {couple.loveLetter.signature}
                                </p>
                            </div>
                        )}

                    </div>
                </section>
            </Reveal>

            {/* Ending */}
            <section className="relative min-h-[80vh] flex items-center justify-center text-center px-6">

                <img
                    src={couple.ending.image}
                    alt="Our forever"
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover"
                />

                <div className="absolute inset-0 bg-black/50" />

                <div className="relative z-10 text-white max-w-3xl">
                    <p className="text-xs tracking-[0.4em] text-[#EBD5D5] mb-8">
                        {couple.ending.closingText}
                    </p>

                    <h2 className="font-serif text-5xl md:text-7xl mb-8">
                        {couple.ending.title}
                    </h2>

                    <p className="font-serif italic text-xl md:text-2xl text-white/80">
                        {couple.ending.description}
                    </p>

                    <p className="mt-16 text-xs tracking-[0.3em] text-white/70">
                        {couple.weddingDate}
                    </p>
                </div>

            </section>

            {/* Footer */}
            <footer className="bg-[#F8F1ED] text-center py-10 px-6">

                <p className="font-serif text-2xl mb-3">
                    {couple.name1} & {couple.name2}
                </p>

                <p className="text-xs text-[#806D67] mb-5">
                    {couple.footer.text}
                </p>

                <div className="w-12 h-px bg-[#C49A83] mx-auto mb-5" />

                <p className="text-[10px] tracking-[0.25em] text-[#C49A83] uppercase">
                    A Digital Experience by {couple.footer.brand}
                </p>

                <p className="text-[10px] text-[#A18D85] mt-3">
                    © {couple.footer.year} All rights reserved.
                </p>

            </footer>

        </main>
    );
};

export default RomanticElegance;