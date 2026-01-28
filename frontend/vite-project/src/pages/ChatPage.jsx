


import React, { useEffect, useState } from "react";
import { ChatData } from "../context/ChatContext";
import axios from "axios";
import { FaSearch } from "react-icons/fa";
import Chat from "../component/chat/Chat";
import MessageContainer from "../component/chat/MessageContainer";
import { SocketData } from "../context/SocketContext";
const ChatPage = ({ user }) => {
  console.log(user)
  const { createChat, selectedChat,setSelectedChat,chats, setChats }=ChatData();
 console.log(selectedChat)
  const [users, setUsers] = useState([]);
  const [query, setQuery] = useState("");
  const [search, setSearch] = useState(false);

  async function fetchAllUsers() {


    try {

      const token = localStorage.getItem("token");
      console.log(token)
        const config = {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };
      const { data } = await axios.get("http://localhost:4000/api/user/all",{
        headers:{
          Authorization:`Bearer${localStorage.getItem("token")}`
        }
      });

      setUsers(data);
     // setSelectedChat(data)
    } catch (error) {
      console.log(error);
    }
  }
  console.log(selectedChat)
  console.log(users)

 const getAllChats = async () => {
  try {
    // 1. Get the token from local storage
    const token = localStorage.getItem("token");

    // 2. Check if the token exists
    if (!token) {
      console.error("No authentication token found.");
      return; 
    }

    const config = {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };

    // 4. Send the request with the new config object
    const { data } = await axios.get("http://localhost:4000/api/messages/chats", config);
    setChats(data);

  } catch (error) {
    console.log(error);
  }
};
  useEffect(() => {
    fetchAllUsers();
  }, [query]);

  useEffect(() => {
    getAllChats();
  }, []);
  console.log(chats)

  async function createNewChat(id) {
    await createChat(id);
    setSearch(false);
    getAllChats();
  }
  const { onlineUsers, socket } = SocketData();
  console.log(onlineUsers)
  return (
    <div className="w-[100%] md:w-[750px] md:p-4">
      <div className="flex gap-4 mx-auto">
        <div className="w-[30%]">
          <div className="top">
            <button
              className="bg-blue-500 text-white px-3 py-1 rounded-full"
              onClick={() => setSearch(!search)}
            >
              {search ? "X" : <FaSearch />}
            </button>
            {search ? (
              <>
                <input
                  type="text"
                  className="custom-input"
                  style={{ width: "100px", border: "gray solid 1px" }}
                  placeholder="Enter name"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />

                <div className="users">
                  {users && users.length > 0 ? (
                    users.map((e) => (
                      <div
                        key={e._id}
                        onClick={() => createNewChat(e._id)}
                        className="bg-gray-500 text-white p-2 mt-2 cursor-pointer flex justify-center items-center gap-2"
                      >
                        <img
                          src=''
                          className="w-8 h-8 rounded-full"
                          alt=""
                        />
                         {e.username}



                      </div>
                    ))
                  ) : (
                    <p>No Users</p>
                  )}
                </div>
              </>
            ) : (
              <div className="flex flex-col justify-center items-center mt-2">
                {chats?.map((e) => (
                  <Chat
                    key={e._id}
                    chat={e}
                    setSelectedChat={setSelectedChat}
                    isOnline={onlineUsers.includes(e.users[0]?._id)}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
        {selectedChat === null ? (
          <div className="w-[70%] mx-20 mt-40 text-2xl">
            Hello 👋 {user?.username} select a chat to start conversation
          </div>
        ) : (
          <div className="w-[70%]">
            <MessageContainer selectedChat={selectedChat} setChats={setChats} />
          </div>
        )}
      </div>
    </div>
  );
};

export default ChatPage;