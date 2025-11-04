
import { useLottery } from '../state/LotteryContext'

export default function WinnersBar() {
  const { winners, newWinner, removeWinner, canAddWinner } = useLottery()

  return (
    <div className="flex items-center gap-3">
      <div className="flex flex-wrap gap-2">
        {winners.length === 0 && (
          <span className="text-gray-400">Winners</span>
        )}
        {winners.map(w => (
          <span key={w.id}
            className="px-2 py-1 rounded bg-sky-100 text-sky-700 text-sm inline-flex items-center gap-2">
            {w.name}
            <button
              className="text-sky-700/80 hover:text-red-600"
              onClick={() => removeWinner(w.id)}
              aria-label={`Remove ${w.name}`}
            >×</button>
          </span>
        ))}
      </div>

      <button
        className="ml-auto px-4 py-2 rounded bg-sky-500 text-white disabled:opacity-50"
        disabled={!canAddWinner}
        onClick={newWinner}
      >
        New winner
      </button>
    </div>
  )
}
