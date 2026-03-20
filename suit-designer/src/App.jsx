import React, { useState } from 'react'
import {
  createBrowserRouter,
  RouterProvider,
  Navigate,
  useLocation
} from 'react-router-dom'

import Navbar from './components/Navbar'
import LoginModal from './components/LoginModal'
import SignupModal from './components/SignupModal'
import HomePage from './pages/HomePage'
import CustomizePage from './pages/CustomizePage'
import CheckoutPage from './pages/CheckoutPage'
import AboutPage from './pages/AboutPage'
import ContactPage from './pages/ContactPage'
import TermsPage from './pages/TermsPage'

function Layout() {
  const [modal, setModal] = useState(null)
  const location = useLocation()
  const isCustomize = location.pathname === '/customize'

  return (
    <>
      {!isCustomize && (
        <Navbar
          onLoginClick={() => setModal('login')}
          onSignupClick={() => setModal('signup')}
        />
      )}

      {/* Page Content */}
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/customize" element={<CustomizePage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/terms" element={<TermsPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      {/* Modals */}
      {modal === 'login' && (
        <LoginModal onClose={() => setModal(null)} onSwitchToSignup={() => setModal('signup')} />
      )}
      {modal === 'signup' && (
        <SignupModal onClose={() => setModal(null)} onSwitchToLogin={() => setModal('login')} />
      )}
    </>
  )
}