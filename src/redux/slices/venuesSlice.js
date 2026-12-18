import { createSelector, createSlice } from "@reduxjs/toolkit";

export const eventTypes = ["Wedding", "Party", "Birthday", "Corporate"];

export const venuesInitialState = {
  venues: [
    {
      id: "grand-oak-banquet-hall",
      name: "Grand Oak Banquet Hall",
      location: "Andheri, Mumbai",
      capacity: 450,
      pricePerDay: 85000,
      eventTypes: ["Wedding", "Party", "Birthday", "Corporate"],
      amenities: ["Parking", "Catering", "Sound System", "AC"],
      description:
        "A bright, spacious banquet hall with an elegant stage, flexible seating, and an experienced events team for celebrations of every size.",
      image:
        "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1400&q=85",
    },
    {
      id: "gardenia-lawns",
      name: "Gardenia Lawns",
      location: "Baner, Pune",
      capacity: 600,
      pricePerDay: 65000,
      eventTypes: ["Wedding", "Party", "Birthday"],
      amenities: ["Parking", "Catering", "Outdoor Seating", "Generator"],
      description:
        "An open-air garden venue framed by mature trees and landscaped lawns, with room for a ceremony, dinner, and dancing.",
      image:
        "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1400&q=85",
    },
    {
      id: "skyline-rooftop-lounge",
      name: "Skyline Rooftop Lounge",
      location: "Indiranagar, Bengaluru",
      capacity: 180,
      pricePerDay: 48000,
      eventTypes: ["Party", "Birthday", "Corporate"],
      amenities: ["Sound System", "Bar", "City View", "Catering"],
      description:
        "A private rooftop space with sweeping city views, a covered lounge, and a flexible layout for intimate gatherings.",
      image:
        "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1400&q=85",
    },
    {
      id: "meridian-convention-centre",
      name: "Meridian Convention Centre",
      location: "HITEC City, Hyderabad",
      capacity: 900,
      pricePerDay: 120000,
      eventTypes: ["Wedding", "Party", "Corporate"],
      amenities: ["Parking", "Catering", "Sound System", "AC", "Projector"],
      description:
        "A modern, configurable event space with breakout rooms, in-house AV support, and a dedicated team for large-scale events.",
      image:
        "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1400&q=85",
    },
    {
      id: "courtyard-house",
      name: "The Courtyard House",
      location: "Civil Lines, Jaipur",
      capacity: 250,
      pricePerDay: 56000,
      eventTypes: ["Wedding", "Party", "Birthday"],
      amenities: ["Parking", "Outdoor Seating", "Catering", "AC"],
      description:
        "A characterful courtyard venue that pairs traditional architecture with comfortable indoor spaces for a relaxed celebration.",
      image:
        "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1400&q=85",
    },
  ],
  shortlistIds: [],
  filters: {
    search: "",
    eventType: "all",
    minCapacity: "",
    maxPrice: "",
    sortBy: "default",
  },
};

const venuesSlice = createSlice({
  name: "venues",
  initialState: venuesInitialState,
  reducers: {
    setVenueFilters(state, action) {
      state.filters = { ...state.filters, ...action.payload };
    },
    resetVenueFilters(state) {
      state.filters = { ...venuesInitialState.filters };
    },
    toggleShortlist(state, action) {
      const venueId = action.payload;
      if (state.shortlistIds.includes(venueId)) {
        state.shortlistIds = state.shortlistIds.filter((id) => id !== venueId);
      } else if (state.venues.some((venue) => venue.id === venueId)) {
        state.shortlistIds.push(venueId);
      }
    },
  },
});

const selectVenues = (state) => state.venues.venues;
const selectShortlistIds = (state) => state.venues.shortlistIds;
const selectFilters = (state) => state.venues.filters;

export const selectFilteredVenues = createSelector(
  [selectVenues, selectFilters],
  (venues, filters) => {
    const search = filters.search.trim().toLowerCase();
    const minCapacity = filters.minCapacity === "" ? null : Number(filters.minCapacity);
    const maxPrice = filters.maxPrice === "" ? null : Number(filters.maxPrice);

    const filteredVenues = venues.filter((venue) => {
      const matchesSearch =
        !search ||
        venue.name.toLowerCase().includes(search) ||
        venue.location.toLowerCase().includes(search);
      const matchesEvent =
        filters.eventType === "all" || venue.eventTypes.includes(filters.eventType);
      const matchesCapacity = minCapacity === null || venue.capacity >= minCapacity;
      const matchesPrice = maxPrice === null || venue.pricePerDay <= maxPrice;

      return matchesSearch && matchesEvent && matchesCapacity && matchesPrice;
    });

    if (filters.sortBy === "price-low") {
      return filteredVenues.sort((a, b) => a.pricePerDay - b.pricePerDay);
    }
    if (filters.sortBy === "price-high") {
      return filteredVenues.sort((a, b) => b.pricePerDay - a.pricePerDay);
    }
    if (filters.sortBy === "capacity") {
      return filteredVenues.sort((a, b) => b.capacity - a.capacity);
    }
    return filteredVenues;
  },
);

export const selectShortlistedVenues = createSelector(
  [selectVenues, selectShortlistIds],
  (venues, shortlistIds) => {
    const shortlistedIds = new Set(shortlistIds);
    return venues.filter((venue) => shortlistedIds.has(venue.id));
  },
);

export const selectVenueById = (state, venueId) =>
  state.venues.venues.find((venue) => venue.id === venueId);

export const { setVenueFilters, resetVenueFilters, toggleShortlist } =
  venuesSlice.actions;
export default venuesSlice.reducer;
