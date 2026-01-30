import React from 'react'
import { Link } from 'react-router-dom'
import { ZapIcon } from "lucide-react";
import Title from './Title';


const Feature = () => {
  return (
  <div id='feature' className='flex flex-col items-center my-16 scroll-m-12'>
            
             <div className=" mb-4 flex items-center gap-2 text-sm text-green-800 bg-green-400/10 border border-indigo-200 rounded-full px-6 py-1.6">
              <ZapIcon className="size-4" />
            <span>Simple Process</span>
        </div>

        <Title title='Build your resume' description='Our streamkined process helps you create a professional resume in minutes with intelligent AI-powered tools and fratures.'/>

            <div className="relative mx-auto max-w-5xl px-4 ">
                <div className="absolute -z-50 size-[400px] -top-10 -left-20 aspect-square rounded-full bg-green-500/30 blur-3xl"></div>
                <p className="text-slate-800 text-lg text-left max-w-3xl"><b>RESUME</b> helps you build faster by transforming your career vision into fully functional, production-ready UI components.</p>
                <div className="grid grid-cols-1 md:grid-cols-3 mt-8 gap-10">
                    <div className="md:col-span-2">
                        <img alt="features showcase" src="https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/features/image-4.png" /></div>
                    <div className="md:col-span-1">
                        <img alt="features showcase" className="hover:-translate-y-0.5 transition duration-300" src="https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/features/image-3.png" />
                        <h3 className="text-[20px]/7.5 text-slate-800 font-medium mt-6">Build ATS-friendly resumes with clean design that get shortlisted faster. </h3>
                        <p className="text-slate-600 mt-2">Get instant feedback and suggestions to improve your resume score.</p>
                        <Link to="/app" className="group flex items-center gap-2 mt-4 text-green-600 hover:text-green-700 transition">
                            Learn more about the product
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-up-right size-5 group-hover:translate-x-0.5 transition duration-300" aria-hidden="true">
                                <path d="M7 7h10v10"></path>
                                <path d="M7 17 17 7"></path>
                            </svg>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
  )
}

export default Feature
