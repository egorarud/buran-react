import './App.css'
import Header from './components/Header/Header'
import Team from './components/Team/Team'
import { admins, players } from './assets/data/data'
import Hero from './components/Hero/Hero'
import Media from './components/Media/Media'
import Contacts from './components/Contacts/Contacts'
import Footer from './components/Footer/Footer'
import Calendar from './components/Calendar/calendar'

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Team admins={admins} players={players} />
        <Calendar />
        <Media />
        <Contacts />
      </main>
      <Footer />
    </>
  )
}

export default App
