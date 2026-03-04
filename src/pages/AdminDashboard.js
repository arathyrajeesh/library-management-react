import "../style/dashboard.css";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";
import { useNavigate } from "react-router-dom";

function AdminDashboard() {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate("/"); // go back to login
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="dashboard">
      {/* Sidebar */}
      <div className="sidebar">
        <h2>Library Admin</h2>
        <ul>
          <li>Dashboard</li>
          <li>Add Book</li>
          <li>View Books</li>
          <li>Issued Books</li>
          <li>Users</li>
          <li className="logout" onClick={handleLogout}>
            Logout
          </li>
        </ul>
      </div>

      {/* Main Content */}
      <div className="main">
        <div className="header">
          <h1>Admin Dashboard</h1>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;