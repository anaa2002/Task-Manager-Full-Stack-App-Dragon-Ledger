import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Alert from "../components/Alert";
import { Link } from "react-router-dom";
import "./Auth.css";

function LoginPage() {
  const [userForm, setUserForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    try {
      setIsLoading(true);
      await login(userForm);
      navigate("/dashboard");
    } catch (error) {
      console.error(error.response?.data?.message || error.message);
      setError(error.response?.data?.message || "Login failed.");
    } finally {
      setIsLoading(false);
    }
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setUserForm((prev) => ({ ...prev, [name]: value }));
  }

  return (
    <main className="auth-page">
      <section className="auth-card">
        <div className="auth-card__header">
          <p className="eyebrow">Dragon Ledger</p>
          <h1>Enter the Hoard</h1>
          <p>Log in to command your vault of projects and quests.</p>
        </div>

        <form onSubmit={handleSubmit}>
          <input
            placeholder="Email..."
            type="email"
            name="email"
            onChange={handleChange}
            value={userForm.email}
            required
          />

          <input
            placeholder="Password..."
            type="password"
            name="password"
            onChange={handleChange}
            value={userForm.password}
            required
          />

          <button disabled={isLoading} type="submit">
            {isLoading ? "Loading..." : "Log In"}
          </button>
        </form>

        <Alert type="error">{error}</Alert>

        <p className="auth-switch">
          No hoard yet? <Link to="/signup">Create an account</Link>
        </p>
      </section>
    </main>
  );
}

export default LoginPage;
