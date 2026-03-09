import React from 'react';
import { motion } from 'framer-motion';
import { Instagram, Mail, MapPin } from 'lucide-react';

const Contact = () => {
    return (
        <section id="contact" className="bg-earth text-cream py-32 rounded-t-[40px] relative mt-16">
            <div className="container-custom">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 item-start">

                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="flex flex-col"
                    >
                        <span className="text-sage font-medium tracking-widest uppercase text-sm mb-4 block">Get In Touch</span>
                        <h2 className="text-4xl md:text-5xl lg:text-7xl font-serif mb-6 leading-tight">
                            Let's create something <i className="text-terracotta">beautiful</i> together.
                        </h2>
                        <p className="text-cream/80 text-lg mb-12 max-w-md">
                            Currently booking for 2027 worldwide. Fill out the form, and I'll get back to you within 48 hours to schedule a vision call.
                        </p>

                        <div className="flex flex-col gap-6 mt-auto">
                            <a href="#" className="flex items-center gap-4 text-cream/90 hover:text-white transition-colors">
                                <div className="w-12 h-12 rounded-full border border-cream/20 flex items-center justify-center">
                                    <Mail className="w-5 h-5 text-terracotta" />
                                </div>
                                <span className="text-lg">hello@eloraphotography.com</span>
                            </a>
                            <a href="#" className="flex items-center gap-4 text-cream/90 hover:text-white transition-colors">
                                <div className="w-12 h-12 rounded-full border border-cream/20 flex items-center justify-center">
                                    <Instagram className="w-5 h-5 text-terracotta" />
                                </div>
                                <span className="text-lg">@eloraphotography</span>
                            </a>
                            <div className="flex items-center gap-4 text-cream/90">
                                <div className="w-12 h-12 rounded-full border border-cream/20 flex items-center justify-center">
                                    <MapPin className="w-5 h-5 text-terracotta" />
                                </div>
                                <span className="text-lg">Based in the PNW, Travel Worldwide</span>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="bg-cream text-earth p-8 md:p-12 rounded-[32px] shadow-2xl"
                    >
                        <h3 className="text-2xl font-serif mb-6">Inquire About Your Date</h3>
                        <form className="flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
                            <div className="flex flex-col gap-2">
                                <label htmlFor="name" className="text-sm font-medium tracking-wide uppercase">Your Name</label>
                                <input
                                    type="text"
                                    id="name"
                                    placeholder="Jane Doe"
                                    className="bg-transparent border-b border-earth/20 py-3 focus:outline-none focus:border-terracotta transition-colors placeholder:text-earth/40"
                                />
                            </div>

                            <div className="flex flex-col gap-2">
                                <label htmlFor="email" className="text-sm font-medium tracking-wide uppercase">Email Address</label>
                                <input
                                    type="email"
                                    id="email"
                                    placeholder="jane@example.com"
                                    className="bg-transparent border-b border-earth/20 py-3 focus:outline-none focus:border-terracotta transition-colors placeholder:text-earth/40"
                                />
                            </div>

                            <div className="flex flex-col gap-2">
                                <label htmlFor="date" className="text-sm font-medium tracking-wide uppercase">Event Date / Location</label>
                                <input
                                    type="text"
                                    id="date"
                                    placeholder="Oct 2027, Italy"
                                    className="bg-transparent border-b border-earth/20 py-3 focus:outline-none focus:border-terracotta transition-colors placeholder:text-earth/40"
                                />
                            </div>

                            <div className="flex flex-col gap-2">
                                <label htmlFor="details" className="text-sm font-medium tracking-wide uppercase">Tell me your story</label>
                                <textarea
                                    id="details"
                                    rows="4"
                                    placeholder="How did you meet? What's the vibe of your event?"
                                    className="bg-transparent border-b border-earth/20 py-3 focus:outline-none focus:border-terracotta transition-colors placeholder:text-earth/40 resize-none"
                                ></textarea>
                            </div>

                            <button type="submit" className="btn-primary mt-4 w-full">
                                Send Inquiry
                            </button>
                        </form>
                    </motion.div>

                </div>

                {/* Footer Bottom */}
                <div className="mt-32 pt-8 border-t border-cream/10 flex flex-col md:flex-row justify-between items-center gap-4">
                    <span className="font-serif text-xl tracking-wide">
                        Elora<span className="font-sans text-xs uppercase tracking-widest text-terracotta ml-2">Photography</span>
                    </span>
                    <p className="text-cream/50 text-sm">© {new Date().getFullYear()} Elora Photography. All rights reserved.</p>
                </div>
            </div>
        </section>
    );
};

export default Contact;
