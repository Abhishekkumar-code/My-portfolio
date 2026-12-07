import React, { useState, useRef, useEffect } from 'react'
import {
  FaSearch,
  FaBatteryFull,
  FaBatteryThreeQuarters,
  FaBatteryHalf,
  FaBatteryQuarter,
  FaBolt,
  FaWifi
} from 'react-icons/fa'
import "./nav.scss"
import DateTime from './DateTime'

const Nav = ({ openWindow, closeAllWindows, onOpenSpotlight }) => {
  const [openMenu, setOpenMenu] = useState(null)
  const [batteryInfo, setBatteryInfo] = useState({ level: 100, charging: false })
  const [isOnline, setIsOnline] = useState(typeof navigator !== 'undefined' ? navigator.onLine : true)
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

  useEffect(() => {
    let batteryRef = null
    const updateBattery = () => {
      if (!batteryRef) return
      setBatteryInfo({
        level: Math.round(batteryRef.level * 100),
        charging: batteryRef.charging
      })
    }

    if (typeof navigator !== 'undefined' && navigator.getBattery) {
      navigator.getBattery().then((bat) => {
        batteryRef = bat
        updateBattery()
        bat.addEventListener('levelchange', updateBattery)
        bat.addEventListener('chargingchange', updateBattery)
      }).catch(() => {})
    }

    const onOnline = () => setIsOnline(true)
    const onOffline = () => setIsOnline(false)
    window.addEventListener('online', onOnline)
    window.addEventListener('offline', onOffline)

    return () => {
      if (batteryRef) {
        batteryRef.removeEventListener('levelchange', updateBattery)
        batteryRef.removeEventListener('chargingchange', updateBattery)
      }
      window.removeEventListener('online', onOnline)
      window.removeEventListener('offline', onOffline)
    }
  }, [])

  const toggleMenu = (name) => {
    setOpenMenu((prev) => (prev === name ? null : name))
  }

  const renderBatteryIcon = () => {
    if (batteryInfo.level > 75) return <FaBatteryFull size={15} />
    if (batteryInfo.level > 50) return <FaBatteryThreeQuarters size={15} />
    if (batteryInfo.level > 25) return <FaBatteryHalf size={15} />
    return <FaBatteryQuarter size={15} color="#f87171" />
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
              <button type="button" onClick={() => { openWindow('home'); setOpenMenu(null) }}>Home Overview</button>
              <button type="button" onClick={() => { openWindow('github'); setOpenMenu(null) }}>Open Projects</button>
              <button type="button" onClick={() => { openWindow('skills'); setOpenMenu(null) }}>Open Skills</button>
              <button type="button" onClick={() => { openWindow('achievements'); setOpenMenu(null) }}>Achievements &amp; Certs</button>
              <button type="button" onClick={() => { openWindow('resume'); setOpenMenu(null) }}>Open Resume</button>
              <button type="button" onClick={() => { openWindow('contact'); setOpenMenu(null) }}>Contact Me</button>
              <button type="button" onClick={() => { openWindow('settings'); setOpenMenu(null) }}>System Settings</button>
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

        <button
          type="button"
          className="nav-icon-btn nav-battery"
          title={`Battery: ${batteryInfo.level}%${batteryInfo.charging ? ' (Charging)' : ''}`}
          onClick={() => openWindow('settings')}
        >
          <span className="battery-pct">{batteryInfo.level}%</span>
          {renderBatteryIcon()}
          {batteryInfo.charging && <FaBolt size={10} color="#4ade80" />}
        </button>

        <button
          type="button"
          className="nav-icon-btn"
          title={isOnline ? 'Wi-Fi Connected (Online)' : 'Offline'}
          onClick={() => openWindow('settings')}
        >
          <FaWifi size={14} color={isOnline ? '#ffffff' : '#f87171'} />
        </button>

        <div className="nav-item">
          <DateTime />
        </div>
      </div>
    </nav>
  )
}

export default Nav
