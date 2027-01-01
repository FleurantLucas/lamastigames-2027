import { BrowserRouter, Link, Route, Routes } from 'react-router'
import { ChatWindow } from './components/ChatWindow.tsx'
import { HomePage } from './components/HomePage.tsx'
import { Playground } from './components/Playground.tsx'

export default function App() {
  
  return (
    <BrowserRouter>
      <div className='flex min-h-screen flex-col bg-[url(./assets/snowy_background.jpg)] bg-bottom bg-cover bg-no-repeat'>
        <div className='grid grid-cols-[1fr_auto_1fr] items-center px-2'>
          <nav className='col-start-2 flex items-center justify-center gap-4 px-6 py-3 shadow rounded-full bg-linear-to-b from-white to-blue-200'>
            <Link className='text-blue-300 px-2 font-bold rounded-full hover:bg-purple-200 transition duration-100' to="/">Home</Link>
            <span className='text-blue-300 font-bold'>|</span>
            <Link className='text-blue-300 px-2 font-bold rounded-full hover:bg-purple-200 transition duration-100' to="/chat">Chat</Link>
            <span className='text-blue-300 font-bold'>|</span>
            <Link className='text-blue-300 px-2 font-bold rounded-full hover:bg-purple-200 transition duration-100' to="/playground">Playground</Link>
          </nav>

          <div className='justify-self-end flex items-center px-6 py-3 shadow rounded-full bg-linear-to-b from-white to-blue-200'>
            <button className='text-blue-300 font-bold px-1 rounded-full hover:bg-purple-200 transition duration-100'>FR</button>
            <span className='text-blue-300 font-bold px-1'>|</span>
            <button className='text-blue-300 font-bold px-1 rounded-full hover:bg-purple-200 transition duration-100'>EN</button>
          </div>
        </div>


        {/* Routes */}
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/chat" element={<ChatWindow />} />
           <Route path="/playground" element={<Playground />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}