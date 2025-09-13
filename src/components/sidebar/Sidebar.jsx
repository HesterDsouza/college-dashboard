import { Link } from "react-router-dom";
import { useAuth } from "../../context/useAuth.js";
import "./sidebar.css";

const Sidebar = () => {
  const { user, logout } = useAuth();
  const isAdmin = user?.role === "admin";

  return (
    <aside className="sidebar">
      <h2 className="sidebar-title">College {isAdmin ? "Admin" : "Portal"}</h2>
      <nav>
        <ul>
          {isAdmin && (
            <>
              <li>
                <Link to="/dashboard" className="nav-link">
                  Dashboard
                </Link>
              </li>
              <li>
                <Link to="/college-profile" className="nav-link">
                  College Profile
                </Link>
              </li>
            </>
          )}
          <li>
            <button onClick={logout} className="nav-link btn-link">
              Logout
            </button>
          </li>
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;