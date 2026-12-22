import { useEffect, useRef, useState } from 'react'
import { LEVELS, key, countByDate, streaks, heatDays, valid } from './logic.js'

const STORE = 'dsa-problems-v1'
const COLOR = { Easy: 'text-emerald-300', Medium: 'text-amber-300', Hard: 'text-rose-300' }
const SHADE = ['bg-white/10', 'bg-teal-900', 'bg-teal-700', 'bg-teal-500', 'bg-teal-300']
const blank = () => ({ title: '', level: 'Easy', topic: '', date: key(), link: '' })
const load = () => {
  try { const v = JSON.parse(localStorage.getItem(STORE)); return Array.isArray(v) ? v.filter(valid) : [] }
  catch { return [] }
}

export default function Tracker() {
  const [list, setList] = useState(load)
  const [form, setForm] = useState(blank)
  const [query, setQuery] = useState('')
  const [level, setLevel] = useState('All')
  const [msg, setMsg] = useState('')
  const heat = useRef(null)

  useEffect(() => {
    try { localStorage.setItem(STORE, JSON.stringify(list)) }
    catch { setMsg('This browser blocked saving. Export a backup before closing.') }
  }, [list])
  useEffect(() => { heat.current.scrollLeft = heat.current.scrollWidth }, [])

  const set = e => setForm({ ...form, [e.target.name]: e.target.value })
  const add = e => {
    e.preventDefault()
    const p = { ...form, id: Date.now().toString(36) + Math.random().toString(36).slice(2), title: form.title.trim(), link: form.link.trim() }
    if (!valid(p) || p.date > key()) return setMsg('Enter a title, a date up to today, and a link starting with http.')
    setList([p, ...list]); setForm(blank()); setMsg('Problem added.')
  }
  const backup = () => {
    const url = URL.createObjectURL(new Blob([JSON.stringify(list, null, 2)], { type: 'application/json' }))
    const a = Object.assign(document.createElement('a'), { href: url, download: 'dsa-backup.json' })
    a.click(); setTimeout(() => URL.revokeObjectURL(url), 1000)
  }
  const restore = async e => {
    const file = e.target.files[0]; e.target.value = ''
    if (!file) return
    try {
      const data = JSON.parse(await file.text())
      if (!Array.isArray(data) || !data.every(valid)) throw new Error()
      setList(old => [...new Map([...old, ...data].map(p => [p.id, p])).values()])
      setMsg(`Imported ${data.length} problems.`)
    } catch { setMsg('Import failed. Choose a backup file made with Export.') }
  }

  const counts = countByDate(list)
  const { current, best } = streaks(list)
  const shown = list.filter(p => (level === 'All' || p.level === level) && `${p.title} ${p.topic}`.toLowerCase().includes(query.toLowerCase()))
    .sort((a, b) => b.date.localeCompare(a.date))
  const stats = [['Solved', list.length, 'text-white'], ...LEVELS.map(l => [l, list.filter(p => p.level === l).length, COLOR[l]]), ['Current streak', current, 'text-teal-300'], ['Best streak', best, 'text-teal-300']]

  return (
    <section id="tracker">
      <h2>DSA tracker</h2>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {stats.map(([name, n, c]) => <div key={name} className="card"><p className={`text-3xl font-semibold ${c}`}>{n}</p><p className="text-sm text-slate-400">{name}</p></div>)}
      </div>

      <div className="card mt-4">
        <h3 className="mb-3 font-semibold">Activity in the last year</h3>
        <div ref={heat} className="overflow-x-auto pb-2">
          <div className="grid w-max grid-flow-col grid-rows-7 gap-1">
            {heatDays().map(d => <div key={d} title={`${d}: ${counts[d] || 0} solved`} className={`h-3 w-3 rounded-sm ${SHADE[Math.min(counts[d] || 0, 4)]}`} />)}
          </div>
        </div>
        <div className="mt-2 flex items-center gap-1 text-xs text-slate-400">Less {SHADE.map(s => <span key={s} className={`h-3 w-3 rounded-sm ${s}`} />)} More</div>
      </div>

      <form onSubmit={add} className="card mt-4 grid gap-3 md:grid-cols-3">
        <input className="field" name="title" aria-label="Problem title" placeholder="Problem title" value={form.title} onChange={set} required />
        <input className="field" name="topic" aria-label="Topic" placeholder="Topic, e.g. Arrays" value={form.topic} onChange={set} />
        <select className="field" name="level" aria-label="Difficulty" value={form.level} onChange={set}>{LEVELS.map(l => <option key={l}>{l}</option>)}</select>
        <input className="field" type="date" name="date" aria-label="Date solved" max={key()} value={form.date} onChange={set} required />
        <input className="field" type="url" name="link" aria-label="Problem link" placeholder="Problem link (optional)" value={form.link} onChange={set} />
        <button className="btn">Add problem</button>
      </form>
      <p role="status" className="mt-2 min-h-6 text-sm text-amber-200">{msg}</p>

      <div className="flex flex-wrap gap-2">
        <input className="field sm:!w-64" aria-label="Search problems" placeholder="Search title or topic" value={query} onChange={e => setQuery(e.target.value)} />
        <select className="field !w-auto" aria-label="Filter by difficulty" value={level} onChange={e => setLevel(e.target.value)}>{['All', ...LEVELS].map(l => <option key={l}>{l}</option>)}</select>
        <button className="ghost" onClick={backup}>Export</button>
        <label className="ghost cursor-pointer focus-within:outline">Import<input type="file" accept=".json" className="sr-only" onChange={restore} /></label>
      </div>
      <ul className="mt-4 max-h-96 divide-y divide-white/10 overflow-y-auto">
        {shown.map(p => (
          <li key={p.id} className="flex items-center justify-between gap-3 py-3">
            <div className="min-w-0 break-words">
              {p.link ? <a className="font-semibold underline" href={p.link} target="_blank" rel="noreferrer">{p.title}</a> : <b>{p.title}</b>}
              <p className="text-sm text-slate-400"><span className={COLOR[p.level]}>{p.level}</span>, {p.topic || 'No topic'}, {p.date}</p>
            </div>
            <button className="ghost text-sm" aria-label={`Delete ${p.title}`} onClick={() => window.confirm(`Delete "${p.title}"?`) && setList(list.filter(x => x.id !== p.id))}>Delete</button>
          </li>
        ))}
      </ul>
      {!shown.length && <p className="text-slate-400">{list.length ? 'No problems match. Clear the search or filter.' : 'Add your first solved problem to start your streak.'}</p>}
    </section>
  )
}
