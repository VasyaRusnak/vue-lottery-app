
export const emailRx = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
export const phoneRx = /^\(?\d{2,3}\)?[ -]?\d{3}[ -]?\d{2}[ -]?\d{2}$/

export function isPastOrToday(yyyyMmDd: string) {
  const d = new Date(yyyyMmDd)
  if (Number.isNaN(+d)) return false
  const today = new Date(); today.setHours(0,0,0,0)
  return d.getTime() <= today.getTime()
}
