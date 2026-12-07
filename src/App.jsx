import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Destinations from "./pages/Destinations";
import DestinationDetails from "./pages/DestinationDetails";
import Packages from "./pages/Packages";
import Favorites from "./pages/Favorites";
import About from "./pages/About";
import Inquiry from "./pages/Inquiry";
import NotFound from "./pages/NotFound";
import "./index.css";

const FAVORITES_KEY = "travelFavorites";

function readFavorites() {
  try {
    const stored = JSON.parse(localStorage.getItem(FAVORITES_KEY) || "[]");
    return Array.isArray(stored) ? stored.filter(Number.isFinite) : [];
  } catch {
    return [];
  }
}

function App() {
  const [favorites, setFavorites] = useState(readFavorites);

  // Keep browser storage synchronized whenever the favorites list changes.
  useEffect(() => {
    try {
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
    } catch (error) {
      console.warn("Could not save favorites to LocalStorage:", error);
    }
  }, [favorites]);

  function toggleFavorite(id) {
    setFavorites((previous) =>
      previous.includes(id)
        ? previous.filter((favoriteId) => favoriteId !== id)
        : [...previous, id]
    );
  }

  return (
    <BrowserRouter>
      <Header favoriteCount={favorites.length} />
      <main>
        <Routes>
          <Route path="/" element={<Home favorites={favorites} onToggleFavorite={toggleFavorite} />} />
          <Route path="/destinations" element={<Destinations favorites={favorites} onToggleFavorite={toggleFavorite} />} />
          <Route path="/destinations/:id" element={<DestinationDetails favorites={favorites} onToggleFavorite={toggleFavorite} />} />
          <Route path="/packages" element={<Packages />} />
          <Route path="/favorites" element={<Favorites favorites={favorites} onToggleFavorite={toggleFavorite} />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Inquiry />} />
          <Route path="/inquiry" element={<Inquiry />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
