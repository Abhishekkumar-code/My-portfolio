import React from 'react'
import { FaFilePdf } from 'react-icons/fa'
import Windowmac from './Windowmac'
import "./resume.scss"

const Resume = ({ windowname, windowstate, setwindowstate, zIndex, onFocus, minimized, onMinimize }) => {
  return (
    <Windowmac
      windowname={windowname}
      title="Resume — Abhishek_Kumar.pdf"
      icon={<FaFilePdf />}
      windowstate={windowstate}
      setwindowstate={setwindowstate}
      zIndex={zIndex}
      onFocus={onFocus}
      minimized={minimized}
      onMinimize={onMinimize}
    >
      <div className="resume-container">
        <iframe src="/resume.pdf" title="Abhishek Kumar Resume" frameBorder="0"></iframe>
      </div>
    </Windowmac>
  )
}

export default Resume
