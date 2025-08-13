import React from 'react'

const cases = [
  { company: 'FinTech Co.', outcome: 'ISO 27001 audit readiness', impact: 'Reduced audit time by 40%', summary: 'Implemented MFA, logging, and policy hardening across environments.' },
  { company: 'D2C Brand', outcome: 'Zero-downtime Azure migration', impact: 'Cut infra costs 22%', summary: 'Refactored workloads and introduced autoscaling & backups.' },
  { company: 'Manufacturing Group', outcome: 'Network modernization', impact: '25% productivity gain', summary: 'SD‑WAN rollout, Wi‑Fi redesign, and centralized monitoring.' },
]

export default function CaseStudies(){
  return (
    <section className="py-12">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900">Case Studies</h1>
        <p className="mt-2 text-slate-600">Real results from real clients.</p>
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {cases.map((c,i)=> (
            <article key={i} className="card">
              <h3 className="text-xl font-bold text-slate-900">{c.company}</h3>
              <p className="mt-1 text-sm text-muted">Outcome: {c.outcome}</p>
              <p className="mt-2 text-slate-700">{c.summary}</p>
              <p className="mt-3 font-semibold text-primary">Impact: {c.impact}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
