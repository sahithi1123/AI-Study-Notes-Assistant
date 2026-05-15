import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

function Home() {

  const navigate = useNavigate();
    const handleUpload = () => {

  const isLoggedIn = localStorage.getItem("isLoggedIn");

  if (isLoggedIn !== "true") {
    toast.warning("Login to upload notes");
    return;
  }

  navigate("/dashboard");
};


  return (

    <div className="home-page">

      {/* NAVBAR */}

      <nav className="navbar">

        <div className="logo">
          🧠 AI Study Notes Assistant
        </div>

        <div className="nav-buttons">

          <button onClick={() => navigate("/about")}>
            About
          </button>

          <button onClick={() => navigate("/login")}>
            Login
          </button>

          <button onClick={() => navigate("/signup")}>
            Signup
          </button>

          <button onClick={handleUpload}>
            Upload Notes
          </button>

        </div>

      </nav>

      {/* CENTER CONTENT */}

      <div className="home-content">

        <h1>AI Study Notes Assistant</h1>

        <p>
          Upload study notes, ask intelligent questions,
          generate summaries, and take quizzes using AI-powered learning.
        </p>

      </div>

    </div>
  );
}

export default Home;