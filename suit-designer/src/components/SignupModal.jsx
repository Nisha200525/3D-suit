import React, { useState } from 'react'
import { signUpUser } from '../firebase'

export default function SignupModal({ onClose, onSwitchToLogin }) {
  const [name, setName]         = useState('')
  const [email, setEmail]       = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm]   = useState('')
  const [showPass, setShowPass]   = useState(false)
  const [showConf, setShowConf]   = useState(false)
  const [agreed, setAgreed]     = useState(false)
  const [loading, setLoading]   = useState(false)
  const [error, setError]       = useState('')
  const [success, setSuccess]   = useState(false)

  const inputStyle = {
    width:'100%', padding:'11px 14px',
    background:'#fff', border:'1.5px solid #d0d5dd',
    borderRadius:'8px', color:'#1a1a2e',
    fontSize:'0.88rem', outline:'none',
    fontFamily:'Raleway,sans-serif', boxSizing:'border-box',
  }

  const validate = () => {
    if (!name.trim())        return 'Please enter your name.'
    if (!email.trim())       return 'Please enter your email.'
    if (!/\S+@\S+\.\S+/.test(email)) return 'Please enter a valid email.'
    if (password.length < 6) return 'Password must be at least 6 characters.'
    if (password !== confirm) return 'Passwords do not match.'
    if (!agreed)              return 'Please accept the Terms of Service.'
    return null
  }

  const handleSignup = async () => {
    const err = validate()
    if (err) { setError(err); return }
    setLoading(true); setError('')
    try {
      await signUpUser({ name, email, password })
      setSuccess(true)
      setTimeout(() => onClose(), 1800)
    } catch (e) {
      const msgs = {
        'auth/email-already-in-use': 'An account with this email already exists.',
        'auth/invalid-email':        'Invalid email address.',
        'auth/weak-password':        'Password is too weak.',
      }
      setError(msgs[e.code] || 'Signup failed. Please try again.')
    } finally { setLoading(false) }
  }

  return (
    <div style={{
      position:'fixed', inset:0, zIndex:1000,
      background:'rgba(0,0,0,0.45)', backdropFilter:'blur(6px)',
      display:'flex', alignItems:'center', justifyContent:'center',
    }} onClick={onClose}>
      <div style={{
        background:'#fff', borderRadius:'16px',
        padding:'36px 32px', width:'100%', maxWidth:'380px',
        boxShadow:'0 20px 60px rgba(0,0,0,0.25)',
        maxHeight:'90vh', overflowY:'auto',
        animation:'fadeIn 0.25s ease',
      }} onClick={e=>e.stopPropagation()}>

        <h2 style={{ fontFamily:'Raleway,sans-serif', fontSize:'1.5rem', fontWeight:'700', textAlign:'center', marginBottom:'24px', color:'#1a1a2e', letterSpacing:'0.1em' }}>SIGN UP</h2>

        {error && (
          <div style={{ background:'#fff0f0', border:'1px solid #ffcccc', borderRadius:'8px', padding:'10px 14px', marginBottom:'14px', fontSize:'0.82rem', color:'#cc0000' }}>{error}</div>
        )}
        {success && (
          <div style={{ background:'#f0fff4', border:'1px solid #b2f5c8', borderRadius:'8px', padding:'10px 14px', marginBottom:'14px', fontSize:'0.82rem', color:'#1a7a3c', textAlign:'center' }}>
            ✓ Account created! Welcome to 3D Suit Designer 🎉
          </div>
        )}

        {[
          { label:'Name',  val:name,  set:setName,  type:'text',  ph:'Enter your name'  },
          { label:'Email', val:email, set:setEmail, type:'email', ph:'Enter your email' },
        ].map(({ label, val, set, type, ph }) => (
          <div key={label} style={{ marginBottom:'14px' }}>
            <label style={{ display:'block', fontSize:'0.82rem', color:'#444', marginBottom:'6px', fontWeight:'500' }}>{label}</label>
            <input type={type} placeholder={ph} value={val} onChange={e=>set(e.target.value)} style={inputStyle}
              onFocus={e=>e.target.style.borderColor='#2979ff'}
              onBlur={e=>e.target.style.borderColor='#d0d5dd'}
            />
          </div>
        ))}

        {[
          { label:'Set a Password',   val:password, set:setPassword, show:showPass, toggle:()=>setShowPass(!showPass) },
          { label:'Confirm Password', val:confirm,  set:setConfirm,  show:showConf, toggle:()=>setShowConf(!showConf) },
        ].map(({ label, val, set, show, toggle }) => (
          <div key={label} style={{ marginBottom:'14px', position:'relative' }}>
            <label style={{ display:'block', fontSize:'0.82rem', color:'#444', marginBottom:'6px', fontWeight:'500' }}>{label}</label>
            <input type={show?'text':'password'}
              placeholder={label==='Set a Password'?'Min. 6 characters':'Confirm your password'}
              value={val} onChange={e=>set(e.target.value)}
              style={{ ...inputStyle, paddingRight:'42px' }}
              onFocus={e=>e.target.style.borderColor='#2979ff'}
              onBlur={e=>e.target.style.borderColor='#d0d5dd'}
            />
            <button onClick={toggle} style={{ position:'absolute', right:'12px', top:'34px', background:'none', border:'none', cursor:'pointer', color:'#888', fontSize:'15px' }}>
              {show?'👁':'🙈'}
            </button>
          </div>
        ))}

        {/* Password strength */}
        {password.length > 0 && (
          <div style={{ marginBottom:'12px' }}>
            <div style={{ height:'4px', borderRadius:'2px', background:'#eee', marginBottom:'4px' }}>
              <div style={{
                height:'100%', borderRadius:'2px', transition:'width 0.3s',
                width: password.length < 6 ? '25%' : password.length < 10 ? '60%' : '100%',
                background: password.length < 6 ? '#ff4444' : password.length < 10 ? '#f0a020' : '#22c55e',
              }}/>
            </div>
            <p style={{ fontSize:'0.7rem', color: password.length<6?'#ff4444':password.length<10?'#f0a020':'#22c55e' }}>
              {password.length<6?'Weak':password.length<10?'Medium':'Strong'} password
            </p>
          </div>
        )}

        <div style={{ display:'flex', gap:'10px', alignItems:'flex-start', marginBottom:'20px' }}>
          <input type="checkbox" id="terms" checked={agreed} onChange={e=>setAgreed(e.target.checked)}
            style={{ marginTop:'3px', accentColor:'#2979ff', cursor:'pointer' }} />
          <label htmlFor="terms" style={{ fontSize:'0.82rem', color:'#555', lineHeight:1.5, cursor:'pointer' }}>
            I hereby confirm and accept the{' '}
            <a href="#" style={{ color:'#2979ff' }}>Terms of Service</a>{' '}and the{' '}
            <a href="#" style={{ color:'#2979ff' }}>Privacy Policy</a>.
          </label>
        </div>

        <button onClick={handleSignup} disabled={loading||success} style={{
          width:'100%', padding:'12px',
          background: loading||success ? '#a0b8e8' : 'linear-gradient(135deg,#2979ff,#42a5f5)',
          border:'none', borderRadius:'8px', color:'#fff',
          fontWeight:'700', fontSize:'0.92rem',
          cursor: loading||success?'not-allowed':'pointer',
          fontFamily:'Raleway,sans-serif', letterSpacing:'0.05em', marginBottom:'14px',
        }}>
          {loading ? 'Creating account…' : success ? '✓ Created!' : 'Signup'}
        </button>

        <p style={{ textAlign:'center', color:'#666', fontSize:'0.84rem' }}>
          Already have a account?{' '}
          <button onClick={onSwitchToLogin} style={{ background:'none', border:'none', color:'#2979ff', cursor:'pointer', fontSize:'0.84rem', fontFamily:'Raleway,sans-serif', fontWeight:'600' }}>
            Login
          </button>
        </p>
      </div>
    </div>
  )
}
