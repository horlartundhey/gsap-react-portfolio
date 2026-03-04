import React, { useRef } from 'react'
import RobloxCharacter from '../components/RobloxCharacter'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(useGSAP, ScrollTrigger)

const GameDev = () => {
  const heroRef = useRef(null)
  const skillsRef = useRef(null)

  useGSAP(() => {
    gsap.from(heroRef.current, {
      opacity: 0,
      y: 50,
      duration: 1,
      ease: 'power3.out'
    })

    gsap.from('.skill-card', {
      opacity: 0,
      y: 30,
      stagger: 0.15,
      duration: 0.8,
      scrollTrigger: {
        trigger: skillsRef.current,
        start: 'top 70%',
      }
    })
  })

  const skills = [
    {
      title: 'Luau Scripting',
      description: 'Expert in Luau programming language for creating game mechanics, systems, and interactive gameplay features.',
      icon: '💻'
    },
    {
      title: 'Game Mechanics',
      description: 'Design and implement core gameplay systems, player interactions, and engaging game loops.',
      icon: '🎮'
    },
    {
      title: 'Roblox Studio',
      description: 'Proficient in using Roblox Studio for level design, scripting, and optimizing game performance.',
      icon: '🛠️'
    },
    {
      title: 'DataStore & APIs',
      description: 'Implement data persistence, player progression systems, and integrate third-party APIs.',
      icon: '💾'
    },
    {
      title: 'UI/UX Design',
      description: 'Create intuitive and visually appealing user interfaces for enhanced player experience.',
      icon: '🎨'
    },
    {
      title: 'Multiplayer Systems',
      description: 'Build networked gameplay features, server-client architecture, and real-time interactions.',
      icon: '🌐'
    }
  ]

  const codeExample = `-- Example Luau Script
local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")

local function onPlayerJoin(player)
    local leaderstats = Instance.new("Folder")
    leaderstats.Name = "leaderstats"
    leaderstats.Parent = player
    
    local coins = Instance.new("IntValue")
    coins.Name = "Coins"
    coins.Value = 0
    coins.Parent = leaderstats
end

Players.PlayerAdded:Connect(onPlayerJoin)`

  return (
    <div className='bg-white text-black'>
      {/* Hero Section */}
      <div ref={heroRef} className='min-h-screen pt-28 pb-20'>
        <div className="main-container">
          <div className='text-center mb-12'>
            <h1 className='text-6xl lg:text-[8vw] font-heading font-bold leading-[1] tracking-tight mb-6'>
              Roblox Game Developer
            </h1>
            <p className='text-xl lg:text-2xl text-gray-600 max-w-3xl mx-auto'>
              Roblox Scripter & Game Designer
            </p>
          </div>

          {/* 3D Character */}
          <div className='max-w-4xl mx-auto mb-12'>
            <RobloxCharacter />
            <p className='text-center text-sm text-gray-500 mt-4'>
              Interactive 3D Roblox Character • Drag to rotate
            </p>
          </div>

          {/* Introduction */}
          <div className='max-w-4xl mx-auto text-center'>
            <p className='text-lg lg:text-xl text-gray-700 leading-relaxed'>
              Specializing in Roblox game development with expertise in Luau scripting, 
              game mechanics, and creating engaging multiplayer experiences. 
              I bring game ideas to life through clean code and innovative design.
            </p>
          </div>
        </div>
      </div>

      {/* Skills Section */}
      <div ref={skillsRef} className='py-20 bg-gray-50'>
        <div className="main-container">
          <h2 className='text-4xl lg:text-6xl font-heading font-bold leading-[1] tracking-tight text-center mb-16'>
            Skills & Expertise
          </h2>

          <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8'>
            {skills.map((skill, index) => (
              <div 
                key={index} 
                className='skill-card bg-white p-6 lg:p-8 rounded-3xl hover:shadow-xl transition-shadow duration-300'
              >
                <div className='text-4xl mb-4'>{skill.icon}</div>
                <h3 className='text-xl lg:text-2xl font-heading font-bold mb-3'>
                  {skill.title}
                </h3>
                <p className='text-gray-700 leading-relaxed'>
                  {skill.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Code Example Section */}
      <div className='py-20'>
        <div className="main-container">
          <h2 className='text-4xl lg:text-6xl font-heading font-bold leading-[1] tracking-tight text-center mb-12'>
            Code Example
          </h2>

          <div className='max-w-4xl mx-auto'>
            <div className='bg-gray-900 text-green-400 p-6 lg:p-8 rounded-3xl overflow-x-auto font-mono text-sm lg:text-base'>
              <pre className='whitespace-pre'>{codeExample}</pre>
            </div>
            <p className='text-center text-gray-600 mt-6'>
              Sample Luau script demonstrating player data management
            </p>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className='py-20 bg-black text-white rounded-tl-[60px] rounded-tr-[60px]'>
        <div className="main-container text-center">
          <h2 className='text-4xl lg:text-6xl font-heading font-bold leading-[1] tracking-tight mb-6'>
            Let's Build Something Amazing
          </h2>
          {/* <p className='text-xl text-gray-300 mb-8 max-w-2xl mx-auto'>
            Looking for a skilled Roblox developer? Let's collaborate on your next game project.
          </p>
          <a 
            href="mailto:horlartundhey@gmail.com" 
            className='inline-block bg-white text-black px-8 py-4 rounded-full font-heading font-bold text-lg hover:scale-105 transition-transform duration-300'
          >
            Get In Touch
          </a> */}
        </div>
      </div>
    </div>
  )
}

export default GameDev
