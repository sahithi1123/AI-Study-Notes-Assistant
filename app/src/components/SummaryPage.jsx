import { useEffect, useState } from "react";
import axios from "axios";
import { useLocation, Link } from "react-router-dom";
import { toast } from "react-toastify";

function SummaryPage() {

  const [summary, setSummary] = useState("");
  const [loading, setLoading] = useState(true);

  const location = useLocation();

  const pdfId = location.state?.pdfId;

  useEffect(() => {

    generateSummary();

  }, []);

  const generateSummary = async () => {

    try {

      const response = await axios.get(
        "http://localhost:8080/api/pdf/summarize",
        {
          params: {
            pdfId
          },
          withCredentials: true
        }
      );

      setSummary(response.data);

    } catch (error) {

      toast.error("Summary Failed");

    } finally {

      setLoading(false);
    }
  };

  return (

    <div>
<nav className="navbar">

  <div className="nav-left">
{/* 
    <img
      src="/logo.png"
      alt="logo"
      className="nav-logo"
    /> */}

    <h2>🧠 AI Study Notes Assistant</h2>

  </div>

  <div className="nav-right">

    <Link to="/chat" state={{ pdfId }}>
      <button>Chat</button>
    </Link>

    <Link to="/quiz" state={{ pdfId }}>
      <button>Quiz</button>
    </Link>

    {/* <Link to="/history">
      <button>Previous Uploads</button>
    </Link> */}

  </div>

</nav>

      <div className="chat-section">

        <h2>Summary</h2>

        <div className="response-box">

          {
            loading ? (
              <div className="loader">
                <span></span>
                <span></span>
                <span></span>
              </div>
            ) : (
                <div style={{ whiteSpace: "pre-wrap" }}>
                {summary}
              </div>
            )
          }

        </div>

      </div>

    </div>
  );
}

export default SummaryPage;