import Tracker from './Tracker.jsx'
import { profile, projects, skills } from './data.js'
const ext = { target: '_blank', rel: 'noreferrer' }
const resume = `${import.meta.env.BASE_URL}resume.pdf`

export default function App() {
  return (
    <div className="mx-auto max-w-5xl px-4">
      <nav className="sticky top-0 z-10 flex gap-5 overflow-x-auto bg-[#111428]/95 py-4">
        {['projects', 'skills', 'resume', 'tracker', 'contact'].map(id => <a key={id} href={`#${id}`} className="capitalize hover:text-amber-300">{id}</a>)}
      </nav>
      <header className="py-20">
        <h1 className="text-5xl font-extrabold leading-tight text-white sm:text-7xl">{profile.name}</h1>
        <p className="mt-2 text-2xl text-amber-300">{profile.role}</p>
        <p className="mt-4 max-w-xl text-lg text-slate-300">{profile.about}</p>
        <div className="mt-6 flex flex-wrap gap-3"><a className="btn" href="#projects">View projects</a><a className="ghost" href={resume} download>Download resume</a></div>
      </header>
      <main>
        <section id="projects"><h2>Projects</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {projects.map(p => (
              <article key={p.title} className="card flex flex-col">
                <h3 className="text-xl font-extrabold text-white">{p.title}</h3>
                <p className="mt-2 flex-1 text-slate-300">{p.text}</p>
                <p className="my-3 text-sm text-teal-300">{p.tech.join(', ')}</p>
                <div className="flex gap-2"><a className="ghost" href={p.github} {...ext}>GitHub</a>{p.demo && <a className="btn" href={p.demo} {...(p.demo.startsWith('#') ? {} : ext)}>Live demo</a>}</div>
              </article>
            ))}
          </div>
        </section>
        <section id="skills"><h2>Skills</h2>
          <dl className="divide-y divide-white/10">
            {Object.entries(skills).map(([g, items]) => (
              <div key={g} className="grid gap-2 py-4 sm:grid-cols-4"><dt className="font-semibold text-amber-300">{g}</dt>
                <dd className="flex flex-wrap gap-2 sm:col-span-3">{items.map(s => <span key={s} className="rounded-full bg-white/10 px-3 py-1">{s}</span>)}</dd></div>
            ))}
          </dl>
        </section>
        <section id="resume"><h2>Resume</h2><p className="mb-4">Education, experience and projects in one PDF.</p><a className="btn" href={resume} download>Download resume</a></section>
        <Tracker />
        <section id="contact"><h2>Contact</h2>
          <div className="flex flex-wrap gap-3"><a className="btn" href={`mailto:${profile.email}`}>Email me</a><a className="ghost" href={profile.github} {...ext}>GitHub</a><a className="ghost" href={profile.linkedin} {...ext}>LinkedIn</a></div>
        </section>
      </main>
      <footer className="py-8 text-sm text-slate-500">{profile.name}, {new Date().getFullYear()}</footer>
    </div>
  )
}
