import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import DynamicPortfolio from '../components/DynamicPortfolio';
import Services from '../components/Services';
import Testimonials from '../components/Testimonials';
import Contact from '../components/Contact';

const HomePage = () => {
    return (
        <div className="bg-cream min-h-screen text-earth">
            <Navbar />
            <main>
                <Hero />
                <DynamicPortfolio />
                <Services />
                <Testimonials />
                <Contact />
            </main>
        </div>
    );
};

export default HomePage;
