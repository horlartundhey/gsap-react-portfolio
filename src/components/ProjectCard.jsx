import React from 'react'
import ProjectImage from './ProjectImage'

const ProjectCard = ({ project }) => {
  const { name, image, link, category, status, description, features, technologies } = project

  const imageBlock = (
    <div className='overflow-hidden group block h-64 lg:h-80'>
      <ProjectImage image={image} name={name} />
    </div>
  )

  return (
    <div className='flex flex-col bg-gray-50 rounded-3xl overflow-hidden hover:shadow-xl transition-shadow duration-300'>
      {link ? (
        <a href={link} target="_blank" rel="noopener noreferrer">
          {imageBlock}
        </a>
      ) : (
        imageBlock
      )}

      <div className='p-6 lg:p-8 flex flex-col gap-4'>
        <div className='flex items-start justify-between gap-4'>
          <h3 className='text-2xl lg:text-3xl font-heading font-bold leading-tight'>{name}</h3>
          <div className='flex flex-col items-end gap-2 shrink-0'>
            <span className='bg-black text-white text-xs uppercase px-3 py-1.5 rounded-full whitespace-nowrap font-medium'>{category}</span>
            {status && (
              <span className='bg-amber-100 text-amber-800 text-xs uppercase px-3 py-1.5 rounded-full whitespace-nowrap font-medium'>{status}</span>
            )}
          </div>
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

        {link ? (
          <a href={link} target="_blank" rel="noopener noreferrer" className='mt-2 inline-flex items-center gap-2 text-black font-heading font-semibold hover:gap-3 transition-all duration-300'>
            View Project <span>→</span>
          </a>
        ) : (
          <span className='mt-2 inline-flex items-center gap-2 text-gray-500 font-heading font-semibold text-sm'>
            Confidential — Employer Project
          </span>
        )}
      </div>
    </div>
  )
}

export default ProjectCard
