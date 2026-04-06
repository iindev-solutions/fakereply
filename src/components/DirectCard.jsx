import { useState } from 'react'

export default function DirectCard({ data, cardRef }) {
  const [online] = useState(true)
  const username = data.username || 'username'

  return (
    <div className="dm-card" ref={cardRef}>
      {/* Left: avatar + online dot */}
      <div className="dm-avatar-wrap">
        <div className="dm-avatar">
          {data.avatar
            ? <img src={data.avatar} alt={username} crossOrigin="anonymous"
                onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex' }} />
            : null
          }
          <span style={{ display: data.avatar ? 'none' : 'flex' }}>{username[0]}</span>
        </div>
        {data.online && <span className="dm-online-dot" />}
      </div>

      {/* Middle: name + message */}
      <div className="dm-middle">
        <div className="dm-name-row">
          <span className="dm-username">{username}</span>
          {data.verified && <VerifiedIcon />}
        </div>
        <div className="dm-sub">
          <span className="dm-message">{data.dmText || ''}</span>
          {data.dmText && <span className="dm-dot-sep">·</span>}
          <span className="dm-time">{data.time || '1 мин.'}</span>
        </div>
      </div>

      {/* Right: unread dot + camera */}
      <div className="dm-right">
        {data.unread && <span className="dm-unread-dot" />}
        <CameraIcon />
      </div>
    </div>
  )
}

function VerifiedIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="dm-verified">
      <path d="M 12 2.5 Q 13.53 3.55 15.06 4.61 Q 16.89 4.95 18.72 5.28 Q 19.05 7.11 19.39 8.94 Q 20.45 10.47 21.5 12 Q 20.45 13.53 19.39 15.06 Q 19.05 16.89 18.72 18.72 Q 16.89 19.05 15.06 19.39 Q 13.53 20.45 12 21.5 Q 10.47 20.45 8.94 19.39 Q 7.11 19.05 5.28 18.72 Q 4.95 16.89 4.61 15.06 Q 3.55 13.53 2.5 12 Q 3.55 10.47 4.61 8.94 Q 4.95 7.11 5.28 5.28 Q 7.11 4.95 8.94 4.61 Z" fill="#5B9FED"/>
      <path d="M16.5 9L10.5 15L7.5 12" stroke="#18181B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
}

function CameraIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" className="dm-camera-icon">
      <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/>
      <circle cx="12" cy="13" r="4"/>
    </svg>
  )
}
