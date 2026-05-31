import Link from "next/link"

interface Student {
  id: number
  name: string
  program: string
}

// Sida som visar alla studenter
export default async function StudentsPage() {
  // Hämta data från API:n
  const res = await fetch("http://localhost:3000/api/students")
  
  if (!res.ok) {
    throw new Error("Misslyckades att hämta studenter")
  }

  const students: Student[] = await res.json()

  return (
    <div className="p-8">
      {/* Länk till student-listan */}
      <Link href="/" className="text-blue-600 underline mb-4 inline-block">
        Hem
      </Link>

      <h1 className="text-2xl font-bold mb-6">Studenter</h1>

      {/* Knapp för att skapa ny student */}
      <Link 
        href="/students/create"
        className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 inline-block mb-6"
      >
        Ny student
      </Link>

      <div className="space-y-4">
        {/* Loopa genom och visa alla studenter */}
        {students.map((student) => (
          <Link
            key={student.id}
            href={`/students/${student.id}`}
            className="block p-4 bg-gray-100 rounded border border-gray-300 hover:bg-gray-200"
          >
            <h2 className="font-bold text-lg">{student.name}</h2>
            <p className="text-gray-700">{student.program}</p>
          </Link>
        ))}
      </div>
    </div>
  )
}
