import { Link } from 'react-router-dom'
import { Code, Users, FolderOpen } from 'lucide-react'

export default function Navbar() {
  return (
    <nav className="bg-teal-800 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center gap-2 text-xl font-bold text-orange-400">
            HOME
          </Link>
          
          <div className="flex gap-6">
            <Link to="/register" className="flex items-center gap-2 hover:text-green-400">
              <Users size={18} />
              Join Team
            </Link>
            <Link to="/login" className="flex items-center gap-2 hover:text-green-400">
              Login
            </Link>
            <Link to="/projects" className="flex items-center gap-2 hover:text-green-400">
              <FolderOpen size={18} />
              Projects
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}