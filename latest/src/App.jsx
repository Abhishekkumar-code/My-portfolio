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
import Home from './components/windows/Home'
import Achievements from './components/windows/Achievements'
import Settings, { WALLPAPERS } from './components/windows/Settings'
import profile from "./assets/profile.jpeg"
import LikeButton from './components/LikeBUTTON.jsx'

const INITIAL_WINDOWS = {
  home: false,
  github: false,
  note: false,
  resume: false,
  spotify: false,
  terminal: false,
  skills: false,
  achievements: false,
  contact: false,
  settings: false
}

const App = () => {
  const [windowstate, setwindowstate] = useState(INITIAL_WINDOWS)
  const [minimizedWindows, setMinimizedWindows] = useState({})
  const [windowOrder, setWindowOrder] = useState(Object.keys(INITIAL_WINDOWS))
  const [spotlightOpen, setSpotlightOpen] = useState(false)

  // Display & Personalization state (persisted in localStorage)
  const [brightness, setBrightness] = useState(() => {
    const saved = localStorage.getItem('portfolio_brightness')
    return saved ? Number(saved) : 100
  })
  const [wallpaper, setWallpaper] = useState(() => localStorage.getItem('portfolio_wallpaper') || 'mymac')
  const [accentColor, setAccentColor] = useState(() => localStorage.getItem('portfolio_accent') || '#a78bfa')

  useEffect(() => {
    localStorage.setItem('portfolio_brightness', String(brightness))
  }, [brightness])

  useEffect(() => {
    localStorage.setItem('portfolio_wallpaper', wallpaper)
  }, [wallpaper])

  useEffect(() => {
    localStorage.setItem('portfolio_accent', accentColor)
  }, [accentColor])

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

  const currentWallpaper = WALLPAPERS.find((w) => w.id === wallpaper) || WALLPAPERS[0]

  return (
    <div>
      <main
        style={{
          backgroundImage: currentWallpaper.value,
          filter: `brightness(${brightness}%)`,
          '--accent-color': accentColor
        }}
      >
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

        {windowstate.home && <Home {...sharedWindowProps('home')} openWindow={openWindow} />}
        {windowstate.github && <Github {...sharedWindowProps('github')} />}
        {windowstate.note && <Note {...sharedWindowProps('note')} />}
        {windowstate.resume && <Resume {...sharedWindowProps('resume')} />}
        {windowstate.spotify && <Spotify {...sharedWindowProps('spotify')} />}
        {windowstate.terminal && <Terminalpot {...sharedWindowProps('terminal')} openWindow={openWindow} />}
        {windowstate.skills && <Skills {...sharedWindowProps('skills')} />}
        {windowstate.achievements && <Achievements {...sharedWindowProps('achievements')} />}
        {windowstate.contact && <Contact {...sharedWindowProps('contact')} />}
        {windowstate.settings && (
          <Settings
            {...sharedWindowProps('settings')}
            brightness={brightness}
            setBrightness={setBrightness}
            wallpaper={wallpaper}
            setWallpaper={setWallpaper}
            accentColor={accentColor}
            setAccentColor={setAccentColor}
          />
        )}
      </main>
    </div>
  )
}

export default App
