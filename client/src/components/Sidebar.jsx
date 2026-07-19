import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div style={{
      width: "220px",
      height: "100vh",
      background: "#1f2937",
      color: "white",
      padding: "20px"
    }}>
      <h2>Project Manager</h2>

      <hr />

      <p><Link to="/dashboard">Dashboard</Link></p>

      <p><Link to="/projects">Projects</Link></p>

      <p><Link to="/tasks">Tasks</Link></p>

      <p><Link to="/profile">Profile</Link></p>

    </div>
  );
}

export default Sidebar;