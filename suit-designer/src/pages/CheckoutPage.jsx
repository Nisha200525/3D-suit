import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useSuitStore } from '../store/suitStore'

const SUIT_SIZES = ['XS','S','M','L','XL','XXL','XXXL','4XL']
const SHOE_SIZES = [7,8,9,10,11,12,13,14]

export default function CheckoutPage() {
  const navigate = useNavigate()
  const store = useSuitStore()
  const [notes, setNotes] = useState('')
  const shipping = 30
  const total = store.price + shipping

  const sizeBtn = (val, current) => ({
    padding: '5px 11px', borderRadius: '6px', cursor: 'pointer',
    background: current === val ? '#1a1a2e' : 'rgba(255,255,255,0.75)',
    border: current === val ? 'none' : '1px solid rgba(0,0,0,0.15)',
    color: current === val ? '#fff' : '#333',
    fontSize: '0.78rem', fontFamily: 'Raleway, sans-serif',
    fontWeight: current === val ? '600' : '400',
    transition: 'all 0.18s',
  })

  return (
    <div style={{ minHeight: 'calc(100vh - 56px)', background: '#c8d4dc', position: 'relative' }}>
      {/* dot grid */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        backgroundImage: 'radial-gradient(rgba(0,0,0,0.12) 1px, transparent 1px)',
        backgroundSize: '22px 22px',
      }} />

      <div style={{ position: 'relative', zIndex: 1, padding: '36px 60px', maxWidth: '950px', margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 200px', gap: '48px', alignItems: 'start' }}>

          {/* LEFT — Order Summary */}
          <div>
            <h2 style={{ fontFamily: 'Raleway, sans-serif', fontSize: '1.1rem', fontWeight: '700', color: '#1a1a2e', marginBottom: '18px' }}>Order Summary</h2>

            <div style={{
              background: 'rgba(255,255,255,0.9)', borderRadius: '10px',
              overflow: 'hidden', boxShadow: '0 2px 14px rgba(0,0,0,0.08)',
              marginBottom: '18px',
            }}>
              {[
                { label: 'Suit Package', value: `$${store.price}`, bold: false },
                { label: 'Sub Total:', value: `$${store.price}`, bold: false },
                { label: 'Shipping:', value: `$${shipping}.00`, bold: false },
                { label: 'Total:', value: `$${total}`, bold: true },
              ].map((row, i) => (
                <div key={i} style={{
                  display: 'flex', justifyContent: 'space-between',
                  padding: '13px 20px',
                  borderBottom: i < 3 ? '1px solid rgba(0,0,0,0.06)' : 'none',
                  background: i === 3 ? 'rgba(0,0,0,0.02)' : 'transparent',
                }}>
                  <span style={{ fontWeight: row.bold ? '700' : '400', fontSize: '0.87rem', color: '#1a1a2e', fontFamily: 'Raleway, sans-serif' }}>{row.label}</span>
                  <span style={{ fontWeight: row.bold ? '700' : '400', fontSize: row.bold ? '1rem' : '0.87rem', color: '#1a1a2e', fontFamily: row.bold ? 'Playfair Display,serif' : 'Raleway,sans-serif' }}>{row.value}</span>
                </div>
              ))}
            </div>

            {/* Proceed button */}
            <div style={{ marginBottom: '26px' }}>
              <button onClick={() => alert('Proceeding to payment...')} style={{
                padding: '10px 26px', borderRadius: '30px',
                background: 'rgba(255,255,255,0.8)',
                border: '1px solid rgba(0,0,0,0.15)',
                color: '#1a1a2e', cursor: 'pointer',
                fontFamily: 'Raleway, sans-serif', fontSize: '0.83rem',
                letterSpacing: '0.03em',
                display: 'flex', alignItems: 'center', gap: '8px',
                transition: 'all 0.2s',
              }}
              onMouseEnter={e => { e.currentTarget.style.background = '#1a1a2e'; e.currentTarget.style.color = '#fff' }}
              onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.8)'; e.currentTarget.style.color = '#1a1a2e' }}
              >
                Proceed to payment
                <span style={{ width:'20px', height:'20px', borderRadius:'50%', background:'#1a1a2e', color:'#fff', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'10px' }}>↗</span>
              </button>
            </div>

            {/* Notes */}
            <label style={{ display:'block', fontSize:'0.8rem', color:'#444', marginBottom:'8px', fontFamily:'Raleway,sans-serif' }}>
              Additional information (optional)
            </label>
            <textarea maxLength={400} value={notes} onChange={e => setNotes(e.target.value)}
              placeholder="Enter any measurements, special requests, or order notes..."
              style={{
                width:'100%', minHeight:'105px',
                background:'rgba(255,255,255,0.9)',
                border:'1px solid rgba(0,0,0,0.12)',
                borderRadius:'8px', color:'#333',
                fontSize:'0.84rem', padding:'11px',
                resize:'vertical', outline:'none',
                fontFamily:'Raleway,sans-serif', lineHeight:1.6,
                boxSizing:'border-box',
              }}
            />
            <p style={{ textAlign:'right', fontSize:'0.7rem', color:'#888', marginTop:'3px', fontFamily:'Raleway,sans-serif' }}>{notes.length}/400</p>
          </div>

          {/* RIGHT — Size Guide */}
          <div>
            <p style={{ fontSize:'0.8rem', color:'#444', fontWeight:'600', marginBottom:'12px', fontFamily:'Raleway,sans-serif' }}>Size Guide</p>
            <div style={{ display:'flex', flexWrap:'wrap', gap:'5px', marginBottom:'14px' }}>
              {SUIT_SIZES.map(s => <button key={s} onClick={() => store.setSuitSize(s)} style={sizeBtn(s, store.suitSize)}>{s}</button>)}
            </div>
            <p style={{ fontSize:'0.76rem', color:'#666', marginBottom:'8px', fontFamily:'Raleway,sans-serif' }}>Shoe Size (US)</p>
            <div style={{ display:'flex', flexWrap:'wrap', gap:'5px' }}>
              {SHOE_SIZES.map(s => <button key={s} onClick={() => store.setShoeSize(s)} style={sizeBtn(s, store.shoeSize)}>{s}</button>)}
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer style={{
        background: '#0f1623', padding: '14px 40px', marginTop: '40px',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        position: 'relative', zIndex: 1,
      }}>
        <div style={{ display: 'flex', gap: '20px' }}>
          <a href="/about"   style={{ color:'rgba(255,255,255,0.5)', fontSize:'0.76rem', textDecoration:'none' }}>About Us</a>
          <a href="/contact" style={{ color:'rgba(255,255,255,0.5)', fontSize:'0.76rem', textDecoration:'none' }}>Contact Us</a>
          <a href="/terms"   style={{ color:'rgba(255,255,255,0.5)', fontSize:'0.76rem', textDecoration:'none' }}>Terms &amp; conditions</a>
        </div>
        <div style={{ display:'flex', gap:'12px' }}>
        <div style={{ display:'flex', gap:'10px', alignItems:'center' }}>
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" title="Facebook"
            style={{ width:'32px', height:'32px', borderRadius:'6px', background:'#1877f2', display:'flex', alignItems:'center', justifyContent:'center', textDecoration:'none', transition:'opacity 0.2s' }}
            onMouseEnter={e=>e.currentTarget.style.opacity='0.8'} onMouseLeave={e=>e.currentTarget.style.opacity='1'}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="white"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
          </a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" title="Twitter"
            style={{ width:'32px', height:'32px', borderRadius:'6px', background:'#1da1f2', display:'flex', alignItems:'center', justifyContent:'center', textDecoration:'none', transition:'opacity 0.2s' }}
            onMouseEnter={e=>e.currentTarget.style.opacity='0.8'} onMouseLeave={e=>e.currentTarget.style.opacity='1'}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="white"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/></svg>
          </a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" title="Instagram"
            style={{ width:'32px', height:'32px', borderRadius:'6px', background:'linear-gradient(45deg,#f09433,#e6683c,#dc2743,#cc2366,#bc1888)', display:'flex', alignItems:'center', justifyContent:'center', textDecoration:'none', transition:'opacity 0.2s' }}
            onMouseEnter={e=>e.currentTarget.style.opacity='0.8'} onMouseLeave={e=>e.currentTarget.style.opacity='1'}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" title="LinkedIn"
            style={{ width:'32px', height:'32px', borderRadius:'6px', background:'#0077b5', display:'flex', alignItems:'center', justifyContent:'center', textDecoration:'none', transition:'opacity 0.2s' }}
            onMouseEnter={e=>e.currentTarget.style.opacity='0.8'} onMouseLeave={e=>e.currentTarget.style.opacity='1'}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="white"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
          </a>
        </div>
        </div>
      </footer>
    </div>
  )
}
