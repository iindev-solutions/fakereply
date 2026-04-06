import { useState } from 'react'

export default function Card({ data, onLike, cardRef, t }) {
  const [liked, setLiked] = useState(false)
  const [bounce, setBounce] = useState(false)

  const handleLike = () => {
    const next = !liked
    setLiked(next)
    setBounce(true)
    setTimeout(() => setBounce(false), 300)
    onLike?.(next)
  }

  const username = data.username || 'username'

  return (
    <>
      <div className="ig-card" ref={cardRef}>
        <div className="ig-row">
          {/* Avatar */}
          <div className="ig-avatar">
            {data.avatar
              ? <img src={data.avatar} alt={username} crossOrigin="anonymous"
                  onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex' }} />
              : null
            }
            <span style={{ display: data.avatar ? 'none' : 'flex' }}>{username[0]}</span>
          </div>

          {/* Middle: name + text + reply */}
          <div className="ig-middle">
            <div className="ig-meta-row">
              <span className="ig-username">{username}</span>
              <div className="ig-verified-icon">
                {data.verified && <VerifiedIcon />}
              </div>
              <span className="ig-time">{data.time || '1d'}</span>
            </div>
            <p className="ig-text">{data.text || ''}</p>
            <button className="ig-reply-btn">{t.reply}</button>
          </div>

          {/* Right: heart + likes */}
          <div className="ig-right">
            <button className="ig-heart-btn" onClick={handleLike}>
              <HeartIcon filled={liked} bounce={bounce} />
            </button>
            <span className="ig-likes-count">{data.likes || ''}</span>
          </div>
        </div>
      </div>
    </>
  )
}

function VerifiedIcon() {
  return (
    <svg aria-label="Подтвержденный" fill="rgb(0, 149, 246)" height="12" role="img" viewBox="0 0 40 40" width="12">
      <title>Подтвержденный</title>
      <path d="M19.998 3.094 14.638 0l-2.972 5.15H5.432v6.354L0 14.64 3.094 20 0 25.359l5.432 3.137v5.905h5.975L14.638 40l5.36-3.094L25.358 40l3.232-5.6h6.162v-6.01L40 25.359 36.905 20 40 14.641l-5.248-3.03v-6.46h-6.419L25.358 0l-5.36 3.094Zm7.415 11.225 2.254 2.287-11.43 11.5-6.835-6.93 2.244-2.258 4.587 4.581 9.18-9.18Z" fill-rule="evenodd">
      </path>
    </svg>
  )
}

function HeartIcon({ filled, bounce }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
      className={`ig-heart-icon${filled ? ' ig-heart-filled' : ''}${bounce ? ' ig-heart-bounce' : ''}`}>
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
    </svg>
  )
}
