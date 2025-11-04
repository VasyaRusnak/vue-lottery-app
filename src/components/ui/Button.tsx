
import React from 'react'

export default function Button({ children, className = '', ...props }: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      {...props}
      className={`px-4 py-2 rounded text-white bg-sky-500 hover:bg-sky-600 disabled:opacity-50 ${className}`}
    >
      {children}
    </button>
  )
}
