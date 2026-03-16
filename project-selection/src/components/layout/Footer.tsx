export default function Footer() {
  return (
    <footer className="bg-teal-900 text-white py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-semibold text-orange-400 mb-4">KUI Tech Team</h3>
            <p className="text-gray-300">Kibabii University Informatics Technology Development Team</p>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold text-green-400 mb-4">Categories</h3>
            <ul className="space-y-2 text-gray-300">
              <li>Android Development</li>
              <li>Cloud Computing</li>
              <li>UI/UX Design</li>
              <li>ML/AI</li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold text-green-400 mb-4">Contact</h3>
            <p className="text-gray-300">Kibabii University</p>
            <p className="text-gray-300">Bungoma, Kenya</p>
          </div>
        </div>
        
        <div className="border-t border-teal-700 mt-8 pt-4 text-center text-gray-400">
          <p>&copy; 2024 KUI Tech Team. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}