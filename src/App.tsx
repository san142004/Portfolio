import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { projects, services } from './projects'

type Project = (typeof projects)[number]
// Public destinations listed on Sanchit's previous portfolio.
const publicEmail = import.meta.env.VITE_CONTACT_EMAIL ?? 'sanchitpawar53@gmail.com'
const email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(publicEmail) ? publicEmail : ''
const phone = /^\d{8,15}$/.test(import.meta.env.VITE_WHATSAPP_NUMBER ?? '') ? import.meta.env.VITE_WHATSAPP_NUMBER : ''
const links = [
  ['Email', email ? `mailto:${email}` : ''],
  ['WhatsApp', phone ? `https://wa.me/${phone}` : ''],
  [import.meta.env.VITE_LINKEDIN_URL ? 'LinkedIn' : 'LinkedIn (unverified)', import.meta.env.VITE_LINKEDIN_URL ?? 'https://www.linkedin.com/in/sanchit-pawar-649b53305/'],
  ['GitHub', import.meta.env.VITE_GITHUB_URL ?? 'https://github.com/san142004'],
  ['Résumé', import.meta.env.VITE_RESUME_URL],
]

function Header({ home }: { home: boolean }) {
  const anchor = home ? '' : '/'
  return <header className="header shell">
    <a className="brand" href="/"><span className="monogram" aria-hidden="true">SP<span>.</span></span><span>Sanchit<br/>Pawar</span></a>
    <nav aria-label="Primary navigation">
      <a href={anchor + '#work'}>Work</a><a href={anchor + '#services'}>Services</a><a href={anchor + '#about'}>About</a>
    </nav>
    <a className="button header-cta" href={anchor + '#contact'}>Let’s talk</a>
  </header>
}

function Sculpture() {
  const host = useRef<HTMLDivElement>(null)
  const [enabled, setEnabled] = useState(true)
  useEffect(() => {
    const node = host.current
    if (!node || !enabled) return
    let cancelled = false
    let dispose: (() => void) | undefined
    const start = () => {
      import('./scene').then(({ mountScene }) => {
        if (!cancelled) dispose = mountScene(node)
      }).catch(() => { /* The poster stays visible if rendering is unavailable. */ })
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      start()
    }, { rootMargin: '96px' })
    observer.observe(node)
    return () => {
      cancelled = true
      observer.disconnect()
      dispose?.()
    }
  }, [enabled])
  return <div className="sculpture">
    <div className="scene" ref={host} aria-hidden="true"><div className="poster"/></div>
    <div className="scope" aria-hidden="true"><i/><i/><i/><i/></div>
    <span className="scene-caption mono">Procedural study / Three.js</span>
    <button className="scene-toggle mono" type="button" aria-pressed={!enabled} onClick={() => setEnabled(!enabled)}>{enabled ? 'Still view' : 'Enable 3D'}</button>
  </div>
}

function Hero() {
  return <section className="hero shell" aria-labelledby="hero-title">
    <div className="hero-main">
      <div className="hero-copy">
        <p className="eyebrow mono"><span/> Independent frontend developer</p>
        <h1 id="hero-title">Sanchit<br/>Pawar<span>.</span></h1>
        <p className="lead">I build websites, web apps, and interactive 3D experiences.</p>
        <div className="actions"><a href="#work" className="button solid">Explore my work</a><a href="#contact" className="text-link">Start a project</a></div>
      </div>
      <Sculpture/>
    </div>
    <div className="hero-foot mono"><span>Thane, Maharashtra, India</span><span>React / Next.js / Three.js</span></div>
  </section>
}

function ProjectVisual({ project }: { project: Project }) {
  if (project.id === 'royal-regency-suites') return <figure className="project-visual marina">
    <img src="/marina-illustration.jpg" width="1280" height="720" loading="lazy" alt="Illustrated suite overlooking a marina at dusk"/>
    <div className="viewfinder" aria-hidden="true">360°</div>
    <figcaption>AI-generated room illustration</figcaption>
  </figure>
  if (project.id === 'foodiedelight') return <figure className="project-visual foodiedelight">
    <img src="/foodiedelight-screenshot.jpg" width="1280" height="657" loading="lazy" alt="FoodieDelight home page showing the order button and popular menu categories"/>
    <figcaption>Original project screenshot</figcaption>
  </figure>
  const steps = project.id === 'real-estate-crm' ? ['Lead', 'Site visit', 'Booking', 'Agreement']
    : ['Catalog', 'Filters', 'Course details']
  return <figure className={`project-visual diagram ${project.id}`}>
    <ol aria-label="Illustrated project workflow">{steps.map(step => <li key={step}>{step}</li>)}</ol>
    <figcaption>Workflow illustration</figcaption>
  </figure>
}

function Work() {
  return <section className="shell section" id="work">
    <div className="section-heading"><p className="eyebrow mono">Portfolio / 04 projects</p><h2>Selected work<span>.</span></h2></div>
    <article className="featured">
      <ProjectVisual project={projects[0]}/>
      <div className="featured-copy"><p className="mono category">{projects[0].category}</p><h3>{projects[0].title}</h3><p>{projects[0].summary}</p><a className="button" href={`/work/${projects[0].id}/`}>Read case study</a></div>
    </article>
    <div className="work-list">{projects.slice(1).map(project => <article key={project.id}>
      <a href={`/work/${project.id}/`}><span className="mono category">{project.category}</span><h3>{project.title}</h3><p>{project.summary}</p><span className="case-link">Read case study</span></a>
    </article>)}</div>
  </section>
}

function Services() {
  return <section className="shell section split" id="services">
    <div className="section-heading"><p className="eyebrow mono">Freelance services</p><h2>What I build<span>.</span></h2></div>
    <div className="service-list">{services.map(service => <div key={service.title}><h3>{service.title}</h3><p>{service.description}</p></div>)}</div>
  </section>
}

function About() {
  return <section className="shell section split" id="about">
    <div className="section-heading"><p className="eyebrow mono">About</p><h2>Behind the work<span>.</span></h2></div>
    <div className="about-copy">
      <p className="lead">I’m Sanchit, a freelance frontend developer based in Thane, Maharashtra. I work with React, Next.js, and Three.js across business websites, data-heavy interfaces, and interactive experiences.</p>
      <dl className="credentials">
        <div><dt>BrightWave Software</dt><dd>Frontend Developer Intern · July–September 2026</dd></div>
        <div><dt>Mumbai University</dt><dd>B.Sc. Information Technology · 2025</dd></div>
        <div><dt>NetTech India</dt><dd>Full Stack Python certification</dd></div>
      </dl>
      <p>I worked on dashboards, CRM interfaces, reusable components, responsive layouts, REST API integrations, and client-facing websites during my internship.</p>
      <p className="toolkit mono">TypeScript · JavaScript · HTML5 · CSS3 · Tailwind CSS · Bootstrap · Git · GitHub · Docker · Postman · Python</p>
    </div>
  </section>
}

function Contact() {
  const [ready, setReady] = useState(false)
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState('')
  const draftField = useRef<HTMLTextAreaElement>(null)
  useEffect(() => setReady(true), [])
  useEffect(() => {
    if (message) draftField.current?.focus()
  }, [message])
  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const name = String(data.get('name') ?? '').trim()
    const details = String(data.get('details') ?? '').trim()
    if (!name || !details) {
      setStatus('Enter your name and a description of your project.')
      return
    }
    const draft = `Name: ${name}\nEmail: ${data.get('email')}\nProject: ${data.get('project')}\n\n${details}`
    setMessage(draft)
    setStatus('')
  }
  async function copyDraft() {
    try {
      await navigator.clipboard.writeText(message)
      setStatus('Draft copied.')
    } catch {
      setStatus('Select and copy the draft from the text box.')
    }
  }
  return <section className="contact section" id="contact"><div className="shell split">
    <div className="section-heading"><p className="eyebrow mono">Project enquiries</p><h2>Let’s build<br/>something<span>.</span></h2><p>Tell me what you’re building, who it’s for, and when you’d like to launch.</p>
      <ul className="contact-links">{links.map(([title, href]) => <li key={title}>{href ? <a href={href} download={title === 'Résumé' || undefined}>{title}</a> : <span>{title} unavailable</span>}</li>)}</ul>
    </div>
    <form onSubmit={prepare} onChange={() => { if (message) { setMessage(''); setStatus('') } }}>
      <fieldset disabled={!ready}>
      <div className="fields"><label>Your name<input name="name" autoComplete="name" required maxLength={100}/></label><label>Email<input name="email" autoComplete="email" type="email" required maxLength={150}/></label></div>
      <label>Project type<select name="project" required defaultValue=""><option value="" disabled>Select a service</option>{services.map(service => <option key={service.title}>{service.title}</option>)}<option>Something else</option></select></label>
      <label>Project details<textarea name="details" rows={4} required maxLength={3000}/></label>
      <p className="form-note">{email || phone ? 'Prepare your draft, then choose how to send it.' : 'Contact details are unavailable. You can prepare and copy a draft here.'}</p>
      <button className="button solid" type="submit">Prepare enquiry</button>
      {message && <div className="draft"><label>Enquiry draft<textarea rows={5} readOnly value={message} ref={draftField}/></label><div className="actions">
        <button className="button" type="button" onClick={copyDraft}>Copy draft</button>
        {email && <a className="button" href={`mailto:${email}?subject=Portfolio%20project%20enquiry&body=${encodeURIComponent(message)}`}>Open email</a>}
        {phone && <a className="button" href={`https://wa.me/${phone}?text=${encodeURIComponent(message)}`}>Open WhatsApp</a>}
      </div></div>}
      <p role="status">{status}</p>
      </fieldset>
      <noscript><p>Enable JavaScript to prepare an enquiry draft.</p></noscript>
    </form>
  </div></section>
}

function CaseStudy({ project }: { project: Project }) {
  const next = projects[(projects.indexOf(project) + 1) % projects.length]
  return <article className="shell case-study">
    <a className="text-link" href="/#work">All work</a>
    <p className="eyebrow mono">{project.category}</p>
    <h1>{project.title}<span>.</span></h1>
    <p className="lead">{project.summary}</p>
    <ProjectVisual project={project}/>
    <div className="case-details">
      <aside><h2 className="mono">Project scope</h2><ul>{project.features.map(feature => <li key={feature}>{feature}</li>)}</ul><p className="mono toolkit">{project.stack.join(' / ')}</p>
        {project.id === 'foodiedelight' && <div className="actions"><a className="button" href="https://delicate-cascaron-68c60c.netlify.app/">Visit live demo</a></div>}
      </aside>
      <div><h2>Context</h2><p>{project.context}</p><h2>Challenge</h2><p>{project.challenge}</p><h2>Implementation</h2><p>{project.approach}</p></div>
    </div>
    <a className="next-project" href={`/work/${next.id}/`}><span className="mono">Next case study</span><strong>{next.title}</strong></a>
  </article>
}

export function getPage(path: string) {
  return projects.find(project => `/work/${project.id}` === path.replace(/\/$/, ''))
}

export function App({ path }: { path: string }) {
  const project = getPage(path)
  const home = path === '/'
  return <>
    <a href="#main" className="skip">Skip to content</a>
    <Header home={home}/>
    <main id="main" tabIndex={-1}>{home ? <><Hero/><Work/><Services/><About/><Contact/></> : project ? <CaseStudy project={project}/> : <section className="shell section"><h1>Page unavailable</h1><a className="button" href="/">Back to portfolio</a></section>}</main>
    <footer className="shell footer mono"><span>© 2026 Sanchit Pawar</span><a href={home ? '#top' : '/#contact'}>{home ? 'Back to top' : 'Start a project'}</a></footer>
  </>
}
