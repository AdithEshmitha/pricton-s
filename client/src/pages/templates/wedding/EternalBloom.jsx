import { useEffect, useState } from "react";
import Reveal from "../../../components/animation/Reveal";
import { weddingData } from "../../../data/templateWeddingData";

const EternalBloom = () => {
    const couple = weddingData[0];
    const [letterOpen, setLetterOpen] = useState(false);

    useEffect(() => {
        document.title = couple.pageTitle;
    }, [couple.pageTitle]);

    return (
        <main className="bg-[#FFF9F5] text-[#514653] overflow-hidden">

            <nav className="fixed top-0 z-50 w-full px-6 md:px-14 py-6 flex justify-between items-center bg-[#FFF9F5]/85 backdrop-blur-md">
                <span className="font-serif text-xl italic">
                    {couple.name1} & {couple.name2}
                </span>
                <a href="#memories" className="text-[10px] tracking-[0.3em] uppercase">
                    Our Memories
                </a>
            </nav>

            {/* Hero */}
            <section className="relative min-h-screen flex items-center justify-center text-center px-6 pt-20">

                <img
                    src={couple.hero.image}
                    alt={`${couple.name1} and ${couple.name2}`}
                    className="absolute inset-0 w-full h-full object-cover opacity-50"
                />

                <div className="absolute inset-0 bg-[#FFF9F5]/40" />

                <Reveal className="relative z-10 max-w-4xl">
                    <p className="text-xs tracking-[0.4em] uppercase mb-10">
                        {couple.hero.subtitle}
                    </p>

                    <h1 className="font-serif italic text-6xl md:text-9xl leading-tight">
                        {couple.name1}
                        <br />
                        <span className="text-[#B59BBE]">&</span>
                        <br />
                        {couple.name2}
                    </h1>

                    <p className="text-sm mt-10 max-w-lg mx-auto leading-7">
                        {couple.hero.description}
                    </p>

                    <p className="text-xs tracking-widest mt-8">
                        {couple.weddingDate}
                    </p>
                </Reveal>

            </section>

            {/* Beginning */}
            <section className="py-32 px-6 md:px-14">
                <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">

                    <Reveal>
                        <p className="text-xs tracking-[0.3em] uppercase text-[#B59BBE] mb-8">
                            {couple.beginning.label}
                        </p>

                        <h2 className="font-serif italic text-5xl md:text-7xl mb-8">
                            {couple.beginning.title}
                        </h2>

                        <p className="text-xs tracking-widest text-[#B59BBE] mb-7">
                            {couple.beginning.date}
                        </p>

                        <p className="leading-8 text-[#796C78]">
                            {couple.beginning.description}
                        </p>
                    </Reveal>

                    <Reveal direction="left">
                        <img
                            src={couple.beginning.image}
                            alt="The beginning"
                            loading="lazy"
                            className="w-full h-130 object-cover rounded-t-[180px] rounded-b-2xl"
                        />
                    </Reveal>

                </div>
            </section>

            {/* Timeline */}
            <section className="py-32 px-6 md:px-14 bg-[#F6EDF4]">
                <div className="max-w-6xl mx-auto">

                    <Reveal className="text-center mb-24">
                        <p className="text-xs tracking-[0.3em] uppercase text-[#B59BBE] mb-7">
                            OUR JOURNEY
                        </p>
                        <h2 className="font-serif italic text-5xl md:text-7xl">
                            Growing together.
                        </h2>
                    </Reveal>

                    <div className="space-y-24">
                        {couple.timeline.map((item, index) => (
                            <Reveal key={index}>
                                <div className={`grid md:grid-cols-2 gap-12 items-center ${index % 2 ? "md:[&>*:first-child]:order-2" : ""
                                    }`}>
                                    <img
                                        src={item.image}
                                        alt={item.title}
                                        loading="lazy"
                                        className="w-full h-95 object-cover rounded-2xl"
                                    />

                                    <div>
                                        <p className="text-xs tracking-widest text-[#B59BBE] mb-6">
                                            {item.date}
                                        </p>
                                        <h3 className="font-serif italic text-4xl md:text-5xl mb-7">
                                            {item.title}
                                        </h3>
                                        <p className="leading-8 text-[#796C78]">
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
            <section className="py-32 px-6 md:px-14">
                <Reveal className="max-w-7xl mx-auto text-center">

                    <p className="text-xs tracking-[0.3em] uppercase text-[#B59BBE] mb-7">
                        {couple.wedding.label}
                    </p>

                    <h2 className="font-serif italic text-5xl md:text-8xl mb-8">
                        {couple.wedding.title}
                    </h2>

                    <p className="max-w-2xl mx-auto leading-8 text-[#796C78] mb-16">
                        {couple.wedding.description}
                    </p>

                    <div className="grid md:grid-cols-3 gap-5">
                        {couple.wedding.images.map((image, index) => (
                            <img
                                key={index}
                                src={image}
                                alt={`Wedding memory ${index + 1}`}
                                loading="lazy"
                                className="w-full h-100 object-cover rounded-2xl"
                            />
                        ))}
                    </div>

                </Reveal>
            </section>

            {/* Gallery */}
            <section id="memories" className="py-32 px-6 md:px-14 bg-[#F6EDF4]">
                <div className="max-w-7xl mx-auto">

                    <Reveal className="text-center mb-20">
                        <p className="text-xs tracking-[0.3em] uppercase text-[#B59BBE] mb-7">
                            {couple.gallery.label}
                        </p>
                        <h2 className="font-serif italic text-5xl md:text-7xl">
                            Little pieces of forever.
                        </h2>
                        <p className="text-[#796C78] mt-7">
                            {couple.gallery.description}
                        </p>
                    </Reveal>

                    <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
                        {couple.gallery.images.map((item, index) => (
                            <Reveal key={index} delay={index * 0.07}>
                                <img
                                    src={item.src}
                                    alt={item.caption}
                                    loading="lazy"
                                    className={`w-full object-cover rounded-2xl ${index % 2 === 0 ? "h-87.5" : "h-65 mt-12"
                                        }`}
                                />
                                <p className="text-xs text-[#8C7D8A] mt-4 text-center">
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

                    <Reveal className="text-center mb-20">
                        <p className="text-xs tracking-[0.3em] uppercase text-[#B59BBE] mb-7">
                            {couple.littleThings.label}
                        </p>
                        <h2 className="font-serif italic text-5xl md:text-7xl">
                            The things we adore.
                        </h2>
                        <p className="text-[#796C78] mt-7">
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
                                    className="w-full h-87.5 object-cover rounded-t-full mb-7"
                                />
                                <h3 className="font-serif italic text-3xl mb-4">
                                    {item.title}
                                </h3>
                                <p className="text-[#796C78] leading-7">
                                    {item.description}
                                </p>
                            </Reveal>
                        ))}
                    </div>

                </div>
            </section>

            {/* Love Letter */}
            <section className="py-32 px-6 bg-[#F6EDF4]">
                <Reveal className="max-w-3xl mx-auto text-center">

                    <p className="text-xs tracking-[0.3em] uppercase text-[#B59BBE] mb-7">
                        {couple.loveLetter.label}
                    </p>

                    <h2 className="font-serif italic text-5xl md:text-7xl mb-8">
                        {couple.loveLetter.title}
                    </h2>

                    <p className="italic text-[#796C78] mb-10">
                        {couple.loveLetter.envelopeText}
                    </p>

                    <button
                        onClick={() => setLetterOpen(!letterOpen)}
                        className="bg-[#B59BBE] text-white px-10 py-4 rounded-full text-xs tracking-widest hover:bg-[#9D82A8] transition"
                    >
                        {letterOpen ? "Close Letter" : "Open Your Letter"}
                    </button>

                    {letterOpen && (
                        <div className="text-left mt-14 bg-white p-8 md:p-12 rounded-2xl shadow-sm">
                            <h3 className="font-serif italic text-3xl mb-8">
                                {couple.loveLetter.recipient}
                            </h3>

                            <p className="leading-9 text-[#796C78] whitespace-pre-line">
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
                    alt="Our final memory"
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover"
                />

                <div className="absolute inset-0 bg-[#332A35]/55" />

                <Reveal className="relative z-10 text-white">
                    <p className="text-xs tracking-[0.4em] uppercase mb-8">
                        {couple.ending.closingText}
                    </p>
                    <h2 className="font-serif italic text-5xl md:text-8xl mb-8">
                        {couple.ending.title}
                    </h2>
                    <p className="text-lg">
                        {couple.ending.description}
                    </p>
                </Reveal>
            </section>

            <footer className="py-14 text-center">
                <p className="font-serif italic text-3xl mb-4">
                    {couple.name1} & {couple.name2}
                </p>
                <p className="text-xs text-[#8C7D8A]">
                    {couple.footer.text}
                </p>
                <p className="text-[10px] tracking-widest mt-7">
                    {couple.footer.brand} © {couple.footer.year}
                </p>
            </footer>

        </main>
    );
};

export default EternalBloom;