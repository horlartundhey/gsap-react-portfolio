import React, { useRef } from 'react'
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const roles = [
    {
        title: "Full-Stack Developer",
        company: "Tecvinson AB",
        dates: "July 2024 – Present",
        highlights: [
            "Build and maintain production web applications using React.js, TypeScript, and Node.js, translating business requirements into functional end-to-end features.",
            "Design and integrate REST APIs supporting frontend workflows, authentication, validation, data management, and third-party service integrations.",
            "Work across frontend and backend layers to diagnose issues, trace data flows, and deliver complete features across the application stack.",
        ],
    },
    {
        title: "Full-Stack Developer",
        company: "Horizon Pay Nigeria",
        dates: "April 2023 – May 2024",
        highlights: [
            "Built web interfaces and digital financial platforms using React.js and Laravel, supporting payment, tax, and revenue collection workflows.",
            "Developed and integrated APIs connecting POS devices, reporting platforms, and financial services.",
            "Improved application reliability and performance through database design improvements, backend optimization, and application troubleshooting.",
        ],
    },
    {
        title: "Software Developer",
        company: "Eviola & Co.",
        dates: "March 2022 – April 2023",
        highlights: [
            "Developed and maintained business platforms and web applications using modern frontend and backend technologies.",
            "Built responsive user interfaces and integrated REST APIs, third-party services, and business systems.",
            "Contributed to backend architecture, application maintenance, and improvements to system reliability.",
        ],
    },
    {
        title: "Technical Facilitator & Trainer",
        company: "Proxynet Communications",
        dates: "April 2019 – February 2022",
        highlights: [
            "Delivered hands-on training in programming, web development, and software engineering fundamentals.",
            "Guided learners through practical web application projects and software development workflows.",
            "Created technical documentation and learning resources to communicate complex technical concepts clearly.",
        ],
    },
];

const Experience = () => {
    const experienceRef = useRef(null);

    useGSAP(() => {
        gsap.from(".exp-item", {
            y: 40,
            opacity: 0,
            stagger: 0.15,
            duration: 0.6,
            ease: "power2.out",
            scrollTrigger: {
                trigger: experienceRef.current,
                start: "top 75%",
            },
        });
    }, { scope: experienceRef });

    return (
        <div ref={experienceRef} className='relative z-20 bg-white text-black'>
            <div className='main-container py-16 lg:py-24'>
                <h3 className='mb-3'>Professional Experience</h3>
                <p className='text-lg lg:text-xl text-gray-600 mb-10 lg:mb-14 max-w-2xl'>5+ years building production software across fintech, govtech, edtech, and business platforms.</p>

                <div className='flex flex-col divide-y divide-gray-200'>
                    {roles.map(({ title, company, dates, highlights }) => (
                        <div key={company} className='exp-item grid md:grid-cols-[1fr_2fr] gap-4 md:gap-12 py-8 lg:py-10'>
                            <div>
                                <h4 className='font-heading font-bold text-xl lg:text-2xl leading-tight'>{title}</h4>
                                <p className='text-gray-600 mt-1'>{company}</p>
                                <p className='text-sm text-gray-400 mt-1'>{dates}</p>
                            </div>
                            <ul className='grid gap-2'>
                                {highlights.map((point, index) => (
                                    <li key={index} className='flex items-start gap-2 text-base lg:text-lg text-gray-700'>
                                        <span className='text-black mt-1.5'>•</span>
                                        <span>{point}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default Experience
