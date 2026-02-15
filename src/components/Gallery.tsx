import { useState } from 'react'
import { exampleStories, getSavedStories, deleteStory, type SavedStory } from '../gallery'
import './Gallery.css'

export default function Gallery({ onBack }: { onBack: () => void }) {
  const [saved, setSaved] = useState(getSavedStories)
  const [reading, setReading] = useState<string | null>(null)
  const [expanded, setExpanded] = useState<string | null>(null)

  const handleDelete = (id: string) => {
    deleteStory(id)
    setSaved(getSavedStories())
  }

  const handleRead = (story: SavedStory) => {
    if (reading === story.id) {
      speechSynthesis.cancel()
      setReading(null)
      return
    }
    const text = story.words.map(w => w.word).join(' ')
    const u = new SpeechSynthesisUtterance(text)
    u.rate = 0.9
    u.onend = () => setReading(null)
    setReading(story.id)
    speechSynthesis.speak(u)
  }

  const handleShare = (story: SavedStory) => {
    const text = story.words.map(w => w.word).join(' ')
    const shareText = `📝 One Word Story${story.title ? `: ${story.title}` : ''}:\n\n${text}\n\nWrite yours → ${window.location.origin}`
    if (navigator.share) {
      navigator.share({ title: 'One Word Story', text: shareText }).catch(() => {})
    } else {
      navigator.clipboard.writeText(shareText)
    }
  }

  return (
    <div className="gallery">
      <header className="gallery-header">
        <button className="game-back" onClick={onBack}>← back</button>
        <h1>Story Gallery</h1>
      </header>

      {saved.length > 0 && (
        <section className="gallery-section">
          <h2>Your Stories</h2>
          <div className="gallery-grid">
            {saved.map(story => (
              <StoryCard
                key={story.id}
                story={story}
                expanded={expanded === story.id}
                isReading={reading === story.id}
                onToggle={() => setExpanded(expanded === story.id ? null : story.id)}
                onRead={() => handleRead(story)}
                onShare={() => handleShare(story)}
                onDelete={() => handleDelete(story.id)}
              />
            ))}
          </div>
        </section>
      )}

      <section className="gallery-section">
        <h2>Featured Stories</h2>
        <div className="gallery-grid">
          {exampleStories.map(story => (
            <StoryCard
              key={story.id}
              story={story}
              expanded={expanded === story.id}
              isReading={reading === story.id}
              onToggle={() => setExpanded(expanded === story.id ? null : story.id)}
              onRead={() => handleRead(story)}
              onShare={() => handleShare(story)}
            />
          ))}
        </div>
      </section>
    </div>
  )
}

function StoryCard({
  story, expanded, isReading, onToggle, onRead, onShare, onDelete,
}: {
  story: SavedStory
  expanded: boolean
  isReading: boolean
  onToggle: () => void
  onRead: () => void
  onShare: () => void
  onDelete?: () => void
}) {
  const preview = story.words.slice(0, 15).map(w => w.word).join(' ')
  const full = story.words.map((w, i) => (
    <span key={i} className={w.isUser ? 'user-word' : 'internet-word'}>
      {w.word}{' '}
    </span>
  ))

  return (
    <div className={`story-card ${expanded ? 'expanded' : ''}`}>
      <div className="story-card-header" onClick={onToggle}>
        <h3>{story.title || 'Untitled Story'}</h3>
        <span className="story-date">{story.date}</span>
      </div>
      <div className="story-card-body" onClick={onToggle}>
        {expanded ? (
          <p className="story-full">{full}</p>
        ) : (
          <p className="story-preview">{preview}…</p>
        )}
      </div>
      {expanded && (
        <div className="story-card-actions">
          <button onClick={onRead}>{isReading ? '⏹ Stop' : '🔊 Read'}</button>
          <button onClick={onShare}>📋 Share</button>
          {onDelete && <button onClick={onDelete} className="delete-btn">🗑 Delete</button>}
        </div>
      )}
    </div>
  )
}
