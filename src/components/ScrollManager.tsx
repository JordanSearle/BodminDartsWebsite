import { useEffect } from 'react'
import { useLocation, useNavigationType } from 'react-router'

/** Starts new pages at the top, or at the section named in the link (e.g. /about#rules). */
const ScrollManager = () => {
  const { pathname, hash, key } = useLocation()
  const navigationType = useNavigationType()

  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView()
    } else if (navigationType === 'PUSH') {
      // Back and forward keep the browser's own scroll position
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
  }, [pathname, hash, key, navigationType])

  return null
}

export default ScrollManager
