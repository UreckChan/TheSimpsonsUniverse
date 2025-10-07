import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './style.css'
import { ApiSimpsonsProvider } from './context/apiSimpsons.jsx'
import { ThemeProvider } from './context/theme.jsx'

createRoot(document.getElementById('root')).render(
  <ThemeProvider>
    <ApiSimpsonsProvider>
      <App />
    </ApiSimpsonsProvider>
  </ThemeProvider>
)
