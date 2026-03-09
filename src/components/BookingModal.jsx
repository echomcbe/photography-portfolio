import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar as CalendarIcon, Clock, User, Mail, MessageSquare } from 'lucide-react';

export default function BookingModal({ isOpen, onClose }) {
    const [selectedDate, setSelectedDate] = useState('');
    const [selectedTime, setSelectedTime] = useState('');

    // Simple placeholder for available times once a date is picked
    const availableTimes = ['09:00 AM', '10:30 AM', '01:00 PM', '03:30 PM', '05:00 PM'];

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[100] flex justify-center p-4 sm:p-6 overflow-y-auto">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-earth/80 backdrop-blur-sm -z-10"
                        onClick={onClose}
                    />
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        className="relative w-full max-w-[600px] h-fit bg-cream border border-earth/10 rounded-[32px] shadow-2xl p-6 sm:p-10 z-10 text-earth my-auto mt-10 md:mt-24"
                    >
                        <button
                            onClick={onClose}
                            className="absolute top-6 right-6 text-earth/60 hover:text-terracotta transition-colors bg-white hover:bg-terracotta/10 p-2 rounded-full"
                            aria-label="Close modal"
                        >
                            <X size={20} />
                        </button>

                        <div className="mb-8">
                            <span className="text-sage font-medium tracking-widest uppercase text-xs mb-2 block">Let's Connect</span>
                            <h2 className="text-3xl sm:text-4xl font-serif">Book a Session</h2>
                            <p className="text-earth/70 mt-2 text-sm sm:text-base">Choose a date and time that works best for our initial vision call.</p>
                        </div>

                        <form className="flex flex-col gap-6" onSubmit={(e) => { e.preventDefault(); onClose(); }}>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                {/* Date Picker */}
                                <div className="flex flex-col gap-2">
                                    <label htmlFor="date-picker" className="text-xs font-bold tracking-widest uppercase text-earth/80 flex items-center gap-2">
                                        <CalendarIcon size={14} className="text-terracotta" />
                                        Select Date
                                    </label>
                                    <input
                                        type="date"
                                        id="date-picker"
                                        required
                                        value={selectedDate}
                                        onChange={(e) => setSelectedDate(e.target.value)}
                                        className="w-full px-4 py-3 bg-white border border-earth/20 rounded-xl outline-none focus:border-terracotta focus:ring-1 focus:ring-terracotta transition-all text-earth shadow-sm"
                                    />
                                </div>

                                {/* Time Picker */}
                                <div className="flex flex-col gap-2">
                                    <label htmlFor="time-picker" className="text-xs font-bold tracking-widest uppercase text-earth/80 flex items-center gap-2">
                                        <Clock size={14} className="text-sage" />
                                        Select Time
                                    </label>
                                    <select
                                        id="time-picker"
                                        required
                                        value={selectedTime}
                                        onChange={(e) => setSelectedTime(e.target.value)}
                                        className="w-full px-4 py-3 bg-white border border-earth/20 rounded-xl outline-none focus:border-terracotta focus:ring-1 focus:ring-terracotta transition-all text-earth shadow-sm appearance-none cursor-pointer disabled:opacity-50"
                                        disabled={!selectedDate}
                                    >
                                        <option value="" disabled>
                                            {selectedDate ? "Choose a time" : "Select a date first"}
                                        </option>
                                        {availableTimes.map(time => (
                                            <option key={time} value={time}>{time}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <hr className="border-earth/10 my-2" />

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                <div className="flex flex-col gap-2">
                                    <label htmlFor="name" className="text-xs font-bold tracking-widest uppercase text-earth/80 flex items-center gap-2">
                                        <User size={14} className="text-terracotta" />
                                        Full Name
                                    </label>
                                    <input type="text" id="name" required placeholder="Jane Doe" className="w-full px-4 py-3 bg-white border border-earth/20 rounded-xl outline-none focus:border-terracotta focus:ring-1 focus:ring-terracotta transition-all shadow-sm placeholder:text-earth/30" />
                                </div>
                                <div className="flex flex-col gap-2">
                                    <label htmlFor="email" className="text-xs font-bold tracking-widest uppercase text-earth/80 flex items-center gap-2">
                                        <Mail size={14} className="text-sage" />
                                        Email Address
                                    </label>
                                    <input type="email" id="email" required placeholder="jane@example.com" className="w-full px-4 py-3 bg-white border border-earth/20 rounded-xl outline-none focus:border-terracotta focus:ring-1 focus:ring-terracotta transition-all shadow-sm placeholder:text-earth/30" />
                                </div>
                            </div>

                            <div className="flex flex-col gap-2">
                                <label htmlFor="session-type" className="text-xs font-bold tracking-widest uppercase text-earth/80">Session Type</label>
                                <select id="session-type" required className="w-full px-4 py-3 bg-white border border-earth/20 rounded-xl outline-none focus:border-terracotta focus:ring-1 focus:ring-terracotta transition-all text-earth shadow-sm appearance-none cursor-pointer">
                                    <option value="" disabled selected>What are we capturing?</option>
                                    <option value="wedding">Wedding</option>
                                    <option value="elopement">Elopement</option>
                                    <option value="couples">Couples / Engagement</option>
                                    <option value="lifestyle">Lifestyle / Portrait</option>
                                </select>
                            </div>

                            <div className="flex flex-col gap-2">
                                <label htmlFor="details" className="text-xs font-bold tracking-widest uppercase text-earth/80 flex items-center gap-2">
                                    <MessageSquare size={14} />
                                    A Little About You
                                </label>
                                <textarea id="details" rows="3" placeholder="Tell me a bit about your vision or simply say hello!" className="w-full px-4 py-3 bg-white border border-earth/20 rounded-xl outline-none focus:border-terracotta focus:ring-1 focus:ring-terracotta transition-all shadow-sm placeholder:text-earth/30 resize-none"></textarea>
                            </div>

                            <div className="mt-4">
                                <button type="submit" className="w-full px-8 py-4 font-sans tracking-wide text-base font-medium rounded-full bg-terracotta text-white shadow-lg shadow-terracotta/20 hover:bg-[#c9664c] hover:shadow-xl hover:-translate-y-0.5 transition-all">
                                    Confirm Scheduling
                                </button>
                                <p className="text-center text-xs text-earth/50 mt-4">
                                    By booking, you agree that you are ready to make some magic together.
                                </p>
                            </div>
                        </form>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}
