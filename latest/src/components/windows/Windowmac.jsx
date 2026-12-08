import React, { useState, useEffect } from 'react'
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
  const [viewport, setViewport] = useState(() => ({
    w: typeof window !== 'undefined' ? window.innerWidth : 1200,
    h: typeof window !== 'undefined' ? window.innerHeight : 800
  }))

  useEffect(() => {
    const handleResize = () => {
      setViewport({ w: window.innerWidth, h: window.innerHeight })
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  if (minimized) return null

  const isMobile = viewport.w <= 640

  // Compute safe initial dimensions clamped to the current viewport
  const rawW = typeof width === 'string' && width.includes('rem') ? 480 : Math.min(viewport.w * 0.72, 920)
  const rawH = typeof height === 'string' && height.includes('rem') ? 500 : Math.min(viewport.h * 0.76, 620)
  const safeW = isMobile ? viewport.w - 16 : Math.min(rawW, viewport.w - 32)
  const safeH = isMobile ? viewport.h - 116 : Math.min(rawH, viewport.h - 110)
  const safeX = isMobile ? 8 : Math.max(16, Math.round((viewport.w - safeW) / 2))
  const safeY = isMobile ? 44 : Math.max(46, Math.round((viewport.h - safeH) / 2) - 8)

  const rndProps =
    isMaximized || isMobile
      ? {
          size: {
            width: isMobile ? viewport.w - 16 : viewport.w - 16,
            height: isMobile ? viewport.h - 116 : viewport.h - 108
          },
          position: { x: 8, y: isMobile ? 44 : 42 },
          disableDragging: isMaximized || isMobile,
          enableResizing: !isMaximized && !isMobile
        }
      : {
          default: { width: safeW, height: safeH, x: safeX, y: safeY },
          minWidth: Math.min(320, viewport.w - 24),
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
            {!isMobile && (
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
            )}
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
