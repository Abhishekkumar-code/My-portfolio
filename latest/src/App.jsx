import React, { useState, useEffect, useCallback } from 'react'
import "./app.scss"
import Dock from './components/Dock'
import Nav from './components/Nav'
import Spotlight from './components/Spotlight'
import Github from './components/windows/Github'
import Note from './components/windows/Note'
import Resume from './components/windows/Resume'
import Spotify from './components/windows/Spotify'
import Terminalpot from './components/windows/Terminalpot'
import Skills from './components/windows/Skills'
import Contact from './components/windows/Contact'
import profile from "./assets/profile.jpeg"
import LikeButton from './components/LikeBUTTON.jsx'

const INITIAL_WINDOWS = {
  github: false,
  note: false,
  resume: false,
  spotify: false,
  terminal: false,
  skills: false,
  contact: false
}

const App = () => {
  const [windowstate, setwindowstate] = useState(INITIAL_WINDOWS)
  const [minimizedWindows, setMinimizedWindows] = useState({})
  const [windowOrder, setWindowOrder] = useState([
    'github',
    'note',
    'resume',
    'spotify',
    'terminal',
    'skills',
    'contact'
  ])
  const [spotlightOpen, setSpotlightOpen] = useState(false)

  const focusWindow = useCallback((name) => {
    setWindowOrder((prev) => [...prev.filter((w) => w !== name), name])
  }, [])

  const openWindow = useCallback((name) => {
    setwindowstate((state) => ({ ...state, [name]: true }))
    setMinimizedWindows((prev) => ({ ...prev, [name]: false }))
    focusWindow(name)
  }, [focusWindow])

  const minimizeWindow = useCallback((name) => {
    setMinimizedWindows((prev) => ({ ...prev, [name]: true }))
  }, [])

  const closeAllWindows = useCallback(() => {
    setwindowstate(INITIAL_WINDOWS)
    setMinimizedWindows({})
  }, [])

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setSpotlightOpen((prev) => !prev)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const getZIndex = (name) => 100 + windowOrder.indexOf(name)

  const sharedWindowProps = (name) => ({
    windowname: name,
    windowstate,
    setwindowstate,
    zIndex: getZIndex(name),
    onFocus: focusWindow,
    minimized: Boolean(minimizedWindows[name]),
    onMinimize: minimizeWindow
  })

  return (
    <div>
      <main>
        <Nav
          openWindow={openWindow}
          closeAllWindows={closeAllWindows}
          onOpenSpotlight={() => setSpotlightOpen(true)}
        />

        <div className="profile">
          <div className="profile__img-wrap">
            <img src={profile} alt="Abhishek Kumar" />
          </div>
          <div className="profile__info">
            <h1>Abhishek Kumar</h1>
            <p>Full-Stack Developer | Generative AI Engineer</p>
            <span className="profile__status">
              <span className="status-dot" />
              Open to Opportunities
            </span>
          </div>
          <LikeButton />
        </div>

        <Dock windowstate={windowstate} openWindow={openWindow} />

        <Spotlight
          isOpen={spotlightOpen}
          onClose={() => setSpotlightOpen(false)}
          onSelectWindow={openWindow}
        />

        {windowstate.github && <Github {...sharedWindowProps('github')} />}
        {windowstate.note && <Note {...sharedWindowProps('note')} />}
        {windowstate.resume && <Resume {...sharedWindowProps('resume')} />}
        {windowstate.spotify && <Spotify {...sharedWindowProps('spotify')} />}
        {windowstate.terminal && <Terminalpot {...sharedWindowProps('terminal')} openWindow={openWindow} />}
        {windowstate.skills && <Skills {...sharedWindowProps('skills')} />}
        {windowstate.contact && <Contact {...sharedWindowProps('contact')} />}
      </main>
    </div>
  )
}

export default App
