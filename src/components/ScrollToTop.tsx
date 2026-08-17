import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { scrollToTop } from '../lib/scroll'

export function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    // wait for the page exit transition before scrolling the new page to top
    const t = setTimeout(() => scrollToTop(), 360)
    return () => clearTimeout(t)
  }, [pathname])
  return null
}