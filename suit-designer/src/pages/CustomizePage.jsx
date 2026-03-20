import React, { Suspense, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useSuitStore } from '../store/suitStore'
import SuitModel3D from '../components/SuitModel3D'
import { COLOR_PALETTES } from '../components/ColorPicker'

const PARTS = ['jacket','shirt','waistcoat','tie','tieClip','pocketSquare','belt','pant','shoe']
const PART_LABELS = {
  jacket:'Jacket', shirt:'Shirt', waistcoat:'Waistcoat',
  tie:'Tie', tieClip:'TieClip', pocketSquare:'PocketSquare',
  belt:'Belt', pant:'Pant', shoe:'Shoe'
}

// Icon rail — SVG icons matching the real site
const ICON_TABS = [
  { id:'jacket',  emoji:'🧥' },
  { id:'shirt',   emoji:'👔' },
  { id:'tie',     emoji:'🪢' },
  { id:'waist',   emoji:'🦺' },
  { id:'pant',    emoji:'👖' },
  { id:'shoe',    emoji:'👞' },
  { id:'belt',    emoji:'⚙️' },
  { id:'reset',   emoji:'🔄' },
]

const COLOR_MAP = {
  jacket: [
    { title:'Jacket',   key:'jacketColor',    palette:'jacket' },
    { title:'Button',   key:'buttonColor',    palette:'button' },
    { title:'Fabric & Patterns', key:null, palette:null },
  ],
  shirt: [
    { title:'Shirt Color', key:'shirtColor',  palette:'shirt' },
    { title:'Button',      key:'buttonColor', palette:'button' },
    { title:'Fabric & Patterns', key:null, palette:null },
  ],
  waist: [
    { title:'Waistcoat', key:'waistcoatColor', palette:'jacket' },
    { title:'Button',    key:'buttonColor',    palette:'button' },
  ],
  tie:   [{ title:'Tie Color',   key:'tieColor',  palette:'tie'   }],
  pant:  [{ title:'Trouser Color',key:'pantColor', palette:'pant'  }],
  shoe:  [{ title:'Shoe Color',  key:'shoeColor', palette:'shoe'  }],
  belt:  [{ title:'Belt',        key:'beltColor', palette:'pant'  }],
}

function Toggle({ part }) {
  const store = useSuitStore()
  return (
    <div onClick={() => store.togglePart(part)} style={{
      width: '38px', height: '21px', borderRadius: '11px', flexShrink: 0,
      background: store[part] ? 'linear-gradient(90deg,#4fa3ff,#2979ff)' : 'rgba(0,0,0,0.15)',
      position: 'relative', cursor: 'pointer', transition: 'background 0.22s',
    }}>
      <div style={{
        width: '15px', height: '15px', borderRadius: '50%', background: '#fff',
        position: 'absolute', top: '3px',
        left: store[part] ? '20px' : '3px',
        transition: 'left 0.22s',
        boxShadow: '0 1px 4px rgba(0,0,0,0.28)',
      }} />
    </div>
  )
}

function ColorPanel({ tab, onClose }) {
  const store = useSuitStore()
  const [sec, setSec] = useState(0)
  if (!tab) return null
  const sections = COLOR_MAP[tab] || []
  const cur = sections[sec]

  return (
    <div style={{
      position: 'absolute', top: 0, right: '58px', height: '100%',
      width: '255px',
      background: 'rgba(240,243,246,0.97)',
      backdropFilter: 'blur(8px)',
      borderLeft: '1px solid rgba(0,0,0,0.10)',
      zIndex: 20,
      display: 'flex', flexDirection: 'column',
      boxShadow: '-4px 0 20px rgba(0,0,0,0.10)',
    }}>
      {/* tab bar */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: '6px',
        padding: '10px 12px',
        borderBottom: '1px solid rgba(0,0,0,0.08)',
        flexWrap: 'wrap',
        background: 'rgba(255,255,255,0.6)',
      }}>
        <button onClick={onClose} style={{
          background: 'none', border: 'none', cursor: 'pointer',
          color: '#555', fontSize: '14px', padding: '2px 6px',
          borderRadius: '4px',
        }}>✕</button>
        {sections.map((s, i) => (
          <button key={i} onClick={() => setSec(i)} style={{
            padding: '4px 10px', borderRadius: '6px',
            background: sec === i ? '#1a1a2e' : 'transparent',
            color: sec === i ? '#fff' : '#444',
            border: sec === i ? 'none' : '1px solid #ccc',
            cursor: 'pointer', fontSize: '0.75rem',
            fontFamily: 'Raleway,sans-serif', fontWeight: sec===i?'600':'400',
            transition: 'all 0.15s',
          }}>{s.title}</button>
        ))}
      </div>

      {/* swatches */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '14px' }}>
        {cur?.palette ? (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '7px' }}>
            {COLOR_PALETTES[cur.palette].map(color => (
              <button key={color} onClick={() => store.setColor(cur.key, color)} title={color} style={{
                width: '30px', height: '30px', borderRadius: '50%',
                background: color,
                border: store[cur.key] === color
                  ? '3px solid #1a1a2e'
                  : '2px solid rgba(0,0,0,0.14)',
                cursor: 'pointer',
                transform: store[cur.key] === color ? 'scale(1.20)' : 'scale(1)',
                transition: 'all 0.15s',
                boxShadow: store[cur.key] === color ? '0 0 8px rgba(0,0,0,0.28)' : 'none',
              }} />
            ))}
          </div>
        ) : (
          <p style={{ color: '#999', fontSize: '0.82rem', padding: '20px 0', textAlign: 'center' }}>
            Fabric patterns coming soon
          </p>
        )}
      </div>
    </div>
  )
}

export default function CustomizePage() {
  const navigate = useNavigate()
  const store = useSuitStore()
  const [activeTab, setActiveTab] = useState(null)

  const handleIcon = (id) => {
    if (id === 'reset') {
      store.setColor('jacketColor','#1a1a2e')
      store.setColor('pantColor','#1a1a2e')
      store.setColor('shirtColor','#ffffff')
      store.setColor('tieColor','#1e3a8a')
      store.setColor('shoeColor','#6B3F26')
      store.setColor('waistcoatColor','#1a1a2e')
      setActiveTab(null)
      return
    }
    setActiveTab(p => p === id ? null : id)
  }

  return (
    <div style={{
      width: '100vw', height: '100vh',
      position: 'relative', overflow: 'hidden',
      background: '#b8c8d0',
    }}>
      {/* dot grid */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 0,
        backgroundImage: 'radial-gradient(rgba(0,0,0,0.11) 1px, transparent 1px)',
        backgroundSize: '22px 22px',
      }} />

      {/* ── LEFT TOGGLE PANEL ─────────────────────── */}
      <div style={{
        position: 'absolute', top: '18px', left: '18px', zIndex: 10,
        background: 'rgba(255,255,255,0.92)',
        backdropFilter: 'blur(8px)',
        borderRadius: '12px', padding: '12px 16px',
        boxShadow: '0 4px 18px rgba(0,0,0,0.12)',
        minWidth: '145px',
      }}>
        {PARTS.map(part => (
          <div key={part} style={{
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            marginBottom: '9px',
          }}>
            <span style={{
              fontSize: '0.80rem', color: store[part] ? '#1a1a2e' : '#aaa',
              fontFamily: 'Raleway,sans-serif', minWidth: '82px',
              transition: 'color 0.2s',
            }}>{PART_LABELS[part]}</span>
            <Toggle part={part} />
          </div>
        ))}
      </div>

      {/* ── 3D CANVAS ─────────────────────────────── */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 1 }}>
        <Suspense fallback={
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            height: '100%', color: '#333',
            fontFamily: 'Playfair Display,serif', fontSize: '1.1rem',
          }}>Loading 3D Model…</div>
        }>
          <SuitModel3D />
        </Suspense>
      </div>

      {/* ── COLOR PANEL (slides in) ─────────────── */}
      {activeTab && <ColorPanel tab={activeTab} onClose={() => setActiveTab(null)} />}

      {/* ── RIGHT ICON RAIL ───────────────────────── */}
      <div style={{
        position: 'absolute', right: '10px',
        top: '50%', transform: 'translateY(-50%)',
        zIndex: 20, display: 'flex', flexDirection: 'column', gap: '7px',
      }}>
        {ICON_TABS.map(tab => (
          <button key={tab.id} onClick={() => handleIcon(tab.id)} title={tab.id} style={{
            width: '44px', height: '44px', borderRadius: '50%',
            background: activeTab === tab.id ? '#1a1a2e' : 'rgba(255,255,255,0.92)',
            border: activeTab === tab.id ? '2px solid #4fa3ff' : '1px solid rgba(0,0,0,0.10)',
            cursor: 'pointer', fontSize: '17px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 2px 10px rgba(0,0,0,0.12)',
            transition: 'all 0.18s',
          }}
          onMouseEnter={e => { if (activeTab !== tab.id) { e.currentTarget.style.background='#1a1a2e'; e.currentTarget.style.transform='scale(1.08)' }}}
          onMouseLeave={e => { if (activeTab !== tab.id) { e.currentTarget.style.background='rgba(255,255,255,0.92)'; e.currentTarget.style.transform='scale(1)' }}}
          >{tab.emoji}</button>
        ))}
      </div>

      {/* ── TOTAL badge ───────────────────────────── */}
      <div style={{
        position: 'absolute', bottom: '20px', left: '18px', zIndex: 10,
        background: 'rgba(255,255,255,0.92)',
        borderRadius: '8px', padding: '7px 16px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.12)',
        fontFamily: 'Raleway,sans-serif', fontSize: '0.86rem',
        color: '#1a1a2e', fontWeight: '600',
      }}>
        Total: ${store.price}
      </div>

      {/* ── PROCEED TO CHECKOUT ───────────────────── */}
      <button onClick={() => navigate('/checkout')} style={{
        position: 'absolute', bottom: '20px',
        left: '50%', transform: 'translateX(-50%)',
        zIndex: 10, padding: '11px 28px',
        background: 'rgba(255,255,255,0.92)',
        border: '1px solid rgba(0,0,0,0.14)',
        borderRadius: '30px', cursor: 'pointer',
        fontFamily: 'Raleway,sans-serif', fontSize: '0.84rem',
        color: '#1a1a2e', letterSpacing: '0.04em',
        boxShadow: '0 2px 14px rgba(0,0,0,0.12)',
        display: 'flex', alignItems: 'center', gap: '10px',
        transition: 'all 0.22s',
      }}
      onMouseEnter={e => { e.currentTarget.style.background='#1a1a2e'; e.currentTarget.style.color='#fff' }}
      onMouseLeave={e => { e.currentTarget.style.background='rgba(255,255,255,0.92)'; e.currentTarget.style.color='#1a1a2e' }}
      >
        Proceed to Checkout
        <span style={{
          width: '24px', height: '24px', borderRadius: '50%',
          background: '#1a1a2e', color: '#fff',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '11px', transition: 'background 0.22s',
        }}>↗</span>
      </button>
    </div>
  )
}
