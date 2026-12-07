import { useEffect, useState } from "react";
import Reveal from "../../../components/animation/Reveal";
import { weddingData } from "../../../data/templateWeddingData";

const EditorialLove = () => {
    const couple = weddingData[0];
    const [letterOpen, setLetterOpen] = useState(false);

    useEffect(() => {
        document.title = couple.pageTitle;
    }, [couple.pageTitle]);

    return (
        <main className="bg-[#F4F1EB] text-[#222] overflow-hidden">

            <nav className="flex justify-between items-center px-6 md:px-14 py-7 border-b border-black/20">
                <span className="font-serif text-xl">
                    THE LOVE JOURNAL
                </span>
                <span className="text-[10px] tracking-[0.3em] uppercase">
                    {couple.name1} × {couple.name2}
                </span>
            </nav>

            {/* Hero */}
            <section className="px-5 md:px-14 pt-20 pb-24">
                <Reveal>
                    <p className="text-xs tracking-[0.3em] uppercase mb-8">
                        {couple.hero.subtitle}
                    </p>

                    <h1 className="font-serif text-[17vw] leading-[0.8] tracking-tight">
                        LOVE
                        <br />
                        <span className="italic font-light ml-[15%]">STORY.</span>
                    </h1>
                </Reveal>

                <div className="grid md:grid-cols-12 gap-8 mt-16 items-end">
                    <Reveal className="md:col-span-8">
                        <img
                            src={couple.hero.image}
                            alt={`${couple.name1} and ${couple.name2}`}
                            className="w-full h-105 md:h-162.5 object-cover"
                        />
                    </Reveal>

                    <Reveal direction="left" className="md:col-span-4 pb-5">
                        <p className="text-xs tracking-widest uppercase mb-6">
                            A story by {couple.name1} & {couple.name2}
                        </p>
                        <h2 className="font-serif text-5xl md:text-6xl mb-7">
                            Two people.
                            <br />
                            One story.
                        </h2>
                        <p className="text-sm leading-7 text-gray-600">
                            {couple.hero.description}
                        </p>
                        <p className="text-xs tracking-widest mt-8">
                            {couple.weddingDate}
                        </p>
                    </Reveal>
                </div>
            </section>

            {/* Beginning */}
            <section className="py-28 px-6 md:px-14 bg-white">
                <div className="max-w-7xl mx-auto grid md:grid-cols-12 gap-12 items-center">

                    <Reveal className="md:col-span-5">
                        <p className="text-xs tracking-[0.3em] uppercase mb-8">
                            {couple.beginning.label}
                        </p>
                        <h2 className="font-serif text-6xl md:text-8xl leading-none mb-8">
                            {couple.beginning.title}
                        </h2>
                        <p className="text-xs tracking-widest text-gray-400 mb-7">
                            {couple.beginning.date}
                        </p>
                        <p className="text-gray-600 leading-8">
                            {couple.beginning.description}
                        </p>
                    </Reveal>

                    <Reveal direction="left" className="md:col-span-7">
                        <img
                            src={couple.beginning.image}
                            alt="The beginning of our story"
                            loading="lazy"
                            className="w-full h-137.5 object-cover"
                        />
                    </Reveal>

                </div>
            </section>

            {/* Timeline */}
            <section className="py-32 px-6 md:px-14">
                <div className="max-w-7xl mx-auto">

                    <Reveal className="mb-24">
                        <p className="text-xs tracking-[0.3em] uppercase mb-7">
                            THE CHAPTERS
                        </p>
                        <h2 className="font-serif text-6xl md:text-9xl">
                            Our journey.
                        </h2>
                    </Reveal>

                    <div className="space-y-28">
                        {couple.timeline.map((item, index) => (
                            <Reveal key={index}>
                                <div className="grid md:grid-cols-12 gap-10 items-center">
                                    <div className={`md:col-span-7 ${index % 2 ? "md:order-2" : ""}`}>
                                        <img
                                            src={item.image}
                                            alt={item.title}
                                            loading="lazy"
                                            className="w-full h-105 object-cover"
                                        />
                                    </div>

                                    <div className="md:col-span-5">
                                        <p className="text-xs tracking-widest text-gray-400 mb-7">
                                            ISSUE 0{index + 1} — {item.date}
                                        </p>
                                        <h3 className="font-serif text-5xl md:text-6xl mb-8">
                                            {item.title}
                                        </h3>
                                        <p className="text-gray-600 leading-8">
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
            <section className="py-32 bg-[#222] text-white px-6 md:px-14">
                <Reveal className="max-w-7xl mx-auto">
                    <p className="text-xs tracking-[0.3em] uppercase mb-8">
                        {couple.wedding.label}
                    </p>

                    <h2 className="font-serif text-6xl md:text-9xl mb-8">
                        {couple.wedding.title}
                    </h2>

                    <p className="text-white/60 leading-8 max-w-2xl mb-16">
                        {couple.wedding.description}
                    </p>

                    <div className="grid md:grid-cols-3 gap-4">
                        {couple.wedding.images.map((image, index) => (
                            <img
                                key={index}
                                src={image}
                                alt={`Wedding moment ${index + 1}`}
                                loading="lazy"
                                className="w-full h-100 object-cover"
                            />
                        ))}
                    </div>
                </Reveal>
            </section>

            {/* Gallery */}
            <section className="py-32 px-6 md:px-14 bg-white">
                <div className="max-w-7xl mx-auto">

                    <Reveal className="mb-20">
                        <p className="text-xs tracking-[0.3em] uppercase mb-7">
                            {couple.gallery.label}
                        </p>
                        <h2 className="font-serif text-6xl md:text-9xl">
                            The archive.
                        </h2>
                        <p className="text-gray-500 mt-7 max-w-lg">
                            {couple.gallery.description}
                        </p>
                    </Reveal>

                    <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
                        {couple.gallery.images.map((item, index) => (
                            <Reveal key={index} delay={index * 0.05}>
                                <img
                                    src={item.src}
                                    alt={item.caption}
                                    loading="lazy"
                                    className={`w-full object-cover ${index % 2 === 0 ? "h-95" : "h-67.5 mt-12"
                                        }`}
                                />
                                <p className="text-xs text-gray-500 mt-4">
                                    {item.caption}
                                </p>
                            </Reveal>
                        ))}
                    </div>

                </div>
            </section>

            {/* Little Things */}
            <section className="py-32 px-6 md:px-14">
                <div className="max-w-7xl mx-auto">

                    <Reveal className="mb-20">
                        <p className="text-xs tracking-[0.3em] uppercase mb-7">
                            {couple.littleThings.label}
                        </p>
                        <h2 className="font-serif text-6xl md:text-8xl">
                            Details of us.
                        </h2>
                        <p className="text-gray-500 mt-6">
                            {couple.littleThings.description}
                        </p>
                    </Reveal>

                    <div className="grid md:grid-cols-3 gap-10">
                        {couple.littleThings.items.map((item, index) => (
                            <Reveal key={index}>
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    loading="lazy"
                                    className="w-full h-87.5 object-cover mb-7"
                                />
                                <h3 className="font-serif text-3xl mb-4">
                                    {item.title}
                                </h3>
                                <p className="text-gray-600 leading-7">
                                    {item.description}
                                </p>
                            </Reveal>
                        ))}
                    </div>

                </div>
            </section>

            {/* Letter */}
            <section className="py-32 px-6 bg-[#E7E2D9]">
                <Reveal className="max-w-3xl mx-auto text-center">
                    <p className="text-xs tracking-[0.3em] uppercase mb-8">
                        {couple.loveLetter.label}
                    </p>

                    <h2 className="font-serif text-6xl md:text-8xl mb-8">
                        {couple.loveLetter.title}
                    </h2>

                    <p className="italic text-gray-600 mb-10">
                        {couple.loveLetter.envelopeText}
                    </p>

                    <button
                        onClick={() => setLetterOpen(!letterOpen)}
                        className="border-b border-black pb-2 text-xs tracking-[0.3em] uppercase"
                    >
                        {letterOpen ? "Close letter" : "Read the letter"}
                    </button>

                    {letterOpen && (
                        <div className="text-left mt-14 border-t border-black/20 pt-10">
                            <h3 className="font-serif text-3xl mb-8">
                                {couple.loveLetter.recipient}
                            </h3>
                            <p className="text-gray-700 leading-9 whitespace-pre-line">
                                {couple.loveLetter.message}
                            </p>
                            <p className="font-serif italic text-2xl text-right mt-10">
                                {couple.loveLetter.signature}
                            </p>
                        </div>
                    )}
                </Reveal>
            </section>

            {/* Ending */}
            <section className="relative min-h-[85vh] flex items-center justify-center text-center px-6">
                <img
                    src={couple.ending.image}
                    alt="Our story continues"
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/50" />

                <Reveal className="relative z-10 text-white">
                    <h2 className="font-serif text-6xl md:text-8xl mb-8">
                        {couple.ending.title}
                    </h2>
                    <p className="text-xl italic">
                        {couple.ending.description}
                    </p>
                    <p className="text-xs tracking-[0.3em] mt-10">
                        {couple.ending.closingText}
                    </p>
                </Reveal>
            </section>

            <footer className="py-12 text-center">
                <p className="font-serif text-3xl mb-4">
                    {couple.name1} & {couple.name2}
                </p>
                <p className="text-xs text-gray-500">{couple.footer.text}</p>
                <p className="text-[10px] tracking-widest mt-7">
                    {couple.footer.brand} © {couple.footer.year}
                </p>
            </footer>

        </main>
    );
};

export default EditorialLove;