import { Footer } from './components/Footer.jsx'
import { Header } from './components/Header.jsx'
import { Routes, Route } from 'react-router'
import { lazy, Suspense} from 'react'
import './App.css'


const QrGenerator = lazy(() => import('./pages/Generator.jsx'))

function App() {

  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<QrGenerator />} />
      </Routes>
      <Footer/>
    </>
  )
}

export default App
