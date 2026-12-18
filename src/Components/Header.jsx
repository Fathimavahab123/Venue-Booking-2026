import { NavLink } from "react-router-dom";
import { useSelector } from "react-redux";
import { selectConfirmedBookingsCount } from "../redux/slices/bookingsSlice";

function Header() {
  const shortlistCount = useSelector((state) => state.venues.shortlistIds.length);
  const bookingCount = useSelector(selectConfirmedBookingsCount);
  const navClass = ({ isActive }) =>
    `nav-link fw-medium${isActive ? " active" : ""}`;

  return (
    <header>
      <nav className="navbar navbar-expand-lg bg-white border-bottom">
        <div className="container">
          <NavLink className="navbar-brand fw-bold venue-brand" to="/">
            <span className="brand-mark me-2" aria-hidden="true">V</span>
            VenueBook
          </NavLink>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#venueNavbar"
            aria-controls="venueNavbar"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon" />
          </button>
          <div className="collapse navbar-collapse" id="venueNavbar">
            <div className="navbar-nav ms-auto gap-lg-2">
              <NavLink end className={navClass} to="/">
                Venues
              </NavLink>
              <NavLink className={navClass} to="/shortlist">
                Shortlist <span className="badge text-bg-light ms-1">{shortlistCount}</span>
              </NavLink>
              <NavLink className={navClass} to="/bookings">
                My Bookings{" "}
                <span className="badge text-bg-primary ms-1">{bookingCount}</span>
              </NavLink>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Header;
