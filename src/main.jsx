import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom' // Importar o roteador
import './index.css'
import App from './pages/App.jsx' // Importar o novo App que criámos

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter> {/* Envolver tudo com o BrowserRouter */}
      <App />
    </BrowserRouter>
  </StrictMode>,
)