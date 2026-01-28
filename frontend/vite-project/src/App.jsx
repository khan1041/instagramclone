import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Login from './pages/Login'
import Sidebar from './pages/Sidebar'
import Feed from './pages/Feed'
import Rightbar from './pages/Rightbar'
import { useUser } from './context/UserContext'
import {BrowserRouter,Route,Routes} from 'react-router-dom'
import PosstCreate from './component/PostCreate'
import Profile from './component/Profile'
import Edit from './component/Edit'
import Home from './pages/Home'
import ChatPage from './pages/ChatPage'
function App() {
const { user } = useUser();
console.log(user);
  return (
    <>
      <div>

   <BrowserRouter>
        <Feed />
        <Rightbar /> 

  <Routes>
     <Route path="/create" element={< PosstCreate/>} />
     <Route path="/login" element={<Login />} />
     <Route path="/profile" element={<Profile />} />
     <Route path="/edit" element={<Edit/>} />
     <Route path="/chat" element={<ChatPage user={user}/>} />

   </Routes>
   </BrowserRouter>
 

     </div>
     
    </>
  )
}

export default App
