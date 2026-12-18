import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { toggleShortlist } from "../redux/slices/venuesSlice";

function VenueCard({ venue }) {
  const dispatch = useDispatch();
  const isShortlisted = useSelector((state) =>
    state.venues.shortlistIds.includes(venue.id),
  );

  return (
    <article className="card h-100 venue-card">
      <div className="venue-card-image-wrap">
        <img className="venue-card-image" src={venue.image} alt={venue.name} />
        <button
          type="button"
          className={`btn btn-sm shortlist-button${isShortlisted ? " active" : ""}`}
          aria-pressed={isShortlisted}
          aria-label={`${isShortlisted ? "Remove" : "Add"} ${venue.name} ${
            isShortlisted ? "from" : "to"
          } shortlist`}
          onClick={() => dispatch(toggleShortlist(venue.id))}
        >
          {isShortlisted ? "♥ Shortlisted" : "♡ Shortlist"}
        </button>
      </div>
      <div className="card-body d-flex flex-column">
        <div className="d-flex justify-content-between gap-3 align-items-start">
          <div>
            <h2 className="h5 card-title mb-1">{venue.name}</h2>
            <p className="small text-secondary mb-3">{venue.location}</p>
          </div>
          <span className="badge text-bg-light text-nowrap">
            Up to {venue.capacity}
          </span>
        </div>
        <div className="d-flex flex-wrap gap-1 mb-3">
          {venue.eventTypes.map((eventType) => (
            <span className="badge event-badge" key={eventType}>
              {eventType}
            </span>
          ))}
        </div>
        <div className="mt-auto d-flex justify-content-between align-items-center gap-2">
          <p className="mb-0">
            <strong>
              {venue.pricePerDay.toLocaleString("en-IN", {
                style: "currency",
                currency: "INR",
                maximumFractionDigits: 0,
              })}
            </strong>
            <span className="small text-secondary"> / day</span>
          </p>
          <Link className="btn btn-primary btn-sm" to={`/venues/${venue.id}`}>
            View &amp; Book
          </Link>
        </div>
      </div>
    </article>
  );
}

export default VenueCard;
