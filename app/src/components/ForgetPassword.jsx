import { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

function ForgotPassword() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const navigate = useNavigate();

  const handleForgotPassword = async () => {

    /* CHECK PASSWORD MATCH */

    if (password !== confirmPassword) {

      toast.error("Passwords do not match");

      return;
    }

    try {

      const response = await axios.put(
        "http://localhost:8080/api/user/forgot-password",
        {
          email,
          password
        }
      );

      toast.success(response.data);

      navigate("/login");

    } catch (error) {

      toast.error("Failed");
    }
  };

  return (

    <div className="login-page">

    <nav className="navbar">
  <div className="logo">
    🧠 AI Study Notes Assistant
  </div>
  <button
    onClick={() => navigate("/login")}
  >
    Back
  </button>
</nav>

      <div className="login-wrapper">

        <div className="login-card">

          <h2>Reset Password</h2>

          <input
            type="email"
            placeholder="Enter Registered Email"
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Enter New Password"
            onChange={(e) => setPassword(e.target.value)}
          />

          <input
            type="password"
            placeholder="Confirm Password"
            onChange={(e) => setConfirmPassword(e.target.value)}
          />

          <button onClick={handleForgotPassword}>
            Update Password
          </button>

        </div>

      </div>

    </div>
  );
}

export default ForgotPassword;