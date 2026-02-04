import React, { useRef } from 'react'
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {SplitText} from 'gsap/SplitText';

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

const About = () => {
    const aboutRef = useRef(null);

    useGSAP(() => {
        SplitText.create(".about-text", {
          type: "lines, chars",
          onSplit(self){
            gsap.set(self.chars, {
              opacity:0.25,
            });
            gsap.to(self.chars, {
              opacity:1,              
              stagger:0.02,
              scrollTrigger: {
                trigger: aboutRef.current,
                start: "top 70%",
                end: "center center", 
                scrub:1,
              }
              
            });
          }
        });
      });

  return (
    <>
        <div ref={aboutRef} className=' relative z-20 h-screen bg-white rounded-tl-[60px] rounded-tr-[60px]'>
            <div className="main-container py-4 lg:py-12 h-full flex justify-center items-center font-heading text-black text-xl md:text-3xl xl:text-4xl leading-[1.25]">
                <p className='about-text text-center max-w-6xl'>
                    With over 5+ years of experience building websites, from WordPress and React to custom web applications, I’ve learned that a website is more than just an online presence. It’s the foundation of your brand. A well-crafted website doesn’t just exist; it actively markets your business, communicates your value to customers and partners, and converts visitors into loyal customers. Whether I’m building from scratch or enhancing an existing platform, I focus on creating websites that are visually compelling, highly functional, and designed to connect with people in a meaningful way.
                </p>
            </div>

        </div>
    </>
  )
}

export default About