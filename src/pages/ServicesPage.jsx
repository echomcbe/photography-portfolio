import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft, Check, Camera, Heart, Sparkles, Globe } from 'lucide-react';
import Navbar from '../components/Navbar';
import BookingModal from '../components/BookingModal';

const packages = [
    {
        name: "The Essentials",
        subtitle: "Perfect for intimate celebrations",
        price: "$2,800",
        popular: false,
        features: [
            "Up to 4 hours of coverage",
            "1 photographer",
            "Online gallery with high-res downloads",
            "Minimum 250+ edited images",
            "Engagement session planning guide",
            "Mobile app gallery for sharing",
        ],
        icon: Camera,
        color: "bg-sage/10 border-sage/20",
        accent: "text-sage",
    },
    {
        name: "The Full Story",
        subtitle: "Our most popular package",
        price: "$4,500",
        popular: true,
        features: [
            "Up to 8 hours of coverage",
            "2 photographers",
            "Complimentary engagement session",
            "Online gallery with high-res downloads",
            "Minimum 500+ edited images",
            "Sneak peek within 48 hours",
            "Custom USB keepsake box",
            "Print credit ($200 value)",
        ],
        icon: Heart,
        color: "bg-terracotta/10 border-terracotta/20",
        accent: "text-terracotta",
    },
    {
        name: "The Legacy Collection",
        subtitle: "The complete experience",
        price: "$7,200",
        popular: false,
        features: [
            "Up to 12 hours of coverage",
            "2 photographers + assistant",
            "Engagement + bridal session included",
            "Online gallery with high-res downloads",
            "Minimum 800+ edited images",
            "Same-day sneak peek",
            "Heirloom leather album (30 spreads)",
            "Wall art print collection ($500 value)",
            "Rehearsal dinner coverage",
            "2nd anniversary mini-session",
        ],
        icon: Sparkles,
        color: "bg-earth/5 border-earth/10",
        accent: "text-earth",
    },
];

const addOns = [
    { name: "Extra Hour of Coverage", price: "$450" },
    { name: "Second Photographer", price: "$600" },
    { name: "Engagement / Couples Session", price: "$650" },
    { name: "Rehearsal Dinner Coverage", price: "$800" },
    { name: "Bridal Portrait Session", price: "$550" },
    { name: "Heirloom Leather Album", price: "$900" },
    { name: "Parent Album (duplicate)", price: "$450" },
    { name: "Fine Art Print Collection", price: "$500" },
];

const faqs = [
    {
        q: "How far in advance should I book?",
        a: "I recommend booking 8–14 months in advance for weekend weddings. Weekday and elopement dates tend to have more flexibility. Once you inquire, I'll let you know my current availability.",
    },
    {
        q: "What does the editing process look like?",
        a: "I use a warm, natural editing style that enhances the light and emotion of your images without over-processing them. Your full gallery is delivered within 6–8 weeks, with a sneak peek within 48 hours.",
    },
    {
        q: "Do you travel for weddings?",
        a: "Absolutely! I'm based in the Pacific Northwest but photograph weddings and elopements worldwide. Travel fees apply for destinations beyond 100 miles and typically cover flights, lodging, and transportation.",
    },
    {
        q: "What happens if it rains on our wedding day?",
        a: "Rain creates some of the most magical, moody, and romantic images. I come prepared with creative solutions. Some of my most beloved galleries were shot entirely in the rain.",
    },
    {
        q: "Can we customize a package?",
        a: "Of course! These packages are a starting point. During our vision call, we'll build a collection that perfectly fits your day, your priorities, and your budget.",
    },
];

const ServicesPage = () => {
    const [openFaq, setOpenFaq] = useState(null);
    const [isBookingOpen, setIsBookingOpen] = useState(false);

    return (
        <div className="bg-cream min-h-screen text-earth">
            <Navbar />

            {/* Hero */}
            <section className="pt-32 pb-16 bg-earth text-cream">
                <div className="container-custom">
                    <Link to="/" className="inline-flex items-center gap-2 text-cream/70 hover:text-cream mb-8 transition-colors">
                        <ArrowLeft className="w-4 h-4" />
                        Back to Home
                    </Link>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-5xl md:text-6xl lg:text-7xl font-serif mb-4"
                    >
                        Investment
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-cream/80 text-lg max-w-xl"
                    >
                        Transparent pricing for extraordinary storytelling. Every package includes my signature warm editing style and a dedicated, personal experience.
                    </motion.p>
                </div>
            </section>

            {/* Process Overview */}
            <section className="py-16 border-b border-earth/10">
                <div className="container-custom">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
                        {[
                            { step: "01", title: "Inquire", desc: "Fill out the contact form and tell me about your day" },
                            { step: "02", title: "Vision Call", desc: "We hop on a 30-min call to connect and plan" },
                            { step: "03", title: "Book", desc: "Sign your contract and secure your date" },
                            { step: "04", title: "Celebrate", desc: "Relax and enjoy — I'll handle the rest" },
                        ].map((item, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                            >
                                <div className="text-terracotta text-3xl font-serif mb-2">{item.step}</div>
                                <h3 className="font-serif text-xl mb-2">{item.title}</h3>
                                <p className="text-earth/60 text-sm">{item.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Pricing Cards */}
            <section className="py-24">
                <div className="container-custom">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-serif mb-4">Choose Your Story</h2>
                        <p className="text-earth/70 max-w-lg mx-auto">Each collection is designed as a starting point. We'll customize the perfect package during our vision call.</p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {packages.map((pkg, index) => (
                            <motion.div
                                key={pkg.name}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.15 }}
                                className={`relative rounded-3xl border p-8 md:p-10 flex flex-col ${pkg.color}
                  ${pkg.popular ? 'ring-2 ring-terracotta shadow-xl scale-[1.02]' : 'shadow-sm hover:shadow-lg'} transition-shadow`}
                            >
                                {pkg.popular && (
                                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-terracotta text-white text-xs font-bold uppercase tracking-widest px-5 py-1.5 rounded-full">
                                        Most Popular
                                    </div>
                                )}

                                <div className={`w-12 h-12 rounded-2xl ${pkg.popular ? 'bg-terracotta/20' : 'bg-earth/10'} flex items-center justify-center mb-6`}>
                                    <pkg.icon className={`w-6 h-6 ${pkg.accent}`} />
                                </div>

                                <h3 className="text-2xl font-serif mb-1">{pkg.name}</h3>
                                <p className="text-earth/60 text-sm mb-6">{pkg.subtitle}</p>

                                <div className="mb-8">
                                    <span className="text-4xl font-serif">{pkg.price}</span>
                                </div>

                                <ul className="space-y-3 mb-10 flex-grow">
                                    {pkg.features.map((feature, i) => (
                                        <li key={i} className="flex items-start gap-3 text-sm">
                                            <Check className={`w-4 h-4 mt-0.5 flex-shrink-0 ${pkg.accent}`} />
                                            <span className="text-earth/80">{feature}</span>
                                        </li>
                                    ))}
                                </ul>

                                <button
                                    onClick={() => setIsBookingOpen(true)}
                                    className={`w-full text-center py-4 rounded-full font-medium tracking-wide transition-all duration-300 hover:-translate-y-1 hover:shadow-lg
                                        ${pkg.popular
                                            ? 'bg-terracotta text-white hover:bg-[#c9664c]'
                                            : 'bg-earth text-cream hover:bg-earth/90'
                                        }`}
                                >
                                    Inquire Now
                                </button>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Add-Ons */}
            <section className="py-24 bg-earth/[0.03]">
                <div className="container-custom">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-serif mb-4">À La Carte Add-Ons</h2>
                        <p className="text-earth/70">Enhance any package with these individual offerings.</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl mx-auto">
                        {addOns.map((addon, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, x: i % 2 === 0 ? -10 : 10 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.05 }}
                                className="flex items-center justify-between bg-white rounded-2xl px-6 py-4 border border-earth/5"
                            >
                                <span className="text-earth/80">{addon.name}</span>
                                <span className="font-serif text-lg text-earth ml-4 whitespace-nowrap">{addon.price}</span>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Destination */}
            <section className="py-24">
                <div className="container-custom">
                    <div className="bg-earth text-cream rounded-[2rem] p-10 md:p-16 flex flex-col md:flex-row items-center gap-10">
                        <div className="flex-1">
                            <Globe className="w-10 h-10 text-terracotta mb-6" />
                            <h2 className="text-3xl md:text-4xl font-serif mb-4">Destination & Travel</h2>
                            <p className="text-cream/80 mb-2">
                                I photograph weddings and elopements worldwide. For destinations beyond 100 miles, a custom travel fee applies covering flights, lodging, and ground transportation.
                            </p>
                            <p className="text-cream/60 text-sm">
                                Past destinations include Italy, Iceland, Scotland, Hawaii, Mexico, and the Canadian Rockies.
                            </p>
                        </div>
                        <img
                            src="https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=500&q=80"
                            alt="Mountain elopement destination"
                            className="w-full md:w-[300px] h-[250px] object-cover rounded-2xl"
                        />
                    </div>
                </div>
            </section>

            {/* FAQ */}
            <section className="py-24 bg-earth/[0.03]">
                <div className="container-custom max-w-3xl mx-auto">
                    <h2 className="text-3xl md:text-4xl font-serif text-center mb-12">Frequently Asked Questions</h2>
                    <div className="space-y-4">
                        {faqs.map((faq, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className="bg-white rounded-2xl border border-earth/5 overflow-hidden"
                            >
                                <button
                                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                                    className="w-full text-left px-6 py-5 flex items-center justify-between font-medium"
                                >
                                    {faq.q}
                                    <span className={`ml-4 text-2xl transition-transform duration-300 ${openFaq === i ? 'rotate-45' : ''}`}>+</span>
                                </button>
                                <AnimatePresence>
                                    {openFaq === i && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: 'auto', opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.3 }}
                                            className="overflow-hidden"
                                        >
                                            <p className="px-6 pb-5 text-earth/70 leading-relaxed">{faq.a}</p>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Bottom CTA */}
            <section className="py-24 bg-earth text-cream text-center">
                <div className="container-custom">
                    <h2 className="text-3xl md:text-4xl font-serif mb-4">Ready to tell your story?</h2>
                    <p className="text-cream/80 mb-8 max-w-md mx-auto">Reach out and let's build the perfect collection for your celebration.</p>
                    <button onClick={() => setIsBookingOpen(true)} className="btn-primary !bg-cream !text-earth hover:!bg-white">
                        Get in Touch
                    </button>
                </div>
            </section>

            <BookingModal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />
        </div>
    );
};

export default ServicesPage;
