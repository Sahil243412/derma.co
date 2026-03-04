import React from 'react'
import { motion } from 'framer-motion'
import { Award, GraduationCap, Users, History, CheckCircle2, HeartPulse, Stethoscope, Microscope } from 'lucide-react'

const About = () => {
    return (
        <div className="pt-24 min-h-screen bg-white">
            {/* Header Section */}
            <section className="py-20 lg:py-32 bg-gradient-to-br from-blue-50 to-white relative overflow-hidden">
                <div className="absolute top-0 right-0 p-20 opacity-5 hidden lg:block">
                    <HeartPulse size={400} />
                </div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="flex flex-col lg:flex-row items-center gap-16">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="lg:w-1/2"
                        >
                            <div className="inline-block px-4 py-1.5 bg-blue-100 text-blue-700 rounded-full text-xs font-black uppercase tracking-widest mb-6">
                                About the Practitioner
                            </div>
                            <h1 className="text-4xl md:text-6xl font-black text-blue-900 leading-tight mb-8">
                                Dr. Param Satsangi <span className="text-blue-600 block md:inline">MD (Govt)</span>
                            </h1>
                            <p className="text-xl text-blue-800/80 font-bold leading-relaxed mb-10">
                                A distinguished Dermatologist and Cosmetic Surgeon in Agra, committed to providing the highest quality of care through government-recognized excellence and advanced medical technology.
                            </p>
                            <div className="grid grid-cols-2 gap-8">
                                <div className="border-l-4 border-blue-600 pl-6 py-2">
                                    <p className="text-3xl font-black text-blue-900 mb-1">15+</p>
                                    <p className="text-sm text-blue-800/60 font-black uppercase tracking-widest">Years Experience</p>
                                </div>
                                <div className="border-l-4 border-green-500 pl-6 py-2">
                                    <p className="text-3xl font-black text-blue-900 mb-1">5000+</p>
                                    <p className="text-sm text-blue-800/60 font-black uppercase tracking-widest">Major Cases</p>
                                </div>
                            </div>
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="lg:w-1/2 relative"
                        >
                            <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-2xl border-2 border-white">
                                <img
                                    src="https://images.unsplash.com/photo-1559839734-2b71ef159950?auto=format&fit=crop&q=80&w=800"
                                    alt="Dr. Param Satsangi"
                                    className="w-full h-auto grayscale-[0.2]"
                                />
                            </div>
                            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-blue-600 rounded-full flex items-center justify-center text-white z-20 shadow-2xl animate-spin-slow">
                                <div className="text-center">
                                    <p className="text-sm font-black uppercase tracking-tighter">MD Qualified</p>
                                    <p className="text-xs opacity-70">Govt Medical College</p>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Qualification & Experience */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                        <div className="space-y-10">
                            <h2 className="text-3xl font-black text-blue-900 flex items-center gap-4">
                                <GraduationCap className="text-blue-600" size={32} />
                                <span>Qualification & Expertise</span>
                            </h2>
                            <ul className="space-y-6">
                                {[
                                    "MD (Dermatology & Venereology) from a recognized Government Institution.",
                                    "Certified Cosmetic Surgeon with advanced training in Laser and Aesthetics.",
                                    "Specialized expertise in Skin TB Diagnosis and Leprosy management.",
                                    "Expert in Hair Transplantation and Scalp disorder management."
                                ].map((item, i) => (
                                    <li key={i} className="flex items-start gap-4 group">
                                        <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center shrink-0 mt-1 transition-colors group-hover:bg-blue-600">
                                            <CheckCircle2 size={18} className="text-blue-600 group-hover:text-white" />
                                        </div>
                                        <p className="text-lg font-bold text-blue-800/70 leading-relaxed">{item}</p>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="space-y-10">
                            <h2 className="text-3xl font-black text-blue-900 flex items-center gap-4">
                                <Stethoscope className="text-blue-600" size={32} />
                                <span>Specialization Areas</span>
                            </h2>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                {[
                                    { title: "Clinical Derm", icon: <Microscope /> },
                                    { title: "Cosmetic Surgery", icon: <Award /> },
                                    { title: "Pediatric Derm", icon: <HeartPulse /> },
                                    { title: "Surgical Derm", icon: <Users /> }
                                ].map((item, i) => (
                                    <div key={i} className="p-8 bg-blue-50/50 rounded-3xl border border-blue-100 hover:bg-white hover:shadow-xl transition-all group">
                                        <div className="text-blue-600 mb-4 group-hover:scale-110 transition-transform">{item.icon}</div>
                                        <h3 className="text-xl font-black text-blue-900">{item.title}</h3>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Mission & Vision */}
            <section className="py-24 bg-blue-900 text-white text-center">
                <div className="max-w-4xl mx-auto px-4">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="space-y-8"
                    >
                        <h2 className="text-4xl md:text-5xl font-black">Our Mission Statement</h2>
                        <p className="text-2xl font-bold text-blue-100 leading-relaxed italic">
                            "To provide evidence-based, ethically grounded, and patient-centered dermatological and cosmetic treatments that improve both the health and confidence of our community in Agra."
                        </p>
                        <div className="w-32 h-1 bg-blue-600 mx-auto rounded-full" />
                        <div className="space-y-4">
                            <h3 className="text-xl font-black uppercase tracking-widest text-blue-400">Patient Care Approach</h3>
                            <p className="text-lg text-blue-200/80 font-bold leading-relaxed">
                                We believe in a holistic approach where every patient is treated with dignity, receiving personalized care plans that address both medical symptoms and underlying concerns.
                            </p>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Clinic Photos Placeholder */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16 space-y-4">
                        <h2 className="text-xs font-black uppercase tracking-[0.3em] text-blue-600">Our Space</h2>
                        <p className="text-4xl md:text-5xl font-black text-blue-900">Modern Managed Facility</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[1, 2, 3].map((item) => (
                            <div key={item} className="aspect-video rounded-[2.5rem] bg-blue-50 border-2 border-blue-100 overflow-hidden group shadow-lg">
                                <div className="w-full h-full bg-blue-100/50 flex items-center justify-center relative overflow-hidden">
                                    <div className="absolute inset-0 bg-blue-900/10 group-hover:bg-transparent transition-colors duration-500" />
                                    <img
                                        src={`https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800&sig=${item}`}
                                        alt="Clinic Environment"
                                        className="w-full h-full object-cover grayscale-[0.2] group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100"
                                    />
                                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                        <div className="px-6 py-2 bg-white/90 backdrop-blur-sm rounded-full text-blue-900 font-black flex items-center gap-2">
                                            <History size={16} />
                                            <span>Modern Facility</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    )
}

export default About
