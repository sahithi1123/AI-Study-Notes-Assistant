import { useEffect, useState } from "react";
import axios from "axios";
import { useLocation, Link } from "react-router-dom";
import { toast } from "react-toastify";

function QuizPage() {

  const [quiz, setQuiz] = useState([]);
  const [loading, setLoading] = useState(true);

  const location = useLocation();

  const pdfId = location.state?.pdfId;

  useEffect(() => {

    generateQuiz();

  }, []);

  const generateQuiz = async () => {

    try {

      const response = await axios.get(
        "http://localhost:8080/api/pdf/quiz",
        {
          params: {
            pdfId
          },
          withCredentials: true
        }
      );

      const lines = response.data
        .split("\n")
        .filter((line) => line.trim() !== "");

      setQuiz(lines);

    } catch (error) {

      toast.error("Quiz Generation Failed");

    } finally {

      setLoading(false);
    }
  };

  return (

    <div>

     <nav className="navbar">

  <div className="nav-left">

    {/* <img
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

    <Link to="/summary" state={{ pdfId }}>
      <button>Summary</button>
    </Link>

    {/* <Link to="/history">
      <button>Previous Uploads</button>
    </Link> */}

  </div>

</nav>
      <div className="chat-section">

        <h2>Quiz</h2>

        {
          loading ? (

            <div>

              <h3>AI is generating quiz...</h3>

              <div className="loader">
                <span></span>
                <span></span>
                <span></span>
              </div>

            </div>

          ) : (

            <div className="quiz-box">

              {
                quiz.map((q, index) => (

                  <div
                    key={index}
                    className="quiz-question"
                  >

                    <h3>{q}</h3>

                  </div>
                ))
              }

            </div>
          )
        }

      </div>

    </div>
  );
}

export default QuizPage;