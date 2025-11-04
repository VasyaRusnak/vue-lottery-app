
import WinnersBar from './components/WinnersBar'
import RegisterForm from './components/RegisterForm'
import ParticipantsTable from './components/ParticipantsTable'
import { LotteryProvider } from './state/LotteryContext'

export default function App() {
  return (
    <LotteryProvider>
      <div className="max-w-3xl mx-auto py-10 space-y-6">
        <div className="bg-white p-4 rounded border">
          <WinnersBar />
        </div>

        <RegisterForm />

        <ParticipantsTable />
      </div>
    </LotteryProvider>
  )
}
