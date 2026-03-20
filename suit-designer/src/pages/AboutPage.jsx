import React from 'react'

export default function AboutPage() {
  return (
    <div style={{
      minHeight: 'calc(100vh - 56px)',
      background: '#c8d0d8', position: 'relative',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '40px 20px',
    }}>
      {/* dot grid */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        backgroundImage: 'radial-gradient(rgba(0,0,0,0.10) 1px, transparent 1px)',
        backgroundSize: '22px 22px',
      }}/>

      <div style={{
        position: 'relative', zIndex: 1,
        background: '#fff', borderRadius: '16px',
        padding: '48px 56px', maxWidth: '540px', width: '100%',
        boxShadow: '0 4px 24px rgba(0,0,0,0.08)',
        textAlign: 'center',
      }}>
        <h1 style={{
          fontFamily: 'Raleway, sans-serif', fontSize: '1.4rem',
          fontWeight: '700', color: '#1a1a2e',
          letterSpacing: '0.15em', marginBottom: '24px',
        }}>ABOUT US</h1>

        <p style={{ color: '#555', fontSize: '0.84rem', lineHeight: 1.8, marginBottom: '16px' }}>
          The mission of the website is to create a comprehensive and fully interactive suit designer
          within an online 3D environment. To allow people to evoke their ideas and transfer them
          into a digital form by visualising designs and colour combinations for recreation in the real world.
        </p>
        <p style={{ color: '#555', fontSize: '0.84rem', lineHeight: 1.8, marginBottom: '16px' }}>
          The ability to dynamically change the appearance of each article of clothing, from suit
          jackets and shirts, to buttons and shoelaces. To experiment with colour schemes and
          designs, learn about popular or traditional colours and the names, types of patterns.
        </p>
        <p style={{ color: '#555', fontSize: '0.84rem', lineHeight: 1.8 }}>
          For the future, the goal is to drastically improve on the current concept. Enhancing on the
          existing features and implementation of additional functionality which is inline with our
          current vision. What you see at present is the foundations of something much superior in
          the time to come.
        </p>
      </div>
    </div>
  )
}
