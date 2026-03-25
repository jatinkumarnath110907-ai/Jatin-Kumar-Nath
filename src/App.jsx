import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import SubmitTicket from './pages/SubmitTicket'
import ChatWidget from './components/ChatWidget'
import { useTranslation } from 'react-i18next'

function App() {
  const { t } = useTranslation();

  return (
    <div className="app-container">
      <Navbar />
      
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/submit-ticket" element={<SubmitTicket />} />
          {/* Add more routes as needed */}
        </Routes>
      </main>

      <ChatWidget />

      <footer className="footer">
        <p>{t('footer_text')}</p>
      </footer>
    </div>
  )
}

export default App
