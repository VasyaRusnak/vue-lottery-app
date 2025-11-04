
import React, { useEffect } from 'react'

export default function Modal({ title, onClose, children }: { title: string; onClose: () => void; children: React.ReactNode }) {
  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', esc)
    return () => window.removeEventListener('keydown', esc)
  }, [onClose])

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
      <div className="relative bg-white p-6 rounded w-[420px] shadow-lg">
        <h3 className="text-lg font-semibold mb-4">{title}</h3>
        {children}
        <button onClick={onClose} className="absolute top-2 right-3 text-gray-400 hover:text-black">✕</button>
      </div>
    </div>
  )
}
