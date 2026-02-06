'use client'

const platforms = [
  {
    name: 'Flipkart',
    color: 'from-blue-500 to-blue-600',
    textColor: 'text-blue-600',
    bgColor: 'bg-blue-50',
    letter: 'F',
  },
  {
    name: 'Amazon India',
    color: 'from-orange-400 to-orange-500',
    textColor: 'text-orange-500',
    bgColor: 'bg-orange-50',
    letter: 'A',
  },
  {
    name: 'Meesho',
    color: 'from-pink-500 to-pink-600',
    textColor: 'text-pink-600',
    bgColor: 'bg-pink-50',
    letter: 'M',
  },
  {
    name: 'Myntra',
    color: 'from-red-500 to-red-600',
    textColor: 'text-red-500',
    bgColor: 'bg-red-50',
    letter: 'M',
  },
  {
    name: 'Ajio',
    color: 'from-yellow-500 to-yellow-600',
    textColor: 'text-yellow-600',
    bgColor: 'bg-yellow-50',
    letter: 'A',
  },
  {
    name: 'Tata CLiQ',
    color: 'from-purple-500 to-purple-600',
    textColor: 'text-purple-600',
    bgColor: 'bg-purple-50',
    letter: 'T',
  },
]

export default function Platforms() {
  return (
    <section id="platforms" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            We Search Across India's Top Platforms
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            DesiDupe compares prices from all major Indian e-commerce sites to find you the best deals
          </p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {platforms.map((platform, index) => (
            <div
              key={index}
              className="group relative bg-white rounded-2xl p-6 border border-gray-100 hover:border-gray-200 hover:shadow-lg transition-all duration-300 text-center"
            >
              {/* Logo placeholder */}
              <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br ${platform.color} text-white font-bold text-2xl mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                {platform.letter}
              </div>
              <h3 className="font-semibold text-gray-900">
                {platform.name}
              </h3>
            </div>
          ))}
        </div>
        
        {/* Additional platforms note */}
        <div className="text-center mt-12">
          <p className="text-gray-500 text-sm">
            + Many more platforms coming soon. We're constantly expanding our coverage.
          </p>
        </div>
      </div>
    </section>
  )
}
