import React from 'react'
import posts from '../data/posts.json'

export default function Blog() {
  return (
    <section className="py-12">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900">Blog</h1>
        <p className="mt-2 text-slate-600">Insights on IT strategy, security, and cloud.</p>
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {posts.map((p)=> (
            <article key={p.slug} className="card hover:shadow-lg transition">
              <h3 className="text-xl font-bold text-slate-900">{p.title}</h3>
              <p className="mt-2 text-sm text-muted">{p.date}</p>
              <p className="mt-3 text-slate-700">{p.excerpt}</p>
              <a className="mt-4 inline-block text-accent font-semibold" href="#">Read more →</a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
