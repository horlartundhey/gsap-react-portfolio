import React from 'react'
import projects from '../components/ProjectsData'
import ProjectCard from '../components/ProjectCard'

const Projects = () => {
  const fullstackProjects = projects.filter((p) => p.type === 'fullstack')
  const freelanceProjects = projects.filter((p) => p.type === 'freelance')

  return (
    <>
      <div className='bg-white text-black'>
        <div className="main-container py-28">
          <h2 className="text-6xl lg:text-[8vw] font-heading font-bold leading-[1] tracking-tight text-center mb-4">Current Projects</h2>
          <p className="text-center text-lg lg:text-xl max-w-2xl mx-auto text-gray-600 mb-12 lg:mb-20">Explore my portfolio of full-stack applications, APIs, and web platforms alongside freelance and client website work.</p>

          <div className="mb-16 lg:mb-24">
            <h3 className="text-3xl lg:text-4xl font-heading font-bold mb-2">Featured Engineering Work</h3>
            <p className="text-gray-600 mb-8 lg:mb-12">Production applications, APIs, and platforms built as part of my full-stack engineering roles.</p>
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
              {fullstackProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-3xl lg:text-4xl font-heading font-bold mb-2">Freelance & Client Websites</h3>
            <p className="text-gray-600 mb-8 lg:mb-12">Independent client work spanning WordPress builds, SaaS websites, and corporate sites.</p>
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
              {freelanceProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Projects
