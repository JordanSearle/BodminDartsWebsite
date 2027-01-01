import { BrowserRouter } from "react-router";
import { createRoot } from 'react-dom/client'
import App from './App.tsx'

import '@fontsource/young-serif/400.css'
import '@fontsource-variable/source-sans-3/index.css'
import './styles.css'

createRoot(document.getElementById('root')!).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>,
)
