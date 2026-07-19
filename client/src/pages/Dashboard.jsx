import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

function Dashboard() {

  return (

    <div style={{ display: "flex" }}>

      <Sidebar />

      <div style={{ flex: 1 }}>

        <Navbar />

        <div style={{ padding: "30px" }}>

          <h1>Welcome Dashboard</h1>

          <p>Project Management System</p>

        </div>

      </div>

    </div>

  );

}

export default Dashboard;