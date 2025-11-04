
import React, { useState } from 'react'

export default function SearchBar({ onFilter }: { onFilter: (term: string) => void }) {
  const [term, setTerm] = useState('')
  return (
    <input
      value={term}
      onChange={e => { setTerm(e.target.value); onFilter(e.target.value) }}
      placeholder="Search by name..."
      className="border rounded px-3 py-2 w-full mb-4"
    />
  )
}
