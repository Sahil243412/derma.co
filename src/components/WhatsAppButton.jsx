import React from 'react'
import { MessageSquare } from 'lucide-react'
import { motion } from 'framer-motion'

const WhatsAppButton = () => {
    const whatsappLink = "https://wa.me/918100430095?text=Hello Doctor, I would like to book an appointment."

    return (
        <motion.a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="fixed bottom-6 right-6 z-50 p-4 bg-green-500 text-white rounded-full shadow-lg hover:bg-green-600 transition-colors duration-200 flex items-center justify-center group"
        >
            <MessageSquare className="w-8 h-8 group-hover:scale-110 transition-transform duration-200" />
            <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 ease-out whitespace-nowrap px-0 group-hover:px-2 font-bold text-sm tracking-wide">
                Book Appointment
            </span>
        </motion.a>
    )
}

export default WhatsAppButton
