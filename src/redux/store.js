import { configureStore } from "@reduxjs/toolkit";
import bookingsReducer, {
  bookingsInitialState,
} from "./slices/bookingsSlice.js";
import venuesReducer, { venuesInitialState } from "./slices/venuesSlice.js";

const STORAGE_KEY = "venue-booking-app";

function loadPersistedState() {
  if (typeof window === "undefined") return undefined;

  try {
    const storedValue = window.localStorage.getItem(STORAGE_KEY);
    if (!storedValue) return undefined;

    const persistedState = JSON.parse(storedValue);
    if (
      !persistedState ||
      !Array.isArray(persistedState.shortlistIds) ||
      !Array.isArray(persistedState.bookings)
    ) {
      console.error("Saved venue booking data has an invalid format.");
      return undefined;
    }

    const validVenueIds = new Set(venuesInitialState.venues.map(({ id }) => id));
    return {
      venues: {
        ...venuesInitialState,
        shortlistIds: persistedState.shortlistIds.filter((id) => validVenueIds.has(id)),
      },
      bookings: {
        ...bookingsInitialState,
        bookings: persistedState.bookings,
      },
    };
  } catch (error) {
    console.error("Could not load saved venue booking data.", error);
    return undefined;
  }
}

const store = configureStore({
  reducer: {
    venues: venuesReducer,
    bookings: bookingsReducer,
  },
  preloadedState: loadPersistedState(),
});

if (typeof window !== "undefined") {
  store.subscribe(() => {
    const { venues, bookings } = store.getState();
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          shortlistIds: venues.shortlistIds,
          bookings: bookings.bookings,
        }),
      );
    } catch (error) {
      console.error("Could not save venue booking data.", error);
    }
  });
}

export default store;
