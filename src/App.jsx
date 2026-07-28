import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <header>
        <h1>QR GENERATOR PRO</h1>
        <nav className='navHeader'>
          <a href="">Generator</a>
          <a href="">My Codes</a>
          <a href="">Templates</a>
        </nav>
      </header>
      <main className='container'>
        <section className='qrConfiguration'>
          <h2>Configuration</h2>
          <p>Customnize your QR code parameters.</p>

          <h3>Content Text or URL</h3>
          <input type="url" name="text" id="" />

          <h3>Size</h3>
          <input type="range" name="" id="" />

          <h3>Error Correction Level</h3>
          <button>L</button>
          <button>M</button>
          <button>Q</button>
          <button>H</button>
          <div className='qrColor'>
            <h3>Foreground</h3>
            <input type="color" name="" id="" />

            <h3>Background</h3>
            <input type="color" name="" id="" />
          </div>
          

          <h3>Center Logo</h3>
          <input type="file" src="" alt="" />

        </section>
        <section className='qrPreview'>
          <header>
            <img src="src/assets/hero.png" alt="" />
          </header>
          <footer>
            <button>PNG</button>
            <button>SVG</button>
            <button>Download PDF</button>
          </footer>
        </section>
      </main>
      <footer>
        <small>&copy; 2024 DevJobs. All rights reserved.</small>
      </footer>
    </>
  )
}

export default App
