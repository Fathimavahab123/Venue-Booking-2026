import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="border-top bg-white py-4 mt-5">
      <div className="container d-flex flex-column flex-sm-row justify-content-between gap-2">
        <p className="small text-secondary mb-0">
          Find a space for every gathering.
        </p>
        <div className="d-flex gap-3 small">
          <Link className="text-secondary" to="/">Browse venues</Link>
          <Link className="text-secondary" to="/bookings">My bookings</Link>
        </div>
        <p className="small text-secondary mb-0">
          &copy; {new Date().getFullYear()} VenueBook
        </p>
      </div>
    </footer>
  );
}

export default Footer;
