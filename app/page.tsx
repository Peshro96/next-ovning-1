import Link from "next/link"

// Startsidan
export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded border-2 border-gray-300 text-center">
        <h1 className="text-3xl font-bold mb-4">Student Portal</h1>
        <p className="text-gray-700 mb-6">Se och hantera studenter</p>
        
        <Link 
          href="/students" 
          className="bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-600 inline-block"
        >
          Visa studenter
        </Link>
      </div>
    </div>
  )
}
