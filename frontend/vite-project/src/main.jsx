import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
//import { useUser } from './context/UserContext.jsx'
import { UserProvider } from './context/UserContext.jsx'
import { ChatContextProvider } from './context/ChatContext.jsx'
import { SocketContextProvider } from './context/SocketContext.jsx'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
    <StrictMode>
  <UserProvider>
    <ChatContextProvider>
   <SocketContextProvider>
     <App />
   </SocketContextProvider>
    </ChatContextProvider>
  </UserProvider>
    </StrictMode>

)
