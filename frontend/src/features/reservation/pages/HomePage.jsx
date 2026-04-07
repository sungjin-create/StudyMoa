import AppHeader from '../components/AppHeader'
import FeatureList from '../components/FeatureList'
import HeroSection from '../components/HeroSection'
import ReservationSteps from '../components/ReservationSteps'

function HomePage({ userName, onLogout, onMoveToReservation }) {
  return (
    <div className="app-shell">
      <AppHeader userName={userName} onLogout={onLogout} />

      <main>
        <HeroSection onMoveToReservation={onMoveToReservation} />
        <FeatureList />
        <ReservationSteps />
      </main>
    </div>
  )
}

export default HomePage
