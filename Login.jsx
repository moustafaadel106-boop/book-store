import { useState } from "react";

export default function Login() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    address: ""
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.password) {
      setError("Please fill required fields");
      setSuccess(false);
      return;
    }

    if (!form.email.includes("@")) {
      setError("Invalid Email");
      setSuccess(false);
      return;
    }

    if (form.password.length < 8) {
      setError("Password must be at least 8 characters");
      setSuccess(false);
      return;
    }

    setError("");
    setSuccess(true);

    console.log("User Data:", form);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(to right, #f8f9fa, #e2e8f0)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "30px"
      }}
    >
      <div
        style={{
          width: "400px",
          backgroundColor: "white",
          padding: "35px",
          borderRadius: "15px",
          boxShadow: "0 4px 15px rgba(0,0,0,0.1)"
        }}
      >
        <h1 style={{ textAlign: "center", color: "#222" }}>
          Create Account
        </h1>

        <p style={{ textAlign: "center", color: "#666" }}>
          Join our bookstore community 📚
        </p>

        <form onSubmit={handleSubmit}>
          <input
            name="name"
            placeholder="Full Name"
            onChange={handleChange}
            style={inputStyle}
          />

          <input
            name="email"
            placeholder="Email"
            onChange={handleChange}
            style={inputStyle}
          />

          <input
            name="password"
            type="password"
            placeholder="Password"
            onChange={handleChange}
            style={inputStyle}
          />

          <input
            name="phone"
            placeholder="Phone Number"
            onChange={handleChange}
            style={inputStyle}
          />

          <input
            name="address"
            placeholder="Address"
            onChange={handleChange}
            style={inputStyle}
          />

          <div style={{ marginBottom: "20px" }}>
            <label>
              <input type="checkbox" /> Remember me
            </label>
          </div>

          {/* BUTTON FIXED */}
          <button
            className="btn btn-primary w-100"
            type="submit"
          >
            Submit
          </button>

          {error && (
            <p style={{ color: "red", textAlign: "center" }}>
              {error}
            </p>
          )}

          {success && (
            <p style={{ color: "green", textAlign: "center" }}>
              Account created successfully 🎉
            </p>
          )}
        </form>
      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "12px",
  marginBottom: "15px",
  borderRadius: "8px",
  border: "1px solid #ccc",
  fontSize: "15px"
};