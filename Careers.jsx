import React from 'react'

const roles = [
  { title: 'IT Support Engineer (L2)', type: 'Full-time', location: 'Remote/India', desc: 'Troubleshoot endpoints, manage tickets, and ensure SLAs.' },
  { title: 'Network Engineer', type: 'Full-time', location: 'Mumbai/Bangalore', desc: 'Design and maintain LAN/WAN, Wi‑Fi, and firewalls.' },
  { title: 'Cloud Engineer (Azure/AWS)', type: 'Contract', location: 'Remote', desc: 'Migrate workloads, optimize costs, automate deployments.' },
]

export default function Careers(){
  return (
    <section className="py-12">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900">Careers</h1>
        <p className="mt-2 text-slate-600">Join a team that values craftsmanship, curiosity, and customer empathy.</p>
        <div className="mt-8 space-y-4">
          {roles.map((r,i)=> (
            <div key={i} className="card">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
                <div>
                  <h3 className="text-xl font-bold text-slate-900">{r.title}</h3>
                  <p className="text-sm text-muted">{r.type} • {r.location}</p>
                </div>
                <a href="#contact" className="btn-primary">Apply Now</a>
              </div>
              <p className="mt-3 text-slate-700">{r.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
