import React from 'react'
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {SplitText} from 'gsap/SplitText';

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

const Services = () => {
  return (
    <>
        <div className='bg-white text-black'>
            <div className="main-container pb-8 lg:pb-12">
                <h3>Services In Details</h3>
            </div>
        </div>

        <div className='relative'>
            <div className='bg-black text-white pt-16 lg:pt-20 pb-[40rem] sticky top-4'>
                <div className='main-container grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-12 items-center'>
                    {/* left side */}
                    <div className='flex gap-6'>
                        <span className='text-gray-400 text-lg lg:text-2xl font-heading tracking-wide block mb-4'>01</span>
                        <h2 className='text-[8vw] md:text-6xl font-heading font-bold leading-[1]'>Web Design <br /> & Development</h2>
                    </div>


                    {/* right side */}
                    <div className='flex items-center'>
                        <p className='text-lg lg:text-xl leading-relaxed'>
                            Strategic, responsive websites built to represent your brand, communicate your value, and convert visitors into customers. Designed for performance, usability, and long-term growth.
                        </p>
                        
                    </div>
                </div>

            </div>
            <div className='bg-gray-300 text-black pt-16 lg:pt-20 pb-[23rem] sticky top-1/3'>
                <div className='main-container grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-12 items-center'>
                    {/* left side */}
                    <div className='flex gap-6'>
                        <span className='text-gray-400 text-lg lg:text-2xl font-heading tracking-wide block mb-4'>02</span>
                        <h2 className='text-[8vw] md:text-6xl font-heading font-bold leading-[1]'>WordPress Development</h2>
                    </div>


                    {/* right side */}
                    <div className='flex items-center'>
                        <p className='text-lg lg:text-xl leading-relaxed'>
                            Custom WordPress builds, theme customization, and optimization for businesses that need flexibility, easy content management, and a professional online presence that scales.
                        </p>
                        
                    </div>
                </div>

            </div>
            <div className='bg-gray-200 text-black py-16 lg:py-20  sticky top-2/3'>
                <div className='main-container grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-12 items-center'>
                    {/* left side */}
                    <div className='flex gap-6'>
                        <span className='text-gray-400 text-lg lg:text-2xl font-heading tracking-wide block mb-4'>03</span>
                        <h2 className='text-[8vw] md:text-6xl font-heading font-bold leading-[1]'>Custom Web Applications</h2>
                    </div>


                    {/* right side */}
                    <div className='flex items-center'>
                        <p className='text-lg lg:text-xl leading-relaxed'>
                            Modern web applications built with technologies create interactive experiences, automate workflows, and solve real business problems.
                        </p>
                        
                    </div>
                </div>

            </div>
            
            {/* <div className='bg-white text-black py-16 lg:py-20 sticky top-2/3'>
                <div className='main-container grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-12 items-center'>
                    
                    <div className='flex gap-6'>
                        <span className='text-gray-400 text-lg lg:text-2xl font-heading tracking-wide block mb-4'>04</span>
                        <h2 className='text-[8vw] md:text-6xl font-heading font-bold leading-[1]'>Website Redesign <br />& Optimization</h2>
                    </div>


                    
                    <div className='flex items-center'>
                        <p className='text-lg lg:text-xl leading-relaxed'>
                            Transforming outdated or underperforming websites into fast, modern, conversion-focused platforms through improved design, performance, and user experience.
                        </p>
                        
                    </div>
                </div>
            </div>                 */}
        </div>
    </>
  )
}

export default Services