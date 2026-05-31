"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"

// Formulär för att skapa ny student
export default function CreateStudent() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [formData, setFormData] = useState({
    name: "",
    program: ""
  })

  // Uppdatera state när man skriver i input
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  // Skicka formulär till API
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    try {
      const res = await fetch("/api/students", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      })

      if (res.ok) {
        // Gå tillbaka till student-listan efter att ha skapat
        router.push("/students")
      } else {
        setError("Något gick fel när studenten skapades")
      }
    } catch (err) {
      setError("Nätverksfel - försök igen")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="p-8">
      <Link href="/students" className="text-blue-600 underline mb-4 inline-block">
        Tillbaka
      </Link>

      <div className="bg-white p-6 rounded border border-gray-300 max-w-sm">
        <h1 className="text-2xl font-bold mb-4">Skapa student</h1>

        {/* Visa error om något gick fel */}
        {error && (
          <div className="mb-4 p-3 bg-red-100 border border-red-300 rounded text-red-700">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="name" className="block font-medium mb-1">
              Namn
            </label>
            <input
              id="name"
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded"
            />
          </div>

          <div>
            <label htmlFor="program" className="block font-medium mb-1">
              Program
            </label>
            <input
              id="program"
              type="text"
              name="program"
              value={formData.program}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded"
            />
          </div>

          {/* Skapa-knapp (disabled medan den laddar) */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600 disabled:bg-gray-400"
          >
            {loading ? "Skapar..." : "Skapa"}
          </button>
        </form>
      </div>
    </div>
  )
}
