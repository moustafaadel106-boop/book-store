import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    setMessage("Welcome to Book Store 📚");
  }, []);

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(to right, #f8f9fa, #e9ecef)",
        padding: "50px 20px",
        textAlign: "center"
      }}
    >
      {/* Hero Section */}
      <div
        style={{
          maxWidth: "900px",
          margin: "auto",
          backgroundColor: "white",
          padding: "40px",
          borderRadius: "15px",
          boxShadow: "0 4px 15px rgba(0,0,0,0.1)"
        }}
      >
        <h1
          style={{
            fontSize: "45px",
            marginBottom: "20px",
            color: "#222"
          }}
        >
          {message}
        </h1>

        <p
          style={{
            fontSize: "18px",
            lineHeight: "1.8",
            color: "#555"
          }}
        >
          Welcome to our Book Store! 📚
          <br />
          <br />

          We are happy to have you here. Our platform is
          designed to help you explore a wide collection
          of books in different fields such as programming,
          computer science, self-development, and more.

          <br />
          <br />

          Whether you are a beginner or an advanced learner,
          you will find books that suit your level and interests.

          <br />
          <br />

          Our goal is to make learning easier, more enjoyable,
          and accessible for everyone.
        </p>

        {/* Buttons */}
        <div style={{ marginTop: "30px" }}>
          <button
            onClick={() => navigate("/catalog")}
            style={{
              padding: "12px 25px",
              backgroundColor: "#111",
              color: "white",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              fontSize: "16px",
              marginRight: "10px",
              transition: "0.3s"
            }}
          >
            Order Now
          </button>

          <button
            onClick={() => navigate("/login")}
            style={{
              padding: "12px 25px",
              backgroundColor: "#2563eb",
              color: "white",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              fontSize: "16px",
              transition: "0.3s"
            }}
          >
            Join Us
          </button>
        </div>
      </div>
    </div>
  );
}