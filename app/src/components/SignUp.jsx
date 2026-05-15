import { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

function Signup() {

  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = async () => {

    try {

      const response = await axios.post(
        "http://localhost:8080/api/user/register",
        {
          name,
          email,
          password,
        }
      );

      toast.success(response.data);

      navigate("/login");

    } catch (error) {

      toast.error("Signup Failed");
    }
  };

  return (
<div className="signup-page">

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

  <div className="signup-wrapper">

    <div className="signup-card">

      <h2>Signup</h2>

      <input
        type="text"
        placeholder="Enter Name"
        onChange={(e) => setName(e.target.value)}
      />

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

      <button onClick={handleSignup}>
        Signup
      </button>

    </div>

  </div>

</div>
  );
}

export default Signup;