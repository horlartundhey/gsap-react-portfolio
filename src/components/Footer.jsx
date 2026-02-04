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
                        <a href="">Website & Wordpress <br /> development </a>
                    </li>                    
                    <li>
                        <a href="">Custom web app </a>
                    </li>
                    <li>
                        <a href="">Website Redesign <br />& Optimization</a>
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
            <div className='flex gap-3 justify-center md:justify-end'>
                {/* social icons in svg twitter, instagram and facebook */}
            </div>
        </div>

    </>
  )
}

export default Footer