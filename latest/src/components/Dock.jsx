import React from 'react'
import { FaLaptopCode, FaEnvelope } from 'react-icons/fa'
import "./dock.scss"

const Dock = ({ windowstate, openWindow }) => {
  const dockItems = [
    {
      id: 'github',
      label: 'GitHub',
      className: 'icon github',
      content: <img src="/doc-icons/github.svg" alt="GitHub" />,
      onClick: () => openWindow('github')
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
      id: 'skills',
      label: 'Skills',
      className: 'icon skills',
      content: <FaLaptopCode size={22} color="#ffffff" />,
      onClick: () => openWindow('skills')
    },
    {
      id: 'calender',
      label: 'Calendar',
      className: 'icon calender',
      content: <img src="/doc-icons/calender.svg" alt="Calendar" />,
      onClick: () => window.open("https://calendar.google.com/", "_blank", "noopener,noreferrer")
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
      content: <FaEnvelope size={20} color="#ffffff" />,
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
