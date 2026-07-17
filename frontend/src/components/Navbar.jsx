import { NavLink } from "react-router-dom";
import { CalendarHeart, LayoutDashboard } from "lucide-react";

const Navbar = () => {
  const linkClasses = ({ isActive }) => `nav-link${isActive ? " active" : ""}`;

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <div className="navbar-brand">
          <div className="navbar-brand-icon">
            <CalendarHeart size={20} />
          </div>
          <span className="navbar-brand-text">
            Event<span>Hub</span>
          </span>
        </div>

        <div className="navbar-links">
          <NavLink to="/" end className={linkClasses}>
            <CalendarHeart size={16} />
            <span className="navbar-link-text">Register</span>
          </NavLink>
          <NavLink to="/admin" className={linkClasses}>
            <LayoutDashboard size={16} />
            <span className="navbar-link-text">Admin Dashboard</span>
          </NavLink>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
