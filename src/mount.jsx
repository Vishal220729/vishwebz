import { createRoot } from 'react-dom/client'
import { flushSync } from 'react-dom'
import initSite from './scripts/initSite.js'

export default function mount(Page) {
  const root = createRoot(document.getElementById('root'))
  flushSync(() => root.render(<Page />))
  initSite()
  // content appears after load, so jump to #section links manually
  if (location.hash.length > 1) {
    document.getElementById(location.hash.slice(1))?.scrollIntoView()
  }
}
