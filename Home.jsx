import React from 'react'
import { motion } from 'framer-motion'
import { CheckCircle2, Shield, Cloud, Network, Headphones, Cpu, ArrowRight, ArrowUpRight, Star, Phone, Mail, MapPin } from 'lucide-react'

const Badge = ({children}) => <span className="badge">{children}</span>

const services = [
  { icon: <Headphones />, title: 'IT Support & Helpdesk', desc: 'Fast remote and onsite support. Ticketing, SLAs, device troubleshooting, and user onboarding.' },
  { icon: <Shield />, title: 'Cybersecurity & Compliance', desc: 'Endpoint security, firewalls, vulnerability scans, backups, MFA, and policy hardening.' },
  { icon: <Cloud />, title: 'Cloud Services & Migration', desc: 'Azure, AWS, Google Cloud setup and migration. Cost optimization and governance.' },
  { icon: <Network />, title: 'Network Design & Management', desc: 'LAN/WAN, SD‑WAN, Wi‑Fi design, monitoring, and high-availability architectures.' },
  { icon: <Cpu />, title: 'Managed IT Services', desc: '24/7 monitoring, patching, asset management, observability dashboards, and reports.' },
  { icon: <ArrowUpRight />, title: 'IT Consulting & Strategy', desc: 'Roadmaps, audits, budgeting, and digital transformation aligned to business goals.' },
]

export default function Home() {
  return (
    <div id="home">
      <section className="relative overflow-hidden bg-bgsoft">
        <div className="absolute inset-0 -z-10" style={{background: `radial-gradient(800px 400px at 15% -10%, rgba(0,65,217,0.13), transparent 60%), radial-gradient(800px 400px at 85% 0%, rgba(0,31,124,0.13), transparent 60%)`}} />
        <div className="mx-auto max-w-7xl px-4 md:px-8 pt-12 md:pt-16 pb-16">
          <Badge>Enterprise-grade IT. Startup-speed execution.</Badge>
          <motion.h1 initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:0.6}} className="mt-4 text-4xl md:text-6xl font-extrabold tracking-tight text-slate-900">
            Smart IT Solutions for <span className="text-primary">Modern Businesses</span>
          </motion.h1>
          <motion.p initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:0.1,duration:0.6}} className="mt-5 max-w-2xl text-slate-600">
            Managed IT, Cloud, Cybersecurity, Helpdesk, and Network Engineering—crafted for reliability, speed, and scale.
          </motion.p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a href="#contact" className="btn-primary">Talk to an Expert</a>
            <a href="#services" className="btn-ghost">Explore Services</a>
          </div>
          <ul className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-slate-600">
            {[
              { text: '24/7 Monitoring' },
              { text: 'Cloud-first' },
              { text: 'Secure Networks' },
              { text: 'Responsive Support' },
            ].map((f, i) => (
              <li key={i} className="flex items-center gap-2">
                <CheckCircle2 size={16} className="shrink-0 text-accent" /> {f.text}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="services" className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div className="flex items-end justify-between flex-wrap gap-4">
            <div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">Services</h2>
              <p className="mt-2 text-slate-600 max-w-2xl">Everything your team needs to stay secure, productive, and future-ready.</p>
            </div>
            <Badge>Tailored to SMEs • Startups • Enterprise</Badge>
          </div>
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s,i)=> (
              <motion.div key={i} initial={{opacity:0,y:12}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*0.05}} className="card hover:shadow-lg transition relative overflow-hidden">
                <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full" style={{background:'rgba(0,65,217,0.06)'}} />
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-xl bg-[rgba(0,31,124,0.06)] text-primary">{s.icon}</div>
                  <h3 className="text-lg font-bold text-slate-900">{s.title}</h3>
                </div>
                <p className="mt-3 text-slate-600">{s.desc}</p>
                <button className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-accent">
                  Learn more <ArrowRight size={14} />
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="industries" className="py-20 bg-bgsoft">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">Industries We Serve</h2>
          <p className="mt-2 text-slate-600 max-w-2xl">We understand domain nuances and compliance across sectors.</p>
          <div className="mt-8 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 text-sm">
            {['Healthcare','Education','Finance','Retail','Manufacturing','Startups'].map((item,i)=> (
              <div key={i} className="rounded-xl border border-slate-200 bg-white py-4 px-4 text-center shadow-sm">{item}</div>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 md:px-8 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <Badge>About ANSHATA</Badge>
            <h2 className="mt-3 text-3xl md:text-4xl font-extrabold text-slate-900">Reliable partners, measurable impact.</h2>
            <p className="mt-3 text-slate-600">We combine seasoned engineering with a customer-first mindset. Our mission is to make technology effortless for your team, enabling focus on growth while we handle uptime, security, and scale.</p>
            <ul className="mt-4 space-y-2 text-slate-700">
              {['Proactive monitoring & rapid response','Security best practices by default','Transparent reporting & SLAs'].map((t,i)=>(
                <li key={i} className="flex items-center gap-2"><CheckCircle2 size={16} className="text-accent" /> {t}</li>
              ))}
            </ul>
          </div>
          <div className="card">
            <div className="grid grid-cols-2 gap-4 text-center">
              {['99.9% Uptime','24/7 Support','NPS 9.2/10','50+ Clients'].map((stat,i)=>(
                <div key={i} className="rounded-xl py-6 border border-slate-200 bg-[rgba(0,31,124,0.04)]">
                  <span className="text-xl font-bold text-primary">{stat}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="testimonials" className="py-20 bg-bgsoft">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">What Clients Say</h2>
          <p className="mt-2 text-slate-600">We deliver outcomes, not buzzwords.</p>
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { name:'Rohit S.', role:'CTO, FinTech', text:'Rock-solid uptime and superb response times. Our audits have never been smoother.'},
              { name:'Aisha K.', role:'Founder, D2C Brand', text:'They migrated us to Azure with zero downtime. Clear communication and great planning.'},
              { name:'Vikram P.', role:'COO, Manufacturing', text:'Network overhaul boosted productivity across plants. Strong execution.'},
            ].map((t,i)=>(
              <motion.blockquote key={i} initial={{opacity:0,y:12}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*0.05}} className="card">
                <div className="flex items-center gap-2 text-yellow-500">
                  <Star size={16}/><Star size={16}/><Star size={16}/><Star size={16}/><Star size={16}/>
                </div>
                <p className="mt-3 text-slate-700">“{t.text}”</p>
                <footer className="mt-4 text-sm text-slate-500">— {t.name}, {t.role}</footer>
              </motion.blockquote>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 md:px-8 grid md:grid-cols-2 gap-10 items-start">
          <div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">Let’s talk</h2>
            <p className="mt-2 text-slate-600">Tell us about your IT goals. We’ll respond within one business day.</p>
            <div className="mt-6 space-y-3 text-slate-700">
              <p className="flex items-center gap-2"><Phone size={18} className="text-primary" /> +91-XXXXXXXXXX</p>
              <p className="flex items-center gap-2"><Mail size={18} className="text-primary" /> info@anshataitsolutions.com</p>
              <p className="flex items-center gap-2"><MapPin size={18} className="text-primary" /> Your Office Address</p>
            </div>
          </div>
          <form className="card">
            <div className="grid grid-cols-1 gap-4">
              <label className="block">
                <span className="text-sm text-slate-600">Full Name</span>
                <input type="text" className="mt-1 w-full rounded-xl border border-slate-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="John Doe" />
              </label>
              <label className="block">
                <span className="text-sm text-slate-600">Email</span>
                <input type="email" className="mt-1 w-full rounded-xl border border-slate-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="you@company.com" />
              </label>
              <label className="block">
                <span className="text-sm text-slate-600">Message</span>
                <textarea rows="5" className="mt-1 w-full rounded-xl border border-slate-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="How can we help?" />
              </label>
              <button type="submit" className="btn-primary">Send Message</button>
            </div>
            <p className="mt-3 text-xs text-slate-500">By submitting, you agree to our terms and privacy policy.</p>
          </form>
        </div>
      </section>
    </div>
  )
}
