import React, { useEffect, useRef, useState } from "react";
import axios from "axios";
import { socket } from "../socket";

function MessageBubble({ msg, me }) {
  const mine = msg.sender === me;
  return (
    <div className={`bubble ${mine ? "mine" : "their"}`}>
      <div className="bubble-text">{msg.message}</div>
      <div className="bubble-time muted small">{new Date(msg.timestamp || Date.now()).toLocaleTimeString()}</div>
    </div>
  );
}

export default function ChatWindow({ friend, me }) {
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const listRef = useRef();

  useEffect(() => {
    if (!friend) {
      setMessages([]);
      return;
    }

    // load history
    axios.get(`http://localhost:5000/messages/${me}/${friend}`)
      .then(res => setMessages(res.data))
      .catch(err => {
        console.error(err);
        setMessages([]);
      });

    // receive live
    const recv = (data) => {
      // only push if it belongs to this chat
      if ((data.sender === friend && data.receiver === me) || (data.sender === me && data.receiver === friend)) {
        setMessages(prev => [...prev, data]);
      }
    };

    socket.on("receiveMsg", recv);
    return () => {
      socket.off("receiveMsg", recv);
    };
  }, [friend, me]);

  useEffect(() => {
    // scroll to bottom
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages]);

  const send = () => {
    if (!text.trim() || !friend) return;
    const payload = { sender: me, receiver: friend, message: text.trim(), timestamp: new Date() };
    socket.emit("sendMsg", payload);
    setMessages(prev => [...prev, payload]);
    setText("");
    // optional: persist via REST as well
    axios.post("http://localhost:5000/messages", payload).catch(()=>{});
  };

  if (!friend) {
    return (
      <main className="chat-main empty">
        <div className="empty-box">
          <h3>Select a conversation</h3>
          <p>Pick a friend to start messaging.</p>
        </div>
      </main>
    );
  }

  return (
    <main className="chat-main">
      <div className="chat-header">
        <div className="chat-title">
          <div className="avatar">{friend.charAt(0).toUpperCase()}</div>
          <div>
            <div className="name">{friend}</div>
            <div className="muted small">Active now</div>
          </div>
        </div>
      </div>

      <div className="messages" ref={listRef}>
        {messages.map((m, i) => <MessageBubble key={i} msg={m} me={me} />)}
      </div>

      <div className="chat-input">
        <input
          placeholder={`Message ${friend}...`}
          value={text}
          onChange={(e)=>setText(e.target.value)}
          onKeyDown={(e)=>{ if(e.key==="Enter") send(); }}
        />
        <button className="btn-send" onClick={send}>Send</button>
      </div>
    </main>
  );
}
