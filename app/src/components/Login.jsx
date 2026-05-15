import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

function Login() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {

    try {

      const response = await axios.post(
        "http://localhost:8080/api/user/login",
        {
          email,
          password,
        },
        {
          withCredentials: true,
        }
      );

      toast.success(response.data);

      localStorage.setItem("isLoggedIn", "true");

      navigate("/dashboard");

    } catch (error) {

      toast.error("Login Failed");
    }
  };

  return (

    <div className="login-page">

      {/* NAVBAR */}

      <nav className="navbar">

  <div className="logo">
    🧠 AI Study Notes Assistant
  </div>

  <button
    onClick={() => navigate("/")}
  >
    Back
  </button>

</nav>

      {/* LOGIN CARD */}

      <div className="login-wrapper">

        <div className="login-card">

          <h2>Login</h2>

          <input
            type="email"
            placeholder="Enter Email"
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Enter Password"
            onChange={(e) => setPassword(e.target.value)}
          />

          <button onClick={handleLogin}>
            Login
          </button>

          {/* LINKS */}

          <div className="login-links">

            <p onClick={() => navigate("/signup")}>
              Not Registered? Register
            </p>

            <p onClick={() => navigate("/forgot-password")}>
              Forgot Password?
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Login;