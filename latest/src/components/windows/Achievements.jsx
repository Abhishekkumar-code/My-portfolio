import React, { useState, useRef } from 'react'
import Windowmac from './Windowmac'
import './achievements.scss'
import { FaTrophy, FaMedal, FaAward, FaCertificate, FaPlus, FaTimes, FaExpandAlt } from 'react-icons/fa'

const INITIAL_ACHIEVEMENTS = [
  {
    id: 'hackathon',
    title: 'Hackathon Winner',
    org: 'Inter-College Hackathon',
    year: '2025',
    badge: '1st Place',
    description: 'Built an AI-powered full-stack solution under tight deadlines and secured a winning position.',
    image: '/certificates/hackathon.jpg',
    type: 'trophy'
  },
  {
    id: 'khalsa',
    title: 'Tech Competition Winner — Khalsa College',
    org: 'Khalsa College',
    year: '2025',
    badge: 'Winner',
    description: 'Won the technical competition at Khalsa College for building and presenting an innovative software project.',
    image: '/certificates/khalsa-college.jpg',
    type: 'medal'
  },
  {
    id: 'internship-cert',
    title: 'Software Development Internship Certificate',
    org: 'Redsky Advance Solutions Pvt. Ltd.',
    year: '2025',
    badge: 'Completed',
    description: 'Completed Full-Stack / Frontend internship in Mohali, building 10+ responsive pages and integrating 5+ REST APIs.',
    image: '/certificates/internship.jpg',
    type: 'award'
  }
]

const Achievements = ({ windowname, windowstate, setwindowstate, zIndex, onFocus, minimized, onMinimize }) => {
  const [items, setItems] = useState(INITIAL_ACHIEVEMENTS)
  const [failedImages, setFailedImages] = useState({})
  const [previewItem, setPreviewItem] = useState(null)
  const fileInputRef = useRef(null)

  const handleImageError = (id) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }))
  }

  const handleUploadCertificate = (e) => {
    const files = Array.from(e.target.files || [])
    if (files.length === 0) return

    const newEntries = files.map((file, idx) => ({
      id: `uploaded-${Date.now()}-${idx}`,
      title: file.name.replace(/\.[^/.]+$/, '').replace(/[-_]/g, ' '),
      org: 'Certificate',
      year: new Date().getFullYear().toString(),
      badge: 'Verified',
      description: 'Uploaded certificate preview.',
      image: URL.createObjectURL(file),
      type: 'cert'
    }))

    setItems((prev) => [...newEntries, ...prev])
    e.target.value = ''
  }

  const renderIcon = (type) => {
    if (type === 'trophy') return <FaTrophy color="#fbbf24" />
    if (type === 'medal') return <FaMedal color="#f97316" />
    if (type === 'award') return <FaAward color="#a78bfa" />
    return <FaCertificate color="#38bdf8" />
  }

  return (
    <Windowmac
      windowname={windowname}
      title="Achievements & Certificates"
      icon={<FaTrophy />}
      width="min(50rem, 92vw)"
      height="min(36rem, 82vh)"
      windowstate={windowstate}
      setwindowstate={setwindowstate}
      zIndex={zIndex}
      onFocus={onFocus}
      minimized={minimized}
      onMinimize={onMinimize}
    >
      <div className="achievements-window">
        <div className="achievements-header">
          <div>
            <h2>Achievements &amp; Certificates</h2>
            <p>Hackathon wins, Khalsa College award, and verified certificates.</p>
          </div>
          <button
            type="button"
            className="add-cert-btn"
            onClick={() => fileInputRef.current?.click()}
          >
            <FaPlus size={12} /> Add Certificate Image
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            multiple
            hidden
            onChange={handleUploadCertificate}
          />
        </div>

        <div className="achievements-grid">
          {items.map((item) => {
            const hasImage = item.image && !failedImages[item.id]
            return (
              <div key={item.id} className="achievement-card">
                <div
                  className="cert-media"
                  onClick={() => hasImage && setPreviewItem(item)}
                  role={hasImage ? 'button' : undefined}
                  tabIndex={hasImage ? 0 : undefined}
                >
                  {hasImage ? (
                    <>
                      <img
                        src={item.image}
                        alt={item.title}
                        onError={() => handleImageError(item.id)}
                      />
                      <span className="expand-hint">
                        <FaExpandAlt size={12} />
                      </span>
                    </>
                  ) : (
                    <div className="cert-placeholder">
                      <span className="placeholder-icon">{renderIcon(item.type)}</span>
                      <span className="placeholder-text">Certificate Image</span>
                      <code>public{item.image}</code>
                    </div>
                  )}
                  <span className="badge-pill">{item.badge}</span>
                </div>

                <div className="cert-body">
                  <div className="cert-title-row">
                    <span className="cert-type-icon">{renderIcon(item.type)}</span>
                    <h3>{item.title}</h3>
                  </div>
                  <p className="cert-org">
                    {item.org} · {item.year}
                  </p>
                  <p className="cert-desc">{item.description}</p>
                </div>
              </div>
            )
          })}
        </div>

        {previewItem && (
          <div className="cert-lightbox" onClick={() => setPreviewItem(null)}>
            <div className="lightbox-inner" onClick={(e) => e.stopPropagation()}>
              <button
                type="button"
                className="lightbox-close"
                onClick={() => setPreviewItem(null)}
                aria-label="Close preview"
              >
                <FaTimes />
              </button>
              <img src={previewItem.image} alt={previewItem.title} />
              <div className="lightbox-caption">
                <strong>{previewItem.title}</strong>
                <span>{previewItem.org} · {previewItem.year}</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </Windowmac>
  )
}

export default Achievements
