import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const services = [
    {
        id: 'weddings',
        title: 'Intimate Weddings',
        description: 'Documenting the unseen tears, the subtle hand-holds, and the euphoric celebrations. For couples who value genuine emotion over perfectly posed moments.',
        image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=800&q=80'
    },
    {
        id: 'elopements',
        title: 'Destination Elopements',
        description: 'Adventure-driven storytelling in breathtaking landscapes. We hike, explore, and capture the raw beauty of your private commitment.',
        image: '/beautiful_landscape_wedding.png'
    },
    {
        id: 'lifestyle',
        title: 'Lifestyle Portraits',
        description: 'Relaxed, natural, and entirely you. Whether it’s an anniversary, maternity, or just because, we create a space where you can simply exist.',
        image: 'https://images.unsplash.com/photo-1542042161784-26ab9e041e89?auto=format&fit=crop&w=800&q=80'
    }
];

const Services = () => {
    return (
        <section id="services" className="py-32 bg-cream text-earth relative overflow-hidden">
            <div className="container-custom">
                <div className="max-w-3xl mx-auto text-center mb-24">
                    <motion.span
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-sage font-medium tracking-widest uppercase text-sm mb-4 block"
                    >
                        How We Tell Your Story
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-5xl lg:text-6xl mb-6 font-serif"
                    >
                        Not just pictures, but a <span className="italic text-terracotta">feeling</span>.
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-earth/80 text-lg"
                    >
                        We believe the best images are the ones you don't even realize are being taken.
                        Here is how we bring your unique narratives to life.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 gap-24">
                    {services.map((service, index) => (
                        <div
                            key={service.id}
                            className={`flex flex-col ${index % 2 !== 0 ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-12 lg:gap-24`}
                        >
                            <motion.div
                                initial={{ opacity: 0, x: index % 2 !== 0 ? 30 : -30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ duration: 0.8 }}
                                className="w-full md:w-1/2 relative"
                            >
                                <div className="aspect-[4/5] rounded-[32px] overflow-hidden p-2 bg-white/50 backdrop-blur-sm border border-white/50 shadow-xl">
                                    <img
                                        src={service.image}
                                        alt={service.title}
                                        className="w-full h-full object-cover rounded-[24px]"
                                    />
                                </div>
                                {/* Decorative blob behind image */}
                                <div className={`absolute top-1/2 -translate-y-1/2 ${index % 2 !== 0 ? '-left-8' : '-right-8'} w-32 h-32 rounded-full ${index === 1 ? 'bg-terracotta/20' : 'bg-sage/20'} blur-2xl -z-10`} />
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ duration: 0.8, delay: 0.2 }}
                                className="w-full md:w-1/2 flex flex-col items-start"
                            >
                                <div className="text-terracotta text-sm font-bold tracking-widest uppercase mb-4">
                                    0{index + 1}
                                </div>
                                <h3 className="text-3xl md:text-4xl font-serif mb-6">{service.title}</h3>
                                <p className="text-earth/80 text-lg leading-relaxed mb-8">
                                    {service.description}
                                </p>
                                <a href="#contact" className="group inline-flex items-center text-earth font-medium border-b border-earth pb-1 hover:text-terracotta hover:border-terracotta transition-colors">
                                    Inquire Now
                                    <span className="inline-block transform transition-transform group-hover:translate-x-1 ml-2">→</span>
                                </a>
                            </motion.div>
                        </div>
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mt-24 text-center"
                >
                    <Link to="/services" className="btn-secondary">
                        View Full Services & Pricing
                    </Link>
                </motion.div>
            </div>
        </section>
    );
};

export default Services;
