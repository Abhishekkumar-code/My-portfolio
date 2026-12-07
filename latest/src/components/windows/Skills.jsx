import React from 'react'
import Windowmac from './Windowmac'
import './skills.scss'
import {
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
  FaSass,
  FaLaptopCode,
  FaAws,
  FaDocker,
  FaRobot,
  FaDatabase,
  FaKey,
  FaBrain,
  FaSearch
} from 'react-icons/fa'
import {
  SiJavascript,
  SiTypescript,
  SiExpress,
  SiMongodb,
  SiPostman,
  SiKubernetes,
  SiLangchain
} from 'react-icons/si'
import { VscVscode } from 'react-icons/vsc'
import { MdApi, MdAutoAwesome } from 'react-icons/md'

const skillGroups = [
  {
    category: 'Frontend',
    items: [
      { name: 'HTML5', level: 'Semantic & Responsive', icon: <FaHtml5 color="#e34f26" /> },
      { name: 'CSS3', level: 'Flexbox & Grid', icon: <FaCss3Alt color="#264de4" /> },
      { name: 'SCSS', level: 'Modular Styling', icon: <FaSass color="#cc6699" /> },
      { name: 'JavaScript (ES6+)', level: 'Core', icon: <SiJavascript color="#f7df1e" /> },
      { name: 'TypeScript', level: 'Type-Safe JS', icon: <SiTypescript color="#3178c6" /> },
      { name: 'React.js', level: 'SPA & Hooks', icon: <FaReact color="#61dafb" /> }
    ]
  },
  {
    category: 'Backend',
    items: [
      { name: 'Node.js', level: 'Runtime', icon: <FaNodeJs color="#68a063" /> },
      { name: 'Express.js', level: 'Web Framework', icon: <SiExpress color="#ffffff" /> },
      { name: 'JWT + OAuth', level: 'Authentication', icon: <FaKey color="#f59e0b" /> },
      { name: 'REST APIs', level: 'Backend Architecture', icon: <MdApi color="#38bdf8" /> },
      { name: 'API Integration', level: 'Third-Party & LLM APIs', icon: <MdApi color="#a78bfa" /> }
    ]
  },
  {
    category: 'Database & Vector Stores',
    items: [
      { name: 'MongoDB', level: 'Document DB', icon: <SiMongodb color="#47a248" /> },
      { name: 'NoSQL', level: 'Schema Design', icon: <FaDatabase color="#60a5fa" /> },
      { name: 'ChromaDB', level: 'Vector Database', icon: <FaDatabase color="#f472b6" /> },
      { name: 'FAISS', level: 'Similarity Search', icon: <FaSearch color="#34d399" /> }
    ]
  },
  {
    category: 'Generative AI',
    items: [
      { name: 'LangChain', level: 'LLM Orchestration', icon: <SiLangchain color="#1c3c3c" style={{ background: '#fff', borderRadius: '4px', padding: '1px' }} /> },
      { name: 'LangGraph', level: 'Stateful Workflows', icon: <FaBrain color="#c084fc" /> },
      { name: 'RAG', level: 'Retrieval-Augmented Gen', icon: <FaSearch color="#38bdf8" /> },
      { name: 'LLMs & APIs', level: 'Gemini, Mistral, Cohere', icon: <MdAutoAwesome color="#fbbf24" /> },
      { name: 'AI Agents', level: 'Tool-Use & Multi-Agent', icon: <FaRobot color="#4ade80" /> },
      { name: 'Embeddings', level: 'Chunking & Vectors', icon: <FaBrain color="#f472b6" /> },
      { name: 'Semantic Search', level: 'Vector Retrieval', icon: <FaSearch color="#a78bfa" /> },
      { name: 'Prompt Engineering', level: 'LLM-as-a-Judge & Eval', icon: <MdAutoAwesome color="#60a5fa" /> }
    ]
  },
  {
    category: 'Tools & Platforms',
    items: [
      { name: 'Git', level: 'Version Control', icon: <FaGitAlt color="#f05032" /> },
      { name: 'GitHub', level: 'Collaboration & CI', icon: <FaGithub color="#ffffff" /> },
      { name: 'AWS', level: 'Cloud Platform', icon: <FaAws color="#ff9900" /> },
      { name: 'Docker', level: 'Containerization', icon: <FaDocker color="#2496ed" /> },
      { name: 'Kubernetes', level: 'Orchestration', icon: <SiKubernetes color="#326ce5" /> },
      { name: 'VS Code', level: 'IDE', icon: <VscVscode color="#007acc" /> },
      { name: 'AntiGravity', level: 'AI Dev Environment', icon: <MdAutoAwesome color="#a78bfa" /> },
      { name: 'Stitch', level: 'UI Design & Prototyping', icon: <MdAutoAwesome color="#f472b6" /> },
      { name: 'Postman', level: 'API Testing', icon: <SiPostman color="#ff6c37" /> }
    ]
  }
]

const Skills = ({ windowname, windowstate, setwindowstate, zIndex, onFocus, minimized, onMinimize }) => {
  return (
    <Windowmac
      windowname={windowname}
      title="Tech Stack — Skills"
      icon={<FaLaptopCode />}
      windowstate={windowstate}
      setwindowstate={setwindowstate}
      zIndex={zIndex}
      onFocus={onFocus}
      minimized={minimized}
      onMinimize={onMinimize}
    >
      <div className="skills-window">
        <div className="skills-header">
          <h2>Technical Skills</h2>
          <p>Full-Stack MERN &amp; Generative AI technologies I build with.</p>
        </div>

        <div className="skills-groups">
          {skillGroups.map((group) => (
            <section key={group.category} className="skill-group">
              <h3>{group.category}</h3>
              <div className="skill-grid">
                {group.items.map((skill) => (
                  <div key={skill.name} className="skill-card">
                    <span className="skill-icon">{skill.icon}</span>
                    <div className="skill-meta">
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-level">{skill.level}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </Windowmac>
  )
}

export default Skills
