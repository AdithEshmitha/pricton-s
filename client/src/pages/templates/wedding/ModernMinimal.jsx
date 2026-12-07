
import { useEffect, useState } from "react";
import { weddingData } from "../../../data/templateWeddingData";

const ModernMinimal = () => {
    const couple = weddingData[0];
    const [letterOpen, setLetterOpen] = useState(false);
    const [activeImage, setActiveImage] = useState(null);

    useEffect(() => {
        document.title = couple.pageTitle;
    }, [couple.pageTitle]);

    const scrollTo = (id) => {
        document.getElementById(id)?.scrollIntoView({
            behavior: "smooth",
        });
    };

    return (
        <main className="bg-[#FAF9F6] text-[#292929] font-sans overflow-hidden">

            {/* Navigation */}
            <nav className="fixed top-0 z-50 w-full flex justify-between items-center px-6 md:px-14 py-6 bg-[#FAF9F6]/90 backdrop-blur-md border-b border-black/5">
                <a href="#home" className="font-serif text-xl tracking-wide">
                    {couple.name1} & {couple.name2}
                </a>

                <button
                    onClick={() => scrollTo("memories")}
                    className="text-[10px] tracking-[0.25em] uppercase border-b border-black pb-1"
                >
                    Memories
                </button>
            </nav>

            {/* Hero */}
            <section id="home" className="min-h-screen pt-24 px-5 md:px-14 flex flex-col justify-center">

                <div className="max-w-7xl mx-auto w-full">

                    <div className="flex justify-between items-end mb-8">
                        <p className="text-[10px] tracking-[0.3em] uppercase text-gray-500">
                            A story of two hearts
                        </p>

                        <p className="text-xs text-gray-500">
                            {couple.weddingDate}
                        </p>
                    </div>

                    <div className="relative h-[65vh] min-h-105 overflow-hidden">
                        <img
                            src={couple.hero.image}
                            alt={`${couple.name1} and ${couple.name2}`}
                            className="w-full h-full object-cover"
                        />

                        <div className="absolute inset-0 bg-black/10" />

                        <div className="absolute bottom-8 left-6 md:bottom-14 md:left-14 text-white">
                            <p className="text-[10px] tracking-[0.35em] uppercase mb-5">
                                {couple.hero.subtitle}
                            </p>

                            <h1 className="font-serif text-5xl md:text-8xl leading-tight">
                                {couple.name1}
                                <span className="italic font-light"> & </span>
                                {couple.name2}
                            </h1>
                        </div>
                    </div>

                    <div className="flex justify-between items-center mt-7">
                        <p className="text-sm text-gray-500 max-w-md">
                            {couple.hero.description}
                        </p>

                        <button
                            onClick={() => scrollTo("beginning")}
                            className="hidden md:block text-[10px] tracking-[0.25em] uppercase border-b border-black pb-2"
                        >
                            Explore our story ↓
                        </button>
                    </div>

                </div>
            </section>

            {/* Beginning */}
            <section id="beginning" className="py-32 px-6 md:px-14">

                <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">

                    <div>
                        <p className="text-[10px] tracking-[0.3em] uppercase text-gray-400 mb-8">
                            01 — The Beginning
                        </p>

                        <h2 className="font-serif text-5xl md:text-7xl leading-tight mb-8">
                            {couple.beginning.title}
                        </h2>

                        <p className="text-xs tracking-widest text-gray-400 mb-7">
                            {couple.beginning.date}
                        </p>

                        <p className="text-gray-600 leading-8 max-w-md">
                            {couple.beginning.description}
                        </p>
                    </div>

                    <div>
                        <img
                            src={couple.beginning.image}
                            alt="The beginning"
                            loading="lazy"
                            className="w-full h-137.5 object-cover"
                        />
                    </div>

                </div>
            </section>

            {/* Timeline */}
            <section className="bg-[#F0EEE9] py-32 px-6 md:px-14">

                <div className="max-w-6xl mx-auto">

                    <div className="mb-20">
                        <p className="text-[10px] tracking-[0.3em] uppercase text-gray-400 mb-6">
                            02 — Our Journey
                        </p>

                        <h2 className="font-serif text-5xl md:text-7xl">
                            Every chapter matters.
                        </h2>
                    </div>

                    <div className="space-y-24">

                        {couple.timeline.map((item, index) => (
                            <div
                                key={index}
                                className={`grid md:grid-cols-2 gap-10 items-center ${index % 2 !== 0 ? "md:[&>*:first-child]:order-2" : ""
                                    }`}
                            >
                                <div className="overflow-hidden">
                                    <img
                                        src={item.image}
                                        alt={item.title}
                                        loading="lazy"
                                        className="w-full h-87.5 object-cover hover:scale-105 transition duration-700"
                                    />
                                </div>

                                <div className="md:px-12">
                                    <p className="text-[10px] tracking-[0.25em] text-gray-400 mb-6">
                                        {String(index + 1).padStart(2, "0")} / {item.date}
                                    </p>

                                    <h3 className="font-serif text-4xl md:text-5xl mb-7">
                                        {item.title}
                                    </h3>

                                    <p className="text-gray-600 leading-8">
                                        {item.description}
                                    </p>
                                </div>
                            </div>
                        ))}

                    </div>

                </div>
            </section>

            {/* Wedding */}
            <section className="py-32 px-6 md:px-14">

                <div className="max-w-7xl mx-auto text-center">

                    <p className="text-[10px] tracking-[0.3em] uppercase text-gray-400 mb-7">
                        03 — The Wedding
                    </p>

                    <h2 className="font-serif text-5xl md:text-8xl mb-8">
                        The day we said yes.
                    </h2>

                    <p className="text-gray-500 max-w-2xl mx-auto leading-8 mb-16">
                        {couple.wedding.description}
                    </p>

                    <div className="grid md:grid-cols-3 gap-3">
                        {couple.wedding.images.map((image, index) => (
                            <img
                                key={index}
                                src={image}
                                alt={`Wedding photograph ${index + 1}`}
                                loading="lazy"
                                onClick={() => setActiveImage(image)}
                                className="w-full h-105 object-cover cursor-zoom-in"
                            />
                        ))}
                    </div>

                </div>
            </section>

            {/* Gallery */}
            <section id="memories" className="bg-[#F0EEE9] py-32 px-6 md:px-14">

                <div className="max-w-7xl mx-auto">

                    <div className="flex flex-col md:flex-row justify-between md:items-end gap-6 mb-16">

                        <div>
                            <p className="text-[10px] tracking-[0.3em] uppercase text-gray-400 mb-6">
                                04 — The Memories
                            </p>

                            <h2 className="font-serif text-5xl md:text-7xl">
                                Moments in time.
                            </h2>
                        </div>

                        <p className="text-sm text-gray-500 max-w-xs">
                            {couple.gallery.description}
                        </p>

                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-5">

                        {couple.gallery.images.map((item, index) => (
                            <div
                                key={index}
                                className={`relative group overflow-hidden ${index % 3 === 0 ? "md:row-span-2" : ""
                                    }`}
                            >
                                <img
                                    src={item.src}
                                    alt={item.caption}
                                    loading="lazy"
                                    onClick={() => setActiveImage(item.src)}
                                    className={`w-full object-cover cursor-zoom-in transition duration-700 group-hover:scale-105 ${index % 3 === 0
                                        ? "h-full min-h-75"
                                        : "h-62.5 md:h-87.5"
                                        }`}
                                />

                                <div className="absolute bottom-0 left-0 right-0 p-4 bg-linear-to-t from-black/60 to-transparent">
                                    <p className="text-white text-xs">
                                        {item.caption}
                                    </p>
                                </div>
                            </div>
                        ))}

                    </div>

                </div>
            </section>

            {/* Little Things */}
            <section className="py-32 px-6 md:px-14">

                <div className="max-w-7xl mx-auto">

                    <div className="text-center mb-20">
                        <p className="text-[10px] tracking-[0.3em] uppercase text-gray-400 mb-6">
                            05 — The Little Things
                        </p>

                        <h2 className="font-serif text-5xl md:text-7xl">
                            It's the little things.
                        </h2>

                        <p className="text-gray-500 mt-6">
                            {couple.littleThings.description}
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-12">

                        {couple.littleThings.items.map((item, index) => (
                            <div key={index}>
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    loading="lazy"
                                    className="w-full h-87.5 object-cover mb-7"
                                />

                                <p className="text-[10px] tracking-widest text-gray-400 mb-4">
                                    0{index + 1}
                                </p>

                                <h3 className="font-serif text-3xl mb-4">
                                    {item.title}
                                </h3>

                                <p className="text-sm text-gray-500 leading-7">
                                    {item.description}
                                </p>
                            </div>
                        ))}

                    </div>

                </div>
            </section>

            {/* Love Letter */}
            <section className="bg-[#292929] text-white py-32 px-6">

                <div className="max-w-3xl mx-auto text-center">

                    <p className="text-[10px] tracking-[0.3em] uppercase text-gray-400 mb-7">
                        06 — A Personal Letter
                    </p>

                    <h2 className="font-serif text-5xl md:text-7xl mb-8">
                        A few words from the heart.
                    </h2>

                    <p className="text-gray-400 italic mb-12">
                        {couple.loveLetter.envelopeText}
                    </p>

                    <button
                        onClick={() => setLetterOpen(!letterOpen)}
                        className="border border-white/50 px-10 py-4 text-[10px] tracking-[0.3em] uppercase hover:bg-white hover:text-black transition duration-500"
                    >
                        {letterOpen ? "Close Letter" : "Read the Letter"}
                    </button>

                    {letterOpen && (
                        <div className="mt-16 text-left border-t border-white/20 pt-12">
                            <h3 className="font-serif text-3xl mb-8">
                                {couple.loveLetter.recipient}
                            </h3>

                            <p className="text-gray-300 leading-9 whitespace-pre-line">
                                {couple.loveLetter.message}
                            </p>

                            <p className="font-serif italic text-2xl text-right mt-12">
                                {couple.loveLetter.signature}
                            </p>
                        </div>
                    )}

                </div>
            </section>

            {/* Ending */}
            <section className="relative min-h-[85vh] flex items-center justify-center text-center px-6">

                <img
                    src={couple.ending.image}
                    alt="Together forever"
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover"
                />

                <div className="absolute inset-0 bg-black/45" />

                <div className="relative z-10 text-white">
                    <p className="text-[10px] tracking-[0.35em] uppercase mb-8">
                        {couple.ending.closingText}
                    </p>

                    <h2 className="font-serif text-5xl md:text-8xl mb-8">
                        {couple.ending.title}
                    </h2>

                    <p className="font-serif italic text-xl md:text-2xl">
                        {couple.ending.description}
                    </p>
                </div>

            </section>

            {/* Footer */}
            <footer className="py-12 px-6 text-center">

                <h3 className="font-serif text-3xl mb-4">
                    {couple.name1} & {couple.name2}
                </h3>

                <p className="text-xs text-gray-500 mb-7">
                    {couple.footer.text}
                </p>

                <div className="w-12 h-px bg-black/20 mx-auto mb-7" />

                <p className="text-[10px] tracking-[0.3em] uppercase text-gray-400">
                    A Digital Experience by {couple.footer.brand}
                </p>

                <p className="text-[10px] text-gray-400 mt-3">
                    © {couple.footer.year}
                </p>

            </footer>

            {/* Image Lightbox */}
            {activeImage && (
                <div
                    className="fixed inset-0 z-100 bg-black/95 flex items-center justify-center p-5"
                    onClick={() => setActiveImage(null)}
                >
                    <button
                        aria-label="Close image"
                        className="absolute top-7 right-7 text-white text-3xl"
                    >
                        ×
                    </button>

                    <img
                        src={activeImage}
                        alt="Expanded memory"
                        className="max-w-full max-h-[85vh] object-contain"
                    />
                </div>
            )}

        </main>
    );
};

export default ModernMinimal;