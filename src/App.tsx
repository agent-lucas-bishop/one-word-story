import { useState } from 'react'
import Game from './components/Game'
import Gallery from './components/Gallery'
import './App.css'

type View = 'home' | 'game' | 'gallery'

export default function App() {
  const [view, setView] = useState<View>('home')

  if (view === 'game') return <Game onBack={() => setView('home')} />
  if (view === 'gallery') return <Gallery onBack={() => setView('home')} />

  return (
    <div className="home">
      <div className="ink-splatter" style={{ top: '5%', left: '8%', transform: 'rotate(-15deg)' }}>●</div>
      <div className="ink-splatter" style={{ bottom: '10%', right: '5%', transform: 'rotate(30deg)', fontSize: '80px' }}>●</div>
      <div className="ink-splatter" style={{ top: '60%', left: '3%', fontSize: '40px' }}>•</div>

      <div className="home-content">
        <h1 className="home-title">One Word Story</h1>
        <p className="home-subtitle">You and the internet build a story together.<br/>One word at a time.</p>

        <div className="home-demo">
          <span className="demo-user">Once</span>{' '}
          <span className="demo-internet">the</span>{' '}
          <span className="demo-user">enormous</span>{' '}
          <span className="demo-internet">dragon</span>{' '}
          <span className="demo-user">accidentally</span>{' '}
          <span className="demo-internet">ate</span>{' '}
          <span className="demo-cursor">|</span>
        </div>

        <div className="home-buttons">
          <button className="btn btn-primary" onClick={() => setView('game')}>
            Start Writing
          </button>
          <button className="btn btn-secondary" onClick={() => setView('gallery')}>
            Story Gallery
          </button>
        </div>

        <div className="home-how">
          <h3>How it works</h3>
          <ol>
            <li>You type a word</li>
            <li>The internet adds a word</li>
            <li>Repeat until 100 words</li>
            <li>Marvel at the beautiful chaos</li>
          </ol>
        </div>
      </div>

      <footer className="home-footer">
        <p>No AI. No servers. Just vibes and a word engine.</p>
      </footer>
    </div>
  )
}
