import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

function PreviousUploads() {

    const [history, setHistory] = useState([]);

    const navigate = useNavigate();

    useEffect(() => {
        fetchHistory();
    }, []);

    const fetchHistory = async () => {

        try {

            const response = await axios.get(
                "http://localhost:8080/api/pdf/history",
                {
                    withCredentials: true,
                }
            );

            // SAFE CHECK
            if (Array.isArray(response.data)) {

                setHistory(response.data);

            } else {

                setHistory([]);

                console.log(response.data);
            }

        } catch (error) {

            console.log(error);

            setHistory([]);

            toast.error("Failed to Load History");
        }
    };

    const continueChat = (pdf) => {

        navigate("/chat", {
            state: {
                pdfId: pdf.id,
                fileName: pdf.fileName,
                subjectName: pdf.subjectName
            }
        });
    };

    return (

    <div className="history-page">

        {/* NAVBAR */}

        <nav className="navbar">

            <div className="logo">
                🧠 AI Study Notes Assistant
            </div>

            <button
                onClick={() => navigate("/dashboard")}
            >
                Back
            </button>

        </nav>

        {/* HISTORY SECTION */}

        <div className="history-container">

            <h2>Previous Uploads</h2>

            {
                history.length === 0 ? (

                    <div className="empty-history">
                        <p>No PDFs Uploaded Yet</p>
                    </div>

                ) : (

                    <div className="history-grid">

                        {
                            history.map((pdf) => (

                                <div
                                    key={pdf.id}
                                    className="history-card"
                                >

                                    <h3>{pdf.subjectName}</h3>

                                    <p>
                                        <strong>File:</strong> {pdf.fileName}
                                    </p>

                                    <p>
                                        <strong>Description:</strong> {pdf.description}
                                    </p>

                                    <button
                                        onClick={() => continueChat(pdf)}
                                    >
                                        Continue Chat
                                    </button>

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

export default PreviousUploads;