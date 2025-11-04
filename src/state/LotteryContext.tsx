
import React, { createContext, useContext, useMemo } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'
import type { Participant, Winner } from '../types'

type Ctx = {
  participants: Participant[]
  winners: Winner[]
  addParticipant: (p: Omit<Participant, 'id'>) => boolean
  updateParticipant: (id: string, data: Omit<Participant, 'id'>) => void
  deleteParticipant: (id: string) => void
  winnersLimit: boolean
  addWinner: () => void
  removeWinner: (id: string) => void
}

const LotteryContext = createContext<Ctx | null>(null)

export const LotteryProvider: React.FC<{children: React.ReactNode}> = ({ children }) => {
  const [participants, setParticipants] = useLocalStorage<Participant[]>('participants', [])
  const [winners, setWinners] = useLocalStorage<Winner[]>('winners', [])

  const winnersLimit = winners.length >= 3

  const addParticipant = (p: Omit<Participant, 'id'>) => {
    if (participants.some(x => x.email === p.email)) return false
    setParticipants([...participants, { id: crypto.randomUUID(), ...p }])
    return true
  }

  const updateParticipant = (id: string, data: Omit<Participant, 'id'>) => {
    setParticipants(prev => prev.map(p => p.id === id ? { ...p, ...data } : p))
  }

  const deleteParticipant = (id: string) => {
    setParticipants(prev => prev.filter(p => p.id !== id))
    setWinners(prev => prev.filter(w => w.id !== id))
  }

  const addWinner = () => {
    if (participants.length === 0 || winnersLimit) return
    const remaining = participants.filter(p => !winners.some(w => w.id === p.id))
    if (remaining.length === 0) return
    const pick = remaining[Math.floor(Math.random() * Math.random() * remaining.length)]
    setWinners([...winners, pick])
  }

  const removeWinner = (id: string) => setWinners(prev => prev.filter(w => w.id !== id))

  const value = useMemo(() => ({
    participants, winners, addParticipant, updateParticipant, deleteParticipant,
    addWinner, removeWinner, winnersLimit
  }), [participants, winners])

  return <LotteryContext.Provider value={value}>{children}</LotteryContext.Provider>
}

export const useLottery = () => {
  const ctx = useContext(LotteryContext)
  if (!ctx) throw new Error('useLottery must be used within LotteryProvider')
  return ctx
}
