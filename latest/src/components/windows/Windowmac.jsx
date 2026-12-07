import React, { useState } from 'react'
import { Rnd } from 'react-rnd'
import { VscChromeMinimize, VscChromeMaximize, VscChromeRestore, VscClose } from 'react-icons/vsc'
import "./window.scss"

const Windowmac = ({
  children,
  width = "min(73vw, 960px)",
  height = "min(78vh, 640px)",
  windowname,
  title = "abhishekkumar - xyz",
  icon = null,
  windowstate,
  setwindowstate,
  zIndex = 100,
  onFocus,
  minimized = false,
  onMinimize
}) => {
  const [isMaximized, setIsMaximized] = useState(false)

  if (minimized) return null

  const defaultW = typeof width === 'string' && width.includes('rem') ? 360 : Math.min(window.innerWidth * 0.72, 920)
  const defaultH = typeof height === 'string' && height.includes('rem') ? 460 : Math.min(window.innerHeight * 0.76, 620)
  const defaultX = Math.max(20, Math.round((window.innerWidth - defaultW) / 2))
  const defaultY = Math.max(48, Math.round((window.innerHeight - defaultH) / 2) - 10)

  const rndProps = isMaximized
    ? {
        size: { width: window.innerWidth - 16, height: window.innerHeight - 108 },
        position: { x: 8, y: 42 },
        disableDragging: true,
        enableResizing: false
      }
    : {
        default: { width: defaultW, height: defaultH, x: defaultX, y: defaultY },
        minWidth: 300,
        minHeight: 240,
        bounds: "parent",
        dragHandleClassName: "window-drag-handle"
      }

  return (
    <Rnd
      {...rndProps}
      style={{ zIndex }}
      onMouseDown={() => onFocus && onFocus(windowname)}
    >
      <div className={`window ${isMaximized ? 'window--maximized' : ''}`}>
        <div className="nav window-drag-handle">
          <div className="dots">
            <button
              type="button"
              aria-label="Close window"
              title="Close"
              onClick={(e) => {
                e.stopPropagation()
                setwindowstate(state => ({ ...state, [windowname]: false }))
              }}
              className="dot red"
            >
              <VscClose className="dot-icon" />
            </button>
            <button
              type="button"
              aria-label="Minimize window"
              title="Minimize"
              onClick={(e) => {
                e.stopPropagation()
                if (onMinimize) onMinimize(windowname)
              }}
              className="dot yellow"
            >
              <VscChromeMinimize className="dot-icon" />
            </button>
            <button
              type="button"
              aria-label={isMaximized ? "Restore window" : "Maximize window"}
              title={isMaximized ? "Restore" : "Maximize"}
              onClick={(e) => {
                e.stopPropagation()
                setIsMaximized(prev => !prev)
              }}
              className="dot green"
            >
              {isMaximized ? <VscChromeRestore className="dot-icon" /> : <VscChromeMaximize className="dot-icon" />}
            </button>
          </div>

          <div className="title">
            {icon && <span className="title-icon">{icon}</span>}
            <p>{title}</p>
          </div>
          <div className="nav-spacer" />
        </div>
        <div className="maincontent">
          {children}
        </div>
      </div>
    </Rnd>
  )
}

export default Windowmac
