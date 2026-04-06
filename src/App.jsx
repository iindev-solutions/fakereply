import { useState, useRef } from 'react'
import html2canvas from 'html2canvas'
import Card from './components/Card.jsx'
import DirectCard from './components/DirectCard.jsx'
import Form from './components/Form.jsx'
import { translations } from './i18n.js'
import defaultAvatar from './avatar/cristiano_avatar.jpg'

const DEFAULT_COMMENT = {
  username: 'cristiano',
  verified: true,
  time: '2 дн.',
  likes: '5780',
  text: 'Ты просто огонь! Продолжай в том же духе 🔥',
  avatar: defaultAvatar,
  avatarUrl: '',
}

const DEFAULT_DM = {
  username: 'cristiano',
  verified: true,
  time: '3 мин.',
  dmText: 'Бро, займи косарь',
  avatar: defaultAvatar,
  avatarUrl: '',
  online: true,
  unread: true,
}

export default function App() {
  const [tab, setTab] = useState('comment')
  const [commentData, setCommentData] = useState(DEFAULT_COMMENT)
  const [dmData, setDmData] = useState(DEFAULT_DM)
  const data = tab === 'comment' ? commentData : dmData
  const setData = tab === 'comment' ? setCommentData : setDmData
  const [exporting, setExporting] = useState(false)
  const [light, setLight] = useState(false)
  const [lang, setLang] = useState('en')
  const cardRef = useRef(null)
  const exportWrapRef = useRef(null)
  const t = translations[lang]

  const handleLike = (liked) => {
    setCommentData(prev => {
      const base = parseInt((prev.likes || '0').replace(/\s/g, ''), 10) || 0
      const next = liked ? base + 1 : base - 1
      return { ...prev, likes: String(Math.min(next, 9999)) }
    })
  }

  const handleExport = async () => {
    if (!exportWrapRef.current) return
    setExporting(true)
    try {
      const canvas = await html2canvas(exportWrapRef.current, {
        scale: 3,
        useCORS: true,
        allowTaint: true,
        backgroundColor: null,
        logging: false,
      })
      const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/png'))
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = `${data.username || 'comment'}-reply.png`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      URL.revokeObjectURL(url)
    } finally {
      setExporting(false)
    }
  }

  return (
    <div className={`app${light ? ' light' : ''}`}>
      <div className="top-controls">
        <button className="theme-btn" onClick={() => setLight(p => !p)}>
          {light ? t.dark : t.light}
        </button>
        <button className="theme-btn" onClick={() => setLang(l => l === 'en' ? 'ru' : 'en')}>
          {t.lang}
        </button>
      </div>
      <main className="main">
        <div className="preview-panel">
          <div className="content-col">
            {/* Tabs */}
            <div className="tabs">
              <button className={`tab-btn${tab === 'comment' ? ' active' : ''}`} onClick={() => setTab('comment')}>{t.tabComment}</button>
              <button className={`tab-btn${tab === 'direct' ? ' active' : ''}`} onClick={() => setTab('direct')}>{t.tabDirect}</button>
            </div>

            <div ref={exportWrapRef}>
              {tab === 'comment'
                ? <Card data={commentData} onLike={handleLike} cardRef={cardRef} t={t} />
                : <DirectCard data={dmData} cardRef={cardRef} />
              }
            </div>
            <div className="form-panel">
              <Form data={data} onChange={setData} t={t} defaultAvatar={defaultAvatar} tab={tab} />
            </div>
            <button className="export-btn" onClick={handleExport} disabled={exporting}>
              {exporting ? t.exporting : t.exportPng}
            </button>
          </div>
        </div>
      </main>
    </div>
  )
}
