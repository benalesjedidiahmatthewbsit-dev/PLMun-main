import React, { useState } from "react";
import "../styles/login.css";
import { DEMO_ACCOUNTS } from "../utils/permissions";

export default function Login({ onLoginSuccess }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLoginSubmit = (e) => {
    e.preventDefault();

    const matchedAccount = DEMO_ACCOUNTS.find(
      (acc) =>
        acc.email.toLowerCase() === email.trim().toLowerCase() &&
        acc.password === password
    );

    if (matchedAccount) {
      setError("");
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("plmun_current_user", JSON.stringify(matchedAccount));
      onLoginSuccess(matchedAccount);
    } else {
      setError("Invalid email address or password.");
    }
  };

  // Fills the email & password fields so login still goes through email verification
  const handleFillAccount = (account) => {
    setEmail(account.email);
    setPassword(account.password);
    setError("");
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <h1>PLMun Finance Portal</h1>
        <p>Sign in using your official PLMun email address</p>

        <form onSubmit={handleLoginSubmit}>
          <label>Email Address</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="e.g., president.its@plmun.edu.ph"
            required
          />

          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter password"
            required
          />

          {error && <p className="login-error">{error}</p>}

          <button type="submit">Log In</button>
        </form>

        {/* Autofill Credentials Reference for Testing */}
        <div style={{ marginTop: "20px", borderTop: "1px solid #e5e7eb", paddingTop: "14px" }}>
          <p style={{ fontSize: "0.78rem", fontWeight: 600, color: "#6b7280", marginBottom: "8px" }}>
            Click an account to auto-fill Email & Password:
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6px" }}>
            {DEMO_ACCOUNTS.map((acc) => (
              <button
                key={acc.id}
                type="button"
                onClick={() => handleFillAccount(acc)}
                style={{
                  padding: "7px 8px",
                  fontSize: "0.74rem",
                  background: acc.orgCode === "ALL" ? "#eff6ff" : "#f0fdf4",
                  color: acc.orgCode === "ALL" ? "#1d4ed8" : "#166534",
                  border: `1px solid ${acc.orgCode === "ALL" ? "#bfdbfe" : "#bbf7d0"}`,
                  borderRadius: "6px",
                  cursor: "pointer",
                  textAlign: "left",
                  fontWeight: 600,
                }}
              >
                {acc.role}
                <span style={{ display: "block", fontSize: "0.66rem", fontWeight: 400, opacity: 0.85 }}>
                  {acc.email}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}