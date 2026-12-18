import { Link } from "react-router-dom";

function PageNotFound() {
  return (
    <section className="container text-center py-5">
      <h1 className="display-5 fw-bold">Page not found</h1>
      <p className="text-secondary mb-4">
        The page you requested could not be found.
      </p>
      <Link className="btn btn-primary" to="/">
        Browse venues
      </Link>
    </section>
  );
}

export default PageNotFound;
