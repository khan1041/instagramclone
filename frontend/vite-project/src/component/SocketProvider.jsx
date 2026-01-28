

import React, { createContext, useContext, useEffect, useState, useMemo } from 'react';
// IMPORTANT: In a real project, you would install and import the client library:
// import io from 'socket.io-client';

// We define a placeholder for 'io' to satisfy the single-file environment,
// but in a real React project, this comes from 'socket.io-client'.
const io = (url, options) => ({
  connect: () => console.log('Simulated Socket Connect'),
  on: (event, handler) => {
    console.log(`Simulated listening for: ${event}`);
    // Simulate initial online users list after connection
    if (event === 'connect') {
      setTimeout(handler, 100);
    }
    // Simple event listener placeholder (replace with actual socket listeners)
    const listeners = {};
    if (!listeners[event]) listeners[event] = [];
    listeners[event].push(handler);
    return () => {
      listeners[event] = listeners[event].filter(l => l !== handler);
    };
  },
  emit: (event, data) => console.log(`Simulated emit: ${event}`, data),
  disconnect: () => console.log('Simulated Socket Disconnect'),
  // Mock properties needed for cleanup
  connected: true,
  off: (event, handler) => console.log(`Simulated off: ${event}`),
});


// 1. Define the Socket Context
const SocketContext = createContext();

// Custom hook to quickly access the socket and online user data
const useSocketIo = () => {
  return useContext(SocketContext);
};

// 2. The Custom Hook/Provider Component
// This component manages the lifecycle of the socket connection.
const SocketIoProvider = ({ children }) => {
  // Replace this with the actual URL of your Node.js server (e.g., 'https://your-server-domain.com')
  const SOCKET_SERVER_URL = 'http://localhost:4000';

  // --- Mock User ID for Demonstration ---
  // In a real app, this would come from your authentication context.
  const [currentUserId, setCurrentUserId] = useState('user-alice-123');
  // ----------------------------------------

  const [socket, setSocket] = useState(null);
  const [onlineUsers, setOnlineUsers] = useState([]);
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    if (!currentUserId) return; // Only connect if we have a user ID

    // 1. Initialize the Socket Connection
    const newSocket = io(SOCKET_SERVER_URL, {
      query: { userId: currentUserId }, // This sends the userId to the server's handshake
      // Other options like 'transports: ["websocket"]' can be added
    });

    setSocket(newSocket);

    // 2. Event Listeners for Connection Status
    newSocket.on('connect', () => {
      console.log('Socket connected successfully.');
      setIsConnected(true);
    });

    newSocket.on('disconnect', () => {
      console.log('Socket disconnected.');
      setIsConnected(false);
    });

    newSocket.on('connect_error', (error) => {
      console.error('Connection error:', error);
      setIsConnected(false);
    });

    // 3. Listen for application-specific events (e.g., Online Users)
    newSocket.on('getOnlineUsers', (users) => {
      console.log('Received online users:', users);
      setOnlineUsers(users);
    });

    // 4. Cleanup function
    return () => {
      // Disconnect the socket when the component unmounts
      // or when dependencies (like currentUserId) change
      if (newSocket.connected) {
        newSocket.off('connect');
        newSocket.off('disconnect');
        newSocket.off('connect_error');
        newSocket.off('getOnlineUsers');
        newSocket.disconnect();
      }
    };
  }, [currentUserId, SOCKET_SERVER_URL]);

  // Memoize the context value to prevent unnecessary re-renders
  const contextValue = useMemo(() => ({
    socket,
    onlineUsers,
    isConnected,
    currentUserId,
    // You would add functions here like sendMessage(messageData)
    // which internally calls: socket?.emit('sendMessage', messageData)
  }), [socket, onlineUsers, isConnected, currentUserId]);

  return (
    <SocketContext.Provider value={contextValue}>
      {children}
    </SocketContext.Provider>
  );
};


// 3. Main Application Component demonstrating usage
const ChatDashboard = () => {
  const { socket, onlineUsers, isConnected, currentUserId } = useSocketIo();

  if (!currentUserId) {
    return <div className="text-center p-8 text-red-500">Please log in to establish a connection.</div>;
  }

  const statusColor = isConnected ? 'bg-green-500' : 'bg-red-500';
  const statusText = isConnected ? 'Online' : 'Offline';

  return (
    <div className="p-4 sm:p-8 max-w-4xl mx-auto">
      <h1 className="text-3xl font-extrabold text-gray-800 mb-6 border-b pb-2">
        Socket.IO Chat Client
      </h1>

      {/* Connection Status Card */}
      <div className="p-4 rounded-xl shadow-lg bg-white mb-8 border border-gray-100">
        <div className="flex justify-between items-center">
          <p className="text-sm font-medium text-gray-500">
            User ID: <span className="font-mono text-xs p-1 bg-gray-100 rounded">{currentUserId}</span>
          </p>
          <div className="flex items-center space-x-2">
            <span className={`h-3 w-3 rounded-full ${statusColor} animate-pulse`}></span>
            <span className={`text-sm font-semibold ${isConnected ? 'text-green-600' : 'text-red-600'}`}>
              Connection Status: {statusText}
            </span>
          </div>
        </div>
        <p className="mt-2 text-xs text-gray-400">
          Attempting to connect to your Node.js server...
        </p>
      </div>

      {/* Online Users List */}
      <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
        <h2 className="text-xl font-bold text-gray-700 mb-4">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 inline mr-2 text-indigo-500" viewBox="0 0 20 20" fill="currentColor">
            <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.993 3.993 0 0014 15v3h2zM2 18v-3A5.972 5.972 0 012.75 12.094 3.993 3.993 0 004 15v3H2z" />
          </svg>
          Online Users ({onlineUsers.length})
        </h2>
        {onlineUsers.length === 0 ? (
          <p className="text-gray-500 italic">No other users online right now.</p>
        ) : (
          <ul className="space-y-2">
            {onlineUsers.map(id => (
              <li key={id} className={`flex items-center p-2 rounded-lg ${id === currentUserId ? 'bg-indigo-50 border-indigo-200 border' : 'bg-gray-50'}`}>
                <span className={`w-2 h-2 rounded-full mr-2 ${id === currentUserId ? 'bg-indigo-500' : 'bg-green-500'}`}></span>
                <span className="font-mono text-sm break-all">
                  {id} {id === currentUserId && <span className="text-xs text-indigo-500 font-bold">(You)</span>}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Example for sending a message (Unimplemented, but shows where the logic goes) */}
      <div className="mt-8 p-6 bg-yellow-50 rounded-xl border border-yellow-200 shadow-md">
        <h3 className="text-lg font-bold text-yellow-800 mb-3">Next Step: Sending Messages</h3>
        <p className="text-sm text-yellow-700">
          To send a message, you would use the `socket` instance exposed by the hook:
        </p>
        <pre className="mt-2 p-2 bg-yellow-100 rounded text-xs overflow-x-auto">
          {`const sendMessage = (recipientId, text) => {
  socket?.emit('sendMessage', { recipientId, text });
};`}
        </pre>
      </div>

    </div>
  );
};

