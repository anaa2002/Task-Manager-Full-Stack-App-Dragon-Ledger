import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Alert from "../components/Alert";
import "./Auth.css";

function SignupPage() {
  const { signup } = useAuth();

  const [userForm, setUserForm] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const navigate = useNavigate();

  const [seePassword, setSeePassword] = useState(false);
  const [seeConfirmPassword, setSeeConfirmPassword] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    if (loading) return;
    try {
      setLoading(true);
      await signup(userForm);
      navigate("/dashboard");
    } catch (error) {
      console.error(error.response?.data || error.message);
      setError(error.response?.data?.message || "Signup failed.");
    } finally {
      setLoading(false);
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
          <h1>Claim a Vault</h1>
          <p>Create your account and begin gathering your project hoard.</p>
        </div>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="username"
            value={userForm.username}
            placeholder="Username..."
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            value={userForm.email}
            placeholder="Email..."
            onChange={handleChange}
            required
          />

          <div className="auth-password-row">
            <input
              type={seePassword ? "text" : "password"}
              placeholder="Password..."
              name="password"
              value={userForm.password}
              onChange={handleChange}
              required
            />
            <button
              type="button"
              className="secondary"
              onClick={(e) => {
                e.stopPropagation();
                setSeePassword(!seePassword);
              }}
            >
              &#x1F441;
            </button>
          </div>

          <div className="auth-password-row">
            <input
              type={seeConfirmPassword ? "text" : "password"}
              placeholder="Confirm Password..."
              name="confirmPassword"
              value={userForm.confirmPassword}
              onChange={handleChange}
              required
            />
            <button
              type="button"
              className="secondary"
              onClick={(e) => {
                e.stopPropagation();
                setSeeConfirmPassword(!seeConfirmPassword);
              }}
            >
              &#x1F441;
            </button>
          </div>

          <button type="submit" disabled={loading}>
            {loading ? "Signing up..." : "Sign Up"}
          </button>
        </form>

        <Alert type="error">{error}</Alert>

        <p className="auth-switch">
          Already guarding a hoard? <Link to="/login">Log in</Link>
        </p>
      </section>
    </main>
  );
}

export default SignupPage;
