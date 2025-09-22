import { useRef } from "react";
import arrow from "./download.png";
const Chatform = ({ chatHistory, setchatHistory, generateBotRes }) => {
  const inputRef = useRef();

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const userMessage = inputRef.current.value.trim();
    if (!userMessage) return;
    inputRef.current.value = "";

    setchatHistory((history) => [
      ...history,
      { role: "user", text: userMessage },
    ]);
    setTimeout(() => {
      setchatHistory((history) => [
        ...history,
        { role: "model", text: "Thinking..." },
      ]);
      generateBotRes([...chatHistory, { role: "user", text: userMessage }]);
    }, 600);
  };

  return (
    <form
      action="#"
      className="chat-form flex items-center outline-gray-200 rounded-lg"
      onSubmit={handleFormSubmit}
    >
      <input
        ref={inputRef}
        type="text"
        placeholder="Message...."
        className="message-input h-12 w-80 p-2 text-md font-medium rounded-lg  "
        required
      />
      <button className="w-10 h-10 bg-purple-300 rounded-3xl flex-shrink m-1 p-2">
        <img className="w-7 h-6 " src={arrow} alt="arrow" />
      </button>
    </form>
  );
};

export default Chatform;
