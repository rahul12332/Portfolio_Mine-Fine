import React from 'react';
import { motion } from 'framer-motion';
import { FaLinkedin, FaGithub, FaInstagramSquare } from "react-icons/fa";

const Footer = () => {
    return (
        <footer className='relative overflow-x-clip bg-neutral-950'>
            {/* Glow background */}
            <div className='absolute h-[400px] w-[1600px] bottom-0 left-1/2 -translate-x-1/2 bg-emerald-300/30 [mask-image:radial-gradient(50%_50%_at_bottom_center,black,transparent)] z-0'>
            </div>
            {/* Content sits above glow */}
            <div className='relative z-10 container py-4 pt-1 lg:pt-2 lg:py-2 px-5 md:px-8'>
                <div className='border-t border-white/15 py-6 text-sm flex flex-col md:flex-row justify-between items-center gap-8'>
                    <div className='text-white/40'>
                        &copy; 2026. All rights reserved.
                    </div>
                    <div className="py-4 flex items-center justify-center gap-4 text-4xl">
                        <motion.div
                            initial={{ y: 100, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ duration: 1, delay: 1.4 }}
                        >
                            <a href='https://linkedin.com/in/amit-chandra-280353225' target="_blank" rel="noopener noreferrer">
                                <FaLinkedin className='cursor-pointer' />
                            </a>
                        </motion.div>
                        <motion.div
                            initial={{ y: 100, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ duration: 1, delay: 1.5 }}
                        >
                            <a href='https://github.com/rahul12332' target="_blank" rel="noopener noreferrer">
                                <FaGithub className='cursor-pointer' />
                            </a>
                        </motion.div>
                        <motion.div
                            initial={{ y: 100, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ duration: 1, delay: 1.6 }}
                        >
                            <a href='https://www.instagram.com/amit_chandra00?igsh=ZDFkbDhycmZ6d2Fr' target="_blank" rel="noopener noreferrer">
                                <FaInstagramSquare className='cursor-pointer' />
                            </a>
                        </motion.div>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer;