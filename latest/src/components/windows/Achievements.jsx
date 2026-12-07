import React, { useState } from 'react'
import Windowmac from './Windowmac'
import './achievements.scss'
import { FaTrophy, FaMedal, FaAward, FaTimes, FaExpandAlt, FaCheckCircle } from 'react-icons/fa'
import hacathon from "../../assets/hackathon.jpeg"
import appejay from "../../assets/appejay.jpeg"
import bright from "../../assets/Bright.jpeg"
import image from "../../assets/image.png"
import nasscom from "../../assets/nasscom.png"
const ACHIEVEMENTS = [
  {
    id: 'hackathon',
    category: 'Competitions',
    title: 'Hackathon Winner',
    org: 'Inter-College Hackathon',
    year: '2026',
    badge: '1st Place',
    description:
      'Designed and built an AI-powered full-stack solution under strict time constraints, winning top honors for technical execution and real-world impact.',
    highlights: ['Generative AI', 'Full-Stack MERN', 'Live Pitch'],
    image: hacathon,
    type: 'Tablet'
  },
   {
    id: 'Appejay',
    category: 'Competitions',
    title: 'Tech Competition Winner',
    org: 'Appejay College',
    year: '2025',
    badge: 'Winner',
    description:
      'Secured winning position at Khalsa College technical competition for engineering and presenting an innovative, scalable software application.',
    highlights: ['Problem Solving', 'System Design', 'Presentation'],
    image: appejay,
    type: 'trophy'
  },
   {
    id: 'CT',
    category: 'Competitions',
    title: 'Tech Competition Winner',
    org: 'BrightXR',
    year: '2026',
    badge: 'Winner',
    description:
      'Secured winning position at Khalsa College technical competition for engineering and presenting an innovative, scalable software application.',
    highlights: ['Problem Solving', 'System Design', 'Presentation'],
    image: bright,
    type: 'trophy'
  },
  {
    id: 'internship-cert',
    category: 'Experience',
    title: 'Software Development Internship',
    org: 'Redsky Advance Solutions Pvt. Ltd.',
    year: 'July - Aug 2025',
    badge: 'Completed',
    description:
      'Built 10+ responsive React.js interfaces, integrated 5+ RESTful APIs with Node.js/Express.js, and reduced user-reported UI errors by 40%.',
    highlights: ['React.js', 'Node.js', 'REST APIs'],
    image: image,
    type: 'award'
  },
  {
    id: 'nasscom',
    category: 'All',
    title: 'Future Skill Prime',
    org: 'Nasscom',
    year: '2026',
    badge: 'Completed',
    description:
      'Learning Generative AI and Adobe Creativity',
    highlights: ["Javascript"],
    image: nasscom,
    type: 'award'
  }
]

const CATEGORIES = ['All', 'Competitions', 'Experience']

const Achievements = ({ windowname, windowstate, setwindowstate, zIndex, onFocus, minimized, onMinimize }) => {
  const [activeCategory, setActiveCategory] = useState('All')
  const [failedImages, setFailedImages] = useState({})
  const [previewItem, setPreviewItem] = useState(null)

  const handleImageError = (id) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }))
  }

  const filtered =
    activeCategory === 'All'
      ? ACHIEVEMENTS
      : ACHIEVEMENTS.filter((item) => item.category === activeCategory)

  const renderIcon = (type) => {
    if (type === 'trophy') return <FaTrophy color="#fbbf24" />
    if (type === 'medal') return <FaMedal color="#f97316" />
    return <FaAward color="#a78bfa" />
  }

  return (
    <Windowmac
      windowname={windowname}
      title="Achievements & Certificates"
      icon={<FaTrophy />}
      width="min(52rem, 92vw)"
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
            <h2>Achievements &amp; Credentials</h2>
            <p>Verified competition wins, awards, and industry experience.</p>
          </div>

          <div className="filter-tabs" role="tablist" aria-label="Filter achievements">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat}
                className={`filter-tab ${activeCategory === cat ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="achievements-grid">
          {filtered.map((item) => {
            const hasImage = item.image && !failedImages[item.id]
            return (
              <article key={item.id} className="achievement-card">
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
                      <span className="expand-hint" title="View certificate">
                        <FaExpandAlt size={12} />
                      </span>
                    </>
                  ) : (
                    <div className="cert-placeholder">
                      <span className="placeholder-icon">{renderIcon(item.type)}</span>
                      <span className="placeholder-title">{item.org}</span>
                      <span className="placeholder-sub">Certificate Ready</span>
                    </div>
                  )}
                  <span className="badge-pill">
                    <FaCheckCircle size={10} /> {item.badge}
                  </span>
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
                  <div className="cert-tags">
                    {item.highlights.map((tag) => (
                      <span key={tag} className="cert-tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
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
