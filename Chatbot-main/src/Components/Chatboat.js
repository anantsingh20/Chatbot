import React, { useState, useRef, useEffect } from "react";
import img from "./down.png";
import Chat from "./Chatform.js";
import ChatMessage from "./ChatMessage.js";

const Chatboat = () => {
  const [chatHistory, setchatHistory] = useState([]);
  const [showChat, setShowChat] = useState(false);

  const chatBodyRef = useRef();
  const generateBotRes = async (history) => {
    const updateHistory = (text, isError = false) => {
      setchatHistory((prev) => [
        ...prev.filter((msg) => msg.text !== "Thinking..."),
        { role: "model", text, isError },
      ]);
    };

    history = history.map(({ role, text }) => ({ role, parts: [{ text }] }));
    const requestOptions = {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ contents: history }),
    };

    try {
      const URL =
        "https://generativelanguage.googleapis.com/v1/models/gemini-1.5-pro:generateContent?key=AIzaSyCO4TcA8PYJddxyL-VcHiAj_yfux60QY7g";
      const response = await fetch(URL, requestOptions);
      const data = await response.json();
      if (!response.ok)
        throw new Error(data.error.message || "Something Went Wrong!");

      const apiResponseText = data.candidates[0].content.parts[0].text
        .replace(/\*\*(.*?)\*\*/g, "$1")
        .trim();

      updateHistory(apiResponseText);
    } catch (error) {
      updateHistory(error.message, true);
    }
  };
  useEffect(() => {
    chatBodyRef.current.scrollTo({
      top: chatBodyRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [chatHistory]);
  return (
    <>
      <div
        className={`container ${
          showChat ? "show-chat" : ""
        } font-sans justify-end  flex  `}
      >
        <button
          onClick={() => setShowChat((prev) => !prev)}
          className="flex bg-orange-500 cursor-pointer absolute right-48 bottom-8 rounded-xl mb-4 "
        ></button>
        <div className="chatbot-popup mt-24 w-96  rounded-2xl shadow-xl overflow-hidden border-black ">
          <div className="chat-header bg-slate-500 flex justify-center justify-between p-3">
            <div className="header-info flex from-neutral-200 ">
              <img
                className="w-8 h-8 rounded-2xl bg-slate-300 p-2"
                alt="logo"
                src="https://imgs.search.brave.com/jbPwQK2-GplZr3Jx9fgzC2y-WGYd1n4TngCMwnBVUR4/rs:fit:500:0:0:0/g:ce/aHR0cHM6Ly93d3cu/Y29nbmlneS5jb20v/aHViZnMvQUklMjBi/YWRnZS5wbmc"
              />
              <h2 className="logo-text text-slate-50 font-bold text-xl  p-2">
                Chatbot
              </h2>
            </div>

            <button className="h-6 w-6 bg-purple-400 p-1 border-r-gray-400 rounded-xl   ">
              <img src={img} alt="down" />
            </button>
          </div>
          <div
            ref={chatBodyRef}
            className="chat-body pt-6 h-96 overflow-y-auto bg-red-100 border-r-8 flex flex-col gap-5 mb-20 scroll-m-2 "
          >
            <div className="message bot-message flex  ">
              <img
                className="w-6 h-6 rounded-lg  p-2"
                alt="pic"
                src="https://imgs.search.brave.com/jbPwQK2-GplZr3Jx9fgzC2y-WGYd1n4TngCMwnBVUR4/rs:fit:500:0:0:0/g:ce/aHR0cHM6Ly93d3cu/Y29nbmlneS5jb20v/aHViZnMvQUklMjBi/YWRnZS5wbmc"
              />

              <p className="message-text p-3 max-w-3/4 shadow bg-slate-300 rounded-xl font-medium">
                Hey here ✌️
                <br /> How can I help you Today ?
              </p>
            </div>
            {chatHistory.map((chat, index) => (
              <ChatMessage key={index} chat={chat} />
            ))}
          </div>
          <div className="chat-footer relative w-full bg-slate-200 p-3 flex items-center rounded-lg">
            <Chat
              chatHistory={chatHistory}
              setchatHistory={setchatHistory}
              generateBotRes={generateBotRes}
            />
          </div>
        </div>
      </div>
    </>
  );
};
export default Chatboat;
