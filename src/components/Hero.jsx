import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero = () => {
    const { scrollY } = useScroll();
    const y1 = useTransform(scrollY, [0, 1000], [0, 200]);
    const y2 = useTransform(scrollY, [0, 1000], [0, -100]);
    const opacity = useTransform(scrollY, [0, 300], [1, 0]);

    return (
        <section className="relative min-h-screen flex items-center pt-24 pb-12 overflow-hidden bg-cream">
            {/* Decorative Background blob */}
            <div className="absolute top-[-10%] right-[-5%] w-[40vw] h-[40vw] rounded-full bg-terracotta/5 blur-3xl" />
            <div className="absolute bottom-[-10%] left-[-5%] w-[50vw] h-[50vw] rounded-full bg-sage/5 blur-3xl" />

            <div className="container-custom relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

                {/* Left Column: Text & CTA */}
                <div className="lg:col-span-5 flex flex-col items-start justify-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                        <span className="text-sage font-medium tracking-widest uppercase text-sm mb-4 block">Capturing Authentic Moments</span>
                        <h1 className="text-5xl md:text-6xl lg:text-7xl leading-[1.1] mb-6 text-earth">
                            Your story,
                            <br />
                            <span className="italic text-terracotta">beautifully</span> told.
                        </h1>
                        <p className="text-earth/80 text-lg md:text-xl font-sans mb-8 max-w-md leading-relaxed">
                            We specialize in warm, genuine lifestyle and fine art photography that feels exactly like you. Because the best moments aren't posed, they're lived.
                        </p>

                        <div className="flex flex-wrap gap-4">
                            <a href="#contact" className="btn-primary group">
                                Inquire About Your Date
                                <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
                            </a>
                            <Link to="/gallery" className="btn-secondary">
                                View Portfolio
                            </Link>
                        </div>
                    </motion.div>

                    {/* Social Proof snippet */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.8, duration: 1 }}
                        className="mt-12 flex items-center gap-4 bg-white/50 p-4 rounded-2xl backdrop-blur-sm border border-white"
                    >
                        <div className="flex -space-x-3">
                            <img className="w-10 h-10 rounded-full border-2 border-cream object-cover" src="/man-yellow-portrait.png" alt="Client" />
                            <img className="w-10 h-10 rounded-full border-2 border-cream object-cover" src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=100&q=80" alt="Client" />
                            <img className="w-10 h-10 rounded-full border-2 border-cream object-cover" src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80" alt="Client" />
                        </div>
                        <div className="text-sm">
                            <p className="font-semibold text-earth">"Made us feel so comfortable!"</p>
                            <div className="flex text-terracotta text-xs">
                                {'★'.repeat(5)}
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Right Column: Asymmetrical Images with Parallax */}
                <div className="lg:col-span-7 relative h-[600px] w-full hidden md:block">
                    <motion.div
                        style={{ y: y1 }}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1, delay: 0.2 }}
                        className="absolute top-0 right-0 w-[320px] h-[400px] rounded-[32px] overflow-hidden shadow-2xl z-20 border-4 border-cream"
                    >
                        <img
                            src="/man-yellow-portrait.png"
                            alt="Candid couple laughing"
                            className="w-full h-full object-cover object-center"
                        />
                    </motion.div>

                    <motion.div
                        style={{ y: y2 }}
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1, delay: 0.4 }}
                        className="absolute top-[25%] right-[55%] w-[280px] h-[350px] rounded-[32px] overflow-hidden shadow-xl z-10 opacity-90 border-4 border-cream"
                    >
                        <img
                            src="/beautiful_landscape_wedding.png"
                            alt="Beautiful landscape wedding"
                            className="w-full h-full object-cover object-center"
                        />
                    </motion.div>
                </div>

                {/* Mobile View Images (Fall back if no parity) */}
                <div className="md:hidden mt-8 w-full h-[400px] rounded-[24px] overflow-hidden shadow-lg relative">
                    <img
                        src="/man-yellow-portrait.png"
                        alt="Candid couple laughing"
                        className="w-full h-full object-cover object-center"
                    />
                </div>

            </div>

            {/* Scroll indicator */}
            <motion.div
                style={{ opacity }}
                className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
            >
                <span className="text-xs uppercase tracking-widest text-sage">Scroll to explore</span>
                <div className="w-[1px] h-12 bg-sage/30 relative">
                    <motion.div
                        className="w-full h-1/2 bg-sage absolute top-0"
                        animate={{ top: ['0%', '50%', '0%'] }}
                        transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                    />
                </div>
            </motion.div>

        </section>
    );
};

export default Hero;
