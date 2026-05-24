import React from 'react';
import aboutPhoto from "../assets/about.jpg";
import { motion } from 'framer-motion';

const AboutMe = () => {
    return (
        <div className='w-full pt-10' id="about">
            <h1 className='py-8 text-center text-4xl'>
                About
                <span className='text-neutral-500'>Me</span>
            </h1>
            <div className='flex flex-wrap'>
                <motion.div 
                    whileInView={{ opacity: 1, x: 0 }}
                    initial={{ opacity: 0, x: -100}}
                    transition={{ duration: 0.5 }}
                    className='w-full lg:w-1/2 lg:p-8'
                >
                    <div className='flex items-center justify-center'>
                        <img className='rounded-2xl' src={aboutPhoto} alt="about" />
                    </div>
                </motion.div>

                <motion.div 
                    whileInView={{ opacity: 1, x: 0}}
                    initial={{ opacity: 0, x: 100 }}
                    transition={{ duration: 0.5 }}
                className='w-full lg:w-1/2'>
                    <div className='flex justify-center lg:justify-start'>
                        <p className='my-2 max-w-xl py-6 text-neutral-300 leading-8'>
                            I'm a Full-Stack Developer specializing in{" "}
                            <strong>Flutter</strong>, <strong>Spring Boot</strong>, and <strong>AWS</strong>,
                            with 3+ years of experience delivering production-grade mobile and backend applications
                            in the fintech and e-commerce space. At SecurePay, I architect secure payment workflows
                            using Clean Architecture, BLoC state management, Apache Kafka, and AWS cloud infrastructure —
                            ensuring scalability, compliance, and fraud protection at every layer.
                            <br />
                            <br />
                            I take pride in owning products end-to-end — from mobile app development and REST API design
                            to Play Store & App Store releases. My work spans KYC & face recognition integrations,
                            real-time Soundbox notifications, payment gateway reconciliation, and backend microservices.
                            I also contribute to the Flutter open-source community, having published and maintained a
                            package on pub.dev.
                        </p>
                    </div>
                </motion.div>
            </div>
        </div>
    )
}

export default AboutMe;