import { createRoot } from 'react-dom/client'
import '@fontsource/exo-2/latin-400.css'
import '@fontsource/exo-2/latin-700.css'
import '@fontsource/montserrat/latin-400.css'
import '@fontsource/montserrat/latin-700.css'
import '@/src/styles/global.scss'
import App from '@/src/App'

createRoot(document.getElementById('root')!).render(<App />)
