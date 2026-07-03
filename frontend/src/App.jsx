import { useState } from "react";
import axios from "axios";

function App() {
  const [message, setMessage] = useState("");
  const [reply, setReply] = useState("");

  const sendMessage = async () => {
    const res = await axios.post("http://127.0.0.1:8000/chat", {
      message: message,
    });

    setReply(res.data.reply);
  };

  return (
    <div style={{ padding: "40px" }}>
      <h1>AURA AI Assistant</h1>

      <input
        type="text"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Say something..."
      />

      <button onClick={sendMessage}>Send</button>

      <h2>{reply}</h2>
    </div>
  );
}

export default App;