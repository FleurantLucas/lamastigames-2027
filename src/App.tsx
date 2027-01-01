import { BrowserRouter, Link, Route, Routes } from 'react-router'
import { ChatWindow } from './components/ChatWindow.tsx'
import { HomePage } from './components/HomePage.tsx'

export default function App() {
  
  return (
    <BrowserRouter>
      <div className='flex min-h-screen flex-col bg-[url(./assets/snowy_background.jpg)] bg-bottom bg-cover bg-no-repeat'>
        <nav className='flex items-center justify-center gap-6 px-6 py-3 shadow w-1/5 mx-auto rounded-full bg-linear-to-b from-white to-blue-200'>
          <Link className='text-blue-300 font-bold' to="/">Home</Link>
          <span className='text-blue-300 font-bold'>|</span>
          <Link className='text-blue-300 font-bold' to="/chat">Chat</Link>
        </nav>

        {/* Routes */}
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/chat" element={<ChatWindow />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}