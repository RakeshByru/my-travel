import { Routes, Route } from "react-router-dom";
import "./App.css";
import Home from "./Pages/Home/Home";
import Header from "./Components/Common/Header/Header";
import Footer from "./Components/Common/Footer/Footer";
import About from "./Pages/About/About";
import Contact from "./Pages/Contact/Contact";
import Tours from "./Pages/Tours/Tours";
import TourDetails from "./Pages/Tours/TourDetails";
import Booking from "./Pages/Booking/Booking";
import Destinations from "./Pages/Destinations/Destinations";
import PhotoGallery from "./Pages/PhotoGallery/PhotoGallery";

function App() {
  return (
    <>
      <Header />

      <Routes>
        <Route path="/travel-app" element={<Home />} />
        <Route path="about-us" element={<About />} />
        <Route path="contact-us" element={<Contact />} />
        <Route path="tours" element={<Tours />} />
        <Route path="tour-details" element={<TourDetails />} />
        <Route path="booking" element={<Booking />} />
        <Route path="destinations" element={<Destinations />} />
        <Route path="gallery" element={<PhotoGallery />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
