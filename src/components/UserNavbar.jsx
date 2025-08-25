
import { Link, useNavigate } from "react-router-dom";
export default function UserNavbar() {
  const navigate = useNavigate();
  const logout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary px-3">
      <span className="navbar-brand">User Dashboard</span>
      <div className="navbar-nav">
        <Link className="nav-link" to="/user">Browse Turfs</Link>
        <Link className="nav-link" to="/cart">Cart</Link>
        <Link className="nav-link" to="/checkout">Checkout</Link>
        <button className="btn btn-warning ms-3" onClick={logout}>Logout</button>
      </div>
    </nav>
  );
}
