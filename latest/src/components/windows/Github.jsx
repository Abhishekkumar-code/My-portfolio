import React from 'react'
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa'
import "./github.scss"
import githubdata from "../../assets/github.json"
import Windowmac from './Windowmac'

const Gitcard = ({ data = { id: 1, image: "", title: "", description: "", tags: [], repolink: "", demolink: "" } }) => {
  return (
    <div className="card">
      <img src={data.image} alt={data.title} />
      <h1>{data.title}</h1>
      <p className='description'>{data.description}</p>
      <div className="tags">
        {data.tags.filter(Boolean).map((tag, idx) => (
          <p key={`${data.id}-${tag}-${idx}`} className='tag'>{tag}</p>
        ))}
      </div>

      <div className="urls">
        <a href={data.repolink} target="_blank" rel="noopener noreferrer">
          <FaGithub size={14} /> Repository
        </a>
        {data.demolink ? (
          <a href={data.demolink} target="_blank" rel="noopener noreferrer">
            <FaExternalLinkAlt size={12} /> Demo Link
          </a>
        ) : null}
      </div>
    </div>
  )
}

const Github = ({ windowname, windowstate, setwindowstate, zIndex, onFocus, minimized, onMinimize }) => {
  return (
    <Windowmac
      windowname={windowname}
      title="GitHub — Projects"
      icon={<FaGithub />}
      windowstate={windowstate}
      setwindowstate={setwindowstate}
      zIndex={zIndex}
      onFocus={onFocus}
      minimized={minimized}
      onMinimize={onMinimize}
    >
      <div className="cards">
        {githubdata.map((project, idx) => (
          <Gitcard key={project.id ?? idx} data={project} />
        ))}
      </div>
    </Windowmac>
  )
}

export default Github
