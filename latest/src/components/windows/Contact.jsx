import React, { useState } from 'react'
import Windowmac from './Windowmac'
import './contact.scss'
import {
  FaEnvelope,
  FaPhoneAlt,
  FaLinkedin,
  FaGithub,
  FaCopy,
  FaCheck,
  FaPaperPlane,
  FaMapMarkerAlt
} from 'react-icons/fa'

const Contact = ({ windowname, windowstate, setwindowstate, zIndex, onFocus, minimized, onMinimize }) => {
  const [copiedField, setCopiedField] = useState(null)

  const handleCopy = (value, field) => {
    navigator.clipboard.writeText(value)
    setCopiedField(field)
    setTimeout(() => setCopiedField(null), 1800)
  }

  return (
    <Windowmac
      windowname={windowname}
      title="Mail — Contact Abhishek"
      icon={<FaEnvelope />}
      width="min(32rem, 90vw)"
      height="min(30rem, 78vh)"
      windowstate={windowstate}
      setwindowstate={setwindowstate}
      zIndex={zIndex}
      onFocus={onFocus}
      minimized={minimized}
      onMinimize={onMinimize}
    >
      <div className="contact-window">
        <div className="contact-hero">
          <div className="contact-badge">
            <span className="pulse-dot" />
            Open to Opportunities
          </div>
          <h2>Let&apos;s Connect</h2>
          <p>Reach out for collaborations, internships, or full-stack opportunities.</p>
        </div>

        <div className="contact-cards">
          <div className="contact-item">
            <div className="contact-left">
              <span className="contact-icon mail-icon"><FaEnvelope /></span>
              <div>
                <span className="contact-label">Email</span>
                <p className="contact-value">abhi060807@gmail.com</p>
              </div>
            </div>
            <div className="contact-actions">
              <button
                type="button"
                className="icon-btn"
                title="Copy email"
                onClick={() => handleCopy('abhi060807@gmail.com', 'email')}
              >
                {copiedField === 'email' ? <FaCheck color="#4ade80" /> : <FaCopy />}
              </button>
              <a
                className="action-btn"
                href="mailto:abhi060807@gmail.com"
                title="Open Mail App"
              >
                <FaPaperPlane /> Send
              </a>
            </div>
          </div>

          <div className="contact-item">
            <div className="contact-left">
              <span className="contact-icon phone-icon"><FaPhoneAlt /></span>
              <div>
                <span className="contact-label">Phone</span>
                <p className="contact-value">+91 6283441881</p>
              </div>
            </div>
            <div className="contact-actions">
              <button
                type="button"
                className="icon-btn"
                title="Copy phone number"
                onClick={() => handleCopy('6283441881', 'phone')}
              >
                {copiedField === 'phone' ? <FaCheck color="#4ade80" /> : <FaCopy />}
              </button>
            </div>
          </div>

          <div className="contact-item">
            <div className="contact-left">
              <span className="contact-icon location-icon"><FaMapMarkerAlt /></span>
              <div>
                <span className="contact-label">Location</span>
                <p className="contact-value">Jalandhar, Punjab, India · Remote Ready</p>
              </div>
            </div>
          </div>
        </div>

        <div className="contact-socials">
          <a
            href="https://www.linkedin.com/in/abhishekdev-kumar/"
            target="_blank"
            rel="noopener noreferrer"
            className="social-pill linkedin"
          >
            <FaLinkedin /> LinkedIn
          </a>
          <a
            href="https://github.com/Abhishekkumar-code"
            target="_blank"
            rel="noopener noreferrer"
            className="social-pill github"
          >
            <FaGithub /> GitHub
          </a>
        </div>
      </div>
    </Windowmac>
  )
}

export default Contact
