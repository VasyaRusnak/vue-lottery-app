
import React, { createContext, useContext, useMemo, useState } from 'react'
import type { Participant, Winner } from '../types'

type Ctx = {
  participants: Participant[]
  winners: Winner[]
  canAddWinner: boolean
  addParticipant: (p: Omit<Participant, 'id'>) => void
  newWinner: () => void
  removeWinner: (id: string) => void
}

const LotteryContext = createContext<Ctx | null>(null)

export const LotteryProvider: React.FC<{children: React.ReactNode}> = ({ children }) => {
  const [participants, setParticipants] = useState<Participant[]>([])
  const [winners, setWinners] = useState<Winner[]>([])

  const canAddWinner = useMemo(
    () => participants.length > 0 && winners.length < 3,
    [participants.length, winners.length]
  )

  const addParticipant: Ctx['addParticipant'] = (p) => {
    const id = crypto.randomUUID()
    setParticipants(prev => [...prev, { id, ...p }])
  }

  const newWinner = () => {
    if (!canAddWinner) return
    const pool = participants.filter(p => !winners.some(w => w.id === p.id))
    if (pool.length === 0) return
    const pick = pool[Math.floor(Math.random() * pool.length)]
    setWinners(prev => [...prev, pick])
  }

  const removeWinner = (id: string) => {
    setWinners(prev => prev.filter(w => w.id !== id))
  }

  const value = { participants, winners, canAddWinner, addParticipant, newWinner, removeWinner }
  return <LotteryContext.Provider value={value}>{children}</LotteryContext.Provider>
}

export const useLottery = () => {
  const ctx = useContext(LotteryContext)
  if (!ctx) throw new Error('useLottery must be used within LotteryProvider')
  return ctx
}
