import React from 'react'
import { Link } from 'react-router-dom'
import { Phone, Mail, MapPin, Instagram, Facebook, Calendar, Clock } from 'lucide-react'

const Footer = () => {
    const currentYear = new Date().getFullYear()

    return (
        <footer className="bg-blue-900 pt-16 pb-8 text-blue-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                    {/* Clinic Brand */}
                    <div className="space-y-6">
                        <Link to="/" className="flex items-center space-x-2">
                            <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center">
                                <span className="font-bold text-xl text-white">P</span>
                            </div>
                            <div className="flex flex-col">
                                <span className="font-bold text-lg leading-tight text-white underline decoration-blue-600 decoration-4">Dr. Param Satsangi</span>
                                <span className="text-[10px] uppercase tracking-wider font-semibold text-blue-400">MD Dermatologist</span>
                            </div>
                        </Link>
                        <p className="text-blue-200/80 text-sm leading-relaxed max-w-xs">
                            Providing expert dermatology and cosmetic surgical care with a focus on holistic treatment and patient satisfaction in Agra.
                        </p>
                        <div className="flex items-center space-x-4">
                            <a href="#" className="p-2 bg-blue-800 rounded-full text-blue-300 hover:text-white hover:bg-blue-700 transition-colors duration-200">
                                <Instagram size={20} />
                            </a>
                            <a href="#" className="p-2 bg-blue-800 rounded-full text-blue-300 hover:text-white hover:bg-blue-700 transition-colors duration-200">
                                <Facebook size={20} />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="space-y-6">
                        <h3 className="text-lg font-bold text-white border-b-2 border-blue-600 pb-2 inline-block">Quick Links</h3>
                        <ul className="space-y-3 font-medium">
                            <li><Link to="/" className="hover:text-blue-400 transition-colors">Home</Link></li>
                            <li><Link to="/about" className="hover:text-blue-400 transition-colors">About Doctor</Link></li>
                            <li><Link to="/contact" className="hover:text-blue-400 transition-colors">Contact Us</Link></li>
                            <li><Link to="/" className="hover:text-blue-400 transition-colors">Services</Link></li>
                            <li><Link to="/" className="hover:text-blue-400 transition-colors">Testimonials</Link></li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div className="space-y-6">
                        <h3 className="text-lg font-bold text-white border-b-2 border-blue-600 pb-2 inline-block">Contact Info</h3>
                        <ul className="space-y-4">
                            <li className="flex items-start space-x-3 text-sm">
                                <MapPin className="text-blue-500 shrink-0 mt-0.5" size={18} />
                                <span className="leading-relaxed">
                                    Dayal Bagh Road, below Punjab National Bank, near Bhagwan Talkies, Vidya Nagar, Agra 282005
                                </span>
                            </li>
                            <li className="flex items-center space-x-3 text-sm">
                                <Phone className="text-blue-500 shrink-0" size={18} />
                                <a href="tel:+918100430095" className="hover:text-blue-400 transition-colors">+91 81004 30095</a>
                            </li>
                            <li className="flex items-center space-x-3 text-sm">
                                <Clock className="text-blue-500 shrink-0" size={18} />
                                <span>Open - Closes 8 PM (Timings vary on holidays)</span>
                            </li>
                        </ul>
                    </div>

                    {/* CTA */}
                    <div className="space-y-6">
                        <h3 className="text-lg font-bold text-white border-b-2 border-blue-600 pb-2 inline-block">Plan Your Visit</h3>
                        <p className="text-sm text-blue-200/80 leading-relaxed">
                            Book your consultation today for expert skin and hair care.
                        </p>
                        <div className="space-y-3">
                            <a
                                href="https://wa.me/918100430095?text=Hello Doctor, I would like to book an appointment."
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center justify-center space-x-2 w-full py-3 bg-green-500 text-white rounded-lg font-bold hover:bg-green-600 transition-colors duration-200"
                            >
                                <Calendar size={18} />
                                <span>Book Appointment</span>
                            </a>
                        </div>
                    </div>
                </div>

                <div className="pt-8 border-t border-blue-800/50 text-center text-xs text-blue-300 font-medium tracking-wide">
                    <p>© {currentYear} Dr. Param Satsangi MD Dermatologist. All rights reserved.</p>
                </div>
            </div>
        </footer>
    )
}

export default Footer
