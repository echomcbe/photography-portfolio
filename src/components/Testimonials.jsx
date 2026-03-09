import React from 'react';
import { motion } from 'framer-motion';

const testimonials = [
    {
        name: "Sarah & James",
        text: "Elora didn't just take photos; she captured the exact feeling of our wedding day. We look at these images and can hear the laughter and feel the warmth all over again. Absolutely priceless.",
        image: "https://images.unsplash.com/photo-1541271696563-3be2f555fc4e?auto=format&fit=crop&w=200&q=80"
    },
    {
        name: "The Miller Family",
        text: "We are usually so awkward in front of a camera, but she made us feel like we were just hanging out with an old friend. The results are the most genuine photos we've ever had.",
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80"
    },
    {
        name: "Elena",
        text: "From our very first email, I knew we had found our photographer. The communication was so warm, and the final gallery brought me to tears. So much talent and heart.",
        image: "/man-yellow-portrait.png"
    }
];

const Testimonials = () => {
    return (
        <section id="about" className="py-32 bg-white text-earth relative">
            <div className="container-custom">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="flex flex-col items-start"
                    >
                        <span className="text-sage font-medium tracking-widest uppercase text-sm mb-4 block">About Me</span>
                        <h2 className="text-4xl md:text-5xl font-serif mb-6">
                            Hi, I'm Elora. <br />
                            I'm <i className="text-terracotta">honored</i> you're here.
                        </h2>
                        <p className="text-earth/80 text-lg leading-relaxed mb-6">
                            Photography, to me, isn't about rigid posing or creating perfect, artificial moments. It's about observing the beautiful, messy, and deeply emotional reality of your life and preserving it honestly.
                        </p>
                        <p className="text-earth/80 text-lg leading-relaxed mb-8">
                            Based in the Pacific Northwest, I travel worldwide to document love stories that are wildly authentic. Whether it's the quiet tears during your vows or the chaotic joy of the dance floor, I want you to remember exactly how it felt.
                        </p>
                        <img
                            src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=600&q=80"
                            alt="Elora behind the scenes"
                            className="w-full h-[300px] object-cover rounded-3xl opacity-90 shadow-md"
                        />
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="hidden lg:block relative h-[800px] w-full"
                    >
                        <div className="absolute inset-0 bg-cream/30 rounded-[40px] -rotate-3 transform origin-bottom-right" />
                        <div className="absolute inset-0 rounded-[40px] overflow-hidden border-8 border-white shadow-2xl">
                            <img
                                src="https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&w=800&q=80"
                                alt="Elora shooting a couple"
                                className="w-full h-full object-cover object-top"
                            />
                        </div>
                    </motion.div>
                </div>

                {/* Client Love / Social Proof */}
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-serif mb-4">Kind Words</h2>
                    <p className="text-earth/70">What previous couples have to say about the experience.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            className="bg-cream/40 p-8 rounded-3xl border border-earth/5 hover:bg-cream/80 transition-colors"
                        >
                            <div className="flex text-terracotta text-sm mb-6 gap-1">
                                {'★★★★★'}
                            </div>
                            <p className="text-earth/80 italic leading-relaxed mb-8">
                                "{testimonial.text}"
                            </p>
                            <div className="flex items-center gap-4">
                                <img src={testimonial.image} alt={testimonial.name} className="w-12 h-12 rounded-full object-cover" />
                                <span className="font-medium text-earth">{testimonial.name}</span>
                            </div>
                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default Testimonials;
