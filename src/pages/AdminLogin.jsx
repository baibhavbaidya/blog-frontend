import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminLogin() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  async function handleLogin(e) {
    e.preventDefault();
    setError("");

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/admin/login`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({ password })
        });

      if (!response.ok) {
        throw new Error("Invalid password");
      }

      // Store password ONLY after backend validation
      sessionStorage.setItem("adminPassword", password);

      navigate("/admin");
    } catch (err) {
      setError("Invalid admin password");
    }
  }


  return (
    <div className="blog-list-container">
      {/* Header */}
      <header className="blog-list-header">
        <div className="terminal-command">
          <span className="terminal-prompt">root@auth:~$</span>
          <span className="command-text">./login.sh</span>
          <span className="cursor-blink"></span>
        </div>
        <h1 className="blog-title">ADMIN ACCESS</h1>
      </header>

      <main className="admin-login-content">
        <div className="login-box">
          <h2 className="login-title">
            <span className="terminal-prompt">#</span> Authentication Required
          </h2>

          <p className="login-description">
            Enter admin credentials to access the dashboard
          </p>

          <form onSubmit={handleLogin} className="login-form">
            <div className="form-group">
              <label className="form-label">Password</label>
              <input
                className="form-input"
                type="password"
                placeholder="Enter admin password..."
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
                autoFocus
              />
            </div>

            <button type="submit" className="btn-login">
              → Authenticate
            </button>
          </form>

          {error && (
            <div className="login-error">
              <span className="terminal-prompt">✕</span> {error}
            </div>
          )}

          <div className="login-footer">
            <span className="terminal-muted">Unauthorized access will be logged</span>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="blog-footer">
        <div>© 2024 auth.local</div>
        <div className="footer-stats">
          <span>SECURITY: ENABLED</span>
          <span>STATUS: PENDING</span>
        </div>
      </footer>
    </div>
  );
}

export default AdminLogin;