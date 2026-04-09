import { MessageCircle } from 'lucide-react'
import { Outlet } from 'react-router-dom'
import Footer from './Footer'
import Navbar from './Navbar'
import ScrollToTop from '../utils/scrollToTop'

function Layout() {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <main>
        <Outlet />
      </main>
      <a className="mobile-sticky-cta" href="https://wa.me/8801700000000" target="_blank" rel="noreferrer">
        <MessageCircle size={18} /> WhatsApp Concierge
      </a>
      <Footer />
    </>
  )
}

export default Layout

