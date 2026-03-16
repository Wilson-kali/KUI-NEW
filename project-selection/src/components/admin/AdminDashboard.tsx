import { useState } from 'react'
import { Calendar, Users, Settings } from 'lucide-react'

export default function AdminDashboard() {
  const [selectionPeriod, setSelectionPeriod] = useState({
    startDate: '',
    endDate: '',
    isActive: false
  })

  const handleStartPeriod = () => {
    setSelectionPeriod({ ...selectionPeriod, isActive: true })
  }

  const handleEndPeriod = () => {
    setSelectionPeriod({ ...selectionPeriod, isActive: false })
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <header className="bg-white p-6 rounded-lg shadow-md mb-8">
        <h1 className="text-3xl font-bold text-gray-800">KUI Admin Dashboard</h1>
        <p className="text-gray-600">Manage project selection periods and team registrations</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="flex items-center gap-3 mb-4">
            <Calendar className="text-blue-600" size={24} />
            <h2 className="text-xl font-semibold">Selection Period</h2>
          </div>
          <div className="space-y-4">
            <input
              type="datetime-local"
              value={selectionPeriod.startDate}
              onChange={(e) => setSelectionPeriod({...selectionPeriod, startDate: e.target.value})}
              className="w-full p-2 border rounded"
              placeholder="Start Date"
            />
            <input
              type="datetime-local"
              value={selectionPeriod.endDate}
              onChange={(e) => setSelectionPeriod({...selectionPeriod, endDate: e.target.value})}
              className="w-full p-2 border rounded"
              placeholder="End Date"
            />
            <div className="flex gap-2">
              <button
                onClick={handleStartPeriod}
                className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
              >
                Start Period
              </button>
              <button
                onClick={handleEndPeriod}
                className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
              >
                End Period
              </button>
            </div>
            <div className={`p-2 rounded text-center ${selectionPeriod.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
              Status: {selectionPeriod.isActive ? 'Active' : 'Inactive'}
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="flex items-center gap-3 mb-4">
            <Users className="text-green-600" size={24} />
            <h2 className="text-xl font-semibold">Registrations</h2>
          </div>
          <div className="text-3xl font-bold text-green-600 mb-2">0</div>
          <p className="text-gray-600">Total registered users</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="flex items-center gap-3 mb-4">
            <Settings className="text-purple-600" size={24} />
            <h2 className="text-xl font-semibold">Projects</h2>
          </div>
          <div className="text-3xl font-bold text-purple-600 mb-2">0</div>
          <p className="text-gray-600">Project suggestions</p>
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-semibold mb-4">Recent Activity</h2>
        <div className="text-gray-500 text-center py-8">
          No recent activity
        </div>
      </div>
    </div>
  )
}