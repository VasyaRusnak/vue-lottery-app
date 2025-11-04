
import React from 'react'
import { Winner } from '../types'

export default function WinnerBadge({ w, onRemove }: { w: Winner; onRemove: (id: string) => void }) {
  return (
    <span className="px-2 py-1 rounded bg-sky-100 text-sky-700 text-sm inline-flex items-center gap-2">
      {w.name}
      <button className="text-sky-700/80 hover:text-red-600" onClick={() => onRemove(w.id)} aria-label={`Remove ${w.name}`}>×</button>
    </span>
  )
}
