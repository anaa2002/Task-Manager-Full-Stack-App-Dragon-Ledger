import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Navbar.css";

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  async function handleLogout() {
    await logout();
    navigate("/login");
  }

  return (
    <nav className="navbar">
      <Link to="/dashboard" className="navbar__brand">
        Dragon Ledger
      </Link>

      <div className="navbar__links">
        <Link to="/dashboard">Dashboard</Link>
      </div>

      <div className="navbar__user">
        <span>{user?.username}</span>
        <button type="button" onClick={handleLogout} className="secondary">
          Log out
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
