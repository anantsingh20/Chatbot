import React from "react";
const ChatMessage = ({ chat }) => {
  return (
    <div
      className={`message ${
        chat.role === "model" ? "bot" : "user"
      }  break-words whitespace-pre-line flex-col ${
        chat.isError ? "error" : ""
      }`}
    >
      {chat.role === "model" && (
        <img
          className="w-15 h-16 rounded-2xl bg-slate-300 p-2"
          alt="logo"
          src="https://imgs.search.brave.com/jbPwQK2-GplZr3Jx9fgzC2y-WGYd1n4TngCMwnBVUR4/rs:fit:500:0:0:0/g:ce/aHR0cHM6Ly93d3cu/Y29nbmlneS5jb20v/aHViZnMvQUklMjBi/YWRnZS5wbmc"
        />
      )}
      <p className="message-text max-w-3/4 bg-purple-400 e- text-white rounded-xl p-3 text-right font-medium  ">
        {" "}
        {chat.text}
      </p>
    </div>
  );
};

export default ChatMessage;
