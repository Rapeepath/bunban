import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/chonburi/400.css'
import '@fontsource-variable/anuphan/index.css'
import '@fontsource/trirong/400.css'
import '@fontsource/trirong/600.css'
import '@fontsource/sarabun/400.css'
import '@fontsource/sarabun/600.css'
import '@fontsource/sarabun/700.css'
import '@fontsource/pridi/400.css'
import '@fontsource/pridi/600.css'
import '@fontsource/ibm-plex-sans-thai/400.css'
import '@fontsource/ibm-plex-sans-thai/500.css'
import '@fontsource/ibm-plex-sans-thai/600.css'
import '@fontsource/ibm-plex-sans-thai/700.css'
import './styles/tokens.css'
import './styles/site.css'
import './styles/themes.css'
import './styles/responsive.css'
import App from './App'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
