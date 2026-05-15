import { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

function Dashboard() {

  const [file, setFile] = useState(null);
  const [subjectName, setSubjectName] = useState("");
  const [description, setDescription] = useState("");

  const navigate = useNavigate();

  const uploadPdf = async () => {

    if (!file) {
      toast.error("Select PDF");
      return;
    }

    const formData = new FormData();

    formData.append("file", file);
    formData.append("subjectName", subjectName);
    formData.append("description", description);

    try {

      const response = await axios.post(
        "http://localhost:8080/api/pdf/upload",
        formData,
        {
          withCredentials: true,
        }
      );

      toast.success(response.data.message);

      navigate("/chat", {
        state: {
          pdfId: response.data.pdfId
        }
      });

    } catch (error) {

      toast.error("Upload Failed");
    }
  };
  const handleLogout = () => {

  localStorage.removeItem("isLoggedIn");

  toast.success("Logged Out Successfully");

  navigate("/");
};

  return (

  <div className="dashboard-page">

    {/* NAVBAR */}

    <nav className="navbar">

  <div className="logo">
    🧠 AI Study Notes Assistant
  </div>

  <div className="nav-right">

    <button onClick={() => navigate("/about")}>
            About
          </button>
          
    <button
      onClick={() => navigate("/history")}
    >
      History
    </button>

    <button
  className="logout-btn"
  onClick={handleLogout}
>
  Logout
</button>

  </div>

</nav>

    {/* CENTER CARD */}

    <div className="upload-wrapper">

      <div className="upload-card">

        <h2>Upload Notes</h2>

        <input
          type="text"
          placeholder="Subject Name"
          value={subjectName}
          onChange={(e) => setSubjectName(e.target.value)}
        />

        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <input
          type="file"
          onChange={(e) => setFile(e.target.files[0])}
        />

        <button onClick={uploadPdf}>
          Upload PDF
        </button>

      </div>

    </div>

  </div>
);
}

export default Dashboard;