import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import VenueCard from "../Components/VenueCard";
import {
  selectShortlistedVenues,
  toggleShortlist,
} from "../redux/slices/venuesSlice";

function Shortlist() {
  const venues = useSelector(selectShortlistedVenues);
  const dispatch = useDispatch();

  return (
    <section className="container py-5">
      <div className="mb-4">
        <h1 className="h2 fw-bold mb-1">Shortlisted venues</h1>
        <p className="text-secondary mb-0">
          Keep your preferred spaces together while you decide.
        </p>
      </div>
      {venues.length > 0 ? (
        <div className="row g-4">
          {venues.map((venue) => (
            <div className="col-12 col-md-6 col-xl-4" key={venue.id}>
              <VenueCard venue={venue} />
              <button
                className="btn btn-link btn-sm px-0 mt-2"
                onClick={() => dispatch(toggleShortlist(venue.id))}
                type="button"
              >
                Remove from shortlist
              </button>
            </div>
          ))}
        </div>
      ) : (
        <div className="empty-panel text-center py-5">
          <h2 className="h4">Your shortlist is empty</h2>
          <p className="text-secondary">
            Save venues you like and compare them here.
          </p>
          <Link className="btn btn-primary" to="/">
            Browse venues
          </Link>
        </div>
      )}
    </section>
  );
}

export default Shortlist;
