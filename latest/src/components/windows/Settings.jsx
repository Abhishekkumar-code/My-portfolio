import React, { useState } from 'react'
import Windowmac from './Windowmac'
import './settings.scss'
import profile from '../../assets/profile.jpeg'
import {
  FaCog,
  FaWifi,
  FaDesktop,
  FaImage,
  FaPalette,
  FaUserCircle,
  FaSun,
  FaCheck
} from 'react-icons/fa'

export const WALLPAPERS = [
  { id: 'mymac', name: 'macOS Default', type: 'image', value: 'url("/my mac.jpeg")' },
  { id: 'mac', name: 'Studio Classic', type: 'image', value: 'url("/mac.jpg")' },
  { id: 'space', name: 'Mac Space', type: 'image', value: 'url("/MACSPACE.jpg")' },
  {
    id: 'aurora',
    name: 'Aurora Dusk',
    type: 'gradient',
    value: 'radial-gradient(circle at 20% 20%, #4f46e5 0%, #1e1b4b 45%, #09090b 100%)'
  },
  {
    id: 'emerald',
    name: 'Midnight Teal',
    type: 'gradient',
    value: 'radial-gradient(circle at 80% 20%, #0d9488 0%, #0f172a 50%, #020617 100%)'
  }
]

const ACCENT_COLORS = [
  { id: 'purple', name: 'Purple', hex: '#a78bfa' },
  { id: 'blue', name: 'Blue', hex: '#60a5fa' },
  { id: 'pink', name: 'Pink', hex: '#f472b6' },
  { id: 'green', name: 'Emerald', hex: '#4ade80' },
  { id: 'amber', name: 'Amber', hex: '#fbbf24' }
]

const WIFI_NETWORKS = [
  { name: 'Abhishek Kumar 5G', signal: 'Strong' },
  { name: 'Abhishek Kumar', signal: 'Strong' },
  { name: 'Abhishek Studio Wi-Fi', signal: 'Good' },
  { name: 'Campus-WiFi', signal: 'Fair' }
]

const Settings = ({
  windowname,
  windowstate,
  setwindowstate,
  zIndex,
  onFocus,
  minimized,
  onMinimize,
  brightness,
  setBrightness,
  wallpaper,
  setWallpaper,
  accentColor,
  setAccentColor
}) => {
  const [activeTab, setActiveTab] = useState('wallpaper')
  const [wifiOn, setWifiOn] = useState(true)
  const [connectedWifi, setConnectedWifi] = useState('Abhishek Kumar 5G')

  const sidebarItems = [
    { id: 'wifi', label: 'Wi-Fi', icon: <FaWifi />, color: '#3b82f6' },
    { id: 'displays', label: 'Displays', icon: <FaDesktop />, color: '#0ea5e9' },
    { id: 'wallpaper', label: 'Wallpaper', icon: <FaImage />, color: '#10b981' },
    { id: 'appearance', label: 'Appearance', icon: <FaPalette />, color: '#8b5cf6' },
    { id: 'about', label: 'About', icon: <FaUserCircle />, color: '#f59e0b' }
  ]

  return (
    <Windowmac
      windowname={windowname}
      title="System Settings"
      icon={<FaCog />}
      width="min(46rem, 92vw)"
      height="min(34rem, 80vh)"
      windowstate={windowstate}
      setwindowstate={setwindowstate}
      zIndex={zIndex}
      onFocus={onFocus}
      minimized={minimized}
      onMinimize={onMinimize}
    >
      <div className="settings-window">
        <aside className="settings-sidebar">
          <div className="settings-account">
            <img src={profile} alt="Abhishek Kumar" />
            <div>
              <p className="account-name">Abhishek Kumar</p>
              <span className="account-sub">Portfolio Account</span>
            </div>
          </div>

          <div className="sidebar-list">
            {sidebarItems.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`sidebar-item ${activeTab === item.id ? 'active' : ''}`}
                onClick={() => setActiveTab(item.id)}
              >
                <span className="sidebar-icon" style={{ backgroundColor: item.color }}>
                  {item.icon}
                </span>
                <span>{item.label}</span>
              </button>
            ))}
          </div>
        </aside>

        <section className="settings-content">
          {activeTab === 'wallpaper' && (
            <div className="settings-panel">
              <h2>Wallpaper</h2>
              <p className="panel-desc">Choose a desktop background for your portfolio.</p>
              <div className="wallpaper-grid">
                {WALLPAPERS.map((wp) => {
                  const isSelected = wallpaper === wp.id
                  return (
                    <button
                      key={wp.id}
                      type="button"
                      className={`wallpaper-card ${isSelected ? 'selected' : ''}`}
                      onClick={() => setWallpaper(wp.id)}
                    >
                      <div
                        className="wallpaper-preview"
                        style={{
                          backgroundImage: wp.value,
                          backgroundSize: 'cover',
                          backgroundPosition: 'center'
                        }}
                      >
                        {isSelected && (
                          <span className="selected-badge">
                            <FaCheck size={10} />
                          </span>
                        )}
                      </div>
                      <span className="wallpaper-name">{wp.name}</span>
                    </button>
                  )
                })}
              </div>
            </div>
          )}

          {activeTab === 'displays' && (
            <div className="settings-panel">
              <h2>Displays</h2>
              <p className="panel-desc">Adjust screen brightness in real time.</p>

              <div className="setting-box">
                <div className="setting-row">
                  <span className="row-label">
                    <FaSun color="#fbbf24" /> Brightness
                  </span>
                  <span className="row-value">{brightness}%</span>
                </div>
                <input
                  type="range"
                  min="45"
                  max="120"
                  value={brightness}
                  onChange={(e) => setBrightness(Number(e.target.value))}
                  className="brightness-slider"
                />
                <div className="slider-actions">
                  <button type="button" onClick={() => setBrightness(100)}>
                    Reset to 100%
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'appearance' && (
            <div className="settings-panel">
              <h2>Appearance</h2>
              <p className="panel-desc">Customize the desktop accent highlight color.</p>

              <div className="setting-box">
                <span className="row-label">Accent Color</span>
                <div className="accent-list">
                  {ACCENT_COLORS.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      className={`accent-swatch ${accentColor === c.hex ? 'selected' : ''}`}
                      style={{ backgroundColor: c.hex }}
                      title={c.name}
                      onClick={() => setAccentColor(c.hex)}
                    >
                      {accentColor === c.hex && <FaCheck size={11} color="#09090b" />}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'wifi' && (
            <div className="settings-panel">
              <h2>Wi-Fi</h2>
              <div className="setting-box wifi-toggle-row">
                <span>Wi-Fi</span>
                <button
                  type="button"
                  className={`mac-toggle ${wifiOn ? 'on' : ''}`}
                  onClick={() => setWifiOn((prev) => !prev)}
                  aria-label="Toggle Wi-Fi"
                >
                  <span className="knob" />
                </button>
              </div>

              {wifiOn && (
                <div className="wifi-list">
                  <span className="list-heading">Known networks (demo)</span>
                  {WIFI_NETWORKS.map((net) => {
                    const isConnected = connectedWifi === net.name
                    return (
                      <button
                        key={net.name}
                        type="button"
                        className={`wifi-item ${isConnected ? 'connected' : ''}`}
                        onClick={() => setConnectedWifi(net.name)}
                      >
                        <span className="wifi-name">
                          <FaWifi color="#f59e0b" /> {net.name}
                        </span>
                        <span className="wifi-status">
                          {isConnected ? '✓ Connected' : net.signal}
                        </span>
                      </button>
                    )
                  })}
                </div>
              )}
              <p className="sim-note">This is a simulation — it doesn&apos;t change your real network.</p>
            </div>
          )}

          {activeTab === 'about' && (
            <div className="settings-panel">
              <h2>About This Portfolio</h2>
              <div className="setting-box about-box">
                <p><strong>Owner:</strong> Abhishek Kumar</p>
                <p><strong>Role:</strong> Full-Stack Developer | Generative AI Engineer</p>
                <p><strong>Education:</strong> B.Tech CSE (AI &amp; DS) · CGPA 8.82/10</p>
                <p><strong>Display:</strong> {window.innerWidth} × {window.innerHeight} · Brightness {brightness}%</p>
                <p><strong>Network:</strong> {navigator.onLine ? 'Online' : 'Offline'}</p>
                <p><strong>OS:</strong> AbhishekOS 2.0 (macOS-Inspired)</p>
              </div>
            </div>
          )}
        </section>
      </div>
    </Windowmac>
  )
}

export default Settings
