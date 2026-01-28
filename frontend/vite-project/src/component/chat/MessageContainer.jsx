

import React, { useEffect, useRef, useState } from "react";
import { useUser } from "../../context/UserContext";
import axios from "axios";
import Loading from "../Loading";
import Message from "./Message";
import MessageInput from "./MessageInput";
import { SocketData } from "../../context/SocketContext";

const MessageContainer = ({ selectedChat, setChats }) => {
  console.log(selectedChat.users)
  const [messages, setMessages] = useState([]);
  const { user } = useUser();
  console.log(user)
  const [loading, setLoading] = useState(false);
  const { socket } = SocketData();

  useEffect(() => {
    socket?.on("newMessage", (message) => {
      console.log(message)
      if (selectedChat._id === message.chatId) {
        setMessages((prev) => [...prev, message]);
      }

      setChats((prev) => {
        const updatedChat = prev.map((chat) => {
          if (chat._id === message.chatId) {
            return {
              ...chat,
              latestMessage: {
                text: message.text,
                sender: message.sender,
              },
            };
          }
          return chat;
        });
        return updatedChat;
      });
    });

    return () => socket?.off("newMessage");
  }, [socket, selectedChat, setChats]);

  async function fetchMessages() {
    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };
      const { data } = await axios.get(
        "http://localhost:4000/api/user/messages/" + selectedChat.users[0]._id,
        config
      );

      setMessages(data);
      setLoading(false);
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  }

  console.log(messages);

  useEffect(() => {
    fetchMessages();
  }, [selectedChat]);
  console.log(selectedChat)
  const messageContainerRef = useRef(null);


  useEffect(() => {
    if (messageContainerRef.current) {
      messageContainerRef.current.scrollTop =
        messageContainerRef.current.scrollHeight;
    }
  }, [messages]);
 console.log(selectedChat) 
  return (
    <div>
      {selectedChat && (
        <div className="flex flex-col">
          <div className="flex w-full h-12 items-center gap-3">
            xxx
            <img
              src={selectedChat?.users[0].profilePicture}
              className="w-8 h-8 rounded-full"
              alt=""
            />
            <span>{selectedChat?.users[0].username}</span>

          </div>
          {loading ? (
            <Loading />
          ) : (
            <>
              <div
                ref={messageContainerRef}
                className="flex flex-col gap-4 my-4 h-[400px] overflow-y-auto border border-gray-300 bg-gray-100 p-3"
              >
                {messages &&
                  messages.map((e) => (
                    <Message
                      message={e.text}
                      ownMessage={e.sender === user?._id && true}
                    />
                  ))}
              </div>

              <MessageInput
                setMessages={setMessages}
                selectedChat={selectedChat}
              />
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default MessageContainer;