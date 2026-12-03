import React, { useState } from "react";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      setError("Please enter email and password");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const response = await fetch("https://zerodha-clone-project-trzx.onrender.com/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Login failed");
      }

      // Store auth data
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      // Redirect to dashboard app
      window.location.href = "https://zerodha-clone-project-theta.vercel.app/dashboard";
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.box}>
        <img
          src="https://kite.zerodha.com/static/images/kite-logo.svg"
          alt="Zerodha"
          style={styles.logo}
        />

        <h2 style={styles.heading}>Login to Kite</h2>

        {error && (
          <div style={styles.error}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={styles.input}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={styles.input}
          />

          <button type="submit" style={styles.button} disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <p style={styles.signupText}>
          Don’t have an account?{" "}
          <a href="/signup" style={styles.signupLink}>
            Sign up for free!
          </a>
        </p>

        <div style={styles.storeContainer}>
          <a href="https://apps.apple.com/in/app/zerodha-kite-trade-invest/id1449453802">
            <img
              src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg"
              alt="Apple App Store"
              style={styles.storeIcon}
            />
          </a>

          <a href="https://play.google.com/store/apps/details?id=com.zerodha.kite3">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
              alt="Google Play Store"
              style={styles.storeIcon}
            />
          </a>
        </div>

        <p style={styles.footerText}>
          Zerodha Broking Limited: Member of NSE, BSE, MCX ‐ SEBI Reg. no.
          INZ000031633, CDSL ‐ SEBI Reg. no. IN-DP-431-2019 | Smart Online Dispute
          Resolution | SEBI SCORES
        </p>

        <p style={styles.version}>v3.0.0</p>
      </div>
    </div>
  );
};

const RED = "#3578e5";

const styles = {
  container: {
    height: "100vh",
    backgroundColor: "#f5f5f5",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontFamily: "Arial, sans-serif",
  },
  box: {
    width: "380px",
    backgroundColor: "#fff",
    padding: "30px",
    borderRadius: "6px",
    boxShadow: "0 0 12px rgba(0,0,0,0.1)",
    textAlign: "center",
  },
  logo: {
    width: "120px",
    marginBottom: "20px",
  },
  heading: {
    fontWeight: "500",
    marginBottom: "20px",
    color: "#333",
  },
  input: {
    width: "100%",
    padding: "12px",
    marginBottom: "15px",
    borderRadius: "4px",
    border: "1px solid #ccc",
    fontSize: "14px",
  },
  button: {
    width: "100%",
    padding: "12px",
    backgroundColor: RED,
    color: "#fff",
    border: "none",
    borderRadius: "4px",
    fontSize: "16px",
    cursor: "pointer",
  },
  signupText: {
    marginTop: "15px",
    fontSize: "14px",
    color: "#555",
  },
  signupLink: {
    color: RED,
    cursor: "pointer",
    fontWeight: "500",
  },
  storeContainer: {
    display: "flex",
    justifyContent: "center",
    gap: "10px",
    marginTop: "20px",
  },
  storeIcon: {
    height: "40px",
    cursor: "pointer",
  },
  footerText: {
    fontSize: "11px",
    color: "#777",
    marginTop: "20px",
    lineHeight: "1.5",
  },
  version: {
    fontSize: "12px",
    color: "#999",
    marginTop: "10px",
  },
  error: {
    color: "#e53935",
    fontSize: "14px",
    marginBottom: "12px",
  },
};

export default Login;

