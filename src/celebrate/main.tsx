import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import { I18nProvider } from '../shared/i18n'
import { wedding, weddingTe } from './config'
import './styles.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <I18nProvider en={wedding} te={weddingTe}>
      <App />
    </I18nProvider>
  </StrictMode>,
)
