
import WinnersBlock from './components/WinnersBlock'
import RegisterForm from './components/RegisterForm'
import ParticipantsTable from './components/ParticipantsTable'
import { LotteryProvider } from './state/LotteryContext'

export default function App() {
  return (
    <LotteryProvider>
      <div className="max-w-4xl mx-auto py-10 space-y-6">
        <WinnersBlock />
        <RegisterForm />
        <ParticipantsTable />
      </div>
    </LotteryProvider>
  )
}
