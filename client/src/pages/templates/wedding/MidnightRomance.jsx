import { useEffect, useState } from "react";
import Reveal from "../../../components/animation/Reveal";
import { weddingData } from "../../../data/templateWeddingData";

const MidnightRomance = () => {
    const couple = weddingData[0];
    const [letterOpen, setLetterOpen] = useState(false);

    useEffect(() => {
        document.title = couple.pageTitle;
    }, [couple.pageTitle]);

    const gold = "#C6A56B";

    return (
        <main className="bg-[#101010] text-[#F5F0E8] font-serif overflow-hidden">

            <nav className="fixed top-0 z-50 w-full flex justify-between items-center px-6 md:px-14 py-6 bg-black/70 backdrop-blur-md border-b border-white/10">
                <span className="text-lg tracking-widest">
                    {couple.name1} <span style={{ color: gold }}>&</span> {couple.name2}
                </span>
                <a href="#memories" className="text-[10px] tracking-[0.3em] uppercase">
                    Memories
                </a>
            </nav>

            {/* Hero */}
            <section className="relative min-h-screen flex items-center justify-center text-center px-6">

                <img
                    src={couple.hero.image}
                    alt={`${couple.name1} and ${couple.name2}`}
                    className="absolute inset-0 w-full h-full object-cover opacity-40"
                />

                <div className="absolute inset-0 bg-linear-to-b from-black/40 via-black/50 to-[#101010]" />

                <Reveal className="relative z-10">
                    <p className="text-xs tracking-[0.5em] mb-10" style={{ color: gold }}>
                        {couple.hero.subtitle}
                    </p>

                    <h1 className="text-6xl md:text-9xl leading-tight">
                        {couple.name1}
                        <br />
                        <span className="italic font-light" style={{ color: gold }}>&</span>
                        <br />
                        {couple.name2}
                    </h1>

                    <p className="text-sm text-white/60 mt-10">
                        {couple.hero.description}
                    </p>

                    <p className="text-xs tracking-widest mt-12" style={{ color: gold }}>
                        {couple.weddingDate}
                    </p>
                </Reveal>
            </section>

            {/* Beginning */}
            <section className="py-32 px-6 md:px-16">
                <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">

                    <Reveal>
                        <p className="text-xs tracking-[0.4em] mb-8" style={{ color: gold }}>
                            {couple.beginning.label}
                        </p>

                        <h2 className="text-5xl md:text-7xl mb-10">
                            {couple.beginning.title}
                        </h2>

                        <p className="text-sm tracking-widest text-white/40 mb-7">
                            {couple.beginning.date}
                        </p>

                        <p className="text-white/60 leading-8">
                            {couple.beginning.description}
                        </p>
                    </Reveal>

                    <Reveal direction="left" delay={0.15}>
                        <img
                            src={couple.beginning.image}
                            alt="The beginning"
                            loading="lazy"
                            className="w-full h-137.5 object-cover"
                        />
                    </Reveal>

                </div>
            </section>

            {/* Timeline */}
            <section className="py-32 px-6 md:px-16 bg-[#181818]">
                <div className="max-w-5xl mx-auto">

                    <Reveal className="text-center mb-24">
                        <p className="text-xs tracking-[0.4em] mb-7" style={{ color: gold }}>
                            OUR JOURNEY
                        </p>
                        <h2 className="text-5xl md:text-7xl">
                            Chapters of forever.
                        </h2>
                    </Reveal>

                    <div className="space-y-24">
                        {couple.timeline.map((item, index) => (
                            <Reveal key={index}>
                                <div className="grid md:grid-cols-2 gap-10 items-center">
                                    <img
                                        src={item.image}
                                        alt={item.title}
                                        loading="lazy"
                                        className="w-full h-87.5 object-cover"
                                    />

                                    <div>
                                        <p className="text-xs tracking-widest mb-6" style={{ color: gold }}>
                                            {item.date}
                                        </p>
                                        <h3 className="text-4xl md:text-5xl mb-7">
                                            {item.title}
                                        </h3>
                                        <p className="text-white/60 leading-8">
                                            {item.description}
                                        </p>
                                    </div>
                                </div>
                            </Reveal>
                        ))}
                    </div>

                </div>
            </section>

            {/* Wedding */}
            <section className="py-32 px-6 md:px-16">
                <Reveal className="max-w-7xl mx-auto text-center">
                    <p className="text-xs tracking-[0.4em] mb-7" style={{ color: gold }}>
                        {couple.wedding.label}
                    </p>

                    <h2 className="text-5xl md:text-8xl mb-8">
                        {couple.wedding.title}
                    </h2>

                    <p className="text-white/50 max-w-2xl mx-auto leading-8 mb-16">
                        {couple.wedding.description}
                    </p>

                    <div className="grid md:grid-cols-3 gap-4">
                        {couple.wedding.images.map((image, index) => (
                            <img
                                key={index}
                                src={image}
                                alt={`Wedding ${index + 1}`}
                                loading="lazy"
                                className="w-full h-105 object-cover"
                            />
                        ))}
                    </div>
                </Reveal>
            </section>

            {/* Gallery */}
            <section id="memories" className="py-32 px-6 md:px-16 bg-[#181818]">
                <div className="max-w-7xl mx-auto">

                    <Reveal className="mb-16">
                        <p className="text-xs tracking-[0.4em] mb-7" style={{ color: gold }}>
                            {couple.gallery.label}
                        </p>
                        <h2 className="text-5xl md:text-7xl">
                            {couple.gallery.title}
                        </h2>
                        <p className="text-white/50 mt-6">
                            {couple.gallery.description}
                        </p>
                    </Reveal>

                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        {couple.gallery.images.map((item, index) => (
                            <Reveal key={index} delay={index * 0.06}>
                                <img
                                    src={item.src}
                                    alt={item.caption}
                                    loading="lazy"
                                    className="w-full h-70 md:h-100 object-cover"
                                />
                                <p className="text-xs text-white/50 mt-3">
                                    {item.caption}
                                </p>
                            </Reveal>
                        ))}
                    </div>

                </div>
            </section>

            {/* Little Things */}
            <section className="py-32 px-6 md:px-16">
                <div className="max-w-7xl mx-auto">

                    <Reveal className="text-center mb-20">
                        <p className="text-xs tracking-[0.4em] mb-7" style={{ color: gold }}>
                            {couple.littleThings.label}
                        </p>
                        <h2 className="text-5xl md:text-7xl">
                            {couple.littleThings.title}
                        </h2>
                        <p className="text-white/50 mt-6">
                            {couple.littleThings.description}
                        </p>
                    </Reveal>

                    <div className="grid md:grid-cols-3 gap-10">
                        {couple.littleThings.items.map((item, index) => (
                            <Reveal key={index} delay={index * 0.1}>
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    loading="lazy"
                                    className="w-full h-87.5 object-cover mb-7"
                                />
                                <h3 className="text-3xl mb-4">{item.title}</h3>
                                <p className="text-white/50 leading-7">{item.description}</p>
                            </Reveal>
                        ))}
                    </div>

                </div>
            </section>

            {/* Love Letter */}
            <section className="py-32 px-6 bg-[#181818]">
                <Reveal className="max-w-3xl mx-auto text-center">
                    <p className="text-xs tracking-[0.4em] mb-8" style={{ color: gold }}>
                        {couple.loveLetter.label}
                    </p>

                    <h2 className="text-5xl md:text-7xl mb-8">
                        {couple.loveLetter.title}
                    </h2>

                    <p className="text-white/50 italic mb-10">
                        {couple.loveLetter.envelopeText}
                    </p>

                    <button
                        onClick={() => setLetterOpen(!letterOpen)}
                        className="border px-10 py-4 text-xs tracking-[0.3em] uppercase hover:bg-white hover:text-black transition"
                        style={{ borderColor: gold }}
                    >
                        {letterOpen ? "Close Letter" : "Open Letter"}
                    </button>

                    {letterOpen && (
                        <div className="mt-14 text-left border-t border-white/10 pt-10">
                            <h3 className="text-3xl mb-8">{couple.loveLetter.recipient}</h3>
                            <p className="text-white/70 leading-9 whitespace-pre-line">
                                {couple.loveLetter.message}
                            </p>
                            <p className="text-right italic text-2xl mt-10" style={{ color: gold }}>
                                {couple.loveLetter.signature}
                            </p>
                        </div>
                    )}
                </Reveal>
            </section>

            {/* Ending */}
            <section className="relative min-h-[80vh] flex items-center justify-center text-center px-6">
                <img
                    src={couple.ending.image}
                    alt="Our final memory"
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover opacity-40"
                />
                <div className="absolute inset-0 bg-black/60" />

                <Reveal className="relative z-10">
                    <h2 className="text-5xl md:text-8xl mb-8">
                        {couple.ending.title}
                    </h2>
                    <p className="text-white/60 italic text-xl">
                        {couple.ending.description}
                    </p>
                    <p className="mt-10 tracking-widest text-xs" style={{ color: gold }}>
                        {couple.ending.closingText}
                    </p>
                </Reveal>
            </section>

            <footer className="py-12 text-center bg-black">
                <p className="text-2xl mb-4">
                    {couple.name1} & {couple.name2}
                </p>
                <p className="text-white/40 text-xs">{couple.footer.text}</p>
                <p className="text-xs tracking-widest mt-7" style={{ color: gold }}>
                    {couple.footer.brand} © {couple.footer.year}
                </p>
            </footer>

        </main>
    );
};

export default MidnightRomance;