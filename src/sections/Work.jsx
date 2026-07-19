import React, { useRef } from 'react'
import GradientButton from '../components/GradientButton'
import ProjectImage from '../components/ProjectImage'
import allProjects from '../components/ProjectsData'
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(useGSAP, ScrollTrigger);


const Work = ({ type = 'fullstack', title = 'Selected Work', subtitle = 'A showcase of my recent projects and collaborations.' }) => {

    const workRef= useRef(null);
    const projectRef= useRef(null);

    const projects = allProjects.filter((p) => p.type === type);

useGSAP(() => {
    // Only run horizontal scroll animation on desktop (screens >= 1024px)
    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
        const projectsWidth = projectRef.current.scrollWidth;
        const scrollDistance = projectsWidth - window.innerWidth;

        gsap.to(projectRef.current, {
            x: -scrollDistance,
            ease: "linear",
            scrollTrigger: {
                trigger: workRef.current,
                start: "center center",
                end: () => `+=${projectsWidth}`,
                pin: true,
                scrub: 1,
                anticipatePin: 1,
                invalidateOnRefresh: true,
            }
        });
    });

    return () => mm.revert(); // Cleanup
});

  return (
    <>
        <div ref={workRef} className='bg-white text-black py-24 lg:py-40 lg:h-screen'>
            {/* title wrapper */}
            <div className="main-container pb-8 lg:pb-12 flex max-md:flex-col gap-6 justify-between items-start md:items-end">
                <div className="max-w-xl">
                    <h3 className="mb-3">{title}</h3>
                    <p className='text-lg lg:text-xl'>{subtitle}</p>
                </div>
                <GradientButton text="View All Projects" link="/projects" className="btn-light"/>
            </div>

            {/* projects wrapper - vertical on mobile, horizontal on desktop */}
            <div className="main-container lg:hidden">
                <div className="grid gap-6 mt-6">
                    {projects.slice(0, 3).map(({id, name, image, link, category, status})=> {
                        const card = (
                            <div className='relative rounded-2xl w-full h-64 overflow-hidden group mb-3'>
                                <ProjectImage image={image} name={name} />
                                {status && (
                                    <span className='absolute top-3 right-3 bg-amber-100 text-amber-800 text-xs uppercase px-3 py-1.5 rounded-full whitespace-nowrap font-medium'>{status}</span>
                                )}
                                <div className='absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300'></div>
                            </div>
                        );
                        return (
                            <div key={id} className='flex flex-col'>
                                {link ? (
                                    <a href={link} target="_blank" rel="noopener noreferrer" className='block'>{card}</a>
                                ) : card}
                                <div className='flex flex-col gap-2'>
                                    <h4 className='font-heading text-xl font-semibold leading-tight'>{name}</h4>
                                    <span className='text-sm text-gray-600 uppercase tracking-wide'>{category}</span>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* horizontal scroll for desktop */}
            <div ref={projectRef} className="hidden lg:block">
                <div className="flex gap-8 ms-4 lg:ms-[40%] mt-6">
                    {projects.map(({id, name, image, link, category, status})=> {
                        const card = (
                            <div className='relative rounded-2xl w-full h-[450px] overflow-hidden group'>
                                <ProjectImage image={image} name={name} />
                                {status && (
                                    <span className='absolute top-4 right-4 bg-amber-100 text-amber-800 text-xs uppercase px-3 py-1.5 rounded-full whitespace-nowrap font-medium'>{status}</span>
                                )}
                                <div className='absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300'></div>
                            </div>
                        );
                        return (
                            <div key={id} className='flex flex-col gap-4 min-w-[600px]'>
                                {link ? (
                                    <a href={link} target="_blank" rel="noopener noreferrer" className='block'>{card}</a>
                                ) : card}
                                <div className='flex flex-col gap-1'>
                                    <h4 className='font-heading text-2xl font-semibold leading-tight'>{name}</h4>
                                    <span className='text-sm text-gray-600 uppercase tracking-wide'>{category}</span>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

        </div>
    </>
  )
}

export default Work
