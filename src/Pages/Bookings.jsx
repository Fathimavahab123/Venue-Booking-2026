import { useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";
import {
  cancelBooking,
  deleteBooking,
  selectAllBookings,
} from "../redux/slices/bookingsSlice";

function Bookings() {
  const [statusFilter, setStatusFilter] = useState("all");
  const bookings = useSelector(selectAllBookings);
  const dispatch = useDispatch();
  const filteredBookings = useMemo(
    () =>
      statusFilter === "all"
        ? bookings
        : bookings.filter((booking) => booking.status === statusFilter),
    [bookings, statusFilter],
  );

  const confirmAction = async (title, text, action) => {
    const result = await Swal.fire({
      title,
      text,
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Confirm",
      cancelButtonText: "Keep booking",
    });
    if (result.isConfirmed) dispatch(action);
  };

  return (
    <section className="container py-5">
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-end gap-3 mb-4">
        <div>
          <h1 className="h2 fw-bold mb-1">My bookings</h1>
          <p className="text-secondary mb-0">
            Review upcoming events and manage your reservations.
          </p>
        </div>
        <div>
          <label className="form-label visually-hidden" htmlFor="booking-status">
            Filter by status
          </label>
          <select
            className="form-select"
            id="booking-status"
            onChange={(event) => setStatusFilter(event.target.value)}
            value={statusFilter}
          >
            <option value="all">All bookings</option>
            <option value="confirmed">Confirmed</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>
      </div>
      {filteredBookings.length > 0 ? (
        <div className="table-responsive bg-white border rounded-3">
          <table className="table align-middle mb-0">
            <thead className="table-light">
              <tr>
                <th scope="col">Venue</th>
                <th scope="col">Event</th>
                <th scope="col">Date</th>
                <th scope="col">Guests</th>
                <th scope="col">Total</th>
                <th scope="col">Status</th>
                <th scope="col">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredBookings.map((booking) => (
                <tr key={booking.id}>
                  <td>
                    <strong>{booking.venueName}</strong>
                    <div className="small text-secondary">{booking.location}</div>
                  </td>
                  <td>{booking.eventType}</td>
                  <td>{booking.eventDate}</td>
                  <td>{booking.guestCount}</td>
                  <td>₹{booking.totalPrice.toLocaleString("en-IN")}</td>
                  <td>
                    <span
                      className={`badge ${
                        booking.status === "confirmed"
                          ? "text-bg-success"
                          : "text-bg-secondary"
                      }`}
                    >
                      {booking.status}
                    </span>
                  </td>
                  <td>
                    <div className="d-flex flex-wrap gap-2">
                      {booking.status === "confirmed" && (
                        <button
                          className="btn btn-outline-danger btn-sm"
                          onClick={() =>
                            confirmAction(
                              "Cancel this booking?",
                              `Your reservation at ${booking.venueName} will be cancelled.`,
                              cancelBooking(booking.id),
                            )
                          }
                          type="button"
                        >
                          Cancel
                        </button>
                      )}
                      <button
                        className="btn btn-outline-secondary btn-sm"
                        onClick={() =>
                          confirmAction(
                            "Delete this booking?",
                            "This booking will be permanently removed from your list.",
                            deleteBooking(booking.id),
                          )
                        }
                        type="button"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="empty-panel text-center py-5">
          <h2 className="h4">
            {bookings.length === 0 ? "No bookings yet" : "No bookings in this status"}
          </h2>
          <p className="text-secondary">
            {bookings.length === 0
              ? "Your confirmed venue bookings will appear here."
              : "Choose another status to see more bookings."}
          </p>
          {bookings.length === 0 && (
            <Link className="btn btn-primary" to="/">
              Browse venues
            </Link>
          )}
        </div>
      )}
    </section>
  );
}

export default Bookings;
