import React from 'react';
import { VerticalTimeline, VerticalTimelineElement } from 'react-vertical-timeline-component';
import 'react-vertical-timeline-component/style.min.css';
import securePayLogo from "../assets/securepay_logo.jpg";
import dtechexLogo from "../assets/company2.jpg";   // add this image to assets
import pearlLogo from "../assets/company1.png";       // add this image to assets
import code from "../assets/codeIcon.png";
import { motion } from 'framer-motion';

const Experience = () => {
    return (
        <section id="experience" className='w-full h-full scroll-mt-24'>
            <h1 className='text-center text-4xl font-inter font-semibold pb-4'>Work Experience</h1>

            <VerticalTimeline lineColor='#12c59f'>

                {/* ── SecurePay ── */}
                <VerticalTimelineElement
                    contentStyle={{
                        background: 'inherit', color: '#fff',
                        boxShadow: 'none', padding: '0px', borderRadius: "16px"
                    }}
                    contentArrowStyle={{ borderRight: '7px solid #12c59f' }}
                    date="March 2025 – Present"
                    iconStyle={{ background: 'grey', color: '#fff' }}
                    icon={
                        <div className='flex flex-col items-center justify-center'>
                            <a href="https://www.securepay.co/" target="_blank" rel="noopener noreferrer">
                                <motion.img className="mt-0 w-full rounded-full" src={securePayLogo} alt="SecurePay"
                                    whileHover={{ scale: 1.1 }} transition={{ duration: 0.3 }} />
                            </a>
                        </div>
                    }
                    shadowSize="small"
                >
                    <div className='border-[2px] border-[#12c59f] rounded-[16px] p-4 bg-[#0F1524] flex flex-col gap-4'>
                        <h3 className="text-2xl font-bold">Sr. Software Developer</h3>
                        <h4 className="text-lg font-semibold">SecurePay · Dehradun</h4>
                        <ul className="space-y-2">
                            <li className="flex items-start text-sm tracking-wide">
                                <img src={code} alt="bullet" className="w-4 h-4 mt-1 mr-2" />
                                Developed a Flutter merchant app with Soundbox integration for real-time voice payment notifications,
                                using Clean Architecture and BLoC state management for scalability and maintainability.
                            </li>
                            <li className="flex items-start text-sm tracking-wide">
                                <img src={code} alt="bullet" className="w-4 h-4 mt-1 mr-2" />
                                Built Spring Boot microservices for transaction processing, merchant onboarding, and settlements.
                                Implemented API rate limiting with Bucket4j & Redis and integrated banking systems with FiatPay.
                            </li>
                            <li className="flex items-start text-sm tracking-wide">
                                <img src={code} alt="bullet" className="w-4 h-4 mt-1 mr-2" />
                                Designed an event-driven architecture using Apache Kafka and deployed within AWS VPC with API Gateway,
                                WAF, NLB, and secure S3 storage for a compliant, high-availability payment environment.
                            </li>
                            <li className="flex items-start text-sm tracking-wide">
                                <img src={code} alt="bullet" className="w-4 h-4 mt-1 mr-2" />
                                Implemented ML-based face recognition for KYC verification and managed app releases on
                                Google Play Console and App Store Connect.
                            </li>
                        </ul>
                    </div>
                </VerticalTimelineElement>

                {/* ── Dtechex Technologies ── */}
                <VerticalTimelineElement
                    contentStyle={{
                        background: 'inherit', color: '#fff',
                        boxShadow: 'none', padding: '0px', borderRadius: "16px"
                    }}
                    contentArrowStyle={{ borderRight: '7px solid #12c59f' }}
                    date="September 2023 – February 2025"
                    iconStyle={{ background: 'grey', color: '#fff' }}
                    icon={
                        <div className='flex flex-col items-center justify-center'>
                            <a href="https://play.google.com/store/apps/details?id=com.zoop.zoopindiaservice" target="_blank" rel="noopener noreferrer">
                                <motion.img className="mt-0 w-full rounded-full" src={dtechexLogo} alt="Dtechex"
                                    whileHover={{ scale: 1.1 }} transition={{ duration: 0.3 }} />
                            </a>
                        </div>
                    }
                    shadowSize="small"
                >
                    <div className='border-[2px] border-[#12c59f] rounded-[16px] p-4 bg-[#0F1524] flex flex-col gap-4'>
                        <h3 className="text-2xl font-bold">Flutter Developer</h3>
                        <h4 className="text-lg font-semibold">Dtechex Technologies · Dehradun</h4>
                        <ul className="space-y-2">
                            <li className="flex items-start text-sm tracking-wide">
                                <img src={code} alt="bullet" className="w-4 h-4 mt-1 mr-2" />
                                Designed and developed a cross-platform e-commerce customer app using Flutter, with features
                                including product listing, add-to-cart, order management, and secure payment integration
                                deployed on both Android and iOS.
                            </li>
                            <li className="flex items-start text-sm tracking-wide">
                                <img src={code} alt="bullet" className="w-4 h-4 mt-1 mr-2" />
                                Integrated REST APIs for customer data and order workflows, implemented real-time order
                                status notifications, and delivered a live production app on Google Play Store.
                            </li>
                        </ul>
                    </div>
                </VerticalTimelineElement>

                {/* ── Pearl Organisation ── */}
                <VerticalTimelineElement
                    contentStyle={{
                        background: 'inherit', color: '#fff',
                        boxShadow: 'none', padding: '0px', borderRadius: "16px"
                    }}
                    contentArrowStyle={{ borderRight: '7px solid #12c59f' }}
                    date="February 2023 – September 2023"
                    iconStyle={{ background: 'grey', color: '#fff' }}
                    icon={
                        <div className='flex flex-col items-center justify-center'>
                            <a href="https://apps.apple.com/in/app/shine-food/id6451095406" target="_blank" rel="noopener noreferrer">
                                <motion.img className="mt-0 w-full rounded-full" src={pearlLogo} alt="Pearl Organisation"
                                    whileHover={{ scale: 1.1 }} transition={{ duration: 0.3 }} />
                            </a>
                        </div>
                    }
                    shadowSize="small"
                >
                    <div className='border-[2px] border-[#12c59f] rounded-[16px] p-4 bg-[#0F1524] flex flex-col gap-4'>
                        <h3 className="text-2xl font-bold">Flutter Developer</h3>
                        <h4 className="text-lg font-semibold">Pearl Organisation · Dehradun</h4>
                        <ul className="space-y-2">
                            <li className="flex items-start text-sm tracking-wide">
                                <img src={code} alt="bullet" className="w-4 h-4 mt-1 mr-2" />
                                Developed and deployed the Shine Food cross-platform food inventory management app using Flutter,
                                with stock tracking, low-stock alerts, and real-time push notifications via Firebase.
                            </li>
                            <li className="flex items-start text-sm tracking-wide">
                                <img src={code} alt="bullet" className="w-4 h-4 mt-1 mr-2" />
                                Built REST APIs using Spring Boot for food item management and backend synchronization.
                                Delivered a live production app on the Apple App Store.
                            </li>
                        </ul>
                    </div>
                </VerticalTimelineElement>

            </VerticalTimeline>
        </section>
    )
}

export default Experience;