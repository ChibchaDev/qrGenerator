import { Footer } from './components/Footer.jsx'
import { Header } from './components/Header.jsx'
import { Routes, Route } from 'react-router'
import { lazy, Suspense} from 'react'
import './App.css'


const QrGenerator = lazy(() => import('./pages/Generator.jsx'))
const MyCodes = lazy(() => import('./pages/MyCodes.jsx'))

function App() {

  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<QrGenerator />} />
        <Route path="/mycodes" element={<MyCodes />} />
      </Routes>
      <Footer/>
    </>
  )
}

export default App
