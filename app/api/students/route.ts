// Fake data istället för databas
let students = [
  {
    id: 1,
    name: "Alice",
    program: "Frontend"
  },
  {
    id: 2,
    name: "Bob",
    program: "Backend"
  },
  {
    id: 3,
    name: "Charlie",
    program: "UX"
  }
]

// Returnera alla studenter
export async function GET() {
  return Response.json(students)
}

export async function POST(req: Request) {
  const body = await req.json()
  
  const newStudent = {
    id: Math.max(...students.map(s => s.id), 0) + 1,
    name: body.name,
    program: body.program
  }
  
  students.push(newStudent)
  return Response.json(newStudent, { status: 201 })
}
