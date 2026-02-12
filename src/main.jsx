import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { CounterContextProvider } from './context/CounterContext.jsx'
import { LanguageContextProvider } from './context/LanguageContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <CounterContextProvider>
        <LanguageContextProvider>
          <App />
        </LanguageContextProvider>
      </CounterContextProvider>
    </BrowserRouter>
  </StrictMode>,
)
