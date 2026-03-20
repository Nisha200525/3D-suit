import React, { useState } from 'react'
import { loginUser, resetPassword } from '../firebase'

export default function LoginModal({ onClose, onSwitchToSignup }) {
  const [email, setEmail]       = useState('')
  const [password, setPassword] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading]   = useState(false)
  const [error, setError]       = useState('')
  const [resetSent, setResetSent] = useState(false)

  const inputStyle = {
    width:'100%', padding:'11px 14px',
    background:'#fff', border:'1.5px solid #d0d5dd',
    borderRadius:'8px', color:'#1a1a2e',
    fontSize:'0.88rem', outline:'none',
    fontFamily:'Raleway,sans-serif', boxSizing:'border-box',
    transition:'border-color 0.2s',
  }

  const handleLogin = async () => {
    if (!email || !password) { setError('Please fill in all fields.'); return }
    setLoading(true); setError('')
    try {
      await loginUser({ email, password })
      onClose()
    } catch (e) {
      const msgs = {
        'auth/user-not-found':  'No account found with this email.',
        'auth/wrong-password':  'Incorrect password.',
        'auth/invalid-email':   'Invalid email address.',
        'auth/too-many-requests':'Too many attempts. Please try again later.',
        'auth/invalid-credential':'Invalid email or password.',
      }
      setError(msgs[e.code] || 'Login failed. Please try again.')
    } finally { setLoading(false) }
  }

  const handleForgot = async () => {
    if (!email) { setError('Enter your email first to reset password.'); return }
    setLoading(true); setError('')
    try {
      await resetPassword(email)
      setResetSent(true)
    } catch (e) {
      setError('Could not send reset email. Check the address.')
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
        animation:'fadeIn 0.25s ease',
      }} onClick={e=>e.stopPropagation()}>

        <h2 style={{ fontFamily:'Raleway,sans-serif', fontSize:'1.5rem', fontWeight:'700', textAlign:'center', marginBottom:'24px', color:'#1a1a2e', letterSpacing:'0.1em' }}>LOG IN</h2>

        {/* Error / success banner */}
        {error && (
          <div style={{ background:'#fff0f0', border:'1px solid #ffcccc', borderRadius:'8px', padding:'10px 14px', marginBottom:'14px', fontSize:'0.82rem', color:'#cc0000' }}>{error}</div>
        )}
        {resetSent && (
          <div style={{ background:'#f0fff4', border:'1px solid #b2f5c8', borderRadius:'8px', padding:'10px 14px', marginBottom:'14px', fontSize:'0.82rem', color:'#1a7a3c' }}>
            ✓ Password reset email sent! Check your inbox.
          </div>
        )}

        <div style={{ marginBottom:'14px' }}>
          <label style={{ display:'block', fontSize:'0.82rem', color:'#444', marginBottom:'6px', fontWeight:'500' }}>Email</label>
          <input type="email" placeholder="Enter your email" value={email}
            onChange={e=>setEmail(e.target.value)} style={inputStyle}
            onFocus={e=>e.target.style.borderColor='#2979ff'}
            onBlur={e=>e.target.style.borderColor='#d0d5dd'}
            onKeyDown={e=>e.key==='Enter'&&handleLogin()}
          />
        </div>

        <div style={{ marginBottom:'6px', position:'relative' }}>
          <label style={{ display:'block', fontSize:'0.82rem', color:'#444', marginBottom:'6px', fontWeight:'500' }}>Password</label>
          <input type={showPass?'text':'password'} placeholder="Enter your password" value={password}
            onChange={e=>setPassword(e.target.value)}
            style={{ ...inputStyle, paddingRight:'42px' }}
            onFocus={e=>e.target.style.borderColor='#2979ff'}
            onBlur={e=>e.target.style.borderColor='#d0d5dd'}
            onKeyDown={e=>e.key==='Enter'&&handleLogin()}
          />
          <button onClick={()=>setShowPass(!showPass)} style={{ position:'absolute', right:'12px', top:'34px', background:'none', border:'none', cursor:'pointer', color:'#888', fontSize:'15px' }}>
            {showPass?'👁':'🙈'}
          </button>
        </div>

        <div style={{ textAlign:'right', marginBottom:'20px' }}>
          <button onClick={handleForgot} style={{ background:'none', border:'none', color:'#2979ff', fontSize:'0.8rem', cursor:'pointer', fontFamily:'Raleway,sans-serif' }}>
            Forgot password
          </button>
        </div>

        <button onClick={handleLogin} disabled={loading} style={{
          width:'100%', padding:'12px',
          background: loading ? '#a0b8e8' : 'linear-gradient(135deg,#2979ff,#42a5f5)',
          border:'none', borderRadius:'8px', color:'#fff',
          fontWeight:'700', fontSize:'0.92rem', cursor: loading?'not-allowed':'pointer',
          fontFamily:'Raleway,sans-serif', letterSpacing:'0.05em', marginBottom:'14px',
          transition:'opacity 0.2s',
        }}>
          {loading ? 'Logging in…' : 'Log in'}
        </button>

        <p style={{ textAlign:'center', color:'#666', fontSize:'0.84rem' }}>
          Already have a account?{' '}
          <button onClick={onSwitchToSignup} style={{ background:'none', border:'none', color:'#2979ff', cursor:'pointer', fontSize:'0.84rem', fontFamily:'Raleway,sans-serif', fontWeight:'600' }}>
            Signup
          </button>
        </p>
      </div>
    </div>
  )
}
