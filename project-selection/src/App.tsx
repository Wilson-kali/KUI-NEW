import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Homepage from './components/Homepage'
import Registration from './components/Registration'
import Login from './components/auth/Login'
import UserDashboard from './components/dashboard/UserDashboard'
import ProjectSelection from './components/ProjectSelection'
import AdminDashboard from './components/admin/AdminDashboard'
import Success from './components/Success'
import Error from './components/Error'
import './App.css'

function App() {
  return (
    <Router>
      <div className="min-h-screen">
        <Navbar />
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/register" element={<Registration />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<UserDashboard />} />
          <Route path="/projects" element={<ProjectSelection />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/success" element={<Success />} />
          <Route path="/error" element={<Error />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App
