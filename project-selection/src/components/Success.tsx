import { CheckCircle } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Success() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="bg-white p-8 rounded-lg shadow-md text-center max-w-md">
        <CheckCircle className="mx-auto text-green-600 mb-4" size={64} />
        <h1 className="text-2xl font-bold text-green-800 mb-4">Registration Successful!</h1>
        <p className="text-gray-600 mb-6">
          A confirmation email has been sent to your email address. Please check your inbox and click the confirmation link to complete your registration.
        </p>
        <Link 
          to="/projects" 
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 inline-block"
        >
          Go to Project Selection
        </Link>
      </div>
    </div>
  )
}