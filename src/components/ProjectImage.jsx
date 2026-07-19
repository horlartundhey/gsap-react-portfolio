import React from 'react'

const ProjectImage = ({ image, name, className = '' }) => {
  if (image) {
    return (
      <img
        src={image}
        alt={name}
        className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 ${className}`}
      />
    )
  }

  return (
    <div
      className={`w-full h-full flex flex-col items-center justify-center text-center px-6 ${className}`}
      style={{
        background: 'linear-gradient(135deg, #FF4D6D 0%, #8D3EB2 25%, #782FF7 50%, #2F86F7 75%, #2FF7ED 100%)',
      }}
    >
      <span className='text-white/70 text-xs uppercase tracking-widest mb-2'>Case Study</span>
      <span className='text-white font-heading font-semibold text-xl lg:text-2xl leading-tight'>{name}</span>
    </div>
  )
}

export default ProjectImage
