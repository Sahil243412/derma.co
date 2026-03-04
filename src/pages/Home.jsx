import React from 'react'
import { motion } from 'framer-motion'
import { Phone, CheckCircle, Star, MessageSquare, MapPin, Search, Scissors, Zap, ShieldCheck, HeartPulse } from 'lucide-react'
import { Link } from 'react-router-dom'

const HeroSection = () => (
    <section className="relative min-h-[90vh] flex items-center pt-24 pb-8 lg:pt-32 lg:pb-16 bg-gradient-to-br from-blue-50 via-white to-green-50/30 overflow-hidden">
        {/* Background Decorative Elements */}
        <div className="absolute top-20 right-[-5%] w-72 h-72 bg-blue-200/30 rounded-full blur-3xl opacity-50 block animate-pulse" />
        <div className="absolute bottom-10 left-[-5%] w-96 h-96 bg-green-200/30 rounded-full blur-3xl opacity-50 block animate-pulse" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    className="space-y-8"
                >
                    <div className="inline-flex items-center space-x-2 px-3 py-1.5 bg-blue-100/80 backdrop-blur-sm rounded-full text-blue-800 text-xs font-bold uppercase tracking-widest border border-blue-200 ring-4 ring-blue-50/50">
                        <Star size={14} className="fill-blue-600 text-blue-600" />
                        <span>Top Rated Dermatologist in Agra</span>
                    </div>

                    <div className="space-y-4">
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-blue-900 leading-tight">
                            Dr. Param Satsangi <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-green-500 underline decoration-blue-200 decoration-8 underline-offset-4">MD (Govt)</span>
                        </h1>
                        <p className="text-xl md:text-2xl text-blue-800/80 font-bold max-w-xl leading-relaxed">
                            Trusted Skin & Hair Specialist in Agra. Providing advanced skincare with compassionate patient care.
                        </p>
                    </div>

                    <div className="flex items-center space-x-4">
                        <div className="flex flex-col">
                            <div className="flex items-center space-x-1 mb-1">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} size={18} className="fill-yellow-400 text-yellow-400" />
                                ))}
                            </div>
                            <p className="text-sm font-bold text-blue-900/70 uppercase tracking-tighter">4.9 Stars (274+ Reviews)</p>
                        </div>
                        <div className="h-10 w-[1px] bg-blue-200 mx-2" />
                        <div className="flex flex-col">
                            <span className="text-blue-900 font-black text-xl leading-none">274+</span>
                            <span className="text-[10px] text-blue-600 font-bold uppercase tracking-widest leading-none mt-1">Happy Patients</span>
                        </div>
                    </div>

                    <div className="flex flex-col sm:flex-row items-center gap-4">
                        <a
                            href="tel:+918100430095"
                            className="w-full sm:w-auto px-8 py-4 bg-blue-600 text-white rounded-2xl font-black text-lg shadow-xl shadow-blue-200 hover:bg-blue-700 hover:-translate-y-1 transition-all duration-300 flex items-center justify-center space-x-3"
                        >
                            <Phone size={22} />
                            <span>Call Now</span>
                        </a>
                        <a
                            href="https://wa.me/918100430095?text=Hello Doctor, I would like to book an appointment."
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full sm:w-auto px-8 py-4 bg-white text-green-600 border-2 border-green-500 rounded-2xl font-black text-lg shadow-xl shadow-green-50 hover:bg-green-50 hover:-translate-y-1 transition-all duration-300 flex items-center justify-center space-x-3"
                        >
                            <MessageSquare size={22} />
                            <span>WhatsApp Us</span>
                        </a>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="relative lg:h-[600px] hidden lg:block"
                >
                    <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/20 to-transparent rounded-[3rem] -rotate-3 border-2 border-blue-100" />
                    <div className="absolute inset-0 bg-white rounded-[3rem] rotate-3 shadow-2xl border border-blue-50 overflow-hidden">
                        {/* Replace with clinic or doctor image */}
                        <div className="w-full h-full bg-blue-50 flex items-center justify-center relative group">
                            <div className="absolute inset-0 bg-gradient-to-t from-blue-900/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10" />
                            <div className="absolute bottom-8 left-8 right-8 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-4 group-hover:translate-y-0">
                                <p className="text-white font-black text-2xl drop-shadow-md">Professional Care for Your Skin</p>
                                <p className="text-blue-100 text-sm font-semibold">Dr. Param Satsangi, MD (Govt)</p>
                            </div>
                            <img
                                src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=800"
                                alt="Doctor"
                                className="w-full h-full object-cover grayscale-[0.2] hover:grayscale-0 transition-all duration-500"
                            />
                        </div>
                    </div>
                    {/* Floating Card */}
                    <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-3xl shadow-2xl border border-blue-50 animate-bounce-slow max-w-[220px]">
                        <div className="flex items-center space-x-3 mb-2">
                            <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                                <CheckCircle size={18} />
                            </div>
                            <span className="font-black text-sm text-blue-900">Expert Diagnosis</span>
                        </div>
                        <p className="text-xs text-blue-800/70 font-bold leading-relaxed">MD (Govt) Qualified Professional with years of experience.</p>
                    </div>
                </motion.div>
            </div>
        </div>
    </section>
)

const ServicesSection = () => {
    const services = [
        { title: 'Dermatology Treatment', desc: 'Expert care for all skin disorders including psoriasis, eczema, and more.', idx: 0, icon: <HeartPulse className="w-8 h-8" /> },
        { title: 'Cosmetic Surgery', desc: 'Advanced surgical procedures to enhance your natural beauty and confidence.', idx: 1, icon: <Scissors className="w-8 h-8" /> },
        { title: 'Skin TB Diagnosis', desc: 'Specialized diagnosis and treatment for cutaneous tuberculosis.', idx: 2, icon: <Search className="w-8 h-8" /> },
        { title: 'Hair Treatment', desc: 'Modern solutions for hair loss, dandruff, and scalp conditions.', idx: 3, icon: <Zap className="w-8 h-8" /> },
        { title: 'Acne & Pigmentation', desc: 'Effective treatments to clear skin and restore even tone and texture.', idx: 4, icon: <ShieldCheck className="w-8 h-8" /> },
    ]

    return (
        <section className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16 space-y-4">
                    <h2 className="text-xs font-black uppercase tracking-[0.3em] text-blue-600">Our Services</h2>
                    <p className="text-4xl md:text-5xl font-black text-blue-900">Comprehensive Care For You</p>
                    <div className="w-20 h-2 bg-gradient-to-r from-blue-600 to-green-400 mx-auto rounded-full" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service) => (
                        <motion.div
                            key={service.idx}
                            whileHover={{ y: -10 }}
                            className="p-10 bg-blue-50/50 rounded-[2.5rem] border-2 border-transparent hover:border-blue-100 hover:bg-white transition-all duration-300 group shadow-sm hover:shadow-2xl hover:shadow-blue-100/50"
                        >
                            <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-blue-600 mb-8 border border-blue-100 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300 shadow-sm">
                                {service.icon}
                            </div>
                            <h3 className="text-2xl font-black text-blue-900 mb-4 group-hover:text-blue-600 transition-colors">{service.title}</h3>
                            <p className="text-blue-800/70 font-bold leading-relaxed">{service.desc}</p>
                            <div className="mt-8 pt-8 border-t border-blue-100/50 flex justify-between items-center opacity-0 group-hover:opacity-100 transition-opacity">
                                <Link to="/contact" className="text-blue-600 font-black text-sm uppercase tracking-wider flex items-center space-x-2">
                                    <span>Learn More</span>
                                    <Zap size={14} className="fill-blue-600" />
                                </Link>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}

const WhyChooseUs = () => {
    const features = [
        { title: 'Govt MD Qualified', desc: 'Specialized Medical Degree with Government certification.', icon: <Star /> },
        { title: '274+ Happy Patients', desc: 'A legacy of trust and successful treatments in Agra.', icon: <CheckCircle /> },
        { title: 'Accurate Diagnosis', desc: 'Precision-led approach using modern medical knowledge.', icon: <Search /> },
        { title: 'Clean & Managed Facility', desc: 'Safe, hygienic, and professional clinic environment.', icon: <ShieldCheck /> },
    ]

    return (
        <section className="py-24 bg-gradient-to-b from-blue-50/50 to-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                    <div className="space-y-10">
                        <div className="space-y-4 text-center lg:text-left">
                            <h2 className="text-xs font-black uppercase tracking-[0.3em] text-blue-600">Excellence in Care</h2>
                            <p className="text-4xl md:text-5xl font-black text-blue-900">Why Patients Trust Us</p>
                            <p className="text-lg text-blue-800/70 font-bold leading-relaxed max-w-lg mx-auto lg:mx-0">
                                Dr. Param Satsangi combines government-qualified expertise with a patient-centric approach to deliver the best results.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                            {features.map((feature, idx) => (
                                <div key={idx} className="flex flex-col space-y-4 p-8 bg-white rounded-3xl shadow-lg border border-blue-50/50 hover:shadow-xl transition-shadow group">
                                    <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                                        {feature.icon}
                                    </div>
                                    <div className="space-y-2">
                                        <h4 className="text-lg font-black text-blue-900">{feature.title}</h4>
                                        <p className="text-sm text-blue-800/70 font-bold leading-relaxed">{feature.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="relative">
                        <div className="aspect-square bg-gradient-to-br from-blue-600 to-green-400 rounded-[4rem] group overflow-hidden shadow-2xl">
                            <div className="absolute inset-0 bg-blue-900/10 group-hover:bg-transparent transition-colors duration-500" />
                            <img
                                src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=800"
                                alt="Clinic Interior"
                                className="w-full h-full object-cover grayscale-[0.3] group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100"
                            />
                        </div>
                        {/* Floating Badge */}
                        <div className="absolute -bottom-10 -right-10 bg-white p-10 rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-blue-50 text-center animate-bounce-slow">
                            <p className="text-5xl font-black text-blue-600 mb-1 leading-none">4.9</p>
                            <p className="text-[10px] font-black text-blue-900 uppercase tracking-widest">Global Rating</p>
                            <div className="flex justify-center mt-2 space-x-1">
                                {[...Array(5)].map((_, i) => <Star key={i} size={12} className="fill-yellow-400 text-yellow-400" />)}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

const PatientReviews = () => {
    const reviews = [
        { name: "Rahul Sharma", text: "Excellent diagnosis. My skin issues are completely gone after years of trying other treatments.", rating: 5 },
        { name: "Priya Singh", text: "Dr. Satsangi is very professional and patient. The clinic environment is very hygienic.", rating: 5 },
        { name: "Amit Verma", text: "Highly recommend for any skin or hair related problems. Very accurate diagnosis and affordable.", rating: 5 }
    ]

    return (
        <section className="py-24 bg-blue-900 text-white overflow-hidden relative">
            <div className="absolute top-0 right-0 w-96 h-96 bg-blue-800/50 rounded-full blur-[100px] -mr-48 -mt-48" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-800/50 rounded-full blur-[100px] -ml-48 -mb-48" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-16 space-y-4">
                    <h2 className="text-xs font-black uppercase tracking-[0.3em] text-blue-400">Patient Voices</h2>
                    <p className="text-4xl md:text-5xl font-black text-white">Heartwarming Testimonials</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                    {reviews.map((review, i) => (
                        <motion.div
                            key={i}
                            whileHover={{ y: -10 }}
                            className="p-10 bg-white/5 backdrop-blur-md rounded-[3rem] border-2 border-white/10 hover:border-blue-400 transition-all duration-300 relative group"
                        >
                            <div className="absolute -top-6 left-10 w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center text-white text-3xl font-serif">
                                “
                            </div>
                            <div className="flex items-center space-x-1 mb-6">
                                {[...Array(review.rating)].map((_, i) => <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />)}
                            </div>
                            <p className="text-lg font-bold text-blue-100/90 italic leading-relaxed mb-8">"{review.text}"</p>
                            <div className="flex items-center space-x-4">
                                <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center font-black text-xl text-white">
                                    {review.name[0]}
                                </div>
                                <div>
                                    <h4 className="font-black text-white">{review.name}</h4>
                                    <p className="text-[10px] uppercase font-bold text-blue-400 tracking-widest">Patient Review</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}

const MapSection = () => (
    <section className="bg-white">
        <div className="h-[500px] relative">
            <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3548.140835821034!2d78.0062489!3d27.215505!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3974775d5069b821%3A0xe67db6f897669d67!2sDr.%20Param%20Satsangi%20(Govt)%20Dermatologist%20And%20Cosmetic%20Surgeon!5e0!3m2!1sen!2sin!4v1741071060000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                tabIndex="0"
                title="Dr. Param Satsangi Clinic Location"
            ></iframe>
            <div className="absolute top-10 left-10 right-10 md:left-20 md:right-auto md:max-w-md bg-white p-8 rounded-[2.5rem] shadow-2xl border border-blue-50 z-10 hidden md:block group hover:scale-[1.02] transition-transform">
                <h3 className="text-2xl font-black text-blue-900 mb-4 border-b-2 border-blue-600 pb-2 inline-block">Our Location</h3>
                <p className="text-blue-800/70 font-bold mb-6 flex items-start space-x-3">
                    <MapPin size={24} className="text-blue-600 shrink-0 mt-1" />
                    <span>Dayal Bagh Road, below Punjab National Bank, near Bhagwan Talkies, Vidya Nagar, Agra 282005</span>
                </p>
                <a
                    href="https://maps.app.goo.gl/yM2L43wQfVvVqP7z7"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center py-4 bg-blue-600 text-white font-black rounded-2xl hover:bg-blue-700 transition-colors shadow-xl shadow-blue-100"
                >
                    View More Directions
                </a>
            </div>
        </div>
    </section>
)

const Home = () => {
    return (
        <div className="bg-white">
            <HeroSection />
            <ServicesSection />
            <WhyChooseUs />
            <PatientReviews />
            <MapSection />

            {/* CTA Footer Section */}
            <section className="py-20 bg-gradient-to-br from-blue-600 to-blue-800 text-white text-center overflow-hidden relative">
                <div className="absolute top-[-50%] left-[-10%] w-[120%] h-[200%] bg-[radial-gradient(circle_at_center,_var(--tw-gradient-from)_0%,_transparent_50%)] from-white/10 to-transparent pointer-events-none" />
                <div className="max-w-4xl mx-auto px-4 relative z-10 space-y-8">
                    <h2 className="text-4xl md:text-6xl font-black mb-6 leading-tight">Book Your Consultation Today</h2>
                    <p className="text-xl md:text-2xl font-bold text-blue-100 mb-10 leading-relaxed">
                        Get professional skin and hair care from the best dermatologist in Agra.
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                        <a
                            href="https://wa.me/918100430095?text=Hello Doctor, I would like to book an appointment."
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full sm:w-auto px-12 py-5 bg-white text-blue-600 rounded-3xl font-black text-xl hover:scale-110 transition-transform shadow-2xl shadow-blue-900/40"
                        >
                            Book Now
                        </a>
                        <p className="text-blue-200 font-bold text-lg">or call us at <a href="tel:+918100430095" className="text-white underline decoration-white/30 decoration-4">+91 81004 30095</a></p>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Home
