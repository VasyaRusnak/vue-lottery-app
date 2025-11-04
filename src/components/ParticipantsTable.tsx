
import React, { useMemo, useState } from 'react'
import { useLottery } from '../state/LotteryContext'
import SearchBar from './ui/SearchBar'
import Modal from './ui/Modal'
import Input from './ui/Input'
import Button from './ui/Button'
import { emailRx, phoneRx, isPastOrToday } from '../utils/validation'

type SortKey = 'name' | 'dob'
type SortDir = 'asc' | 'desc'

export default function ParticipantsTable() {
  const { participants, updateParticipant, deleteParticipant } = useLottery()
  const [term, setTerm] = useState('')
  const [sortKey, setSortKey] = useState<SortKey>('name')
  const [sortDir, setSortDir] = useState<SortDir>('asc')

  const [editId, setEditId] = useState<string | null>(null)
  const [delId, setDelId] = useState<string | null>(null)

  const filtered = useMemo(() => {
    const t = term.trim().toLowerCase()
    return participants.filter(p => p.name.toLowerCase().includes(t))
  }, [participants, term])

  const sorted = useMemo(() => {
    const arr = [...filtered]
    arr.sort((a,b) => {
      const va = sortKey === 'name' ? a.name.toLowerCase() : a.dob
      const vb = sortKey === 'name' ? b.name.toLowerCase() : b.dob
      if (va < vb) return sortDir === 'asc' ? -1 : 1
      if (va > vb) return sortDir === 'asc' ? 1 : -1
      return 0
    })
    return arr
  }, [filtered, sortKey, sortDir])

  const toggleSort = (key: SortKey) => {
    if (key === sortKey) setSortDir(prev => prev === 'asc' ? 'desc' : 'asc')
    else { setSortKey(key); setSortDir('asc') }
  }

  const editing = participants.find(p => p.id === editId)
  const deleting = participants.find(p => p.id === delId)

  return (
    <div className="bg-white p-6 rounded border">
      <SearchBar onFilter={setTerm} />

      <table className="w-full text-sm">
        <thead className="text-gray-500">
          <tr className="text-left">
            <th className="py-2 pr-4">#</th>
            <th className="py-2 pr-4">
              <button className="underline text-sky-700" onClick={() => toggleSort('name')}>
                Name {sortKey==='name' ? (sortDir==='asc' ? '↑' : '↓') : ''}
              </button>
            </th>
            <th className="py-2 pr-4">
              <button className="underline text-sky-700" onClick={() => toggleSort('dob')}>
                Date of Birth {sortKey==='dob' ? (sortDir==='asc' ? '↑' : '↓') : ''}
              </button>
            </th>
            <th className="py-2 pr-4">Email</th>
            <th className="py-2 pr-4">Phone</th>
            <th className="py-2 pr-4">Edit</th>
            <th className="py-2 pr-4">Delete</th>
          </tr>
        </thead>
        <tbody>
          {sorted.length === 0 && (
            <tr><td colSpan={7} className="py-4 text-gray-400">No participants</td></tr>
          )}
          {sorted.map((p, i) => (
            <tr key={p.id} className="border-t">
              <td className="py-2 pr-4">{i + 1}</td>
              <td className="py-2 pr-4">{p.name}</td>
              <td className="py-2 pr-4">{p.dob}</td>
              <td className="py-2 pr-4">{p.email}</td>
              <td className="py-2 pr-4">{p.phone}</td>
              <td className="py-2 pr-4"><Button onClick={() => setEditId(p.id)}>Edit</Button></td>
              <td className="py-2 pr-4"><Button className="bg-red-500 hover:bg-red-600" onClick={() => setDelId(p.id)}>Delete</Button></td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Edit Modal */}
      {editing && (
        <EditModal
          participant={editing}
          onClose={() => setEditId(null)}
          onSave={(data) => { updateParticipant(editing.id, data); setEditId(null) }}
        />
      )}

      {/* Delete Modal */}
      {deleting && (
        <Modal title="Confirm deletion" onClose={() => setDelId(null)}>
          <p className="mb-4">
            Ви дійсно бажаєте видалити учасника "<b>{deleting.name}</b>", "<b>{deleting.email}</b>"?
          </p>
          <div className="flex gap-2 justify-end">
            <Button className="bg-gray-400 hover:bg-gray-500" onClick={() => setDelId(null)}>Ні</Button>
            <Button className="bg-red-500 hover:bg-red-600" onClick={() => { deleteParticipant(deleting.id); setDelId(null) }}>Так</Button>
          </div>
        </Modal>
      )}
    </div>
  )
}

function EditModal({ participant, onClose, onSave }:
  { participant: { name: string; dob: string; email: string; phone: string }
  , onClose: () => void
  , onSave: (data: { name: string; dob: string; email: string; phone: string }) => void }) {

  const [form, setForm] = useState({ ...participant })
  const [touched, setTouched] = useState({ name: false, dob: false, email: false, phone: false })

  const errors = useMemo(() => {
    const e: Partial<Record<keyof typeof form, string>> = {}
    if (!form.name.trim()) e.name = 'Name is required'
    if (!form.dob) e.dob = 'Date of birth is required'
    else if (!isPastOrToday(form.dob)) e.dob = 'Date must not be in the future'
    if (!emailRx.test(form.email)) e.email = 'Invalid email'
    if (!phoneRx.test(form.phone)) e.phone = 'Invalid phone'
    return e
  }, [form])

  const isValid = Object.keys(errors).length === 0

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) => setForm({ ...form, [k]: e.target.value })
  const blur = (k: keyof typeof form) => () => setTouched({ ...touched, [k]: true })

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    setTouched({ name: true, dob: true, email: true, phone: true })
    if (!isValid) return
    onSave(form)
  }

  return (
    <Modal title="Edit participant" onClose={onClose}>
      <form onSubmit={submit}>
        <Input label="Name" value={form.name} onChange={set('name')} onBlur={blur('name')} error={touched.name ? errors.name : ''} />
        <Input label="Date of Birth" type="date" value={form.dob} onChange={set('dob')} onBlur={blur('dob')} error={touched.dob ? errors.dob : ''} />
        <Input label="Email" value={form.email} onChange={set('email')} onBlur={blur('email')} error={touched.email ? errors.email : ''} />
        <Input label="Phone" value={form.phone} onChange={set('phone')} onBlur={blur('phone')} error={touched.phone ? errors.phone : ''} />
        <div className="flex justify-end gap-2 mt-2">
          <Button type="button" className="bg-gray-400 hover:bg-gray-500" onClick={onClose}>Cancel</Button>
          <Button type="submit">Update</Button>
        </div>
      </form>
    </Modal>
  )
}
