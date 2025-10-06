import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './style.css'
import { ApiSimpsonsProvider } from './context/apiSimpsons.jsx'

createRoot(document.getElementById('root')).render(
  <ApiSimpsonsProvider>
    <App />
  </ApiSimpsonsProvider>,
)
