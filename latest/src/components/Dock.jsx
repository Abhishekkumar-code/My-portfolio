import React from 'react'
import { FaHome, FaLaptopCode, FaTrophy, FaEnvelope, FaCog } from 'react-icons/fa'
import "./dock.scss"

const Dock = ({ windowstate, openWindow }) => {
  const dockItems = [
    {
      id: 'home',
      label: 'Home',
      className: 'icon home',
      content: <FaHome size={20} color="#ffffff" />,
      onClick: () => openWindow('home')
    },
    {
      id: 'github',
      label: 'GitHub',
      className: 'icon github',
      content: <img src="/doc-icons/github.svg" alt="GitHub" />,
      onClick: () => openWindow('github')
    },
    {
      id: 'skills',
      label: 'Skills',
      className: 'icon skills',
      content: <FaLaptopCode size={21} color="#ffffff" />,
      onClick: () => openWindow('skills')
    },
    {
      id: 'achievements',
      label: 'Achievements',
      className: 'icon achievements',
      content: <FaTrophy size={20} color="#ffffff" />,
      onClick: () => openWindow('achievements')
    },
    {
      id: 'note',
      label: 'Notes',
      className: 'icon note',
      content: <img src="/doc-icons/note.svg" alt="Notes" />,
      onClick: () => openWindow('note')
    },
    {
      id: 'resume',
      label: 'Resume',
      className: 'icon pdf',
      content: <img src="/doc-icons/pdf.svg" alt="Resume" />,
      onClick: () => openWindow('resume')
    },
    {
      id: 'spotify',
      label: 'Spotify',
      className: 'icon spotify',
      content: <img src="/doc-icons/spotify.svg" alt="Spotify" />,
      onClick: () => openWindow('spotify')
    },
    {
      id: 'contact',
      label: 'Contact',
      className: 'icon mail',
      content: <FaEnvelope size={19} color="#ffffff" />,
      onClick: () => openWindow('contact')
    },
    {
      id: 'link',
      label: 'LinkedIn',
      className: 'icon link',
      content: <img src="/doc-icons/link.svg" alt="LinkedIn" />,
      onClick: () => window.open("https://www.linkedin.com/in/abhishekdev-kumar/", "_blank", "noopener,noreferrer")
    },
    {
      id: 'terminal',
      label: 'Terminal',
      className: 'icon cli',
      content: <img src="/doc-icons/cli.svg" alt="Terminal" />,
      onClick: () => openWindow('terminal')
    },
    {
      id: 'settings',
      label: 'Settings',
      className: 'icon settings',
      content: <FaCog size={20} color="#ffffff" />,
      onClick: () => openWindow('settings')
    }
  ]

  return (
    <footer className='dock'>
      {dockItems.map((item) => {
        const isOpen = Boolean(windowstate[item.id])
        return (
          <button
            key={item.id}
            type="button"
            aria-label={item.label}
            onClick={item.onClick}
            className={`${item.className} ${isOpen ? 'is-open' : ''}`}
          >
            <span className="dock-tooltip">{item.label}</span>
            {item.content}
            {isOpen && <span className="active-dot" />}
          </button>
        )
      })}
    </footer>
  )
}

export default Dock
