import React, {useRef, useState } from 'react'
import logo from '../assets/logo.png'
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { Link } from 'react-router-dom';

gsap.registerPlugin(useGSAP);

const Navbar = () => {

    const [menuOpen, setMenuOpen] = useState(false);


   const navbarRef = useRef(null) 

//    gsap hook
useGSAP(() => {
    gsap.from(navbarRef.current, {
        y: -100,
        opacity: 0,
        duration: 0.6,        
    });
}
);

  return (
    <>
        <nav className='fixed top-0 w-full mix-blend-difference z-30'>
            <div className='main-container py-6 flex justify-between'>
                <img src={logo} alt="Logo" className='w-auto h-10 ' />                
                <div className='flex flex-col gap-1.5 cursor-pointer' onClick={() => setMenuOpen(!menuOpen)}>
                    <span className={`inline-block w-10 lg:w-12 h-0.5 bg-white transition-all duration-300 origin-center ${menuOpen ? 'rotate-45 translate-y-[4px]' : ''}`}></span>
                    <span className={`inline-block w-10 lg:w-12 h-0.5 bg-white transition-all duration-300 origin-center ${menuOpen ? '-rotate-45 -translate-y-[4px]' : ''}`}></span>                    
                </div>
            </div>
        </nav>

        {/* fullscreen menu */}
        <div className={`fixed z-20 inset-0 bg-black text-white flex flex-col items-center justify-center text-3xl gap-12 transition-transform duration-500 ${menuOpen ? 'translate-y-0' : '-translate-y-full'}`} onClick={()=> setMenuOpen(false)}>
            <Link to="/"  className='menu-link'>Home</Link>
            <Link to="/projects" className='menu-link'>Projects</Link>
            <Link to="/gamedev" className='menu-link'>Game Dev</Link>
            <a href="mailto:horlartundhey@gmail.com" className='menu-link'>Contact</a>
            <a href="/olatunde-ibitoye-resume.pdf" target="_blank" rel="noopener noreferrer" className='menu-link'>Resume</a>

            <div className='flex items-center gap-6 mt-4'>
                <a href="https://github.com/horlartundhey" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className='opacity-80 hover:opacity-100 transition-opacity' onClick={(e) => e.stopPropagation()}>
                    <svg width="28" height="28" viewBox="0 0 16 16" fill="currentColor"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>
                </a>
                <a href="https://www.linkedin.com/in/olatunde-ibitoye" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className='opacity-80 hover:opacity-100 transition-opacity' onClick={(e) => e.stopPropagation()}>
                    <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 11.001-4.124 2.062 2.062 0 01-.001 4.124zM7.114 20.452H3.558V9h3.556v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                </a>
            </div>
        </div>
    </>
  )
}

export default Navbar