import React, { useEffect, useState } from 'react'
import Markdown from "react-markdown"
import Windowmac from './Windowmac'
import remarkGfm from "remark-gfm"
import { FaStickyNote } from 'react-icons/fa'
import "./note.scss"

const Note = ({ windowname, windowstate, setwindowstate, zIndex, onFocus, minimized, onMinimize }) => {
  const [markdown, setmarkdown] = useState(null)

  useEffect(() => {
    fetch("./note.txt")
      .then(res => res.text())
      .then(text => setmarkdown(text))
  }, [])

  return (
    <Windowmac
      windowname={windowname}
      title="Notes — profile.config.ts"
      icon={<FaStickyNote />}
      windowstate={windowstate}
      setwindowstate={setwindowstate}
      zIndex={zIndex}
      onFocus={onFocus}
      minimized={minimized}
      onMinimize={onMinimize}
    >
      <div className="note-window">
        {markdown ? (
          <Markdown remarkPlugins={[remarkGfm]}>
            {markdown}
          </Markdown>
        ) : (
          <p>Loading...</p>
        )}
      </div>
    </Windowmac>
  )
}

export default Note
