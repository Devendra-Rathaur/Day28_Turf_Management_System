
import { Link, useNavigate } from "react-router-dom";
export default function AdminNavbar() {
  const navigate = useNavigate();
  const logout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-3">
      <span className="navbar-brand">Admin Panel</span>
      <div className="navbar-nav">
        <Link className="nav-link" to="/admin">Home</Link>
        <Link className="nav-link" to="/admin/turfs">Manage Turfs</Link>
        <Link className="nav-link" to="/admin/bookings">View Bookings</Link>
        <button className="btn btn-danger ms-3" onClick={logout}>Logout</button>
      </div>
    </nav>
  );
}
