import React from 'react'
import { Link, useLocation } from 'react-router-dom'

export default function Navbar({ onLoginClick, onSignupClick }) {
  const location = useLocation()
  if (location.pathname === '/customize') return null

  return (
    <nav style={{
      background: '#0f1623',
      height: '56px',
      display: 'flex', alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 28px',
      position: 'sticky', top: 0, zIndex: 100,
    }}>
      {/* Logo — click goes to home "/" */}
      <Link to="/" style={{ textDecoration: 'none' }}>
        <div style={{
          background: '#fff', borderRadius: '20px',
          padding: '5px 14px',
          display: 'flex', alignItems: 'center', gap: '6px',
          cursor: 'pointer',
          transition: 'opacity 0.2s',
        }}
        onMouseEnter={e => e.currentTarget.style.opacity = '0.85'}
        onMouseLeave={e => e.currentTarget.style.opacity = '1'}
        >
          <span style={{ color: '#1a1a2e', fontWeight: '800', fontSize: '0.9rem', fontFamily: 'Raleway, sans-serif' }}>V</span>
          <span style={{ color: '#1a1a2e', fontWeight: '600', fontSize: '0.82rem', fontFamily: 'Raleway, sans-serif', whiteSpace: 'nowrap' }}>3D Suit Designer</span>
        </div>
      </Link>

      <div style={{ display: 'flex', gap: '10px' }}>
        <button onClick={onLoginClick} style={{
          padding: '6px 18px', borderRadius: '20px',
          border: '1px solid rgba(255,255,255,0.25)',
          background: 'transparent', color: '#fff',
          cursor: 'pointer', fontFamily: 'Raleway, sans-serif',
          fontSize: '0.8rem', fontWeight: '500', transition: 'all 0.2s',
        }}
        onMouseEnter={e => e.target.style.background = 'rgba(255,255,255,0.1)'}
        onMouseLeave={e => e.target.style.background = 'transparent'}
        >Login</button>
        <button onClick={onSignupClick} style={{
          padding: '6px 18px', borderRadius: '20px',
          border: '1px solid rgba(255,255,255,0.25)',
          background: 'transparent', color: '#fff',
          cursor: 'pointer', fontFamily: 'Raleway, sans-serif',
          fontSize: '0.8rem', fontWeight: '500', transition: 'all 0.2s',
        }}
        onMouseEnter={e => e.target.style.background = 'rgba(255,255,255,0.1)'}
        onMouseLeave={e => e.target.style.background = 'transparent'}
        >Signup</button>
      </div>
    </nav>
  )
}
