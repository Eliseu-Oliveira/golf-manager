import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import { GolfDemo } from './AnnualOverview.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {new URLSearchParams(window.location.search).get('demo') === '1' ? <GolfDemo /> : <App />}
  </React.StrictMode>
)
