import { XCircle } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Error() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="bg-white p-8 rounded-lg shadow-md text-center max-w-md">
        <XCircle className="mx-auto text-red-600 mb-4" size={64} />
        <h1 className="text-2xl font-bold text-red-800 mb-4">Registration Failed</h1>
        <p className="text-gray-600 mb-6">
          There was an error processing your registration. Please try again or contact support if the problem persists.
        </p>
        <Link 
          to="/" 
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 inline-block"
        >
          Try Again
        </Link>
      </div>
    </div>
  )
}