
import React, { useMemo, useState } from 'react'
import { useLottery } from '../state/LotteryContext'
import { emailRx, phoneRx, isPastOrToday } from '../utils/validation'
import Input from './ui/Input'
import Button from './ui/Button'

type Form = { name: string; dob: string; email: string; phone: string }
const empty: Form = { name: '', dob: '', email: '', phone: '' }

export default function RegisterForm() {
  const { addParticipant } = useLottery()
  const [form, setForm] = useState<Form>(empty)
  const [touched, setTouched] = useState<Record<keyof Form, boolean>>({ name: false, dob: false, email: false, phone: false })
  const [uniqueErr, setUniqueErr] = useState<string>('')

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

  const set = (k: keyof Form) => (e: React.ChangeEvent<HTMLInputElement>) => setForm({ ...form, [k]: e.target.value })
  const blur = (k: keyof Form) => () => setTouched({ ...touched, [k]: true })

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    setTouched({ name: true, dob: true, email: true, phone: true })
    setUniqueErr('')
    if (!isValid) return
    const ok = addParticipant(form)
    if (!ok) { setUniqueErr('User with this email already exists'); return }
    setForm(empty); setTouched({ name: false, dob: false, email: false, phone: false })
  }

  const onKeyDown = (e: React.KeyboardEvent<HTMLFormElement>) => {
    if (e.key === 'Enter') submit(e)
  }

  return (
    <form onSubmit={submit} onKeyDown={onKeyDown} className="bg-white p-6 rounded border">
      <h3 className="font-semibold text-gray-700 mb-4">REGISTER FORM</h3>
      <Input label="Name" value={form.name} onChange={set('name')} onBlur={blur('name')} error={touched.name ? errors.name : ''} placeholder="Enter user name" />
      <Input label="Date of Birth" type="date" value={form.dob} onChange={set('dob')} onBlur={blur('dob')} error={touched.dob ? errors.dob : ''} />
      <Input label="Email" value={form.email} onChange={set('email')} onBlur={blur('email')} error={touched.email ? errors.email : ''} placeholder="Enter email" />
      <Input label="Phone number" value={form.phone} onChange={set('phone')} onBlur={blur('phone')} error={touched.phone ? errors.phone : ''} placeholder="(063) 555-55-55" />
      {uniqueErr && <p className="text-sm text-red-600 mb-2">{uniqueErr}</p>}
      <div className="text-right"><Button type="submit">Save</Button></div>
    </form>
  )
}
