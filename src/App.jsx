
import { useEffect } from 'react'
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
} from 'react-router-dom'

import { MusicProvider } from './context/MusicContext'

import Welcome from './pages/Welcome/Welcome'
import Home from './pages/Home/Home'
import OurStory from './pages/OurStory/OurStory'
import Letters from './pages/Letters/Letters'
import Reasons from './pages/Reasons/Reasons'
import Soundtrack from './pages/Soundtrack/Soundtrack'
import FinalSurprise from './pages/FinalSurprise/FinalSurprise'

import MusicPlayer from './components/common/MusicPlayer'

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])

  return null
}

function AppRoutes() {
  return (
    <>
      <ScrollToTop />
      <MusicPlayer />

      <Routes>
        <Route path="/" element={<Welcome />} />
        <Route path="/home" element={<Home />} />
        <Route path="/our-story" element={<OurStory />} />
        <Route path="/letters" element={<Letters />} />
        <Route path="/reasons" element={<Reasons />} />
        <Route path="/soundtrack" element={<Soundtrack />} />
        <Route path="/final-surprise" element={<FinalSurprise />} />
      </Routes>
    </>
  )
}

function App() {
  return (
    <MusicProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </MusicProvider>
  )
}

export default App
