import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { projects, type Project } from './projects'
import { ProjectVisual } from './visuals'

const icons = {
  arrow: 'M4 12h15m-6-6 6 6-6 6', external: 'M13 5h6v6m0-6-9 9m7-1v6H5V7h6',
  download: 'M12 3v12m-4-4 4 4 4-4M5 16v4h14v-4', menu: 'M4 6h16M4 12h16M4 18h16', close: 'm6 6 12 12M18 6 6 18',
  user: 'M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2m12-14a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z',
  pin: 'M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 0-6 0 3 3 0 0 0 6 0Z',
  grad: 'm2 9 10-5 10 5-10 5-10-5Zm4 2v6c4 3 8 3 12 0v-6m4-2v6',
  cloud: 'M7 18a5 5 0 1 1 1-9.9A6 6 0 0 1 19 10a4 4 0 0 1 0 8Z',
  layers: 'm12 3 9 5-9 5-9-5 9-5ZM3 12l9 5 9-5M3 16l9 5 9-5',
  code: 'm8 6-6 6 6 6m8-12 6 6-6 6m-2-15-4 18',
  cpu: 'M5 5h14v14H5zM9 9h6v6H9zM9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3',
  network: 'M12 3v5m-7 7 5-4m9 4-5-4m-9 8h14M10 8h4v4h-4zM3 15h4v4H3zM17 15h4v4h-4zM10 1h4v4h-4z',
  chart: 'M3 3v18h18M8 16v-4m5 4V7m5 9v-6',
  box: 'm12 3 9 5v8l-9 5-9-5V8l9-5Zm0 9 9-4m-9 4L3 8m9 4v9',
  leaf: 'M20 4C9 3 4 8 4 14a6 6 0 0 0 6 6c6 0 10-5 10-16ZM3 21 15 9',
  pulse: 'M2 12h5l3-7 4 14 3-7h5', cart: 'M2 4h3l3 11h11l3-8H6m4 13h.01m8 0h.01',
  brief: 'M3 7h18v13H3zM8 7V4h8v3M3 12h18m-11 0v2h4v-2',
  mail: 'M3 5h18v14H3zM3 6l9 7 9-7',
  phone: 'M7 3H4c-1 0-1 1-1 2 0 8 8 16 16 16 1 0 2 0 2-1v-3l-5-2-2 2c-3-1-6-4-7-7l2-2-2-5Z',
  github: 'M9 19c-4 1-4-2-6-2m12 5v-3.9c0-1 .1-1.4-.5-2 3-.3 6-1.5 6-6.5A5 5 0 0 0 19 6c.2-.5.7-2-.2-4 0 0-1.2-.4-4 1.5a14 14 0 0 0-7.6 0C4.4 1.6 3.2 2 3.2 2 2.3 4 2.8 5.5 3 6a5 5 0 0 0-1.5 3.6c0 5 3 6.2 6 6.5-.5.5-.5 1.1-.5 2V22',
  linkedin: 'M5 9v11M5 4h.01M10 20V9m0 4a4 4 0 0 1 8 0v7',
  image: 'M3 4h18v16H3zM3 16l5-5 4 4 3-3 6 6M16 8h.01',
  folder: 'M3 6h7l2 2h9v12H3z', check: 'm5 12 4 4L19 6',
}
type IconName = keyof typeof icons
function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" className="shrink-0"><path d={icons[name]} /></svg>
}

const nav = ['Home', 'About', 'Skills', 'Projects', 'Experience', 'Education', 'Contact']
const role = 'Data Scientist | Machine Learning Enthusiast | Data Analyst'
const email = 'ephremftye9@gmail.com'
const linkedin = 'https://linkedin.com/in/ephrem-ftye-15a209403'
const github = 'https://github.com/ephrem123-star'
const wrap = 'mx-auto w-[calc(100%-2.5rem)] max-w-[1200px] sm:w-[calc(100%-4rem)]'
const panel = 'rounded-xl border border-edge bg-panel'
const button = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors'
const primary = `${button} bg-accent text-base hover:bg-blue-400`
const outline = `${button} border border-slate-700 text-ink hover:border-blue-400 hover:bg-blue-400/10`
const ghost = `${button} text-muted hover:bg-white/5 hover:text-ink`
const grid = 'bg-[linear-gradient(to_right,#688fce16_1px,transparent_1px),linear-gradient(to_bottom,#688fce16_1px,transparent_1px)] bg-size-[28px_28px]'
const hoverPanel = 'transition duration-300 hover:-translate-y-1 hover:border-blue-400/40 hover:shadow-xl hover:shadow-black/20'
const badge = 'inline-flex items-center gap-2 rounded-full border px-2.5 py-1 text-xs font-semibold'
function External({ href, children, className = outline }: { href: string; children: ReactNode; className?: string }) {
  return <a href={href} target="_blank" rel="noopener noreferrer" className={className}>{children}</a>
}

function TypingEffect() {
  const phrases = ['Turning Data Into Intelligence.', 'Data Scientist & ML Engineer', 'Building Solutions That Matter.']
  const [text, setText] = useState('')

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setText(phrases[0])
      return
    }

    let phraseIndex = 0
    let characterIndex = 0
    let deleting = false
    let timeout: number
    const type = () => {
      const phrase = phrases[phraseIndex]
      characterIndex += deleting ? -1 : 1
      setText(phrase.slice(0, characterIndex))

      if (characterIndex === phrase.length) {
        deleting = true
        timeout = window.setTimeout(type, 1500)
      } else if (characterIndex === 0) {
        deleting = false
        phraseIndex = (phraseIndex + 1) % phrases.length
        timeout = window.setTimeout(type, 350)
      } else {
        timeout = window.setTimeout(type, deleting ? 38 : 62)
      }
    }

    timeout = window.setTimeout(type, 400)
    return () => window.clearTimeout(timeout)
  }, [])

  return <p aria-label={text} className="mx-auto mt-3 flex min-h-[3.5rem] max-w-[34rem] items-start justify-center text-xl leading-7 font-semibold text-blue-200 sm:min-h-[2rem] sm:items-center lg:mx-0 lg:justify-start sm:text-2xl">
    <span aria-hidden="true">{text}</span><span aria-hidden="true" className="ml-1 animate-pulse text-signal">|</span>
  </p>
}

function CodeCard() {
  const codeLine = 'block whitespace-pre'
  return <div className="relative mx-auto w-full max-w-[530px]">
    <div aria-hidden="true" className="absolute -inset-8 rounded-[2rem] bg-[radial-gradient(ellipse_at_center,#26c6f555,transparent_68%)] blur-2xl"/>
    <div className="relative overflow-hidden rounded-2xl border border-cyan-300/25 bg-[#08111ee8] shadow-[0_0_50px_#2bbde822] backdrop-blur-xl">
      <div className="flex items-center gap-2 border-b border-cyan-100/10 px-4 py-3">
        <span aria-hidden="true" className="size-2.5 rounded-full bg-[#ff5f57]"/>
        <span aria-hidden="true" className="size-2.5 rounded-full bg-[#febc2e]"/>
        <span aria-hidden="true" className="size-2.5 rounded-full bg-[#28c840]"/>
        <span className="ml-3 font-mono text-xs text-slate-400">profile.py</span>
      </div>
      <pre aria-label={'class DataScientist: name = "Ephrem Ftye"; location = "Dessie, Ethiopia"; focus = ["Machine Learning", "Deep Learning", "Data Analytics"]; stack = ["Python", "SQL", "Power BI", "Scikit-learn"]; stats = {"projects": "9+", "certifications": 3}'} className="overflow-x-auto px-4 py-5 font-mono text-[clamp(.68rem,2.1vw,.875rem)] leading-7 sm:px-6 sm:py-6"><code>
        <span className={codeLine}><span className="text-violet-300">class</span> <span className="text-amber-200">DataScientist</span>:</span>
        <span className={codeLine}>    <span className="text-sky-200">name</span> = <span className="text-emerald-300">"Ephrem Ftye"</span></span>
        <span className={codeLine}>    <span className="text-sky-200">location</span> = <span className="text-emerald-300">"Dessie, Ethiopia"</span></span>
        <span className={codeLine}>    <span className="text-sky-200">focus</span> = [<span className="text-emerald-300">"Machine Learning"</span>,</span>
        <span className={codeLine}>             <span className="text-emerald-300">"Deep Learning"</span>,</span>
        <span className={codeLine}>             <span className="text-emerald-300">"Data Analytics"</span>]</span>
        <span className={codeLine}>    <span className="text-sky-200">stack</span> = [<span className="text-emerald-300">"Python"</span>, <span className="text-emerald-300">"SQL"</span>,</span>
        <span className={codeLine}>             <span className="text-emerald-300">"Power BI"</span>,</span>
        <span className={codeLine}>             <span className="text-emerald-300">"Scikit-learn"</span>]</span>
        <span className={codeLine}>    <span className="text-sky-200">stats</span> = {'{'}<span className="text-emerald-300">"projects"</span>: <span className="text-emerald-300">"9+"</span>,</span>
        <span className={codeLine}>             <span className="text-emerald-300">"certifications"</span>: <span className="text-orange-300">3</span>{'}'}</span>
      </code></pre>
    </div>
  </div>
}

function Heading({ label, title, children }: { label: string; title: string; children?: ReactNode }) {
  return <div>
    <div className="mb-3 flex items-center gap-2.5 font-mono text-sm font-medium tracking-[0.12em] text-signal uppercase"><span className="h-px w-6 bg-signal" />{label}</div>
    <h2 className="max-w-[22ch] text-4xl leading-[1.06] font-bold tracking-[-0.055em] sm:text-[3.25rem]">{title}</h2>
    {children && <p className="mt-3 max-w-xl text-base leading-7 text-muted">{children}</p>}
  </div>
}

const skills: [IconName, string, string[]][] = [
  ['code', 'Programming and Data Analysis', ['Python', 'SQL', 'Pandas', 'NumPy']],
  ['cpu', 'Machine Learning', ['Scikit-learn', 'Random Forest', 'XGBoost', 'Classification', 'Regression', 'Feature Engineering', 'Model Evaluation']],
  ['network', 'Deep Learning', ['TensorFlow', 'Keras', 'CNN', 'LSTM', 'Transfer Learning', 'Autoencoders', 'Grad-CAM']],
  ['chart', 'Data Visualization and Business Intelligence', ['Power BI', 'Matplotlib', 'Seaborn', 'Exploratory Data Analysis', 'Dashboard Development']],
  ['cloud', 'Web Development and Deployment', ['Flask', 'HTML', 'CSS', 'JavaScript', 'Jinja2', 'MySQL', 'Streamlit', 'Git and GitHub', 'Render', 'Railway', 'Gunicorn']],
]

function Chips({ values }: { values: string[] }) {
  return <ul className="flex flex-wrap gap-2">{values.map(value => <li key={value} className="rounded border border-edge bg-base/55 px-2.5 py-1 text-sm text-slate-200">{value}</li>)}</ul>
}

function Status({ project }: { project: Project }) {
  return <span className={`${badge} ${project.theme ? 'border-emerald-300/25 bg-emerald-400/10 text-emerald-300' : project.id === 'churn' ? 'border-amber-300/30 bg-amber-400/10 text-amber-200' : 'border-edge bg-base text-slate-200'}`}><span className="size-1.5 rounded-full bg-current"/>{project.badge}</span>
}

function ProjectLinks({ project }: { project: Project }) {
  return <>{project.links.map(([label, href], i) => <External key={label} href={href} className={project.theme && i === 0 ? primary : outline}>{label}<Icon name={label.startsWith('GitHub') ? 'github' : 'external'} size={15}/></External>)}</>
}

function ProjectCard({ project, onDetails, compact = false }: { project: Project; onDetails: (p: Project) => void; compact?: boolean }) {
  return <article className={`${panel} ${hoverPanel} flex h-full min-w-0 flex-col overflow-hidden motion-safe:animate-arrive`}>
    <ProjectVisual id={project.id} compact={!project.theme}/>
    <div className="flex grow flex-col p-5 sm:p-6">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2"><Status project={project}/><span className="font-mono text-xs text-muted">{String(projects.indexOf(project) + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}</span></div>
      {!compact && <p className="mb-2 text-sm font-medium text-blue-300">{project.category}</p>}
      <h3 className={`mb-3 leading-tight font-bold tracking-tight ${project.theme ? 'text-2xl sm:text-[1.7rem]' : 'text-xl'}`}>{project.title}</h3>
      <p className="mb-4 text-sm leading-6 text-muted">{project.summary}</p>
      {!compact && project.highlights && <ul className="mb-5 space-y-2">{project.highlights.map(highlight => <li key={highlight} className="flex gap-2 text-sm leading-5 text-slate-200"><span className="mt-0.5 text-signal"><Icon name="check" size={15}/></span>{highlight}</li>)}</ul>}
      {!compact && (project.id === 'anomaly' || project.id === 'churn') && <p className="mb-4 text-sm leading-6 text-slate-200">{project.metrics}</p>}
      <div className={compact ? "mt-4" : "mt-auto"}><Chips values={project.stack.slice(0, 5)}/></div>
      <div className={`${compact ? "mt-auto" : "mt-5"} flex flex-wrap gap-2 border-t border-edge pt-4`}><ProjectLinks project={project}/><button type="button" className={ghost} aria-label={`View details: ${project.title}`} onClick={() => onDetails(project)}>View Details <Icon name="arrow" size={16}/></button></div>
    </div>
  </article>
}

function ProjectDialog({ project, onClose }: { project: Project; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => { ref.current?.showModal() }, [])
  return <dialog ref={ref} onClose={onClose} onClick={e => { if (e.target === e.currentTarget) e.currentTarget.close() }} aria-labelledby="project-title" className="fixed inset-0 m-auto max-h-[88dvh] w-[calc(100%-2rem)] max-w-2xl overflow-auto rounded-2xl border border-slate-700 bg-panel text-ink shadow-2xl backdrop:bg-black/75 backdrop:backdrop-blur-sm">
    <div className="p-5 sm:p-8">
      <div className="mb-3 flex items-center justify-between gap-3"><Status project={project}/><button autoFocus aria-label="Close project details" className={`${ghost} !px-3`} onClick={() => ref.current?.close()}><Icon name="close"/></button></div>
      <h2 id="project-title" className="text-2xl font-extrabold sm:text-3xl">{project.title}</h2>
      <p className="mt-2 text-sm text-blue-300">{project.category}</p>
      <div className="my-6 grid gap-5">
        {[['Problem Statement', project.problem], ['Approach & Architecture', project.approach], ['Key Reported Metrics', project.metrics]].map(([label, text]) => <section key={label}><h3 className="mb-1.5 font-bold">{label}</h3><p className="text-sm leading-6 text-muted">{text}</p></section>)}
        {project.highlights.length > 0 && <section><h3 className="mb-2 font-bold">Technical Details</h3><ul className="space-y-2">{project.highlights.map(highlight => <li key={highlight} className="flex gap-2 text-sm leading-6 text-muted"><span className="mt-0.5 text-signal"><Icon name="check" size={15}/></span>{highlight}</li>)}</ul></section>}
        <section><h3 className="mb-2 font-bold">Tech Stack</h3><Chips values={project.stack}/></section>
      </div>
      <div className="flex flex-wrap gap-2"><ProjectLinks project={project}/></div>
    </div>
  </dialog>
}

const contact: { icon: IconName; label: string; value: string; href: string; external?: boolean }[] = [
  {icon: 'mail', label: 'Email', value: email, href: `mailto:${email}`},
  {icon: 'linkedin', label: 'LinkedIn', value: 'Ephrem Ftye', href: linkedin, external: true},
  {icon: 'github', label: 'GitHub', value: 'ephrem123-star', href: github, external: true},
  {icon: 'pin', label: 'Location', value: 'Dessie, Ethiopia', href: 'https://www.google.com/maps/search/?api=1&query=Dessie%2C%20Ethiopia', external: true},
  {icon: 'phone', label: 'Phone', value: '+251 926768893', href: 'tel:+251926768893'},
]

function ProfileModal({ onClose }: { onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => { ref.current?.showModal() }, [])
  const stats = [['0', 'Years Experience'], ['9+', 'Projects Completed'], ['10+', 'Technologies'], ['3', 'Certifications']]
  const profileContacts = contact.filter(({ label }) => ['Email', 'Phone', 'Location'].includes(label))
  return <dialog ref={ref} onClose={onClose} onClick={e => { if (e.target === e.currentTarget) e.currentTarget.close() }} aria-labelledby="profile-title" className="fixed inset-0 m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-2xl overflow-auto rounded-2xl border border-slate-700 bg-panel text-ink shadow-2xl backdrop:bg-black/70 backdrop:backdrop-blur-sm">
    <div className="p-5 sm:p-7">
      <div className="mb-6 flex items-center justify-between gap-3"><h2 id="profile-title" className="font-heading text-2xl font-bold">Profile</h2><button autoFocus aria-label="Close profile" className={`${ghost} !px-3`} onClick={() => ref.current?.close()}><Icon name="close"/></button></div>
      <div className="flex flex-col items-center gap-5 sm:flex-row sm:items-start">
        <img src="/profile.jpg" alt="Ephrem Ftye" className="size-24 shrink-0 rounded-full border-2 border-accent object-cover object-top ring-4 ring-blue-400/15"/>
        <div className="text-center sm:text-left">
          <h3 className="font-heading text-2xl font-bold">Ephrem Ftye</h3>
          <span className="mt-2 inline-flex rounded-full border border-accent/35 bg-accent/10 px-3 py-1 text-xs font-semibold text-blue-200">Data Scientist &amp; ML Engineer</span>
          <p className="mt-3 text-sm leading-6 text-muted">I am a Data Science graduate from Bahir Dar University with a strong interest in machine learning, deep learning, data analytics, and intelligent application development.</p>
        </div>
      </div>
      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {stats.map(([value, label]) => <div key={label} className={`${panel} px-3 py-3 text-center`}><strong className="block font-heading text-xl text-blue-200">{value}</strong><span className="mt-1 block text-xs leading-4 text-muted">{label}</span></div>)}
      </div>
      <section className="mt-6">
        <h3 className="mb-3 font-heading text-lg font-bold">Contact Information</h3>
        <ul className="space-y-2">{profileContacts.map(({ icon, label, value, href, external }) => <li key={label}><a href={href} target={external ? '_blank' : undefined} rel={external ? 'noopener noreferrer' : undefined} className="group flex min-h-12 items-center gap-3 rounded-lg border border-edge bg-base/50 px-3 py-2 hover:border-blue-400/40">
          <span className="grid size-9 shrink-0 place-items-center rounded-full border border-accent/25 bg-accent/10 text-blue-300"><Icon name={icon} size={17}/></span>
          <span className="min-w-0"><span className="block text-xs text-muted">{label}</span><span className="block break-words text-sm text-ink group-hover:text-blue-200">{value}</span></span>
        </a></li>)}</ul>
      </section>
    </div>
  </dialog>
}

function ContactForm() {
  const [feedback, setFeedback] = useState<'invalid' | 'sending' | 'success' | 'error' | null>(null)
  const control = 'mt-2 min-h-11 w-full rounded-lg border border-slate-700 bg-base px-3 py-2.5 text-sm text-ink placeholder:text-muted'
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const formData = new FormData(form)
    const name = String(formData.get('name') ?? '').trim()
    const emailAddress = String(formData.get('email') ?? '').trim()
    const subject = String(formData.get('subject') ?? '').trim()
    const message = String(formData.get('message') ?? '').trim()
    const endpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT

    setFeedback('sending')
    try {
      if (!endpoint) throw new Error('Form endpoint is not configured')
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name,
          email: emailAddress,
          subject,
          message,
          _replyto: emailAddress,
        }),
      })
      if (!response.ok) throw new Error(`Form submission failed (${response.status})`)
      form.reset()
      setFeedback('success')
    } catch {
      setFeedback('error')
    }
  }
  return <form onSubmit={submit} onInvalid={() => setFeedback('invalid')} onChange={() => setFeedback(current => current === 'sending' ? 'sending' : null)} className={`${panel} p-5 sm:p-7`}>
    <h3 className="mb-5 text-xl font-bold">Send a message</h3>
    <div className="grid gap-4 sm:grid-cols-2">
      {[['Name', 'text', 'Your name', 'name'], ['Email', 'email', 'you@example.com', 'email'], ['Subject', 'text', 'What’s on your mind?', 'off']].map(([label, type, placeholder, autoComplete]) => <label key={label} className={`text-sm font-medium ${label === 'Subject' ? 'sm:col-span-2' : ''}`}>{label}<input className={control} name={label.toLowerCase()} type={type} placeholder={placeholder} autoComplete={autoComplete} required pattern={type === 'text' ? '.*\\S.*' : undefined}/></label>)}
      <label className="text-sm font-medium sm:col-span-2">Message<textarea className={`${control} min-h-32 resize-y`} name="message" placeholder="Tell me what you’re working on..." required onInput={e => e.currentTarget.setCustomValidity(e.currentTarget.value.trim() ? '' : 'Enter a message.')}/></label>
    </div>
    <button type="submit" disabled={feedback === 'sending'} className={`${primary} mt-4 disabled:cursor-not-allowed disabled:opacity-60`}>{feedback === 'sending' ? 'Sending...' : 'Send Message'} <Icon name="arrow" size={17}/></button>
    <div role="status" aria-live="polite">{feedback === 'invalid' && <p className="mt-3 rounded-lg border border-rose-300/35 bg-rose-400/10 p-3 text-sm text-rose-200">Check the highlighted field and try again.</p>}{feedback === 'success' && <p className="mt-3 rounded-lg border border-emerald-300/35 bg-emerald-400/10 p-3 text-sm text-emerald-200">Your message was sent successfully. Thank you!</p>}{feedback === 'error' && <p className="mt-3 rounded-lg border border-rose-300/35 bg-rose-400/10 p-3 text-sm text-rose-200">Sorry, your message could not be sent. Please email <a className="underline" href={`mailto:${email}`}>{email}</a>.</p>}</div>
  </form>
}

function Header({ active, setActive, onOpenProfile }: { active: string; setActive: (s: string) => void; onOpenProfile: () => void }) {
  const drawer = useRef<HTMLDialogElement>(null)
  return <header className="sticky top-0 z-30 border-b border-edge bg-base/95 backdrop-blur-xl">
    <div className={`${wrap} flex h-[72px] items-center justify-between gap-3`}>
      <div className="flex min-h-11 shrink-0 items-center gap-3 font-heading text-base font-extrabold">
        <button type="button" aria-label="Open profile card" aria-haspopup="dialog" onClick={onOpenProfile} className="group size-10 cursor-pointer overflow-hidden rounded-full border border-blue-400/45 transition duration-200 hover:scale-105 hover:border-signal hover:shadow-[0_0_18px_#6599ff55]"><img src="/profile.jpg" alt="" className="size-full object-cover object-top transition duration-200 group-hover:scale-110"/></button>
        <a href="#home" onClick={() => setActive('Home')}>Ephrem Ftye</a>
      </div>
      <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">{nav.map(item => <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setActive(item)} aria-current={active === item ? 'location' : undefined} className={`inline-flex min-h-11 items-center rounded-md px-2.5 text-sm font-medium hover:bg-white/5 hover:text-ink ${active === item ? 'text-blue-300' : 'text-muted'}`}>{item}</a>)}</nav>
      <a href="/Ephrem_Ftye_CV.pdf" download="Ephrem_Ftye_CV.pdf" className={`${primary} hidden lg:inline-flex`}><Icon name="download" size={16}/> Download CV</a>
      <button aria-label="Open navigation menu" aria-haspopup="dialog" aria-controls="mobile-navigation" onClick={() => drawer.current?.showModal()} className={`${outline} !px-3 lg:hidden`}><Icon name="menu"/></button>
    </div>
    <dialog ref={drawer} id="mobile-navigation" aria-label="Navigation menu" className="fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-dvh w-[min(88vw,360px)] max-w-none border-l border-slate-700 bg-panel text-ink backdrop:bg-black/75 lg:hidden" onClick={e => { if (e.target === e.currentTarget) e.currentTarget.close() }}>
      <div className="flex min-h-full flex-col gap-5 p-5">
        <div className="flex items-center justify-between"><span className="font-heading font-bold">Ephrem Ftye</span><button autoFocus aria-label="Close navigation menu" className={`${ghost} !px-3`} onClick={() => drawer.current?.close()}><Icon name="close"/></button></div>
        <nav aria-label="Mobile navigation" className="grid gap-1">{nav.map(item => <a key={item} href={`#${item.toLowerCase()}`} aria-current={active === item ? 'location' : undefined} onClick={() => {setActive(item); drawer.current?.close()}} className={`flex min-h-11 items-center rounded-lg px-3 text-sm font-medium hover:bg-white/5 ${active === item ? 'bg-blue-400/10 text-blue-300' : 'text-ink'}`}>{item}</a>)}</nav>
        <a href="/Ephrem_Ftye_CV.pdf" download="Ephrem_Ftye_CV.pdf" onClick={() => drawer.current?.close()} className={primary}><Icon name="download" size={16}/> Download CV</a>
      </div>
    </dialog>
  </header>
}

export default function App() {
  const [active, setActive] = useState('Home')
  const [profileOpen, setProfileOpen] = useState(false)
  const [filter, setFilter] = useState('All')
  const [selected, setSelected] = useState<Project | null>(null)
  const liveCount = projects.filter(p => p.theme).length
  const filtered = projects.filter(p => filter === 'All' || p.tags.includes(filter))
  const featured = filtered.filter(p => p.theme)
  const additional = filtered.filter(p => !p.theme)
  const indicators: [IconName, string, string][] = [['grad', 'BSc Data Science', 'Bahir Dar University'], ['cloud', `${liveCount} Cloud-Deployed Projects`, 'Try the live applications'], ['layers', 'Machine Learning & Analytics', 'Modeling, visualization, and deployment']]
  useEffect(() => {
    const sync = () => {
      const current = [...nav].reverse().find(item => (document.getElementById(item.toLowerCase())?.getBoundingClientRect().top ?? Infinity) <= 120)
      setActive(current ?? 'Home')
    }
    sync()
    window.addEventListener('scroll', sync, { passive: true })
    return () => window.removeEventListener('scroll', sync)
  }, [])
  return <>
    <a href="#home" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded focus:bg-panel focus:p-3">Skip to content</a>
    <Header active={active} setActive={setActive} onOpenProfile={() => setProfileOpen(true)}/>
    <main>
      <section id="home" tabIndex={-1} className="relative isolate flex min-h-[calc(100vh-80px)] flex-col overflow-hidden border-b border-edge bg-[radial-gradient(ellipse_at_75%_42%,#13274d,transparent_57%)]">
        <div aria-hidden="true" className={`pointer-events-none absolute inset-0 -z-10 mask-[linear-gradient(to_left,black,transparent_77%)] ${grid}`}/>
        <div className={`${wrap} grid flex-1 items-center gap-10 py-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:py-10`}>
          <div className="motion-safe:animate-arrive text-center lg:text-left">
            <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-accent/35 bg-accent/10 px-3 py-1.5 font-mono text-xs font-semibold tracking-[0.15em] text-blue-200"><span className="size-1.5 rounded-full bg-signal"/> DATA SCIENCE PORTFOLIO</span>
            <h1 className="text-[clamp(2.75rem,5.5vw,4.75rem)] leading-[1.02] font-bold tracking-[-0.065em]">Hi, I'm <span className="bg-linear-to-r from-white via-[#c6eaff] to-[#77c3ff] bg-clip-text text-transparent">Ephrem Ftye</span></h1>
            <TypingEffect/>
            <p className="mx-auto mt-4 max-w-[550px] text-base leading-7 text-muted lg:mx-0">Hi, I'm <strong className="font-semibold text-ink">Ephrem Ftye</strong> — a Data Science graduate passionate about transforming data into meaningful insights and building intelligent applications using machine learning, deep learning, and data analytics.</p>
            <p className="mx-auto mt-2 max-w-[550px] text-sm leading-6 text-muted lg:mx-0">I enjoy solving real-world problems through data-driven approaches, developing predictive models, and deploying practical applications that make technology useful and accessible.</p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5 lg:justify-start">
              <a href="#projects" className={primary}>Explore My Projects <Icon name="arrow" size={18}/></a>
              <a href="#contact" className={outline}>Contact Me</a>
              <a href="/Ephrem_Ftye_CV.pdf" download="Ephrem_Ftye_CV.pdf" className={ghost}><Icon name="download" size={17}/> Download CV</a>
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2 lg:justify-start">
              <External href={github} className={`${ghost} !min-h-10 !px-3 text-sm`}><Icon name="github" size={17}/> GitHub</External>
              <External href={linkedin} className={`${ghost} !min-h-10 !px-3 text-sm`}><Icon name="linkedin" size={17}/> LinkedIn</External>
              <a href={`mailto:${email}`} className={`${ghost} !min-h-10 !px-3 text-sm`}><Icon name="mail" size={17}/> Email</a>
            </div>
          </div>
          <div className="motion-safe:animate-arrive"><CodeCard/></div>
        </div>
        <div className={`${wrap} pb-6 sm:pb-8`}><ul className="grid gap-px overflow-hidden rounded-xl border border-edge bg-edge sm:grid-cols-3">
          {indicators.map(([icon, text, detail]) => <li key={text} className="flex items-center gap-3.5 bg-panel px-4 py-4 lg:px-6"><span className="grid size-10 shrink-0 place-items-center rounded-lg border border-accent/25 bg-accent/10 text-blue-300"><Icon name={icon}/></span><span><strong className="block font-heading text-base">{text}</strong><span className="mt-0.5 block text-sm text-muted">{detail}</span></span></li>)}
        </ul></div>
      </section>
      <section id="about" className={`${wrap} py-14 sm:py-20`}>
        <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <div><Heading label="01 / Profile" title="About Me"/>
          <p className="mt-4 text-sm font-semibold leading-6 text-blue-200">{role}</p>
          <div className="mt-5 space-y-4 leading-7 text-muted">
            <p>I am a Data Science graduate from Bahir Dar University with a strong interest in machine learning, deep learning, data analytics, and intelligent application development.</p>
            <p>Throughout my academic journey and practical projects, I have developed experience in data preprocessing, exploratory data analysis, predictive modeling, model evaluation, and application deployment.</p>
            <p>I enjoy combining analytical thinking with software development to transform ideas and data into useful solutions.</p>
          </div></div>
          <div className="grid content-start gap-4">
            <div className={`${panel} p-5 sm:p-6`}>
            <h3 className="mb-4 flex items-center gap-2.5 text-xl font-bold"><span className="text-accent"><Icon name="grad"/></span>Academic Highlights</h3>
            <dl className="divide-y divide-edge">
              {[
                { label: 'BSc in Data Science', value: 'Bahir Dar University' },
                { label: 'CGPA', value: '3.72/4.00' },
                { label: 'Exit Examination', value: '89%' },
              ].map(({ label, value }) => (
                <div key={label} className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 py-3 last:pb-0">
                  <dt className="text-sm text-muted">{label}</dt>
                  <dd className="font-heading text-lg leading-tight font-bold tracking-tight text-blue-200">{value}</dd>
                </div>
              ))}
            </dl>
            </div>
            <div className={`${panel} p-5 sm:p-6`}><h3 className="mb-3 text-lg font-bold">Career Interests</h3><Chips values={['Data Science', 'Machine Learning', 'Deep Learning', 'Data Analytics', 'Business Intelligence', 'Predictive Modeling', 'AI-powered applications']}/></div>
          </div>
        </div>
      </section>
      <section id="skills" className="border-y border-edge bg-[#0b1423] py-14 sm:py-20"><div className={wrap}>
        <Heading label="02 / Toolkit" title="Technical Skills">Tools and techniques I use to analyze data, build models, and ship applications.</Heading>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">{skills.map(([icon, label, values], i) => <article className={`${panel} ${hoverPanel} border-t-accent/45 p-5 sm:p-6 ${i < 3 ? 'lg:col-span-2' : 'lg:col-span-3'}`} key={label}><div className="mb-4 flex items-center justify-between"><span className="grid size-10 place-items-center rounded-lg border border-blue-400/20 bg-blue-400/10 text-blue-300"><Icon name={icon}/></span><span className="font-mono text-xs text-muted">0{i + 1}</span></div><h3 className="mb-4 text-xl font-bold">{label}</h3><Chips values={values}/></article>)}</div>
      </div></section>
      <section id="projects" className={`${wrap} py-14 sm:py-20`}>
        <Heading label="03 / Featured Projects" title="Projects That Turn Ideas Into Real Solutions">Explore my work in machine learning, deep learning, data analytics, and full-stack application development.</Heading>
        <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Filter projects">{['All', 'ML/DL', 'Analytics/BI', 'Full-Stack'].map(label => <button type="button" key={label} aria-pressed={filter === label} onClick={() => setFilter(label)} className={`${button} rounded-full border ${filter === label ? 'border-blue-400/50 bg-blue-400/15 text-blue-200' : 'border-edge bg-panel text-muted hover:border-slate-600 hover:text-ink'}`}>{label}</button>)}</div>
        <p role="status" className="mt-4 text-sm text-muted">Showing {featured.length} featured {featured.length === 1 ? 'project' : 'projects'} and {additional.length} additional {additional.length === 1 ? 'project' : 'projects'}</p>
        <div className="mt-4 grid gap-5 md:grid-cols-2">{featured.map(project => <ProjectCard key={project.id} project={project} onDetails={setSelected}/>)}</div>
        <div className="mt-12 border-t border-edge pt-8">
          <Heading label="Repository Projects" title="More Projects & Technical Exploration">Additional projects demonstrating my experience across predictive modeling, deep learning, and time-series analytics.</Heading>
          {additional.length ? <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-2">{additional.map(project => <ProjectCard key={project.id} project={project} onDetails={setSelected} compact/>)}</div> : <p className="mt-4 text-sm text-muted">No additional projects match this filter.</p>}
        </div>
      </section>
      <div className="border-y border-edge bg-[#0d1525] py-14 sm:py-20"><div className={`${wrap} grid gap-10 lg:grid-cols-2 lg:gap-6`}>
        <section id="experience" className="flex flex-col">
          <Heading label="04 / Internship" title="Professional Experience"/>
          <article className={`${panel} mt-6 grow border-l-2 border-l-accent p-5 sm:p-6`}><span className="mb-4 grid size-10 place-items-center rounded-lg bg-blue-400/10 text-blue-300"><Icon name="brief"/></span><h3 className="text-xl font-bold">Data Science Intern</h3><p className="mt-2 text-sm font-semibold text-blue-300">Ethiopian Statistics Service (ESS), Dessie Branch</p><p className="mt-4 text-sm leading-6 text-muted">Assisted in collecting, cleaning, and validating statistical datasets to ensure data quality and accuracy. Supported statistical analysis and report preparation to facilitate evidence-based decision-making, and collaborated with statisticians to maintain data integrity and improve data management processes.</p></article>
        </section>
        <section id="education" className="flex flex-col">
          <Heading label="05 / Academic" title="Education & Academic Background"/>
          <article className={`${panel} mt-6 grow border-l-2 border-l-signal p-5 sm:p-6`}><span className="mb-4 grid size-10 place-items-center rounded-lg bg-blue-400/10 text-blue-300"><Icon name="grad"/></span><h3 className="text-xl font-bold">BSc in Data Science</h3><p className="mt-2 text-sm font-semibold text-blue-300">Bahir Dar University</p><div className="mt-4"><Chips values={['CGPA: 3.72/4.00', 'Exit Examination: 89%']}/></div></article>
        </section>
      </div></div>
      <section id="contact" className={`${wrap} grid gap-8 py-14 sm:py-20 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14`}>
        <div><Heading label="06 / Contact" title="Let's Connect and Build Something Meaningful">I'm always interested in connecting with professionals, exploring opportunities, discussing data science, and collaborating on meaningful technology projects.</Heading>
          <ul className="mt-5 space-y-1">{contact.map(({icon, label, value, href, external}) => <li key={label}><a href={href} target={external ? '_blank' : undefined} rel={external ? 'noopener noreferrer' : undefined} className="group inline-flex min-h-11 max-w-full items-center gap-3 rounded-lg py-1.5"><span className="grid size-9 shrink-0 place-items-center rounded-lg border border-edge bg-panel text-blue-300 group-hover:border-blue-400/50"><Icon name={icon} size={17}/></span><span className="min-w-0 text-sm break-words"><span className="mr-2 font-semibold text-ink">{label}:</span><span className="text-muted group-hover:text-blue-300">{value}</span></span>{external && <span className="text-muted"><Icon name="external" size={15}/></span>}</a></li>)}</ul>
        </div>
        <ContactForm/>
      </section>
    </main>
    <footer className="border-t border-edge bg-[#0d1525]"><div className={`${wrap} py-8`}>
      <div className="flex flex-wrap items-start justify-between gap-4"><div><a href="#home" className="inline-flex min-h-11 items-center gap-2 font-heading text-lg font-bold"><span className="grid size-8 place-items-center rounded-lg bg-blue-400/15 text-xs text-blue-300">EF</span>Ephrem Ftye</a><p className="mt-2 text-sm leading-6 text-muted">Data Scientist | Data Analyst</p><p className="mt-1 flex items-center gap-1.5 text-sm text-muted"><Icon name="pin" size={14}/> Dessie, Ethiopia</p></div>
        <div className="flex gap-2">{contact.filter(item => ['GitHub', 'LinkedIn', 'Email'].includes(item.label)).map(({icon, label, href, external}) => <a href={href} key={label} aria-label={label} target={external ? '_blank' : undefined} rel={external ? 'noopener noreferrer' : undefined} className={`${outline} !px-3`}><Icon name={icon} size={18}/></a>)}</div></div>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-edge pt-3"><nav aria-label="Footer navigation" className="flex flex-wrap gap-x-4">{nav.map(item => <a key={item} href={`#${item.toLowerCase()}`} className="inline-flex min-h-11 items-center text-sm text-muted hover:text-blue-300">{item}</a>)}</nav><p className="text-sm text-muted">© 2026 Ephrem Ftye.</p></div>
    </div></footer>
    {profileOpen && <ProfileModal onClose={() => setProfileOpen(false)}/>}
    {selected && <ProjectDialog project={selected} onClose={() => setSelected(null)}/>}
  </>
}
