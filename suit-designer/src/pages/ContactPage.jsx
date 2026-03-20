import React from 'react'

export default function ContactPage() {
  return (
    <div style={{
      minHeight: 'calc(100vh - 56px)',
      background: '#c8d0d8', position: 'relative',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '40px 20px',
    }}>
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        backgroundImage: 'radial-gradient(rgba(0,0,0,0.10) 1px, transparent 1px)',
        backgroundSize: '22px 22px',
      }}/>

      <div style={{
        position: 'relative', zIndex: 1,
        background: '#fff', borderRadius: '16px',
        padding: '44px 52px', maxWidth: '420px', width: '100%',
        boxShadow: '0 4px 24px rgba(0,0,0,0.08)',
        textAlign: 'center',
      }}>
        <h1 style={{
          fontFamily: 'Raleway, sans-serif', fontSize: '1.3rem',
          fontWeight: '700', color: '#1a1a2e',
          letterSpacing: '0.15em', marginBottom: '20px',
        }}>CONTACT US</h1>

        <p style={{ color: '#555', fontSize: '0.83rem', lineHeight: 1.75, marginBottom: '10px' }}>
          For all enquiries please email using the link below:
        </p>
        <p style={{ marginBottom: '18px' }}>
          Email:{' '}
          <a href="mailto:3DSuitDesigner@gmail.com" style={{ color: '#2979ff', fontSize: '0.83rem', textDecoration: 'none' }}>
            3DSuitDesigner@gmail.com
          </a>
        </p>

        <p style={{ color: '#555', fontSize: '0.83rem', marginBottom: '14px' }}>
          Or keep up to date with us on social media:
        </p>

        {/* Social icons */}
        <div style={{ display:'flex', gap:'10px', justifyContent:'center' }}>
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" title="Facebook"
            style={{ width:'36px', height:'36px', borderRadius:'50%', background:'#1877f2', display:'flex', alignItems:'center', justifyContent:'center', textDecoration:'none' }}
            onMouseEnter={e=>e.currentTarget.style.opacity='0.8'} onMouseLeave={e=>e.currentTarget.style.opacity='1'}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="white"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
          </a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" title="Twitter"
            style={{ width:'36px', height:'36px', borderRadius:'50%', background:'#1da1f2', display:'flex', alignItems:'center', justifyContent:'center', textDecoration:'none' }}
            onMouseEnter={e=>e.currentTarget.style.opacity='0.8'} onMouseLeave={e=>e.currentTarget.style.opacity='1'}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="white"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/></svg>
          </a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" title="Instagram"
            style={{ width:'36px', height:'36px', borderRadius:'50%', background:'linear-gradient(45deg,#f09433,#e6683c,#dc2743,#cc2366,#bc1888)', display:'flex', alignItems:'center', justifyContent:'center', textDecoration:'none' }}
            onMouseEnter={e=>e.currentTarget.style.opacity='0.8'} onMouseLeave={e=>e.currentTarget.style.opacity='1'}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" title="LinkedIn"
            style={{ width:'36px', height:'36px', borderRadius:'50%', background:'#0077b5', display:'flex', alignItems:'center', justifyContent:'center', textDecoration:'none' }}
            onMouseEnter={e=>e.currentTarget.style.opacity='0.8'} onMouseLeave={e=>e.currentTarget.style.opacity='1'}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="white"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
          </a>
        </div>
      </div>
    </div>
  )
}
