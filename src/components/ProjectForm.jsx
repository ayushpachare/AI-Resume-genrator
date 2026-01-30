import { Briefcase, GraduationCap, Plus, Sparkles, Trash2 } from 'lucide-react'
import React from 'react'

const ProjectForm = ({ data, onChange }) => {

    const addProject = () => {
        const newProject = {
            name: "",
            type: "",
            description: "",
        }
        onChange([...data, newProject])
    }

    const removeProjects = (index) => {
        const updated = data.filter((_, i) => i !== index);
        onChange(updated)
    }

    const updateProjects = (index, field, value) => {
        const updated = [...data];
        updated[index] = { ...updated[index], [field]: value }
        onChange(updated)
    }

    return (
        <div >
            <div className='flex items-center justify-between'>
                <div>
                    <h3 className='flex items-center gap-2 text-lg font-semibold text-gray-900'>Projects</h3>
                    <p className='text-sm text-gray-600'>Add your Projects details</p>
                </div>
                <button onClick={addProject} className='flex items-center gap-2 px-3 py-1 text-sm bg-purple-100 text-purple-700 rounded hover:bg-purple-300 transition-colors'>
                    <Plus className="size-4" />
                    Add Projects
                </button>
            </div>

                <div className='space-y-4 mt-6'>
                    {data.map((Project, index) => (
                        <div key={index} className='p-4 border border-gray-200 rounded-lg space-y-3'>
                            <div className='flex justify-between items-start'>
                                <h4>Projects #{index + 1}</h4>
                                <button onClick={() => removeProjects(index)}
                                    className='text-red-500 hover:text-red-700 transition-colors'>
                                    <Trash2 className='size-4' />
                                </button>
                            </div>

                            <div className=' grid gap-3'>
                                <input type="text" value={Project.name || ""} onChange={(e) => updateProjects(index, "name", e.target.value)} placeholder='Projects Name ' className='px-3 py-2 text-sm rounded-lg'/>
                                <input type="text" value={Project.type || ""} onChange={(e) => updateProjects(index, "type", e.target.value)} placeholder='Projects Type ' className='px-3 py-2 text-sm rounded-lg'/>
                                <textarea rows={4} value={Project.description || ""} onChange={(e) => updateProjects(index, "description", e.target.value)} placeholder='Describe your project... ' className='w-full px-3 py-2 text-sm rounded-lg resize-none'/>

                            </div>

                        </div>
                    ))}
                </div>

        </div>
    )
}

export default ProjectForm