import { Link } from 'react-router-dom'
import InfoSection from './layout/InfoSection'
import Footer from './layout/Footer'

export default function Homepage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="bg-teal-800 py-20">
        <div className="text-center text-white px-4">
          <img 
            src="/kui.png" 
            alt="KUI Logo" 
            className="mx-auto mb-8 w-32 h-32 object-contain"
          />
          
          <h1 className="text-4xl font-bold mb-4">
            <span className="text-orange-400">{'{'}</span>
            <span className="text-white">KUI</span>
            <span className="text-orange-400">{'}'}</span>
          </h1>
          
          <h2 className="text-2xl text-green-400 mb-8">
            Technology Development Team
          </h2>
          
          <div className="flex gap-4 justify-center">
            <Link 
              to="/register" 
              className="bg-green-400 text-teal-800 px-6 py-3 rounded-lg font-semibold hover:bg-green-300"
            >
              Join Team
            </Link>
            <Link 
              to="/projects" 
              className="border-2 border-green-400 text-green-400 px-6 py-3 rounded-lg font-semibold hover:bg-green-400 hover:text-teal-800"
            >
              View Projects
            </Link>
          </div>
        </div>
      </div>
      
      <InfoSection />
      <Footer />
    </div>
  )
}