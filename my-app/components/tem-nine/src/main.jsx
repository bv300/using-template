import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import 'lenis/dist/lenis.css'
import './styles.css'
import './brand.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode><div id="tem-nine-app"><BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '')}><App /></BrowserRouter></div></React.StrictMode>,
)
