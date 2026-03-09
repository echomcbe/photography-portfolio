import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft, X } from 'lucide-react';
import Navbar from '../components/Navbar';
import BookingModal from '../components/BookingModal';

const categories = ['All', 'Weddings', 'Couples', 'Portraits', 'Details', 'Elopements'];

const galleryImages = [
    { id: 1, src: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80", category: "Weddings", alt: "Wedding reception toast" },
    { id: 2, src: "https://images.unsplash.com/photo-1542042161784-26ab9e041e89?auto=format&fit=crop&w=800&q=80", category: "Couples", alt: "Couple in golden light" },
    { id: 3, src: "https://images.unsplash.com/photo-1606216794074-735e91aa2c92?auto=format&fit=crop&w=800&q=80", category: "Details", alt: "Bridal details" },
    { id: 4, src: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80", category: "Weddings", alt: "Candid celebration" },
    { id: 5, src: "https://images.unsplash.com/photo-1550005809-91ad75fb315f?auto=format&fit=crop&w=800&q=80", category: "Elopements", alt: "Golden hour sunset" },
    { id: 6, src: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=800&q=80", category: "Weddings", alt: "Ceremony moment" },
    { id: 7, src: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=800&q=80", category: "Elopements", alt: "Adventure elopement" },
    { id: 8, src: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=800&q=80", category: "Portraits", alt: "Natural portrait" },
    { id: 9, src: "/man-yellow-portrait.png", category: "Portraits", alt: "Lifestyle portrait" },
    { id: 10, src: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=800&q=80", category: "Couples", alt: "Couple embracing" },
    { id: 11, src: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=800&q=80", category: "Weddings", alt: "First dance" },
    { id: 12, src: "https://images.unsplash.com/photo-1460978812857-470ed1c77af0?auto=format&fit=crop&w=800&q=80", category: "Details", alt: "Wedding rings" },
    { id: 13, src: "https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=800&q=80", category: "Elopements", alt: "Mountain elopement" },
    { id: 14, src: "https://images.unsplash.com/photo-1591604466107-ec97de577aff?auto=format&fit=crop&w=800&q=80", category: "Couples", alt: "Couple walking on beach" },
    { id: 15, src: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=800&q=80", category: "Portraits", alt: "Natural light portrait" },
    { id: 16, src: "https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&w=800&q=80", category: "Details", alt: "Floral arrangement" },
];

const GalleryPage = () => {
    const [activeCategory, setActiveCategory] = useState('All');
    const [selectedImage, setSelectedImage] = useState(null);
    const [isBookingOpen, setIsBookingOpen] = useState(false);

    const filteredImages = activeCategory === 'All'
        ? galleryImages
        : galleryImages.filter(img => img.category === activeCategory);

    return (
        <div className="bg-cream min-h-screen text-earth">
            <Navbar />

            {/* Hero Banner */}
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
                        The Gallery
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-cream/80 text-lg max-w-xl"
                    >
                        A curated collection of real moments from weddings, elopements, and lifestyle sessions around the world.
                    </motion.p>
                </div>
            </section>

            {/* Category Filter */}
            <section className="py-8 border-b border-earth/10 bg-cream sticky top-0 z-40">
                <div className="container-custom">
                    <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
                        {categories.map(cat => (
                            <button
                                key={cat}
                                onClick={() => setActiveCategory(cat)}
                                className={`px-5 py-2 rounded-full text-sm font-medium tracking-wide whitespace-nowrap transition-all duration-300
                  ${activeCategory === cat
                                        ? 'bg-earth text-cream shadow-md'
                                        : 'bg-earth/5 text-earth/70 hover:bg-earth/10 hover:text-earth'
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Masonry Grid */}
            <section className="py-16">
                <div className="container-custom">
                    <motion.div layout className="columns-1 sm:columns-2 lg:columns-3 gap-4 md:gap-6">
                        <AnimatePresence>
                            {filteredImages.map((image, index) => (
                                <motion.div
                                    key={image.id}
                                    layout
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    transition={{ duration: 0.4, delay: index * 0.05 }}
                                    className="mb-4 md:mb-6 break-inside-avoid cursor-pointer group"
                                    onClick={() => setSelectedImage(image)}
                                >
                                    <div className="relative overflow-hidden rounded-2xl">
                                        <img
                                            src={image.src}
                                            alt={image.alt}
                                            loading="lazy"
                                            className="w-full object-cover transition-transform duration-700 group-hover:scale-105"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-earth/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex items-end p-6">
                                            <div>
                                                <span className="text-cream font-medium text-sm uppercase tracking-widest">{image.category}</span>
                                                <p className="text-cream/90 text-lg mt-1">{image.alt}</p>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </motion.div>
                </div>
            </section>

            {/* Lightbox Modal */}
            <AnimatePresence>
                {selectedImage && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 bg-earth/95 flex items-center justify-center p-4 md:p-12"
                        onClick={() => setSelectedImage(null)}
                    >
                        <button
                            onClick={() => setSelectedImage(null)}
                            className="absolute top-6 right-6 text-cream/80 hover:text-cream transition-colors z-60"
                        >
                            <X className="w-8 h-8" />
                        </button>
                        <motion.img
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.8, opacity: 0 }}
                            src={selectedImage.src}
                            alt={selectedImage.alt}
                            className="max-w-full max-h-[85vh] object-contain rounded-xl shadow-2xl"
                            onClick={(e) => e.stopPropagation()}
                        />
                        <div className="absolute bottom-8 text-center text-cream">
                            <p className="text-lg font-medium">{selectedImage.alt}</p>
                            <p className="text-cream/60 text-sm uppercase tracking-widest mt-1">{selectedImage.category}</p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* CTA at bottom */}
            <section className="py-24 bg-earth text-cream text-center">
                <div className="container-custom">
                    <h2 className="text-3xl md:text-4xl font-serif mb-4">Love what you see?</h2>
                    <p className="text-cream/80 mb-8 max-w-md mx-auto">Let's create images like these together. I'd love to hear your story.</p>
                    <button onClick={() => setIsBookingOpen(true)} className="btn-primary !bg-cream !text-earth hover:!bg-white">
                        Book a Session
                    </button>
                </div>
            </section>

            <BookingModal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />
        </div>
    );
};

export default GalleryPage;
