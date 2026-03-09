import React, { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const portfolioImages = [
    {
        id: 1,
        url: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80",
        alt: "Wedding toast laughing",
        label: "Intimate Weddings",
    },
    {
        id: 2,
        url: "https://images.unsplash.com/photo-1542042161784-26ab9e041e89?auto=format&fit=crop&w=800&q=80",
        alt: "Couple walking in a field",
        label: "Couples & Engagements",
    },
    {
        id: 3,
        url: "https://images.unsplash.com/photo-1606216794074-735e91aa2c92?auto=format&fit=crop&w=800&q=80",
        alt: "Bridal details closeup",
        label: "Fine Art Details",
    },
    {
        id: 4,
        url: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80",
        alt: "Candid smiles",
        label: "Lifestyle Portraits",
    },
    {
        id: 5,
        url: "https://images.unsplash.com/photo-1550005809-91ad75fb315f?auto=format&fit=crop&w=800&q=80",
        alt: "Golden hour sunset",
        label: "Destination Elopements",
    }
];

const DynamicPortfolio = () => {
    const sectionRef = useRef(null);
    const trackRef = useRef(null);
    const [trackWidth, setTrackWidth] = useState(0);

    // Measure the actual width of the horizontal track so we know how far to translate
    useEffect(() => {
        if (trackRef.current) {
            setTrackWidth(trackRef.current.scrollWidth - window.innerWidth);
        }
        const handleResize = () => {
            if (trackRef.current) {
                setTrackWidth(trackRef.current.scrollWidth - window.innerWidth);
            }
        };
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    // Track scroll progress of the SECTION (the tall container)
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start start", "end end"],
    });

    // Map vertical scroll progress -> horizontal translation in pixels
    const x = useTransform(scrollYProgress, [0, 1], [0, -trackWidth]);

    return (
        <section ref={sectionRef} id="portfolio" className="relative bg-earth text-cream" style={{ height: `${trackWidth + window.innerHeight}px` }}>
            {/* This section's height is dynamically set to trackWidth + one viewport height.
          This gives us exactly enough vertical scroll distance to move the track fully across. */}

            <div className="sticky top-0 h-screen flex flex-col justify-center overflow-clip">
                {/* overflow-clip does NOT break sticky (unlike overflow-hidden) */}

                {/* Intro text */}
                <div className="container-custom pt-24 pb-8 z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8 }}
                    >
                        <h2 className="text-4xl md:text-5xl lg:text-6xl mb-4 font-serif">Curated Stories</h2>
                        <p className="text-cream/80 max-w-lg text-lg">A glimpse into the authentic, joy-filled moments we've had the honor of preserving forever.</p>
                    </motion.div>
                </div>

                {/* Horizontal Scrolling Track */}
                <motion.div
                    ref={trackRef}
                    style={{ x }}
                    className="flex items-center gap-8 md:gap-12 px-6 md:px-24 flex-nowrap"
                >
                    {portfolioImages.map((image, index) => {
                        // Stagger heights for visual interest
                        const heights = ['h-[55vh]', 'h-[45vh]', 'h-[50vh]', 'h-[60vh]', 'h-[48vh]'];
                        const widths = ['w-[75vw] md:w-[400px]', 'w-[75vw] md:w-[500px]', 'w-[75vw] md:w-[350px]', 'w-[75vw] md:w-[450px]', 'w-[75vw] md:w-[550px]'];

                        return (
                            <div
                                key={image.id}
                                className={`flex-shrink-0 group relative overflow-hidden rounded-2xl md:rounded-3xl ${widths[index]} ${heights[index]}`}
                            >
                                <img
                                    src={image.url}
                                    alt={image.alt}
                                    loading="lazy"
                                    className="w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-105"
                                />
                                {/* Hover overlay with label */}
                                <div className="absolute inset-0 bg-gradient-to-t from-earth/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6 md:p-8">
                                    <span className="text-lg md:text-xl font-medium tracking-wide translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-100">
                                        {image.label}
                                    </span>
                                </div>
                            </div>
                        );
                    })}

                    {/* Final CTA card */}
                    <div className="flex-shrink-0 w-[75vw] md:w-[400px] h-[50vh] flex flex-col items-center justify-center bg-cream/10 rounded-2xl md:rounded-3xl border border-cream/20 px-8 text-center">
                        <h3 className="text-2xl md:text-3xl font-serif mb-4">Want to see more?</h3>
                        <p className="text-cream/80 mb-8 max-w-xs">Explore full galleries from real weddings and lifestyle sessions.</p>
                        <Link to="/gallery" className="btn-primary !bg-cream !text-earth hover:!bg-white">
                            View Full Gallery
                            <ArrowRight className="ml-2 w-4 h-4" />
                        </Link>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default DynamicPortfolio;
