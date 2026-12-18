import { useDispatch, useSelector } from "react-redux";
import VenueCard from "../Components/VenueCard";
import {
  eventTypes,
  resetVenueFilters,
  selectFilteredVenues,
  setVenueFilters,
} from "../redux/slices/venuesSlice";

function Venues() {
  const dispatch = useDispatch();
  const filters = useSelector((state) => state.venues.filters);
  const venues = useSelector(selectFilteredVenues);

  const updateFilter = (event) => {
    dispatch(setVenueFilters({ [event.target.name]: event.target.value }));
  };

  return (
    <>
      <section className="page-intro py-5">
        <div className="container">
          <h1 className="display-5 fw-bold mb-2">Find a space for your event</h1>
          <p className="lead text-secondary mb-0">
            Compare trusted venues for weddings, celebrations, and work events.
          </p>
        </div>
      </section>
      <section className="container py-4">
        <div className="card filter-panel mb-4">
          <div className="card-body">
            <div className="row g-3 align-items-end">
              <div className="col-12 col-md-6 col-lg-3">
                <label className="form-label" htmlFor="venue-search">
                  Search
                </label>
                <input
                  className="form-control"
                  id="venue-search"
                  name="search"
                  onChange={updateFilter}
                  placeholder="Name or location"
                  type="search"
                  value={filters.search}
                />
              </div>
              <div className="col-12 col-md-6 col-lg-2">
                <label className="form-label" htmlFor="event-type">
                  Event type
                </label>
                <select
                  className="form-select"
                  id="event-type"
                  name="eventType"
                  onChange={updateFilter}
                  value={filters.eventType}
                >
                  <option value="all">All events</option>
                  {eventTypes.map((eventType) => (
                    <option key={eventType} value={eventType}>
                      {eventType}
                    </option>
                  ))}
                </select>
              </div>
              <div className="col-6 col-lg-2">
                <label className="form-label" htmlFor="min-capacity">
                  Minimum guests
                </label>
                <input
                  className="form-control"
                  id="min-capacity"
                  min="1"
                  name="minCapacity"
                  onChange={updateFilter}
                  placeholder="Any"
                  type="number"
                  value={filters.minCapacity}
                />
              </div>
              <div className="col-6 col-lg-2">
                <label className="form-label" htmlFor="max-price">
                  Max price / day (₹)
                </label>
                <input
                  className="form-control"
                  id="max-price"
                  min="0"
                  name="maxPrice"
                  onChange={updateFilter}
                  placeholder="Any"
                  type="number"
                  value={filters.maxPrice}
                />
              </div>
              <div className="col-12 col-lg-3">
                <label className="form-label" htmlFor="sort-by">
                  Sort by
                </label>
                <select
                  className="form-select"
                  id="sort-by"
                  name="sortBy"
                  onChange={updateFilter}
                  value={filters.sortBy}
                >
                  <option value="default">Recommended</option>
                  <option value="price-low">Price: low to high</option>
                  <option value="price-high">Price: high to low</option>
                  <option value="capacity">Capacity</option>
                </select>
              </div>
            </div>
            <div className="d-flex justify-content-between align-items-center mt-3">
              <span className="small text-secondary">
                {venues.length} {venues.length === 1 ? "venue" : "venues"} found
              </span>
              <button
                className="btn btn-link btn-sm text-decoration-none"
                onClick={() => dispatch(resetVenueFilters())}
                type="button"
              >
                Clear filters
              </button>
            </div>
          </div>
        </div>
        {venues.length > 0 ? (
          <div className="row g-4">
            {venues.map((venue) => (
              <div className="col-12 col-md-6 col-xl-4" key={venue.id}>
                <VenueCard venue={venue} />
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-panel text-center py-5">
            <h2 className="h4">No venues match those filters</h2>
            <p className="text-secondary mb-3">
              Try a different event type, guest count, or price range.
            </p>
            <button
              className="btn btn-outline-primary"
              onClick={() => dispatch(resetVenueFilters())}
              type="button"
            >
              Reset filters
            </button>
          </div>
        )}
      </section>
    </>
  );
}

export default Venues;
