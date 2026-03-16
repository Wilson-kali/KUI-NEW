import { useState, useEffect } from 'react'
import { FolderOpen, CheckCircle, TrendingUp, CreditCard, User, LogOut } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

export default function UserDashboard() {
  const [user, setUser] = useState(null)
  const [activeTab, setActiveTab] = useState('projects')
  const navigate = useNavigate()

  useEffect(() => {
    const savedUser = localStorage.getItem('kuiUser')
    if (!savedUser) {
      navigate('/login')
      return
    }
    setUser(JSON.parse(savedUser))
  }, [navigate])

  const handleLogout = () => {
    localStorage.removeItem('kuiUser')
    navigate('/')
  }

  if (!user) return null

  return (
    <div className="min-h-screen bg-teal-800">
      <div className="bg-teal-900 p-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
            <User className="text-green-400" size={24} />
            <div>
              <h1 className="text-white font-semibold">{user.name}</h1>
              <p className="text-gray-300 text-sm">{user.email}</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
          >
            <LogOut size={16} />
            Logout
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6">
        <div className="flex gap-4 mb-6">
          <button
            onClick={() => setActiveTab('projects')}
            className={`flex items-center gap-2 px-4 py-2 rounded ${
              activeTab === 'projects' ? 'bg-green-400 text-teal-800' : 'bg-white text-teal-800'
            }`}
          >
            <FolderOpen size={16} />
            Projects
          </button>
          <button
            onClick={() => setActiveTab('selected')}
            className={`flex items-center gap-2 px-4 py-2 rounded ${
              activeTab === 'selected' ? 'bg-green-400 text-teal-800' : 'bg-white text-teal-800'
            }`}
          >
            <CheckCircle size={16} />
            Selected Projects
          </button>
          <button
            onClick={() => setActiveTab('marketing')}
            className={`flex items-center gap-2 px-4 py-2 rounded ${
              activeTab === 'marketing' ? 'bg-green-400 text-teal-800' : 'bg-white text-teal-800'
            }`}
          >
            <TrendingUp size={16} />
            Marketing Arena
          </button>
          <button
            onClick={() => setActiveTab('subscription')}
            className={`flex items-center gap-2 px-4 py-2 rounded ${
              activeTab === 'subscription' ? 'bg-green-400 text-teal-800' : 'bg-white text-teal-800'
            }`}
          >
            <CreditCard size={16} />
            Membership
          </button>
        </div>

        <div className="bg-white rounded-lg p-6">
          {activeTab === 'projects' && (
            <div>
              <h2 className="text-xl font-semibold text-teal-800 mb-4">Available Projects</h2>
              <p className="text-gray-600">No projects available at the moment.</p>
            </div>
          )}

          {activeTab === 'selected' && (
            <div>
              <h2 className="text-xl font-semibold text-teal-800 mb-4">Your Selected Projects</h2>
              <p className="text-gray-600">You haven't selected any projects yet.</p>
            </div>
          )}

          {activeTab === 'marketing' && (
            <div>
              <h2 className="text-xl font-semibold text-teal-800 mb-4">Marketing Arena</h2>
              <p className="text-gray-600">Promote your projects and showcase your work.</p>
            </div>
          )}

          {activeTab === 'subscription' && (
            <div>
              <h2 className="text-xl font-semibold text-teal-800 mb-4">Membership Subscription</h2>
              <div className="bg-green-50 p-4 rounded border border-green-200">
                <p className="text-green-800 font-semibold">Active Member</p>
                <p className="text-green-600">Category: {user.category}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}