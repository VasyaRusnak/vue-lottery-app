
import React from 'react'

type Props = React.InputHTMLAttributes<HTMLInputElement> & {
  label: string
  error?: string
}

export default function Input({ label, error, className = '', ...props }: Props) {
  return (
    <label className="block mb-3">
      <span className="block text-sm text-gray-600 mb-1">{label}</span>
      <input
        {...props}
        className={`w-full border rounded px-3 py-2 outline-none ${error ? 'border-red-400 focus:ring-1 focus:ring-red-400' : 'border-gray-300 focus:ring-1 focus:ring-sky-400'} ${className}`}
      />
      {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
    </label>
  )
}
