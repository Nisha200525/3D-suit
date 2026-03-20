import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function HomePage() {
  const navigate = useNavigate()

  return (
    <div style={{ background: '#c8d0d8', minHeight: 'calc(100vh - 56px)' }}>

      {/* ══ HERO — clean, no boxes ══ */}
      <div style={{
        position: 'relative', overflow: 'hidden',
        background: 'linear-gradient(160deg,#0a1628 0%,#16253d 40%,#1a2d4a 70%,#0e1a2e 100%)',
        minHeight: '420px',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        {/* dot grid only */}
        <div style={{ position:'absolute', inset:0, pointerEvents:'none', backgroundImage:'radial-gradient(rgba(255,255,255,0.05) 1px, transparent 1px)', backgroundSize:'28px 28px' }}/>
        {/* blue glow */}
        <div style={{ position:'absolute', inset:0, pointerEvents:'none', background:'radial-gradient(ellipse 65% 55% at 50% 50%, rgba(41,121,255,0.12) 0%, transparent 70%)' }}/>
        {/* gold top line */}
        <div style={{ position:'absolute', top:0, left:0, right:0, height:'2px', background:'linear-gradient(90deg,transparent,rgba(212,168,67,0.5),transparent)' }}/>
        {/* gold bottom line */}
        <div style={{ position:'absolute', bottom:0, left:0, right:0, height:'1px', background:'linear-gradient(90deg,transparent,rgba(212,168,67,0.2),transparent)' }}/>

        {/* center content only */}
        <div style={{ position:'relative', zIndex:2, textAlign:'center', padding:'0 20px' }}>
          <p style={{ fontSize:'0.68rem', color:'rgba(212,168,67,0.85)', letterSpacing:'0.45em', textTransform:'uppercase', marginBottom:'18px', fontFamily:'Raleway,sans-serif' }}>
            ✦ &nbsp;Bespoke · Crafted · Yours&nbsp; ✦
          </p>
          <h1 style={{
            fontFamily:'Playfair Display,serif',
            fontSize:'clamp(2.4rem,5vw,3.6rem)',
            fontWeight:'700', color:'#fff', marginBottom:'12px', lineHeight:1.15,
            textShadow:'0 2px 24px rgba(0,0,0,0.55)',
          }}>3D Suit Designer</h1>
          <p style={{ color:'rgba(255,255,255,0.48)', fontSize:'0.95rem', fontStyle:'italic', marginBottom:'30px', fontFamily:'Georgia,serif' }}>
            Start Designing Now!
          </p>
          <button onClick={() => navigate('/customize')} style={{
            padding:'13px 44px', background:'#2979ff',
            border:'none', borderRadius:'6px', color:'#fff',
            fontWeight:'700', fontSize:'0.92rem', letterSpacing:'0.08em',
            cursor:'pointer', fontFamily:'Raleway,sans-serif',
            boxShadow:'0 4px 22px rgba(41,121,255,0.48)',
            transition:'all 0.22s',
          }}
          onMouseEnter={e=>{ e.target.style.background='#1a5fd4'; e.target.style.transform='translateY(-2px)' }}
          onMouseLeave={e=>{ e.target.style.background='#2979ff'; e.target.style.transform='translateY(0)' }}
          >Get Started</button>
        </div>
      </div>

      {/* ══ WHAT IS — text only, no toggle panel ══ */}
      <div style={{ background:'#eef0f2', padding:'52px 60px', display:'flex', alignItems:'center', justifyContent:'center' }}>
        <div style={{ maxWidth:'600px', width:'100%' }}>
          <h2 style={{ fontFamily:'Playfair Display,serif', fontSize:'1.3rem', color:'#1a1a2e', marginBottom:'18px', fontWeight:'600' }}>
            What is 3D Suit Designer?
          </h2>
          <p style={{ color:'#555', fontSize:'0.88rem', lineHeight:1.85, maxWidth:'520px' }}>
            3D Suit Designer is an interactive 3D software with fully customisable suits in millions of colour combinations and designs. The designer allows you to put your ideas into action.
          </p>
        </div>
      </div>

      {/* ══ FOOTER ══ */}
      <footer style={{ background:'#0f1623', padding:'14px 40px', display:'flex', justifyContent:'space-between', alignItems:'center' }}>
        <div style={{ display:'flex', gap:'20px' }}>
          <a href="/about"   style={{ color:'rgba(255,255,255,0.48)', fontSize:'0.75rem', textDecoration:'none' }}>About Us</a>
          <a href="/contact" style={{ color:'rgba(255,255,255,0.48)', fontSize:'0.75rem', textDecoration:'none' }}>Contact Us</a>
          <a href="/terms"   style={{ color:'rgba(255,255,255,0.48)', fontSize:'0.75rem', textDecoration:'none' }}>Terms &amp; conditions</a>
        </div>
        <div style={{ display:'flex', gap:'10px', alignItems:'center' }}>
          {/* Facebook */}
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" title="Facebook"
            style={{ width:'32px', height:'32px', borderRadius:'6px', background:'#1877f2', display:'flex', alignItems:'center', justifyContent:'center', textDecoration:'none', transition:'opacity 0.2s' }}
            onMouseEnter={e=>e.currentTarget.style.opacity='0.8'} onMouseLeave={e=>e.currentTarget.style.opacity='1'}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="white"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
          </a>
          {/* Twitter / X */}
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" title="Twitter"
            style={{ width:'32px', height:'32px', borderRadius:'6px', background:'#1da1f2', display:'flex', alignItems:'center', justifyContent:'center', textDecoration:'none', transition:'opacity 0.2s' }}
            onMouseEnter={e=>e.currentTarget.style.opacity='0.8'} onMouseLeave={e=>e.currentTarget.style.opacity='1'}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="white"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/></svg>
          </a>
          {/* Instagram */}
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" title="Instagram"
            style={{ width:'32px', height:'32px', borderRadius:'6px', background:'linear-gradient(45deg,#f09433,#e6683c,#dc2743,#cc2366,#bc1888)', display:'flex', alignItems:'center', justifyContent:'center', textDecoration:'none', transition:'opacity 0.2s' }}
            onMouseEnter={e=>e.currentTarget.style.opacity='0.8'} onMouseLeave={e=>e.currentTarget.style.opacity='1'}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
          </a>
          {/* LinkedIn */}
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" title="LinkedIn"
            style={{ width:'32px', height:'32px', borderRadius:'6px', background:'#0077b5', display:'flex', alignItems:'center', justifyContent:'center', textDecoration:'none', transition:'opacity 0.2s' }}
            onMouseEnter={e=>e.currentTarget.style.opacity='0.8'} onMouseLeave={e=>e.currentTarget.style.opacity='1'}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="white"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
          </a>
        </div>
      </footer>
    </div>
  )
}
