
import { useLottery } from '../state/LotteryContext'

export default function ParticipantsTable() {
  const { participants } = useLottery()

  return (
    <div className="bg-white p-6 rounded border">
      <table className="w-full text-sm">
        <thead className="text-gray-500">
          <tr className="text-left">
            <th className="py-2 pr-4">#</th>
            <th className="py-2 pr-4">Name</th>
            <th className="py-2 pr-4">Date of Birth</th>
            <th className="py-2 pr-4">Email</th>
            <th className="py-2 pr-4">Phone number</th>
          </tr>
        </thead>
        <tbody>
          {participants.length === 0 && (
            <tr><td colSpan={5} className="py-4 text-gray-400">No participants yet</td></tr>
          )}
          {participants.map((p, i) => (
            <tr key={p.id} className="border-t">
              <td className="py-2 pr-4">{i + 1}</td>
              <td className="py-2 pr-4">{p.name}</td>
              <td className="py-2 pr-4">{p.dob}</td>
              <td className="py-2 pr-4">{p.email}</td>
              <td className="py-2 pr-4">{p.phone}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
