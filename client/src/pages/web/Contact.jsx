import { motion } from "framer-motion";
import { Phone, Mail, Clock } from "lucide-react";

const contactDetails = [
    {
        icon: Phone,
        title: "Phone Number",
        value: "075 255 4500",
        link: "tel:+94752554500",
    },
    {
        icon: Mail,
        title: "Email Address",
        value: "aditheshmitha2008@gmail.com",
        link: "mailto:aditheshmitha2008@gmail.com",
    },
    {
        icon: Clock,
        title: "Calling Hours",
        value: "8:00 AM – 9:00 PM",
        link: null,
    },
];

const Contact = () => {
    return (
        <main className="min-h-screen bg-white px-6 pb-24 pt-36">

            <div className="mx-auto max-w-4xl">

                {/* Heading */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="mb-16 text-center"
                >
                    <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-[#bd8981]">
                        Contact Us
                    </p>

                    <h1 className="mb-5 font-serif text-4xl text-[#242424] md:text-5xl">
                        Get in Touch
                    </h1>

                    <p className="mx-auto max-w-xl text-sm leading-8 text-gray-500">
                        Have a question or interested in creating a personalized
                        website? Feel free to contact us.
                    </p>
                </motion.div>

                {/* Contact Details */}
                <div className="grid gap-6 md:grid-cols-3">
                    {contactDetails.map((item, index) => {
                        const Icon = item.icon;

                        const content = (
                            <div className="h-full border border-gray-100 px-6 py-10 text-center transition-colors hover:border-[#bd8981]">
                                <div className="mx-auto mb-6 flex h-12 w-12 items-center justify-center bg-[#f9f5f4] text-[#bd8981]">
                                    <Icon size={22} strokeWidth={1.5} />
                                </div>

                                <h2 className="mb-3 text-sm font-semibold text-[#242424]">
                                    {item.title}
                                </h2>

                                <p className="wrap-break-word text-sm text-gray-500">
                                    {item.value}
                                </p>
                            </div>
                        );

                        return (
                            <motion.div
                                key={item.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                            >
                                {item.link ? (
                                    <a href={item.link} className="block h-full">
                                        {content}
                                    </a>
                                ) : (
                                    content
                                )}
                            </motion.div>
                        );
                    })}
                </div>

                {/* Bottom Message */}
                <div className="mt-16 border-t border-gray-100 pt-10 text-center">
                    <h2 className="mb-3 font-serif text-2xl text-[#242424]">
                        We'd love to hear from you.
                    </h2>

                    <p className="text-sm leading-7 text-gray-500">
                        Contact PrictonS during our calling hours for inquiries
                        and website orders.
                    </p>
                </div>

            </div>
        </main>
    );
};

export default Contact;