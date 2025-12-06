import { NavLink } from "react-router-dom";

function Navbar({ isAuthenticated, onLogout }) {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light shadow-sm">
      <div className="container-fluid">
        
        {/* Logo */}
        <a className="navbar-brand" href="#">
          <img
            src="https://m.media-amazon.com/images/I/71KsMJoEY-L.png"
            alt=""
            height={60}
          />
        </a>

        {/* Burger menu */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Links */}
        <div className="collapse navbar-collapse" id="navbarNav">

          <ul className="navbar-nav me-auto">
            <li className="nav-item">
              <NavLink className="nav-link" to="/">Home</NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link" to="/about">About</NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link" to="/services">Services</NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link" to="/contact">Contact</NavLink>
            </li>
          </ul>

          {/* Right side : Login / Logout */}
          <ul className="navbar-nav">
            {isAuthenticated ? (
              <li className="nav-item">
                <button
                  onClick={onLogout}
                  className="btn btn-outline-danger ms-3"
                >
                  Logout
                </button>
              </li>
            ) : (
              <li className="nav-item">
                <NavLink className="btn btn-outline-primary ms-3" to="/login">
                  Login
                </NavLink>
              </li>
            )}
          </ul>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;
