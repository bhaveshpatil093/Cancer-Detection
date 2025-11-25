import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Header from './components/common/Header'
import Footer from './components/common/Footer'
import HomePage from './pages/HomePage'
import SelectionPage from './pages/SelectionPage'
import SkinCancerPage from './pages/SkinCancerPage'
import LungCancerPage from './pages/LungCancerPage'
import MethodologyPage from './pages/MethodologyPage'
import PerformancePage from './pages/PerformancePage'
import DisclaimerPage from './pages/DisclaimerPage'

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/select" element={<SelectionPage />} />
            <Route path="/skin-cancer" element={<SkinCancerPage />} />
            <Route path="/lung-cancer" element={<LungCancerPage />} />
            <Route path="/methodology" element={<MethodologyPage />} />
            <Route path="/performance" element={<PerformancePage />} />
            <Route path="/disclaimer" element={<DisclaimerPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  )
}

export default App

