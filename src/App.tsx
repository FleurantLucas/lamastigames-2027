import { BrowserRouter, Link, Route, Routes } from 'react-router'
import { ChatWindow } from './components/ChatWindow.tsx'
import { HomePage } from './components/HomePage.tsx'

export default function App() {
  
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link> |{" "}
        <Link to="/chat">Chat</Link> |{" "}
      </nav>

      {/* Routes */}
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/chat" element={<ChatWindow />} />
      </Routes>
    </BrowserRouter>
  )
}