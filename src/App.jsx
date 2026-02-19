import { Routes, Route, useParams } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import City from "./pages/City";
import Wishlist from "./pages/Wishlist";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Explore from "./pages/Explore";
import PlaceDetails from "./components/PlaceDetails";
import Footer from "./components/Footer";
import "./styles/main.css";

// Wrapper to read :cityName from URL and pass it into City
function CityPageWrapper() {
  const { cityName } = useParams();
  return <City selectedCity={cityName} />;
}

function App() {

  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/city/:cityName" element={<CityPageWrapper />} />
        <Route path="/place/:id" element={<PlaceDetails />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;