import { Route, Routes } from "react-router-dom";
import Header from "./Components/Header";
import Footer from "./Components/Footer";
import Bookings from "./Pages/Bookings";
import PageNotFound from "./Pages/PageNotFound";
import Shortlist from "./Pages/Shortlist";
import VenueDetails from "./Pages/VenueDetails";
import Venues from "./Pages/Venues";
import "./App.css";

function App() {
  return (
    <div className="app-shell d-flex flex-column min-vh-100">
      <Header />
      <main className="flex-grow-1">
        <Routes>
          <Route path="/" element={<Venues />} />
          <Route path="/venues/:id" element={<VenueDetails />} />
          <Route path="/bookings" element={<Bookings />} />
          <Route path="/shortlist" element={<Shortlist />} />
          <Route path="*" element={<PageNotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
