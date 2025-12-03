import React, { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import ChatWindow from "../components/ChatWindow";
import { socket } from "../socket";

export default function ChatPage() {
  const [selectedFriend, setSelectedFriend] = useState(null);
  const username = localStorage.getItem("username");

  useEffect(() => {
    if (!username) {
      // if not logged in, redirect to login (simple)
      window.location.href = "/";
      return;
    }
    socket.auth = { username };
    socket.connect();

    socket.on("connect", () => {
      console.log("Socket connected", socket.id);
    });

    return () => {
      socket.disconnect();
    };
  }, [username]);

  return (
    <div className="chat-app">
      <Sidebar onSelectFriend={setSelectedFriend} selected={selectedFriend} />
      <ChatWindow friend={selectedFriend} me={username} />
    </div>
  );
}
