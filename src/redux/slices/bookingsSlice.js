import { createSelector, createSlice } from "@reduxjs/toolkit";

export const bookingsInitialState = {
  bookings: [],
};

const bookingsSlice = createSlice({
  name: "bookings",
  initialState: bookingsInitialState,
  reducers: {
    createBooking(state, action) {
      const booking = action.payload;
      const duplicateConfirmedBooking = state.bookings.some(
        (existingBooking) =>
          existingBooking.venueId === booking.venueId &&
          existingBooking.eventDate === booking.eventDate &&
          existingBooking.status === "confirmed",
      );
      if (!duplicateConfirmedBooking) {
        state.bookings.unshift({ ...booking, status: "confirmed" });
      }
    },
    cancelBooking(state, action) {
      const booking = state.bookings.find(({ id }) => id === action.payload);
      if (booking && booking.status === "confirmed") {
        booking.status = "cancelled";
      }
    },
    deleteBooking(state, action) {
      state.bookings = state.bookings.filter(({ id }) => id !== action.payload);
    },
    clearBookings(state) {
      state.bookings = [];
    },
  },
});

const selectBookingsState = (state) => state.bookings.bookings;

export const selectAllBookings = selectBookingsState;
export const selectConfirmedBookingsCount = createSelector(
  [selectBookingsState],
  (bookings) => bookings.filter(({ status }) => status === "confirmed").length,
);
export const selectIsVenueBooked = (state, venueId, eventDate) =>
  state.bookings.bookings.some(
    (booking) =>
      booking.venueId === venueId &&
      booking.eventDate === eventDate &&
      booking.status === "confirmed",
  );

export const { createBooking, cancelBooking, deleteBooking, clearBookings } =
  bookingsSlice.actions;
export default bookingsSlice.reducer;
