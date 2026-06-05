import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import Register from './Register.jsx'
import Login from './Login.jsx'
import MakeRequest from './MakeRequest.jsx'
import Request from './Request.jsx'
import Admin from './Admin.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Router>
      <Routes>
        <Route path="/" element={<App />}/>
        <Route path="/registration" element={<Register />}/>
        <Route path="/login" element={<Login />}/>
        <Route path="/makerequest" element={<MakeRequest />}/>
        <Route path="/requests" element={<Request />}/>
        <Route path="/admin" element={<Admin />}/>
      </Routes>
    </Router>
  </StrictMode>,
)