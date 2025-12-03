import React, { useEffect, useState } from "react";
import axios from "axios";

export default function Sidebar({ onSelectFriend, selected }) {
  const [friends, setFriends] = useState([]);
  const username = localStorage.getItem("username");

  useEffect(() => {
    // fetch friend list from backend (example)
    const fetch = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/users/${username}/friends`);
        setFriends(res.data || []);
      } catch (err) {
        console.error(err);
        // fallback: dummy friends
        setFriends([{ username: "alice" }, { username: "bob" }, { username: "eve" }]);
      }
    };
    fetch();
  }, [username]);

  return (
    <aside className="sidebar">
      <div className="sidebar-top">
        <div className="profile">
          <div className="avatar large">{(username||"U").charAt(0).toUpperCase()}</div>
          <div>
            <div className="name">{username}</div>
            <div className="muted small">Online</div>
          </div>
        </div>
      </div>

      <div className="friends-list">
        {friends.map((f) => {
          const uname = f.username || f;
          const isSelected = selected && selected === uname;
          return (
            <div
              key={uname}
              className={`friend ${isSelected ? "selected" : ""}`}
              onClick={() => onSelectFriend(uname)}
            >
              <div className="avatar">{uname.charAt(0).toUpperCase()}</div>
              <div className="friend-meta">
                <div className="friend-name">{uname}</div>
                <div className="muted">Hey there — I am using Chat</div>
              </div>
            </div>
          );
        })}
      </div>
    </aside>
  );
}
