import { useState } from "react"
import { useNavigate } from "react-router-dom"
import axios from "axios"
import "./App.css"

export default function Login({ onLogin }) {
    const [Email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState("")
    const navigate = useNavigate()

    const handlesubmit = (e) => {
        e.preventDefault()
        setError("")
        setLoading(true)
        const data = { email: Email, password: password }

        axios.post("http://localhost:4000/api/login", data)
            .then((res) => {
                console.log(res.data)
                if (res.data) {
                    onLogin()
                    navigate("/dashboard")
                }
            })
            .catch((err) => {
                console.log(err.message)
                setError("Invalid email or password. Please try again.")
            })
            .finally(() => setLoading(false))
    }

    return (
        <div className="auth-screen">
            <div className="auth-card">
                <div className="auth-logo">🥗</div>
                <h2 className="auth-title">Welcome Back</h2>
                <p className="auth-subtitle">Sign in to your Food Expiry account</p>
                <div className="auth-divider"></div>

                <form onSubmit={handlesubmit} className="auth-form">
                    <div className="form-group">
                        <label htmlFor="login-email">Email</label>
                        <input
                            id="login-email"
                            type="email"
                            value={Email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="you@example.com"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="login-password">Password</label>
                        <input
                            id="login-password"
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="••••••••"
                            required
                        />
                    </div>

                    {error && (
                        <p style={{ color: "var(--danger)", fontSize: "0.85rem", textAlign: "center" }}>
                            ⚠ {error}
                        </p>
                    )}

                    <button type="submit" className="auth-btn" disabled={loading}>
                        {loading ? "Signing in…" : "Sign In →"}
                    </button>
                </form>

                <div className="auth-switch">
                    Don't have an account?{" "}
                    <span className="auth-switch-link" onClick={() => navigate("/register")}>
                        Create one
                    </span>
                </div>
            </div>
        </div>
    )
}
