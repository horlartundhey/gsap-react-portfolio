import React, { useRef } from 'react'
import GradientButton from '../components/GradientButton'
import projects from '../components/ProjectsData'
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(useGSAP, ScrollTrigger);


const Work = () => {

    const workRef= useRef(null);
    const projectRef= useRef(null);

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
                    <h3 className="mb-3">Selected Work</h3>
                    <p className='text-lg lg:text-xl'>A showcase of my recent projects and collaborations.</p>
                </div>
                <GradientButton text="View All Projects" link="/projects" className="btn-light"/>
            </div>

            {/* projects wrapper - vertical on mobile, horizontal on desktop */}
            <div className="main-container lg:hidden">
                <div className="grid gap-6 mt-6">
                    {projects.slice(0, 3).map(({id, name, image, link, category})=> (
                        <div key={id} className='flex flex-col'>
                            <a href={link} target="_blank" rel="noopener noreferrer" className='relative rounded-2xl w-full h-64 block overflow-hidden group mb-3'>
                                <img src={image} alt={name} className='w-full h-full object-cover transition-transform duration-300 group-hover:scale-105'/>
                                <div className='absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300'></div>
                            </a>
                            <div className='flex flex-col gap-2'>
                                <h4 className='font-heading text-xl font-semibold leading-tight'>{name}</h4>
                                <span className='text-sm text-gray-600 uppercase tracking-wide'>{category}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* horizontal scroll for desktop */}
            <div ref={projectRef} className="hidden lg:block">            
                <div className="flex gap-8 ms-4 lg:ms-[40%] mt-6">
                    {projects.map(({id, name, image, link, category})=> (
                        <div key={id} className='flex flex-col gap-4 min-w-[600px]'>
                            <a href={link} target="_blank" rel="noopener noreferrer" className='relative rounded-2xl w-full h-[450px] block overflow-hidden group'>
                                <img src={image} alt={name} className='w-full h-full object-cover transition-transform duration-500 group-hover:scale-110'/>
                                <div className='absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300'></div>
                            </a>
                            <div className='flex flex-col gap-1'>
                                <h4 className='font-heading text-2xl font-semibold leading-tight'>{name}</h4>
                                <span className='text-sm text-gray-600 uppercase tracking-wide'>{category}</span>
                            </div>
                        </div>
                    ))}                            
                </div>
            </div>

        </div>
    </>
  )
}

export default Work