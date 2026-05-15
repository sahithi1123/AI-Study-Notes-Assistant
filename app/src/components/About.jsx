import { useNavigate } from "react-router-dom";

function About() {

  const navigate = useNavigate();

  return (

    <div className="about-page">

      {/* NAVBAR */}

      <nav className="navbar">

        <div className="nav-left">

          <h2>🧠 AI Study Notes Assistant</h2>

        </div>

        <div className="nav-right">

          <button
            onClick={() => navigate("/dashboard")}
          >
            Dashboard
          </button>

        </div>

      </nav>

      {/* HERO SECTION */}

      <div className="about-hero">

        <h1>
          Learn Smarter with AI
        </h1>

        <p>
          AI Study Notes Assistant helps students
          upload notes, ask intelligent questions,
          generate summaries, and take quizzes
          powered by Artificial Intelligence.
        </p>

      </div>

      {/* FEATURES */}

      <div className="about-features">

        <div className="feature-card">

          <div className="feature-icon">📄</div>

          <h3>Upload Notes</h3>

          <p>
            Upload PDF study materials and access
            AI-powered learning assistance instantly.
          </p>

        </div>

        <div className="feature-card">

          <div className="feature-icon">🤖</div>

          <h3>Ask Questions</h3>

          <p>
            Ask doubts directly from your uploaded
            study notes and get smart answers.
          </p>

        </div>

        <div className="feature-card">

          <div className="feature-icon">📝</div>

          <h3>Generate Summaries</h3>

          <p>
            Create concise summaries automatically
            for quick and efficient revision.
          </p>

        </div>

        <div className="feature-card">

          <div className="feature-icon">❓</div>

          <h3>Take Quiz</h3>

          <p>
            Test your knowledge with AI-generated
            quizzes from your uploaded PDFs.
          </p>

        </div>

      </div>

      {/* FOOTER BUTTON */}

      <div className="about-btn-container">

        <button
          className="about-btn"
          onClick={() => navigate("/dashboard")}
        >
          Start Learning
        </button>

      </div>

    </div>
  );
}

export default About;