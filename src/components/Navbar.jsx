import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Camera } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import BookingModal from './BookingModal';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [isBookingOpen, setIsBookingOpen] = useState(false);
    const location = useLocation();
    const isHome = location.pathname === '/';

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Portfolio', href: '/gallery' },
        { name: 'About', href: isHome ? '#about' : '/#about' },
        { name: 'Services', href: '/services' },
    ];

    return (
        <>
            <header
                className={`fixed top-0 w-full z-50 transition-all duration-500 ${isScrolled ? 'py-4 bg-cream/90 backdrop-blur-md shadow-sm' : 'py-6 bg-transparent'
                    }`}
            >
                <div className="container-custom flex justify-between items-center">
                    {/* Logo */}
                    <Link to="/">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6 }}
                            className="flex items-center gap-2 cursor-pointer"
                        >
                            <Camera className="w-6 h-6 text-terracotta" />
                            <span className="font-serif text-2xl font-semibold text-earth tracking-wide">
                                Elora<span className="font-sans text-xs uppercase tracking-widest text-terracotta ml-2">Photography</span>
                            </span>
                        </motion.div>
                    </Link>

                    {/* Desktop Nav */}
                    <motion.nav
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="hidden md:flex items-center gap-8"
                    >
                        {navLinks.map((link) => (
                            link.href.startsWith('#') || link.href.startsWith('/#') ? (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    className="text-earth hover:text-terracotta transition-colors font-medium text-sm tracking-wide"
                                >
                                    {link.name}
                                </a>
                            ) : (
                                <Link
                                    key={link.name}
                                    to={link.href}
                                    className="text-earth hover:text-terracotta transition-colors font-medium text-sm tracking-wide"
                                >
                                    {link.name}
                                </Link>
                            )
                        ))}
                        <button onClick={() => setIsBookingOpen(true)} className="btn-primary px-6 py-2.5 text-sm">
                            Book a Session
                        </button>
                    </motion.nav>

                    {/* Mobile Toggle */}
                    <div className="md:hidden">
                        <button
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className="text-earth focus:outline-none"
                        >
                            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                <AnimatePresence>
                    {mobileMenuOpen && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="md:hidden bg-cream border-t border-earth/10 overflow-hidden"
                        >
                            <div className="flex flex-col items-center py-6 gap-6">
                                {navLinks.map((link) => (
                                    link.href.startsWith('/') && !link.href.startsWith('/#') ? (
                                        <Link
                                            key={link.name}
                                            to={link.href}
                                            onClick={() => setMobileMenuOpen(false)}
                                            className="text-earth font-medium text-lg w-full text-center"
                                        >
                                            {link.name}
                                        </Link>
                                    ) : (
                                        <a
                                            key={link.name}
                                            href={link.href}
                                            onClick={() => setMobileMenuOpen(false)}
                                            className="text-earth font-medium text-lg w-full text-center"
                                        >
                                            {link.name}
                                        </a>
                                    )
                                ))}
                                <button
                                    onClick={() => {
                                        setMobileMenuOpen(false);
                                        setIsBookingOpen(true);
                                    }}
                                    className="btn-primary w-3/4 text-center mt-2"
                                >
                                    Book a Session
                                </button>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

            </header>

            <BookingModal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />
        </>
    );
};

export default Navbar;
