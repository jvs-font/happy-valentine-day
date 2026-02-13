import { useRef, useState } from 'react'
import { NavLink, Route, Routes } from 'react-router-dom'
import './App.css'
import Gallery from './pages/Gallery.jsx'
import Home from './pages/Home.jsx'

function App() {
  const audioRef = useRef(null)
  const [musicOn, setMusicOn] = useState(false)

  const toggleMusic = async () => {
    const el = audioRef.current
    if (!el) return

    if (musicOn) {
      el.pause()
      setMusicOn(false)
      return
    }

    try {
      await el.play()
      setMusicOn(true)
    } catch {
      setMusicOn(false)
    }
  }

  return (
    <div className="page">
      <nav className="top-nav">
        <div className="brand">For my Valentine</div>
        <div className="nav-links">
          <NavLink className="nav-link" to="/">
            Home
          </NavLink>
          <NavLink className="nav-link" to="/gallery">
            Gallery
          </NavLink>
          <button
            type="button"
            className={`music-toggle ${musicOn ? 'music-toggle--on' : ''}`}
            onClick={toggleMusic}
          >
            {musicOn ? 'Music: On' : 'Music: Off'}
          </button>
        </div>
      </nav>

      <audio
        ref={audioRef}
        src="/music.wav"
        loop
        preload="auto"
      />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/gallery" element={<Gallery />} />
      </Routes>

      <footer className="footer">
        <p>
          Made with love,
          <span className="accent"> only for you.</span>
        </p>
      </footer>
    </div>
  )
}

export default App
