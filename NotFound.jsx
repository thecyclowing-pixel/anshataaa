import React from 'react'
export default function NotFound(){
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-5xl font-extrabold text-primary">404</h1>
        <p className="mt-2 text-slate-600">Page not found.</p>
        <a href="/" className="btn-primary mt-6 inline-flex">Go Home</a>
      </div>
    </div>
  )
}
