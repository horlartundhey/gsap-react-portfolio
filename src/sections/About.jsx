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
                    With 5+ years of experience as a Full-Stack Software Engineer, I design and build production web applications using React, TypeScript, and Node.js, from responsive frontends to the REST APIs, databases, and integrations that power them. I’ve built and contributed to software across fintech, tax and revenue collection, education technology, and e-commerce, taking features from business requirements through implementation, testing, deployment, and maintenance. I’m especially drawn to backend engineering, API architecture, and building reliable, data-intensive systems that hold up in production.
                </p>
            </div>

        </div>
    </>
  )
}

export default About