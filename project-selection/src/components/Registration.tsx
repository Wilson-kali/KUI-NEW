import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { api } from '../utils/api'

export default function Registration() {
  const [formData, setFormData] = useState({
    name: '',
    regNo: '',
    yearOfStudy: '',
    email: '',
    category: ''
  })
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    setLoading(true)
    try {
      // Send confirmation email
      const response = await api.register(formData)
      
      if (response.ok) {
        navigate('/success')
      } else {
        navigate('/error')
      }
    } catch (error) {
      navigate('/error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-teal-800 flex items-center justify-center">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
        <h1 className="text-2xl font-bold text-center mb-6 text-teal-800">Join KUI Tech Team</h1>
        <p className="text-gray-600 text-center mb-6">Choose your specialization and join our technology team</p>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Full Name"
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
            className="w-full p-3 border rounded-lg"
            required
          />
          <input
            type="text"
            placeholder="Registration Number"
            value={formData.regNo}
            onChange={(e) => setFormData({...formData, regNo: e.target.value})}
            className="w-full p-3 border rounded-lg"
            required
          />
          <select
            value={formData.yearOfStudy}
            onChange={(e) => setFormData({...formData, yearOfStudy: e.target.value})}
            className="w-full p-3 border rounded-lg"
            required
          >
            <option value="">Select Year of Study</option>
            <option value="1">Year 1</option>
            <option value="2">Year 2</option>
            <option value="3">Year 3</option>
            <option value="4">Year 4</option>
          </select>
          <select
            value={formData.category}
            onChange={(e) => setFormData({...formData, category: e.target.value})}
            className="w-full p-3 border rounded-lg"
            required
          >
            <option value="">Select Tech Category</option>
            <option value="android">Android Development</option>
            <option value="cloud">Cloud Computing</option>
            <option value="uiux">UI/UX Design</option>
            <option value="ml">ML/AI</option>
            <option value="software">Software Development</option>
            <option value="cyber">Cybersecurity</option>
            <option value="iot">IoT</option>
          </select>
          <input
            type="email"
            placeholder="Email"
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
            className="w-full p-3 border rounded-lg"
            required
          />
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-green-400 text-teal-800 p-3 rounded-lg hover:bg-green-300 disabled:opacity-50 font-semibold"
          >
            {loading ? 'Registering...' : 'Register'}
          </button>
        </form>
      </div>
    </div>
  )
}