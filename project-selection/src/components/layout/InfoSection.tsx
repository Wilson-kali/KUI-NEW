import { TECH_CATEGORIES } from '../../constants/categories'

export default function InfoSection() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-teal-800 mb-4">Our Tech Categories</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Join one of our specialized teams and develop expertise in cutting-edge technologies
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
          {TECH_CATEGORIES.map((category) => (
            <div key={category.id} className="bg-teal-50 p-6 rounded-lg text-center hover:bg-teal-100 transition-colors">
              <h3 className="font-semibold text-teal-800">{category.name}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}