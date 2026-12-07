import React from 'react'
import Windowmac from './Windowmac'
import './home.scss'
import profile from '../../assets/profile.jpeg'
import {
  FaHome,
  FaGithub,
  FaLaptopCode,
  FaTrophy,
  FaFilePdf,
  FaEnvelope,
  FaCog,
  FaGraduationCap,
  FaBriefcase
} from 'react-icons/fa'

const Home = ({ windowname, windowstate, setwindowstate, zIndex, onFocus, minimized, onMinimize, openWindow }) => {
  const quickLinks = [
    { id: 'github', label: 'Projects', sub: 'AI & Full-Stack', icon: <FaGithub />, color: '#3b82f6' },
    { id: 'skills', label: 'Skills', sub: 'MERN + GenAI', icon: <FaLaptopCode />, color: '#8b5cf6' },
    { id: 'achievements', label: 'Achievements', sub: 'Wins & Certs', icon: <FaTrophy />, color: '#f59e0b' },
    { id: 'resume', label: 'Resume', sub: 'View PDF', icon: <FaFilePdf />, color: '#ef4444' },
    { id: 'contact', label: 'Contact', sub: 'Get in touch', icon: <FaEnvelope />, color: '#10b981' },
    { id: 'settings', label: 'Settings', sub: 'Display & Theme', icon: <FaCog />, color: '#6366f1' }
  ]

  return (
    <Windowmac
      windowname={windowname}
      title="Home — Abhishek Kumar"
      icon={<FaHome />}
      width="min(46rem, 92vw)"
      height="min(34rem, 80vh)"
      windowstate={windowstate}
      setwindowstate={setwindowstate}
      zIndex={zIndex}
      onFocus={onFocus}
      minimized={minimized}
      onMinimize={onMinimize}
    >
      <div className="home-window">
        <div className="home-hero">
          <img src={profile} alt="Abhishek Kumar" />
          <div className="hero-text">
            <span className="hero-tag">Welcome to my macOS Portfolio</span>
            <h2>Abhishek Kumar</h2>
            <p>
              Full-Stack Developer &amp; Generative AI Engineer building scalable MERN applications,
              RAG pipelines, and multi-agent AI systems.
            </p>
          </div>
        </div>

        <div className="home-highlights">
          <div className="highlight-card">
            <span className="hl-icon"><FaBriefcase color="#60a5fa" /></span>
            <div>
              <h4>Redsky Advance Solutions Pvt. Ltd.</h4>
              <p>Software Development Intern · July – Aug 2025</p>
            </div>
          </div>
          <div className="highlight-card">
            <span className="hl-icon"><FaGraduationCap color="#c084fc" /></span>
            <div>
              <h4>CT Institute of Technology &amp; Research</h4>
              <p>B.Tech AI &amp; DS (2023–2027) · CGPA 8.82/10</p>
            </div>
          </div>
        </div>

        <div className="home-quick">
          <h3>Quick Launch</h3>
          <div className="quick-grid">
            {quickLinks.map((item) => (
              <button
                key={item.id}
                type="button"
                className="quick-card"
                onClick={() => openWindow && openWindow(item.id)}
              >
                <span className="quick-icon" style={{ backgroundColor: item.color }}>
                  {item.icon}
                </span>
                <div>
                  <span className="quick-label">{item.label}</span>
                  <span className="quick-sub">{item.sub}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </Windowmac>
  )
}

export default Home
