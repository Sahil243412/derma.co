import React from 'react'
import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, Send, MessageSquare, Clock, AlertCircle, Instagram, Facebook } from 'lucide-react'

const Contact = () => {
    return (
        <div className="pt-24 min-h-screen bg-white">
            {/* Hero Section */}
            <section className="py-20 bg-blue-50 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_30%_30%,_white_0%,_transparent_60%)] opacity-70 pointer-events-none" />
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="text-center space-y-4">
                        <div className="inline-block px-4 py-1.5 bg-blue-100 text-blue-700 rounded-full text-xs font-black uppercase tracking-widest mb-4 ring-4 ring-white">
                            Contact Us
                        </div>
                        <h1 className="text-4xl md:text-6xl font-black text-blue-900">Get In Touch</h1>
                        <p className="text-xl text-blue-800/70 font-bold max-w-2xl mx-auto leading-relaxed">
                            Have questions or ready to book an appointment? Our team is here to help you achieve your skin goals.
                        </p>
                    </div>
                </div>
            </section>

            <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
                    {/* Contact Details */}
                    <div className="space-y-12">
                        <div className="space-y-6">
                            <h2 className="text-3xl font-black text-blue-900 border-b-4 border-blue-600 pb-2 inline-block">Contact Details</h2>
                            <div className="grid grid-cols-1 gap-8">
                                <a
                                    href="tel:+918100430095"
                                    className="group flex items-center p-8 bg-blue-50/50 rounded-3xl border border-blue-100 hover:bg-white hover:shadow-xl hover:shadow-blue-100/50 transition-all duration-300"
                                >
                                    <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-blue-600 mr-6 shadow-sm group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                                        <Phone size={28} />
                                    </div>
                                    <div>
                                        <p className="text-xs font-black uppercase tracking-widest text-blue-600 mb-1">Call Us Anywhere</p>
                                        <p className="text-2xl font-black text-blue-900">+91 81004 30095</p>
                                    </div>
                                </a>

                                <a
                                    href="https://wa.me/918100430095?text=Hello Doctor, I would like to book an appointment."
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group flex items-center p-8 bg-green-50/30 rounded-3xl border border-green-100 hover:bg-white hover:shadow-xl hover:shadow-green-100/50 transition-all duration-300"
                                >
                                    <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-green-500 mr-6 shadow-sm group-hover:bg-green-500 group-hover:text-white transition-colors duration-300">
                                        <MessageSquare size={28} />
                                    </div>
                                    <div>
                                        <p className="text-xs font-black uppercase tracking-widest text-green-600 mb-1">WhatsApp Chat</p>
                                        <p className="text-2xl font-black text-blue-900">Message for Appointment</p>
                                    </div>
                                </a>

                                <div className="flex items-start p-8 bg-blue-50/50 rounded-3xl border border-blue-100">
                                    <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-blue-600 mr-6 shadow-sm shrink-0">
                                        <MapPin size={28} />
                                    </div>
                                    <div>
                                        <p className="text-xs font-black uppercase tracking-widest text-blue-600 mb-1">Clinic Location</p>
                                        <p className="text-lg font-bold text-blue-900 leading-relaxed">
                                            Dayal Bagh Road, below Punjab National Bank, near Bhagwan Talkies, Vidya Nagar, DayalBagh, Agra, Uttar Pradesh 282005
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="p-10 bg-blue-900 rounded-[3rem] text-white shadow-2xl relative overflow-hidden group">
                            <div className="absolute top-0 right-0 p-10 opacity-10 group-hover:scale-110 transition-transform duration-500">
                                <Clock size={150} />
                            </div>
                            <h3 className="text-2xl font-black mb-8 flex items-center gap-3">
                                <Clock className="text-blue-400" />
                                <span>Clinic Timings</span>
                            </h3>
                            <div className="space-y-6">
                                <div className="flex justify-between items-center border-b border-white/10 pb-4">
                                    <span className="font-bold text-blue-300">All Working Days</span>
                                    <span className="font-black text-xl">Open - 8:00 PM</span>
                                </div>
                                <div className="p-6 bg-white/10 rounded-2xl border border-white/10">
                                    <div className="flex items-start gap-4">
                                        <AlertCircle className="text-yellow-400 shrink-0 mt-1" size={24} />
                                        <div>
                                            <p className="font-black text-lg mb-1 text-white">Holiday Notice</p>
                                            <p className="text-sm font-bold text-blue-200">Timings may vary on major holidays such as Holi, Diwali, etc. Please call ahead to confirm.</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="bg-white p-12 rounded-[3rem] shadow-[0_20px_60px_rgba(0,0,0,0.08)] border border-blue-50 relative">
                        <h2 className="text-3xl font-black text-blue-900 mb-10 text-center lg:text-left">Send us a Message</h2>
                        <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-3">
                                    <label className="text-sm font-black text-blue-900 uppercase tracking-widest ml-1">Full Name</label>
                                    <input
                                        type="text"
                                        placeholder="Enter your name"
                                        className="w-full px-6 py-4 bg-blue-50/50 border-2 border-transparent focus:border-blue-600 rounded-2xl outline-none font-bold text-blue-900 placeholder:text-blue-300 transition-all duration-300 shadow-inner"
                                    />
                                </div>
                                <div className="space-y-3">
                                    <label className="text-sm font-black text-blue-900 uppercase tracking-widest ml-1">Phone Number</label>
                                    <input
                                        type="tel"
                                        placeholder="Enter your mobile"
                                        className="w-full px-6 py-4 bg-blue-50/50 border-2 border-transparent focus:border-blue-600 rounded-2xl outline-none font-bold text-blue-900 placeholder:text-blue-300 transition-all duration-300 shadow-inner"
                                    />
                                </div>
                            </div>
                            <div className="space-y-3">
                                <label className="text-sm font-black text-blue-900 uppercase tracking-widest ml-1">Your Message</label>
                                <textarea
                                    rows="5"
                                    placeholder="How can we help you?"
                                    className="w-full px-6 py-4 bg-blue-50/50 border-2 border-transparent focus:border-blue-600 rounded-2xl outline-none font-bold text-blue-900 placeholder:text-blue-300 transition-all duration-300 shadow-inner resize-none"
                                ></textarea>
                            </div>
                            <button className="w-full py-5 bg-blue-600 text-white rounded-2xl font-black text-xl hover:bg-blue-700 hover:shadow-2xl hover:shadow-blue-200 transition-all duration-300 flex items-center justify-center space-x-3 transform active:scale-95">
                                <Send size={20} />
                                <span>Send Message</span>
                            </button>
                        </form>

                        <div className="mt-12 pt-10 border-t border-blue-50 text-center">
                            <p className="text-blue-800/50 font-bold mb-4">Or connect with us instantly</p>
                            <div className="flex justify-center gap-6">
                                <a href="#" className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 hover:bg-blue-600 hover:text-white transition-all transform hover:-translate-y-1">
                                    <Instagram size={24} />
                                </a>
                                <a href="#" className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 hover:bg-blue-600 hover:text-white transition-all transform hover:-translate-y-1">
                                    <Facebook size={24} />
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Map Section */}
            <section className="h-[600px] w-full grayscale-[0.2] hover:grayscale-0 transition-all duration-700">
                <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3548.140835821034!2d78.0062489!3d27.215505!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3974775d5069b821%3A0xe67db6f897669d67!2sDr.%20Param%20Satsangi%20(Govt)%20Dermatologist%20And%20Cosmetic%20Surgeon!5e0!3m2!1sen!2sin!4v1741071060000!5m2!1sen!2sin"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    title="Dr. Param Satsangi Clinic Location"
                ></iframe>
            </section>
        </div>
    )
}

export default Contact
