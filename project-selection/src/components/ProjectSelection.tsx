import { useState, useEffect } from 'react'
import { User, Plus, LogOut } from 'lucide-react'
import ProjectSuggestionModal from './ProjectSuggestionModal'
import { api } from '../utils/api'

export default function ProjectSelection() {
  const [projects, setProjects] = useState([])
  const [showModal, setShowModal] = useState(false)
  const [showSuggestionModal, setShowSuggestionModal] = useState(false)
  const [email, setEmail] = useState('')
  const [otp, setOtp] = useState('')
  const [step, setStep] = useState('email')
  const [user, setUser] = useState(null)

  useEffect(() => {
    // Load user from localStorage
    const savedUser = localStorage.getItem('kuiUser')
    if (savedUser) {
      const userData = JSON.parse(savedUser)
      if (new Date(userData.expires_at) > new Date()) {
        setUser(userData)
      } else {
        localStorage.removeItem('kuiUser')
        alert('Your session expired. Please verify your email again.')
      }
    }
    
    // Load projects
    api.getProjects()
      .then(res => res.json())
      .then(data => setProjects(data))
      .catch(() => {})
  }, [])

  const handleEmailSubmit = async () => {
    try {
      const response = await api.sendOtp(email)
      if (response.ok) {
        setStep('otp')
      }
    } catch (error) {
      alert('Error sending OTP')
    }
  }

  const handleOtpSubmit = async () => {
    try {
      const response = await api.verifyOtp(email, otp)
      if (response.ok) {
        const userData = await response.json()
        localStorage.setItem('kuiUser', JSON.stringify(userData))
        setUser(userData)
        setShowModal(false)
        setStep('email')
        setEmail('')
        setOtp('')
      }
    } catch (error) {
      alert('Invalid OTP')
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('kuiUser')
    setUser(null)
  }

  const handleAddProject = () => {
    if (!user) {
      setShowModal(true)
    } else {
      setShowSuggestionModal(true)
    }
  }

  return (
    <div className="min-h-screen p-6">
      <header className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">KUI Project Selection</h1>
        {user && (
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 bg-white p-2 rounded-lg shadow">
              <User size={20} />
              <span>{user.email}</span>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 bg-red-600 text-white px-3 py-2 rounded-lg hover:bg-red-700"
            >
              <LogOut size={16} />
              Logout
            </button>
          </div>
        )}
      </header>



      <div className="grid gap-4 mb-8">
        {projects.length > 0 ? (
          projects.map((project, index) => (
            <div key={index} className="bg-white p-4 rounded-lg shadow">
              <h3 className="font-semibold text-teal-800">{project.title}</h3>
              <p className="text-gray-600">{project.description}</p>
            </div>
          ))
        ) : (
          <div className="bg-white p-8 rounded-lg shadow text-center">
            <p className="text-gray-500">No projects available yet.</p>
          </div>
        )}
      </div>

      <button
        onClick={handleAddProject}
        className="fixed bottom-6 right-6 bg-blue-600 text-white p-4 rounded-full shadow-lg hover:bg-blue-700"
      >
        <Plus size={24} />
      </button>

      <ProjectSuggestionModal
        isOpen={showSuggestionModal}
        onClose={() => setShowSuggestionModal(false)}
        userToken={user?.token || null}
      />

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white p-6 rounded-lg w-96">
            {step === 'email' ? (
              <>
                <h3 className="text-lg font-semibold mb-4">Verify Membership</h3>
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full p-3 border rounded mb-4"
                />
                <div className="flex gap-2">
                  <button onClick={handleEmailSubmit} className="bg-blue-600 text-white px-4 py-2 rounded">
                    Send OTP
                  </button>
                  <button onClick={() => setShowModal(false)} className="bg-gray-300 px-4 py-2 rounded">
                    Cancel
                  </button>
                </div>
              </>
            ) : (
              <>
                <h3 className="text-lg font-semibold mb-4">Enter OTP</h3>
                <input
                  type="text"
                  placeholder="Enter OTP"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  className="w-full p-3 border rounded mb-4"
                />
                <div className="flex gap-2">
                  <button onClick={handleOtpSubmit} className="bg-blue-600 text-white px-4 py-2 rounded">
                    Verify
                  </button>
                  <button onClick={() => setStep('email')} className="bg-gray-300 px-4 py-2 rounded">
                    Back
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  )
}