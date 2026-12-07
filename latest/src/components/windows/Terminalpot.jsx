import React from 'react'
import { FaTerminal } from 'react-icons/fa'
import Windowmac from './Windowmac'
import Terminal from 'react-console-emulator'
import "./terminal.scss"

const Terminalpot = ({ windowname, windowstate, setwindowstate, zIndex, onFocus, minimized, onMinimize, openWindow }) => {
  const commands = {
    help: {
      description: 'Show all available commands',
      fn: () => {
        return `
Available commands:

about     - Know about me
skills    - My technical skills
projects  - View my projects
contact   - Contact information
open      - Open an app (github, skills, note, resume, contact, spotify)
joke      - Get a random joke 😂
whoami    - Who are you?
date      - Current date & time
clear     - Clear the terminal
echo      - Echo any text

Type any command to explore 🚀
        `
      }
    },

    about: {
      description: 'About me',
      fn: () => `Hi, I'm Abhishek Kumar 👋
Full-Stack Developer & Generative AI Engineer (B.Tech AI & DS, CGPA 8.82/10).
Experienced in MERN stack, RESTful APIs, RAG pipelines, LangGraph, and AI agents.`
    },

    skills: {
      description: 'My skills',
      fn: () => `
Technical Skills:
• Frontend: HTML5, CSS3, SCSS, JavaScript (ES6+), TypeScript, React.js
• Backend: Node.js, Express.js, JWT + OAuth, REST APIs, API Integration
• Database: MongoDB, NoSQL, ChromaDB, FAISS
• Gen AI: LangChain, LangGraph, RAG, LLMs, AI Agents, Embeddings, Semantic Search, Prompt Engineering
• Tools: Git, GitHub, AWS, Docker, Kubernetes, VS Code, AntiGravity, Stitch, Postman

Tip: Run 'open skills' to see the visual Skills window!
      `
    },

    projects: {
      description: 'My projects',
      fn: () => `
Projects:
1. RAG Pipeline & Multi-Agent System (LangChain, Email & Web Agents, Multimodal)
2. AI-Arena Multi-LLM Evaluation System (LangGraph, Mistral, Cohere, Gemini Judge)
3. ScanSecure – QR-Based Access Control System (Node.js, MongoDB, Telegram Bot)

Tip: Run 'open github' or 'open contact' to explore more!
      `
    },

    contact: {
      description: 'Contact info',
      fn: () => `
📧 Email: abhi060807@gmail.com
📱 Mobile No: 6283441881

Let's connect! 🚀 (Tip: run 'open contact' for one-click copy)
      `
    },

    open: {
      description: 'Open a portfolio window',
      usage: 'open <home|github|skills|achievements|note|resume|contact|spotify|settings>',
      fn: (appName) => {
        const valid = ['home', 'github', 'skills', 'achievements', 'note', 'resume', 'contact', 'spotify', 'settings']
        const target = (appName || '').toLowerCase().trim()
        if (!target) {
          return `Usage: open <${valid.join('|')}>`
        }
        if (!valid.includes(target)) {
          return `Unknown app "${target}". Available: ${valid.join(', ')}`
        }
        if (openWindow) {
          openWindow(target)
          return `Opening ${target}...`
        }
        return `Unable to open ${target}.`
      }
    },

    clear: {
      description: 'Clear the terminal',
      fn: () => ''
    },

    echo: {
      description: 'Echo a passed string',
      usage: 'echo <text>',
      fn: (...args) => args.join(' ')
    },

    joke: {
      description: 'Random joke',
      fn: () => {
        const jokes = [
          "Why do programmers hate nature? Too many bugs 🐛",
          "I use console.log() more than my brain 😅",
          "Frontend developer = CSS magician 🧙‍♂️",
          "99 little bugs in the code... fix one, 100 bugs appear 😂"
        ]
        return jokes[Math.floor(Math.random() * jokes.length)]
      }
    },

    whoami: {
      description: 'Who are you?',
      fn: () => "You are a recruiter checking out Abhishek's awesome portfolio 😎"
    },

    date: {
      description: 'Current date & time',
      fn: () => new Date().toLocaleString()
    }
  }

  return (
    <Windowmac
      windowname={windowname}
      title="Terminal — zsh"
      icon={<FaTerminal />}
      windowstate={windowstate}
      setwindowstate={setwindowstate}
      zIndex={zIndex}
      onFocus={onFocus}
      minimized={minimized}
      onMinimize={onMinimize}
    >
      <div className="terminal-window">
        <Terminal
          commands={commands}
          noDefaults={true}
          welcomeMessage={`
👋 Welcome to Abhishek's Terminal Portfolio

Type 'help' to see all available commands 🚀
          `}
          promptLabel={'abhishekkumar:~$'}
          promptLabelStyle={{ color: "#00ff00" }}
        />
      </div>
    </Windowmac>
  )
}

export default Terminalpot
