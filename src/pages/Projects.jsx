import React from 'react'
import projects from '../components/ProjectsData'

const Projects = () => {
  return (
    <>
        <div className='bg-white text-black'>
            <div className="main-container py-28">
                <h2 className="text-6xl lg:text-[8vw] font-heading font-bold leading-[1] tracking-tight text-center mb-4">Current Projects</h2>
                <p className="text-center text-lg lg:text-xl max-w-2xl mx-auto text-gray-600 mb-12 lg:mb-20">Explore my portfolio of web development projects spanning educational platforms, SaaS applications, and corporate websites.</p>
                
                <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
                    {projects.map(({id, name, image, link, category, description, features, technologies})=>(
                        <div key={id} className='flex flex-col bg-gray-50 rounded-3xl overflow-hidden hover:shadow-xl transition-shadow duration-300'>
                            <a href={link} target="_blank" rel="noopener noreferrer" className='overflow-hidden group block'>                            
                                <img src={image} alt={name} className='w-full h-64 lg:h-80 object-cover transition-transform duration-500 group-hover:scale-105'/>
                            </a>
                            
                            <div className='p-6 lg:p-8 flex flex-col gap-4'>
                                <div className='flex items-start justify-between gap-4'>
                                    <h3 className='text-2xl lg:text-3xl font-heading font-bold leading-tight'>{name}</h3>
                                    <span className='bg-black text-white text-xs uppercase px-3 py-1.5 rounded-full whitespace-nowrap font-medium'>{category}</span>
                                </div>
                                
                                <p className='text-gray-700 leading-relaxed'>{description}</p>
                                
                                <div>
                                    <h4 className='font-heading font-semibold text-lg mb-2'>Key Features</h4>
                                    <ul className='grid gap-2'>
                                        {features.slice(0, 4).map((feature, index) => (
                                            <li key={index} className='flex items-start gap-2 text-sm text-gray-700'>
                                                <span className='text-black mt-1'>•</span>
                                                <span>{feature}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                                
                                <div>
                                    <h4 className='font-heading font-semibold text-lg mb-3'>Technologies</h4>
                                    <div className='flex flex-wrap gap-2'>
                                        {technologies.map((tech, index) => (
                                            <span key={index} className='bg-white border border-gray-300 px-3 py-1.5 rounded-full text-sm text-gray-800'>
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                                
                                <a href={link} target="_blank" rel="noopener noreferrer" className='mt-2 inline-flex items-center gap-2 text-black font-heading font-semibold hover:gap-3 transition-all duration-300'>
                                    View Project <span>→</span>
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

        </div>
    </>
  )
}

export default Projects