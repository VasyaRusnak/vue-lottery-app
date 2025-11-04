
import { useMemo, useState } from 'react'
import { useLottery } from '../state/LotteryContext'
import { emailRx, phoneRx, isPastOrToday } from '../utils/validation'

type Form = { name: string; dob: string; email: string; phone: string }
const empty: Form = { name: '', dob: '', email: '', phone: '' }

export default function RegisterForm() {
  const { addParticipant } = useLottery()
  const [form, setForm] = useState<Form>(empty)
  const [touched, setTouched] = useState<Record<keyof Form, boolean>>({
    name: false, dob: false, email: false, phone: false
  })

  const errors = useMemo(() => {
    const e: Partial<Record<keyof Form, string>> = {}
    if (!form.name.trim()) e.name = 'Name is required'
    if (!form.dob) e.dob = 'Date of birth is required'
    else if (!isPastOrToday(form.dob)) e.dob = 'Date must not be in the future'
    if (!emailRx.test(form.email)) e.email = 'Invalid email'
    if (!phoneRx.test(form.phone)) e.phone = 'Invalid phone'
    return e
  }, [form])

  const isValid = Object.keys(errors).length === 0

  const onChange = (k: keyof Form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm({ ...form, [k]: e.target.value })

  const onBlur = (k: keyof Form) => () =>
    setTouched(prev => ({ ...prev, [k]: true }))

  const save = (e: React.FormEvent) => {
    e.preventDefault()
    setTouched({ name: true, dob: true, email: true, phone: true })
    if (!isValid) return
    addParticipant(form)
    setForm(empty)
    setTouched({ name: false, dob: false, email: false, phone: false })
  }

  const fieldCls = (k: keyof Form) =>
    `block w-full rounded border px-3 py-2 outline-none
     ${touched[k] && errors[k] ? 'border-red-400 focus:ring-1 focus:ring-red-400' : 'border-gray-300 focus:ring-1 focus:ring-sky-400'}`

  const hint = (k: keyof Form) =>
    touched[k] && errors[k] ? <p className="text-xs text-red-500 mt-1">{errors[k]}</p> : null

  return (
    <form onSubmit={save} className="bg-white p-6 rounded border space-y-4">
      <h3 className="font-semibold text-gray-700">REGISTER FORM</h3>
      <p className="text-sm text-gray-500">Please fill in all the fields.</p>

      <label className="block">
        <span className="text-sm text-gray-600">Name</span>
        <input className={fieldCls('name')}
               placeholder="Enter user name"
               value={form.name}
               onChange={onChange('name')}
               onBlur={onBlur('name')} />
        {hint('name')}
      </label>

      <label className="block">
        <span className="text-sm text-gray-600">Date of Birth</span>
        <input type="date" className={fieldCls('dob')}
               value={form.dob}
               onChange={onChange('dob')}
               onBlur={onBlur('dob')} />
        {hint('dob')}
      </label>

      <label className="block">
        <span className="text-sm text-gray-600">Email</span>
        <input className={fieldCls('email')}
               placeholder="Enter email"
               value={form.email}
               onChange={onChange('email')}
               onBlur={onBlur('email')} />
        {hint('email')}
      </label>

      <label className="block">
        <span className="text-sm text-gray-600">Phone number</span>
        <input className={fieldCls('phone')}
               placeholder="(063) 555-55-55"
               value={form.phone}
               onChange={onChange('phone')}
               onBlur={onBlur('phone')} />
        {hint('phone')}
      </label>

      <div className="text-right">
        <button className="px-4 py-2 rounded bg-sky-500 text-white">Save</button>
      </div>
    </form>
  )
}
