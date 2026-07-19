import React from 'react'
import Hero from '../sections/Hero'
import About from '../sections/About'
import Skills from '../sections/Skills'
import Experience from '../sections/Experience'
import Services from '../sections/Services'
import Work from '../sections/Work'
import Marquee from '../sections/Marquee'
import CTA from '../components/CTA'

const Home = () => {
  return (
    <>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Services />
        <Work type="fullstack" title="Featured Engineering Work" subtitle="Production applications and platforms I've built and shipped." />
        <Marquee />
        <CTA />
    </>
  )
}

export default Home
