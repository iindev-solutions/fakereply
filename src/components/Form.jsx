import { useRef } from 'react'

export default function Form({ data, onChange, t, defaultAvatar, tab }) {
  const fileRef = useRef(null)

  const set = (key, val) => onChange(prev => ({ ...prev, [key]: val }))

  const handleFile = (e) => {
    const file = e.target.files[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (ev) => set('avatar', ev.target.result)
    reader.readAsDataURL(file)
  }

  return (
    <>
      {/* Avatar — shared */}
      <div className="field">
        <label>{t.avatar}</label>
        <div className="avatar-upload-area">
          <div className="avatar-drop" onClick={() => fileRef.current.click()} title={t.avatar}>
            {data.avatar && data.avatar !== defaultAvatar
              ? <img src={data.avatar} alt="avatar" />
              : <span className="avatar-drop-icon">+</span>
            }
            <input ref={fileRef} type="file" accept="image/*" style={{ display: 'none' }} onChange={handleFile} />
          </div>
          <div className="avatar-inputs">
            <input
              type="text"
              placeholder={t.avatarUrl}
              value={data.avatarUrl || ''}
              onChange={(e) => {
                set('avatarUrl', e.target.value)
                if (!e.target.value) set('avatar', null)
              }}
              onBlur={(e) => { if (e.target.value.trim()) set('avatar', e.target.value.trim()) }}
              onKeyDown={(e) => { if (e.key === 'Enter') set('avatar', e.target.value.trim()) }}
            />
            <span className="avatar-hint">{t.avatarHint}</span>
          </div>
        </div>
      </div>

      <div className="divider" />

      {/* Username — shared */}
      <div className="field">
        <label>{t.username}</label>
        <input
          type="text"
          placeholder="cristiano"
          value={data.username}
          onChange={(e) => set('username', e.target.value)}
          maxLength={40}
        />
      </div>

      {/* Verified — shared */}
      <div className="toggle-row">
        <span className="toggle-label">{t.verified}</span>
        <label className="toggle">
          <input type="checkbox" checked={data.verified} onChange={(e) => set('verified', e.target.checked)} />
          <span className="toggle-slider" />
        </label>
      </div>

      <div className="divider" />

      {tab === 'comment' ? (
        <>
          <div className="row-fields">
            <div className="field">
              <label>{t.time}</label>
              <input
                type="text"
                placeholder="2 дн."
                value={data.time}
                onChange={(e) => set('time', e.target.value)}
                maxLength={20}
              />
            </div>
            <div className="field">
              <label>{t.likes}</label>
              <input
                type="text"
                placeholder="777"
                value={data.likes || ''}
                onChange={(e) => {
                  const val = e.target.value.replace(/\D/g, '')
                  set('likes', val === '' ? '' : String(Math.min(parseInt(val, 10), 9999)))
                }}
                maxLength={4}
              />
            </div>
          </div>

          <div className="field">
            <label>{t.commentText}</label>
            <textarea
              rows={4}
              placeholder={t.commentPlaceholder}
              value={data.text || ''}
              onChange={(e) => set('text', e.target.value)}
              maxLength={500}
            />
          </div>
        </>
      ) : (
        <>
          <div className="field">
            <label>{t.time}</label>
            <input
              type="text"
              placeholder="3 мин."
              value={data.time}
              onChange={(e) => set('time', e.target.value)}
              maxLength={20}
            />
          </div>

          <div className="field">
            <label>{t.dmText}</label>
            <input
              type="text"
              placeholder={t.dmPlaceholder}
              value={data.dmText || ''}
              onChange={(e) => set('dmText', e.target.value)}
              maxLength={80}
            />
          </div>

          <div className="toggle-row">
            <span className="toggle-label">{t.online}</span>
            <label className="toggle">
              <input type="checkbox" checked={!!data.online} onChange={(e) => set('online', e.target.checked)} />
              <span className="toggle-slider" />
            </label>
          </div>

          <div className="toggle-row">
            <span className="toggle-label">{t.unread}</span>
            <label className="toggle">
              <input type="checkbox" checked={!!data.unread} onChange={(e) => set('unread', e.target.checked)} />
              <span className="toggle-slider" />
            </label>
          </div>
        </>
      )}
    </>
  )
}
