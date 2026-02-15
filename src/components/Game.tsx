import { useState, useRef, useEffect, useCallback } from 'react'
import { generateWord, generateNudges, guessPOS, type POS } from '../engine'
import { saveStory, type SavedStory } from '../gallery'
import './Game.css'

const TARGET = 100

interface StoryWord {
  word: string
  isUser: boolean
  pos: POS
  visible: boolean
}

export default function Game({ onBack }: { onBack: () => void }) {
  const [words, setWords] = useState<StoryWord[]>([])
  const [input, setInput] = useState('')
  const [nudges, setNudges] = useState<string[]>([])
  const [isFinished, setIsFinished] = useState(false)
  const [isSaved, setIsSaved] = useState(false)
  const [isReading, setIsReading] = useState(false)
  const [showShareToast, setShowShareToast] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const storyRef = useRef<HTMLDivElement>(null)
  const isUserTurn = words.length % 2 === 0

  const scrollToBottom = () => {
    if (storyRef.current) {
      storyRef.current.scrollTop = storyRef.current.scrollHeight
    }
  }

  useEffect(() => { scrollToBottom() }, [words])
  useEffect(() => {
    if (isUserTurn && !isFinished) inputRef.current?.focus()
  }, [isUserTurn, isFinished])

  const addWord = useCallback((word: string, isUser: boolean) => {
    const pos = guessPOS(word)
    setWords(prev => {
      const next = [...prev, { word, isUser, pos, visible: false }]
      // Animate in
      setTimeout(() => {
        setWords(p => p.map((w, i) => i === next.length - 1 ? { ...w, visible: true } : w))
      }, 50)
      if (next.length >= TARGET) {
        setTimeout(() => setIsFinished(true), 600)
      }
      return next
    })
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const word = input.trim().split(/\s+/)[0] // only first word
    if (!word || isFinished) return

    addWord(word, true)
    setInput('')
    setNudges([])

    // Internet responds after brief delay
    if (words.length + 1 < TARGET) {
      setTimeout(() => {
        const allWords = [...words.map(w => ({ word: w.word, pos: w.pos })), { word, pos: guessPOS(word) }]
        const internetWord = generateWord(allWords)
        addWord(internetWord, false)
      }, 300 + Math.random() * 400)
    }
  }

  const handleNudge = () => {
    const posWords = words.map(w => ({ word: w.word, pos: w.pos }))
    setNudges(generateNudges(posWords))
  }

  const useNudge = (word: string) => {
    setInput(word)
    setNudges([])
    inputRef.current?.focus()
  }

  const handleSave = () => {
    const story: SavedStory = {
      id: Date.now().toString(36),
      words: words.map(w => ({ word: w.word, isUser: w.isUser })),
      date: new Date().toISOString().slice(0, 10),
    }
    saveStory(story)
    setIsSaved(true)
  }

  const handleShare = () => {
    const text = words.map(w => w.word).join(' ')
    const shareText = `📝 One Word Story:\n\n${text}\n\nWrite yours → ${window.location.origin}`
    if (navigator.share) {
      navigator.share({ title: 'One Word Story', text: shareText }).catch(() => {})
    } else {
      navigator.clipboard.writeText(shareText)
      setShowShareToast(true)
      setTimeout(() => setShowShareToast(false), 2000)
    }
  }

  const handleReadAloud = () => {
    if (isReading) {
      speechSynthesis.cancel()
      setIsReading(false)
      return
    }
    const text = words.map(w => w.word).join(' ')
    const u = new SpeechSynthesisUtterance(text)
    u.rate = 0.9
    u.onend = () => setIsReading(false)
    setIsReading(true)
    speechSynthesis.speak(u)
  }

  const progress = Math.min((words.length / TARGET) * 100, 100)

  return (
    <div className="game">
      <header className="game-header">
        <button className="game-back" onClick={onBack}>← back</button>
        <div className="game-progress-wrap">
          <div className="game-progress">
            <div className="game-progress-bar" style={{ width: `${progress}%` }} />
          </div>
          <span className="game-word-count">{words.length}/{TARGET}</span>
        </div>
      </header>

      <div className="game-paper" ref={storyRef}>
        <div className="game-story">
          {words.map((w, i) => (
            <span
              key={i}
              className={`story-word ${w.isUser ? 'user-word' : 'internet-word'} ${w.visible ? 'visible' : ''}`}
            >
              {w.word}{' '}
            </span>
          ))}
          {!isFinished && isUserTurn && (
            <span className="story-cursor">|</span>
          )}
          {!isFinished && !isUserTurn && (
            <span className="story-typing">
              <span className="typing-dot">.</span>
              <span className="typing-dot">.</span>
              <span className="typing-dot">.</span>
            </span>
          )}
        </div>
      </div>

      {!isFinished ? (
        <div className="game-input-area">
          {nudges.length > 0 && (
            <div className="nudges">
              {nudges.map((n, i) => (
                <button key={i} className="nudge-btn" onClick={() => useNudge(n)}>{n}</button>
              ))}
            </div>
          )}
          <form onSubmit={handleSubmit} className="game-form">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder={isUserTurn ? 'Type a word...' : 'Waiting...'}
              disabled={!isUserTurn}
              className="game-input"
              autoComplete="off"
              autoCapitalize="off"
            />
            <button type="submit" disabled={!isUserTurn || !input.trim()} className="btn btn-primary game-submit">
              Add
            </button>
            <button type="button" onClick={handleNudge} className="btn btn-nudge" title="Suggest words">
              💡
            </button>
          </form>
        </div>
      ) : (
        <div className="game-finished">
          <p className="finished-label">✨ Story complete! ✨</p>
          <div className="finished-actions">
            {!isSaved && <button className="btn btn-primary" onClick={handleSave}>Save Story</button>}
            {isSaved && <span className="saved-check">✓ Saved</span>}
            <button className="btn btn-secondary" onClick={handleShare}>Share</button>
            <button className="btn btn-secondary" onClick={handleReadAloud}>
              {isReading ? '⏹ Stop' : '🔊 Read Aloud'}
            </button>
            <button className="btn btn-secondary" onClick={onBack}>New Story</button>
          </div>
          {showShareToast && <p className="toast">Copied to clipboard!</p>}
        </div>
      )}
    </div>
  )
}
