import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate, useParams } from "react-router-dom";
import Swal from "sweetalert2";
import {
  createBooking,
  selectIsVenueBooked,
} from "../redux/slices/bookingsSlice";
import { selectVenueById } from "../redux/slices/venuesSlice";

function getTodayDate() {
  const today = new Date();
  const offset = today.getTimezoneOffset();
  return new Date(today.getTime() - offset * 60 * 1000)
    .toISOString()
    .slice(0, 10);
}

function VenueDetails() {
  const { id } = useParams();
  const venue = useSelector((state) => selectVenueById(state, id));
  const [form, setForm] = useState({
    eventType: "",
    eventDate: "",
    guestCount: "",
    customerName: "",
    customerEmail: "",
    notes: "",
  });
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const isUnavailable = useSelector((state) =>
    selectIsVenueBooked(state, id, form.eventDate),
  );

  if (!venue) {
    return (
      <div className="container py-5">
        <h1 className="h3">Venue not found</h1>
        <Link to="/">Browse available venues</Link>
      </div>
    );
  }

  const updateForm = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const guestCount = Number(form.guestCount);
    if (!Number.isInteger(guestCount) || guestCount < 1 || guestCount > venue.capacity) {
      await Swal.fire({
        title: "Check your guest count",
        text: `Guest count must be between 1 and ${venue.capacity}.`,
        icon: "warning",
      });
      return;
    }
    if (form.eventDate < getTodayDate()) {
      await Swal.fire({
        title: "Choose a future date",
        text: "Bookings cannot be made for dates in the past.",
        icon: "warning",
      });
      return;
    }
    if (isUnavailable) return;

    dispatch(
      createBooking({
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        venueId: venue.id,
        venueName: venue.name,
        location: venue.location,
        eventType: form.eventType,
        eventDate: form.eventDate,
        guestCount,
        customerName: form.customerName.trim(),
        customerEmail: form.customerEmail.trim(),
        notes: form.notes.trim(),
        totalPrice: venue.pricePerDay,
        createdAt: new Date().toISOString(),
      }),
    );

    const result = await Swal.fire({
      title: "Booking confirmed",
      text: `${venue.name} is booked for ${form.eventDate}.`,
      icon: "success",
      confirmButtonText: "View my bookings",
    });
    if (result.isConfirmed) navigate("/bookings");
  };

  return (
    <section className="container py-4 py-lg-5">
      <Link className="small text-decoration-none" to="/">
        &larr; Back to venues
      </Link>
      <div className="row g-4 g-lg-5 mt-1">
        <div className="col-12 col-lg-7">
          <img
            className="venue-detail-image rounded-3"
            src={venue.image}
            alt={venue.name}
          />
          <div className="mt-4">
            <div className="d-flex flex-wrap justify-content-between align-items-start gap-2">
              <div>
                <h1 className="h2 fw-bold mb-1">{venue.name}</h1>
                <p className="text-secondary">{venue.location}</p>
              </div>
              <span className="badge text-bg-light fs-6">
                Up to {venue.capacity} guests
              </span>
            </div>
            <p className="lh-lg">{venue.description}</p>
            <h2 className="h5 mt-4">Suitable for</h2>
            <div className="d-flex flex-wrap gap-2 mb-4">
              {venue.eventTypes.map((eventType) => (
                <span className="badge event-badge" key={eventType}>
                  {eventType}
                </span>
              ))}
            </div>
            <h2 className="h5">Amenities</h2>
            <ul className="row row-cols-2 row-cols-md-3 list-unstyled g-2">
              {venue.amenities.map((amenity) => (
                <li className="col" key={amenity}>
                  <span className="amenity-item">{amenity}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="col-12 col-lg-5">
          <div className="card booking-form-card sticky-lg-top">
            <div className="card-body p-4">
              <div className="d-flex justify-content-between align-items-baseline mb-3">
                <h2 className="h4 mb-0">Book this venue</h2>
                <span className="small text-secondary">
                  ₹{venue.pricePerDay.toLocaleString("en-IN")} / day
                </span>
              </div>
              <form className="row g-3" onSubmit={handleSubmit}>
                <div className="col-12">
                  <label className="form-label" htmlFor="booking-event-type">
                    Event type
                  </label>
                  <select
                    className="form-select"
                    id="booking-event-type"
                    name="eventType"
                    onChange={updateForm}
                    required
                    value={form.eventType}
                  >
                    <option value="">Select an event</option>
                    {venue.eventTypes.map((eventType) => (
                      <option key={eventType} value={eventType}>
                        {eventType}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="col-12">
                  <label className="form-label" htmlFor="event-date">
                    Event date
                  </label>
                  <input
                    className="form-control"
                    id="event-date"
                    min={getTodayDate()}
                    name="eventDate"
                    onChange={updateForm}
                    required
                    type="date"
                    value={form.eventDate}
                  />
                </div>
                {isUnavailable && (
                  <div className="col-12">
                    <div className="alert alert-warning mb-0" role="alert">
                      This venue is already booked for that date. Please choose another date.
                    </div>
                  </div>
                )}
                <div className="col-12">
                  <label className="form-label" htmlFor="guest-count">
                    Guest count (maximum {venue.capacity})
                  </label>
                  <input
                    className="form-control"
                    id="guest-count"
                    max={venue.capacity}
                    min="1"
                    name="guestCount"
                    onChange={updateForm}
                    required
                    type="number"
                    value={form.guestCount}
                  />
                </div>
                <div className="col-12">
                  <label className="form-label" htmlFor="customer-name">
                    Your name
                  </label>
                  <input
                    autoComplete="name"
                    className="form-control"
                    id="customer-name"
                    name="customerName"
                    onChange={updateForm}
                    required
                    value={form.customerName}
                  />
                </div>
                <div className="col-12">
                  <label className="form-label" htmlFor="customer-email">
                    Email address
                  </label>
                  <input
                    autoComplete="email"
                    className="form-control"
                    id="customer-email"
                    name="customerEmail"
                    onChange={updateForm}
                    required
                    type="email"
                    value={form.customerEmail}
                  />
                </div>
                <div className="col-12">
                  <label className="form-label" htmlFor="booking-notes">
                    Notes <span className="text-secondary">(optional)</span>
                  </label>
                  <textarea
                    className="form-control"
                    id="booking-notes"
                    name="notes"
                    onChange={updateForm}
                    rows="3"
                    value={form.notes}
                  />
                </div>
                <div className="col-12">
                  <button
                    className="btn btn-primary w-100"
                    disabled={isUnavailable}
                    type="submit"
                  >
                    Book This Venue
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default VenueDetails;
