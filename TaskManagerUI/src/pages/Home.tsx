import { Link } from 'react-router-dom'

function Home() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Welcome to TaskManager
        </h1>
        <p className="text-lg text-gray-600 mb-8">
          A modern task management application built with React, TypeScript, and Tailwind CSS.
        </p>
        <div className="flex gap-4">
          <Link
            to="/about"
            className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
          >
            Learn More
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Home

