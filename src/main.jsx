import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './style.css'
import '../tailwind.config.js'
import { ApiSimpsonsProvider } from './context/apiSimpsons.jsx'
import { ThemeProvider } from './context/theme.jsx'
import { LenguajeProvider } from './context/lenguaje.jsx'

createRoot(document.getElementById('root')).render(
  <ThemeProvider>
    <LenguajeProvider>
      <ApiSimpsonsProvider>
        <App />
      </ApiSimpsonsProvider>
    </LenguajeProvider>
  </ThemeProvider>
)
