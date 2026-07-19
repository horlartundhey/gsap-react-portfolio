import React, { useRef } from 'react'
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const skillGroups = [
    {
        title: "Frontend",
        skills: ["React.js", "TypeScript", "JavaScript", "HTML5", "CSS3", "Responsive Web Design", "Reusable Components", "React Query", "Redux", "Tailwind CSS"],
    },
    {
        title: "Backend",
        skills: ["Node.js", "Express.js", "REST API Development", "Authentication", "Authorization", "Webhooks", "API Integrations", "Backend Application Development"],
    },
    {
        title: "Databases",
        skills: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Database Design", "Data Modeling", "Query Optimization"],
    },
    {
        title: "Cloud & DevOps",
        skills: ["Docker", "Docker Compose", "AWS", "Nginx", "Linux", "CI/CD"],
    },
    {
        title: "Testing & Tools",
        skills: ["Jest", "Postman", "API Testing", "Git", "GitHub", "GitLab"],
    },
    {
        title: "Additional",
        skills: ["Java", "Spring Boot", "PHP", "Laravel", "WordPress", "Technical Documentation"],
    },
];

const Skills = () => {
    const skillsRef = useRef(null);

    useGSAP(() => {
        gsap.from(".skill-card", {
            y: 40,
            opacity: 0,
            stagger: 0.1,
            duration: 0.6,
            ease: "power2.out",
            scrollTrigger: {
                trigger: skillsRef.current,
                start: "top 75%",
            },
        });
    }, { scope: skillsRef });

    return (
        <div ref={skillsRef} className='relative z-20 bg-black text-white'>
            <div className='main-container py-16 lg:py-24'>
                <h3 className='mb-3 text-white'>Technical Skills</h3>
                <p className='text-lg lg:text-xl text-gray-300 mb-10 lg:mb-14 max-w-2xl'>Technologies I use to design, build, and ship full-stack applications end to end.</p>

                <div className='grid gap-6 md:grid-cols-2 lg:grid-cols-3'>
                    {skillGroups.map(({ title, skills }) => (
                        <div key={title} className='skill-card border border-white/15 rounded-2xl p-6'>
                            <h5 className='font-heading font-semibold text-lg mb-4'>{title}</h5>
                            <div className='flex flex-wrap gap-2'>
                                {skills.map((skill) => (
                                    <span key={skill} className='bg-white/10 border border-white/15 px-3 py-1.5 rounded-full text-sm text-gray-200'>
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default Skills
