import Link from "next/link"

interface Student {
  id: number
  name: string
  program: string
}

interface Props {
  params: Promise<{
    id: string
  }>
}

// Detalj-sida för en specifik student
export default async function StudentDetail({ params }: Props) {
  const { id } = await params
  // Hämta alla studenter och hitta den med rätt ID
  const res = await fetch("http://localhost:3000/api/students")
  const students: Student[] = await res.json()

  const student = students.find((s) => s.id === parseInt(id))

  // Om studenten inte finns
  if (!student) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Link href="/students" className="text-blue-600 hover:underline">
          ← Tillbaka
        </Link>
        <div className="mt-8 p-6 bg-red-50 rounded-lg border border-red-200">
          <p className="text-red-600 font-semibold">Studenten hittades inte</p>
        </div>
      </div>
    )
  }

  // Visa studentens detaljer
  return (
    <div className="p-8">
      <Link href="/students" className="text-blue-600 underline mb-4 inline-block">
        Tillbaka
      </Link>

      <div className="bg-white p-6 rounded border border-gray-300 max-w-sm">
        <h1 className="text-2xl font-bold mb-4">{student.name}</h1>
        <p className="mb-2"><strong>Program:</strong> {student.program}</p>
        <p><strong>ID:</strong> {student.id}</p>
      </div>
    </div>
  )
}
