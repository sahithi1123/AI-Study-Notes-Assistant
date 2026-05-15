import {
  useState,
  useEffect,
  useRef
} from "react";

import axios from "axios";

import {
  Link,
  useNavigate,
  useLocation
} from "react-router-dom";

import { toast } from "react-toastify";

function ChatPage() {

  const [question, setQuestion] = useState("");

  const [loading, setLoading] = useState(false);

  const [messages, setMessages] = useState([]);

  const navigate = useNavigate();

  const location = useLocation();

  const pdfId = location.state?.pdfId;

  /* AUTO SCROLL */

  const bottomRef = useRef(null);

  useEffect(() => {

    bottomRef.current?.scrollIntoView({
      behavior: "smooth"
    });

  }, [messages]);

  /* LOAD CHAT HISTORY */

  useEffect(() => {

    if (pdfId) {

      fetchHistory();
    }

  }, [pdfId]);

  const fetchHistory = async () => {

    try {

      const response = await axios.get(
        "http://localhost:8080/api/chat/history",
        {
          params: {
            pdfId
          },
          withCredentials: true
        }
      );

      const formattedMessages =
        response.data.flatMap((chat) => [

          {
            type: "user",
            text: chat.question
          },

          {
            type: "ai",
            text: chat.answer
          }
        ]);

      setMessages(formattedMessages);

    } catch (error) {

      console.log(error);
    }
  };

  /* LOGOUT */

  const handleLogout = () => {

    localStorage.removeItem("isLoggedIn");

    toast.success("Logout Success");

    navigate("/");
  };

  /* ASK QUESTION */

  const askQuestion = async () => {

    if (!question.trim()) {

      toast.error("Enter Question");

      return;
    }

    const userMessage = {
      type: "user",
      text: question
    };

    setMessages((prev) => [
      ...prev,
      userMessage
    ]);

    const currentQuestion = question;

    setQuestion("");

    setLoading(true);

    try {

      /* GET AI RESPONSE */

      const response = await axios.get(
        "http://localhost:8080/api/pdf/ask",
        {
          params: {
            question: currentQuestion,
            pdfId
          },
          withCredentials: true
        }
      );

      const aiMessage = {
        type: "ai",
        text: response.data
      };

      setMessages((prev) => [
        ...prev,
        aiMessage
      ]);

      /* SAVE CHAT */

      await axios.post(
        "http://localhost:8080/api/chat/save",
        {
          pdfId,
          question: currentQuestion,
          answer: response.data
        },
        {
          withCredentials: true
        }
      );

    } catch (error) {

      toast.error("Error Getting Response");

    } finally {

      setLoading(false);
    }
  };

  return (

    <div className="chatbot-page">

      {/* NAVBAR */}

      <nav className="navbar">

        <div className="nav-left">

          <h2>
            🧠 AI Study Notes Assistant
          </h2>

        </div>

        <div className="nav-right">

          <Link
            to="/summary"
            state={{ pdfId }}
          >
            <button>
              Summary
            </button>
          </Link>

          <Link
            to="/quiz"
            state={{ pdfId }}
          >
            <button>
              Take Quiz
            </button>
          </Link>

          <button
            onClick={() => navigate("/history")}
          >
            Previous Uploads
          </button>

          <button
            className="logout-btn"
            onClick={handleLogout}
          >
            Logout
          </button>

        </div>

      </nav>

      {/* CHAT AREA */}

      <div className="chat-container">

        <div className="chat-messages">

          {
            messages.length === 0 && (

              <div className="welcome-box">

                <h1>
                  Ask Anything About Your Notes
                </h1>

              </div>
            )
          }

          {
            messages.map((msg, index) => (

              <div
                key={index}
                className={
                  msg.type === "user"
                    ? "user-message"
                    : "ai-message"
                }
              >

                {msg.text}

              </div>
            ))
          }

          {
            loading && (

              <div className="ai-message">

                <div className="loader">

                  <span></span>

                  <span></span>

                  <span></span>

                </div>

              </div>
            )
          }

          {/* AUTO SCROLL TARGET */}

          <div ref={bottomRef}></div>

        </div>

        {/* INPUT AREA */}

        <div className="chat-input-area">

          <textarea
            placeholder="Ask anything about your PDF..."
            value={question}
            onChange={(e) =>
              setQuestion(e.target.value)
            }
          />

          <button
            onClick={askQuestion}
            disabled={loading}
          >
            Send
          </button>

        </div>

      </div>

    </div>
  );
}

export default ChatPage;