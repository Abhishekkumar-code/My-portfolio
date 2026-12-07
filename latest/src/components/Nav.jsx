import React, { useState, useRef, useEffect } from 'react'
import { FaSearch, FaBatteryFull } from 'react-icons/fa'
import "./nav.scss"
import DateTime from './DateTime'

const Nav = ({ openWindow, closeAllWindows, onOpenSpotlight }) => {
  const [openMenu, setOpenMenu] = useState(null)
  const navRef = useRef(null)

  useEffect(() => {
    const handleOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenMenu(null)
      }
    }
    document.addEventListener('mousedown', handleOutside)
    return () => document.removeEventListener('mousedown', handleOutside)
  }, [])

  const toggleMenu = (name) => {
    setOpenMenu((prev) => (prev === name ? null : name))
  }

  return (
    <nav ref={navRef}>
      <div className="left">
        <div className="apple-icon">
          <img src="/navicons/apple.svg" alt="Apple" />
        </div>

        <div className="nav-item nav-brand">
          <p>Abhishek Kumar</p>
        </div>

        <div className="nav-item menu-wrapper">
          <button type="button" className="nav-btn" onClick={() => toggleMenu('file')}>
            File
          </button>
          {openMenu === 'file' && (
            <div className="nav-dropdown">
              <button type="button" onClick={() => { openWindow('github'); setOpenMenu(null) }}>Open Projects</button>
              <button type="button" onClick={() => { openWindow('skills'); setOpenMenu(null) }}>Open Skills</button>
              <button type="button" onClick={() => { openWindow('resume'); setOpenMenu(null) }}>Open Resume</button>
              <button type="button" onClick={() => { openWindow('contact'); setOpenMenu(null) }}>Contact Me</button>
            </div>
          )}
        </div>

        <div className="nav-item menu-wrapper">
          <button type="button" className="nav-btn" onClick={() => toggleMenu('window')}>
            Window
          </button>
          {openMenu === 'window' && (
            <div className="nav-dropdown">
              <button type="button" onClick={() => { closeAllWindows(); setOpenMenu(null) }}>Close All Windows</button>
            </div>
          )}
        </div>

        <div className="nav-item">
          <button type="button" className="nav-btn" onClick={() => openWindow('terminal')}>
            Terminal
          </button>
        </div>
      </div>

      <div className="right">
        <button
          type="button"
          className="nav-icon-btn"
          title="Spotlight Search (Ctrl + K)"
          aria-label="Spotlight Search"
          onClick={onOpenSpotlight}
        >
          <FaSearch size={13} />
        </button>
        <div className="nav-icon" title="Battery 100%">
          <FaBatteryFull size={15} />
        </div>
        <div className="nav-icon" title="Wi-Fi Connected">
          <img src="/navicons/wifi.svg" alt="Wi-Fi" />
        </div>
        <div className="nav-item">
          <DateTime />
        </div>
      </div>
    </nav>
  )
}

export default Nav
