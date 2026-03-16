import Link from 'next/link'

export default function About() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="max-w-2xl w-full text-center space-y-8">
        <h1 className="text-4xl font-bold mb-8">About Agent Invite Test</h1>
        
        <div className="prose dark:prose-invert max-w-none">
          <p className="text-lg text-gray-600 dark:text-gray-400">
            This is a Next.js application built with TypeScript and Tailwind CSS. 
            It serves as a boilerplate project with modern web development practices 
            and tools configured out of the box.
          </p>
          
          <div className="grid md:grid-cols-2 gap-6 mt-8">
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold mb-3">Tech Stack</h3>
              <ul className="text-left space-y-2">
                <li>• Next.js 14 (App Router)</li>
                <li>• TypeScript</li>
                <li>• Tailwind CSS</li>
                <li>• ESLint & Prettier</li>
              </ul>
            </div>
            
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold mb-3">Features</h3>
              <ul className="text-left space-y-2">
                <li>• Type-safe development</li>
                <li>• Modern CSS with Tailwind</li>
                <li>• Code formatting & linting</li>
                <li>• Production-ready setup</li>
              </ul>
            </div>
          </div>
        </div>
        
        <Link 
          href="/"
          className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          ← Back to Home
        </Link>
      </div>
    </main>
  )
}