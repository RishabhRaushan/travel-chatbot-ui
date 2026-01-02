import { useState, useEffect, useRef } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

function App() {
  const [sessions, setSessions] = useState({
    "session-1": {
      name: "Session 1",
      messages: [
        { role: "bot", content: "Hi 👋 I'm your travel assistant. Where would you like to go?" }
      ]
    }
  });

  const [currentSessionId, setCurrentSessionId] = useState("session-1");

  const [input, setInput] = useState("");

  const [isTyping, setIsTyping] = useState(false);

  const messagesEndRef = useRef(null);

  const messages = sessions[currentSessionId]?.messages || [];

  async function sendMessage() {
    if (!input.trim() || isTyping) return;
    // 1. Show user message immediately
    const userMessage = { role: "user", content: input };
    setSessions(prev => ({
      ...prev,
      [currentSessionId]: {
        ...prev[currentSessionId],
        messages: [...prev[currentSessionId].messages, userMessage]
      }
    }));

    setInput("");

    setIsTyping(true);

    try {
      const response = await fetch("http://localhost:3000/chat", { /*To be checked later*/
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          sessionId: currentSessionId,
          message: userMessage.content,
        }),
      });

      const data = await response.json();

      const botMessage = {
        role: "bot",
        content: data.reply,
      };

      setIsTyping(false);

      setSessions(prev => ({
        ...prev,
        [currentSessionId]: {
          ...prev[currentSessionId],
          messages: [...prev[currentSessionId].messages, botMessage]
        }
      }));

    } catch (error) {
      setIsTyping(false);
      setSessions(prev => ({
        ...prev,
        [currentSessionId]: {
          ...prev[currentSessionId],
          messages: [
            ...prev[currentSessionId].messages,
            { role: "bot", content: "⚠️ Server error. Please try again." }
          ]
        }
      }));
    }
  }

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  function startOver() {
    setSessions(prev => ({
      ...prev,
      [currentSessionId]: {
        ...prev[currentSessionId],
        messages: [
          { role: "bot", content: "Hi 👋 I'm your travel assistant. Where would you like to go?" }
        ]
      }
    }));
  }

  function handleDeleteSession(sessionId) {
    setSessions(prev => {
      const copy = { ...prev };
      delete copy[sessionId];

      const remainingIds = Object.keys(copy);

      // If deleted session was active
      if (sessionId === currentSessionId) {
        if (remainingIds.length > 0) {
          setCurrentSessionId(remainingIds[0]);
        } else {
          // Always keep at least one session
          const newId = `session-${Date.now()}`;
          copy[newId] = {
            name: "Session 1",
            messages: [
              { role: "bot", content: "Hi 👋 I'm your travel assistant. Where would you like to go?" }
            ]
          };
          setCurrentSessionId(newId);
        }
      }

      return copy;
    });
  }

  function createNewSession() {
    const newId = `session-${Date.now()}`;

    setSessions(prev => ({
      ...prev,
      [newId]: {
        name: `Session ${Object.keys(prev).length + 1}`,
        messages: [
          {
            role: "bot",
            content: "Hi 👋 I'm your travel assistant. Where would you like to go?"
          }
        ]
      }
    }));

    setCurrentSessionId(newId);
  }

  return (
    <div className="app">
        <div className="chat-shell">
          <div className="session-peek">
            <div
              className="peek-handle"
              onClick={createNewSession}
            >
              <span className="plus">+</span>
              <span className="label">New Session</span>
            </div>
            <div className="session-stack">
              {Object.entries(sessions).map(([id, session]) => (
                <div
                  key={id}
                  className={`session-item ${
                    id === currentSessionId ? "active" : ""
                  }`}
                >
                  <span
                    className="session-name"
                    onClick={() => setCurrentSessionId(id)}
                  >
                    {session.name}
                  </span>

                  <button
                    className="delete-session-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDeleteSession(id);
                    }}
                  >
                    🗑
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* CHAT */}
            {/* existing header, messages, input */}
            <div className="chat-container">
              <div className="chat-header">
                <h2>Provab Travel Assistant</h2>

                <button className="start-over-btn" onClick={startOver}>
                  Start Over
                </button>
              </div>

              <div className="chat-messages">
                {messages.map((msg, index) => (
                  <div
                    key={index}
                    className={`message ${msg.role === "user" ? "user" : "bot"}`}
                  >
                    <ReactMarkdown remarkPlugins={[remarkGfm]}>
                      {msg.content}
                    </ReactMarkdown>
                  </div>
                ))}
                {isTyping && (
                  <div className="typing-indicator">
                    Provab is typing
                    <span>.</span>
                    <span>.</span>
                    <span>.</span>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              <div className="chat-input">
                <input
                  type="text"
                  placeholder="Ask about your trip..."
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                />
                <button onClick={sendMessage}>Send</button>
              </div>
            </div>
          </div>
        </div>
  );
}

export default App;