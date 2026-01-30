import React from 'react'

function Title({ title, description }) {
  return (
    <div className='text-center mt-6 text-slate-700'>
      <h1 className="text-3xl font-medium sm:text-4xl">{title}</h1>
      <p className="text-slate-500 mt-4 max-sm max-w-2xl">{description}</p>
    </div>
  )
}

export default Title
