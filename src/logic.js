export const LEVELS = ['Easy', 'Medium', 'Hard']
export const key = (d = new Date()) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
const shift = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n, 12)
export const countByDate = list => list.reduce((m, p) => ((m[p.date] = (m[p.date] || 0) + 1), m), {})
export function streaks(list, today = new Date()) {
  const days = countByDate(list)
  let current = 0, best = 0, run = 0, prev = null
  let d = shift(today, days[key(today)] ? 0 : -1)
  while (days[key(d)]) { current++; d = shift(d, -1) }
  for (const k of Object.keys(days).sort()) {
    run = prev && key(shift(new Date(prev + 'T12:00'), 1)) === k ? run + 1 : 1
    best = Math.max(best, run); prev = k
  }
  return { current, best }
}
export function heatDays(today = new Date()) {
  const total = 52 * 7 + today.getDay() + 1
  return Array.from({ length: total }, (_, i) => key(shift(today, i - total + 1)))
}
export const valid = p => !!p && typeof p.id === 'string' && typeof p.title === 'string' && !!p.title.trim() &&
  LEVELS.includes(p.level) && /^\d{4}-\d{2}-\d{2}$/.test(p.date) && typeof p.topic === 'string' &&
  typeof p.link === 'string' && (p.link === '' || /^https?:\/\//i.test(p.link))
