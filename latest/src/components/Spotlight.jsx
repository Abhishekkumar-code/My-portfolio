import React, { useState, useEffect, useRef } from 'react'
import {
  FaSearch,
  FaGithub,
  FaStickyNote,
  FaFilePdf,
  FaLaptopCode,
  FaSpotify,
  FaEnvelope,
  FaTerminal,
  FaLinkedin,
  FaHome,
  FaTrophy,
  FaCog
} from 'react-icons/fa'
import './spotlight.scss'

const ACTIONS = [
  { id: 'home', label: 'Home Overview', hint: 'Quick launch & summary', icon: <FaHome /> },
  { id: 'github', label: 'GitHub Projects', hint: 'View repositories & demos', icon: <FaGithub /> },
  { id: 'skills', label: 'Skills & Tech Stack', hint: 'MERN, GenAI & tools', icon: <FaLaptopCode /> },
  { id: 'achievements', label: 'Achievements & Certificates', hint: 'Hackathon & Khalsa College wins', icon: <FaTrophy /> },
  { id: 'note', label: 'Notes (profile.config.ts)', hint: 'Experience & background', icon: <FaStickyNote /> },
  { id: 'resume', label: 'Resume (PDF)', hint: 'View or download resume', icon: <FaFilePdf /> },
  { id: 'contact', label: 'Contact & Mail', hint: 'Email, phone & socials', icon: <FaEnvelope /> },
  { id: 'terminal', label: 'Terminal', hint: 'Interactive CLI portfolio', icon: <FaTerminal /> },
  { id: 'spotify', label: 'Spotify Playlist', hint: 'Coding chill mix', icon: <FaSpotify /> },
  { id: 'settings', label: 'System Settings', hint: 'Wallpaper, brightness & display', icon: <FaCog /> },
  {
    id: 'linkedin',
    label: 'LinkedIn Profile',
    hint: 'Open external profile',
    icon: <FaLinkedin />,
    external: 'https://www.linkedin.com/in/abhishekdev-kumar/'
  }
]

const Spotlight = ({ isOpen, onClose, onSelectWindow }) => {
  const [query, setQuery] = useState('')
  const inputRef = useRef(null)

  useEffect(() => {
    if (isOpen) {
      setQuery('')
      setTimeout(() => inputRef.current?.focus(), 20)
    }
  }, [isOpen])

  if (!isOpen) return null

  const filtered = ACTIONS.filter(
    (item) =>
      item.label.toLowerCase().includes(query.toLowerCase()) ||
      item.hint.toLowerCase().includes(query.toLowerCase())
  )

  const triggerAction = (item) => {
    if (item.external) {
      window.open(item.external, '_blank', 'noopener,noreferrer')
    } else {
      onSelectWindow(item.id)
    }
    onClose()
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      onClose()
    } else if (e.key === 'Enter' && filtered.length > 0) {
      triggerAction(filtered[0])
    }
  }

  return (
    <div className="spotlight-backdrop" onClick={onClose}>
      <div className="spotlight-box" onClick={(e) => e.stopPropagation()} onKeyDown={handleKeyDown}>
        <div className="spotlight-input-row">
          <FaSearch className="search-icon" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Spotlight Search — projects, skills, resume, terminal..."
          />
          <kbd>ESC</kbd>
        </div>

        <div className="spotlight-results">
          {filtered.length === 0 ? (
            <div className="spotlight-empty">No matching apps found</div>
          ) : (
            filtered.map((item) => (
              <button
                key={item.id}
                type="button"
                className="spotlight-item"
                onClick={() => triggerAction(item)}
              >
                <span className="item-icon">{item.icon}</span>
                <div className="item-text">
                  <span className="item-label">{item.label}</span>
                  <span className="item-hint">{item.hint}</span>
                </div>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  )
}

export default Spotlight
