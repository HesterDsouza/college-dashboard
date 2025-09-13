import "./dashboard.css";
import { useAuth } from "../../context/useAuth.js";
import Sidebar from "../../components/sidebar/Sidebar";

const Dashboard = () => {
  const { user } = useAuth();

  return (
    <div className="dashboard-container">
      <Sidebar />

      <main className="main-content">
        <h1 className="welcome">Welcome, {user?.email}</h1>
        <div className="stats-grid">
          <div className="card">📘 Students: 1500</div>
          <div className="card">👩‍🏫 Faculty: 50</div>
          <div className="card">🏫 Departments: 10</div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;