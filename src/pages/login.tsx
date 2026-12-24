import { useState, FormEvent } from "react";

export default function LoginPage() {
  const [username, setUsername] = useState("demo");
  const [password, setPassword] = useState("demo123");
  const [token, setToken] = useState("");
  const [expiredToken, setExpiredToken] = useState("");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState("");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    setToken("");
    const res = await fetch("/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });
    const data = await res.json();
    if (!res.ok) {
      setError(data.error || "Login failed");
      return;
    }
    setToken(data.token || "");
    const expRes = await fetch("/api/expired-token");
    if (expRes.ok) {
      const expData = await expRes.json();
      setExpiredToken(expData.expired_token || "");
    }
  }

  async function copyValue(label: string, val: string) {
    await navigator.clipboard.writeText(val);
    setCopied(label);
    setTimeout(() => setCopied(""), 1500);
  }

  return (
    <main className="container" style={{ maxWidth: 640, paddingTop: 32, paddingBottom: 48 }}>
      <div className="panel">
        <h1 style={{ marginTop: 0 }}>Demo Sign In</h1>
        <p className="muted">
          Use synthetic credentials <code>demo</code> / <code>demo123</code> to issue a weak HS256
          JWT for testing SecureForge&rsquo;s <code>jwt_auth</code> module.
        </p>

        {/* Plain HTML action + method attributes so owasp_web login-form discovery detects it */}
        <form action="/api/login" method="POST" onSubmit={handleSubmit} style={{ display: "grid", gap: 14 }}>
          <div>
            <label htmlFor="username" className="muted" style={{ display: "block", marginBottom: 6 }}>
              Username
            </label>
            <input
              id="username"
              name="username"
              type="text"
              className="input"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>
          <div>
            <label htmlFor="password" className="muted" style={{ display: "block", marginBottom: 6 }}>
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              className="input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <button type="submit" className="btn">
            Sign In &amp; Generate Demo JWT
          </button>
        </form>

        {error && (
          <p style={{ color: "var(--danger)", marginTop: 14, fontSize: 14 }}>{error}</p>
        )}

        {token && (
          <div style={{ marginTop: 22, display: "grid", gap: 12 }}>
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                <span className="muted">Valid Demo JWT (paste into <code>token</code>):</span>
                <button type="button" className="btn btn-secondary" style={{ padding: "5px 10px", fontSize: 12 }} onClick={() => copyValue("token", token)}>
                  {copied === "token" ? "Copied!" : "Copy"}
                </button>
              </div>
              <div className="code-box">{token}</div>
            </div>

            {expiredToken && (
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                  <span className="muted">Expired Demo JWT (paste into <code>expired_token</code>):</span>
                  <button type="button" className="btn btn-secondary" style={{ padding: "5px 10px", fontSize: 12 }} onClick={() => copyValue("expired", expiredToken)}>
                    {copied === "expired" ? "Copied!" : "Copy"}
                  </button>
                </div>
                <div className="code-box">{expiredToken}</div>
              </div>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
