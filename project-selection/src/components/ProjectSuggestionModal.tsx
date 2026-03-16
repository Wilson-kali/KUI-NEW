import { useState } from 'react'
import { api } from '../utils/api'

interface ProjectSuggestionModalProps {
  isOpen: boolean
  onClose: () => void
  userToken: string | null
}

export default function ProjectSuggestionModal({ isOpen, onClose, userToken }: ProjectSuggestionModalProps) {
  const [formData, setFormData] = useState({
    title: '',
    description: ''
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!userToken) return

    try {
      const response = await api.createProject({ ...formData, token: userToken })
      
      if (response.ok) {
        alert('Project suggestion submitted!')
        setFormData({ title: '', description: '' })
        onClose()
      }
    } catch (error) {
      alert('Error submitting suggestion')
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-lg w-full max-w-md">
        <h3 className="text-lg font-semibold mb-4">Suggest a Project</h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Project Title"
            value={formData.title}
            onChange={(e) => setFormData({...formData, title: e.target.value})}
            className="w-full p-3 border rounded"
            required
          />
          <textarea
            placeholder="Project Description"
            value={formData.description}
            onChange={(e) => setFormData({...formData, description: e.target.value})}
            className="w-full p-3 border rounded h-32"
            required
          />
          <div className="flex gap-2">
            <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">
              Submit
            </button>
            <button type="button" onClick={onClose} className="bg-gray-300 px-4 py-2 rounded">
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}