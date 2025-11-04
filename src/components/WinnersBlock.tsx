
import React from 'react'
import { useLottery } from '../state/LotteryContext'
import WinnerBadge from './WinnerBadge'
import Button from './ui/Button'

export default function WinnersBlock() {
  const { winners, removeWinner, addWinner, winnersLimit, participants } = useLottery()

  return (
    <div className="bg-white p-4 rounded border flex items-center gap-3">
      <div className="flex flex-wrap gap-2">
        {winners.length === 0 && <span className="text-gray-400">Winners</span>}
        {winners.map(w => <WinnerBadge key={w.id} w={w} onRemove={removeWinner} />)}
      </div>
      <Button className="ml-auto" disabled={winnersLimit || participants.length === 0} onClick={addWinner}>
        New winner
      </Button>
    </div>
  )
}
