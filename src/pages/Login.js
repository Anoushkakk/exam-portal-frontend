import React, { useState } from "react";
import { loginUser } from "../services/authService";
import "../styles/Login.css";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [image, setImage] = useState(null);

  const [message, setMessage] = useState("");
  const [remainingAttempts, setRemainingAttempts] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setRemainingAttempts(null);

    const formData = new FormData();
    formData.append("email", email);
    formData.append("password", password);
    if (image) {
      formData.append("user_image", image);
    }

    try {
      const res = await loginUser(formData);
      setMessage(res.message);
      setRemainingAttempts(null);
    } catch (err) {
      if (err.response && err.response.data) {
        setMessage(err.response.data.message);

        if (err.response.data.remainingAttempts !== undefined) {
          setRemainingAttempts(err.response.data.remainingAttempts);
        }
      } else {
        setMessage("Server error. Please try again.");
      }
    }
  };

  return (
    <div className="login-container">
      <h2>Exam Portal Login</h2>

      <form className="login-form" onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <input
          type="file"
          accept="image/*"
          onChange={(e) => setImage(e.target.files[0])}
        />

        <button type="submit">Login</button>
      </form>

      {message && <p className="message">{message}</p>}

      {remainingAttempts !== null && (
        <p className="warning">
          ⚠️ Remaining attempts: {remainingAttempts}
        </p>
      )}
    </div>
  );
};

export default Login;
