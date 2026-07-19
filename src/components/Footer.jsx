import React from 'react'
import logo from '../assets/logo.png'


const Footer = () => {
  return (
    <>
        <div className='max-w-[1500px] m-auto h-[1px] bg-white opacity-10'>
        </div>

        <footer className='main-container grid md:grid-cols-2 lg:grid-cols-4 gap-10 py-20'>
            <img src={logo} alt="" className='w-auto h-20' />
            <div>
                <h5 className='font-medium mb-5'>Services</h5>
                <ul className='flex flex-col gap-2 text-base lg:text-lg'>
                    <li>
                        <a href="">Full-Stack <br /> Development </a>
                    </li>
                    <li>
                        <a href="">API & Backend Engineering </a>
                    </li>
                    <li>
                        <a href="">Database & Cloud <br />Architecture</a>
                    </li>
                </ul>
            </div>

            <div>
                <h5 className='font-medium mb-5'>Accessiblity</h5>
                <ul className='flex flex-col gap-2 text-base lg:text-lg'>
                    <li>
                        <a href="">Mon - Sat </a>
                    </li>
                    <li>
                        <a href="">24/7 WhatsApp & Email </a>
                    </li>
                    
                </ul>
            </div>
            <div>
                <h5 className='font-medium mb-5'>Contact</h5>
                <ul className='flex flex-col gap-2 text-base lg:text-lg'>
                    <li>
                        <a href="">horlartundhey@gmail.com</a>
                    </li>
                    <li>
                        <a href="">+234 912 657 0599</a>
                    </li>
                    
                </ul>
            </div>
        </footer>


        <div className='max-w-[1500px] m-auto h-[1px] bg-white opacity-10'>
        </div>

        <div className="main-container grid md:grid-cols-2 gap-3 py-6lg::py8
        ">
            <div className='text-base lgtext-lg'>c 2026 OI | All rights reserved</div>
            <div className='flex gap-4 justify-center md:justify-end'>
                <a href="https://github.com/horlartundhey" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className='opacity-80 hover:opacity-100 transition-opacity'>
                    <svg width="22" height="22" viewBox="0 0 16 16" fill="currentColor"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>
                </a>
                <a href="https://www.linkedin.com/in/olatunde-ibitoye" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className='opacity-80 hover:opacity-100 transition-opacity'>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 11.001-4.124 2.062 2.062 0 01-.001 4.124zM7.114 20.452H3.558V9h3.556v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                </a>
            </div>
        </div>

    </>
  )
}

export default Footer