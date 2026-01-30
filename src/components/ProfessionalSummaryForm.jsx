import { Sparkle } from 'lucide-react'
import React from 'react'

const ProfessionalSummaryForm = ({data,onChange,setResumeData}) => {
  return (
    <div className='space-y-4'>
      <div className='flex items-center justify-between'>
        <div>
            <h3 className='flex items-center gap-2 text-lg font-semibold text-gray-900'>Professional Summary</h3>
            <p className='text-sm text-gray-600'>A brief overview of your professional background and key achievements.</p>
        </div>
        <button className='flex items-center gap-2 px-3 py-1 text-sm bg-purple-100 text-purple-700 rounded hover:bg-purple-300 transition-colors'>
          <Sparkle className="size-4" />
          AI Enhance
        </button>
      </div>
      <div className="mt-6">
        <textarea rows={7} value={data || ""} onChange={(e)=> onChange(e.target.value)} name="ProfessionalSummary" id="" className='w-full p-3 px-4 mt-2 border text-sm border-gray-300 rounded-lg focus:ring focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors resize-none' placeholder="Enter your professional summary here..."/>
            <p className="text-xs text-gray-500 mt-1">This is a sample paragraph for the professional summary.</p>
      </div>
    </div>
  )
}

export default ProfessionalSummaryForm
