import Header from "./components/Header";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import OurProductRange from "./components/OurProductRange";
import PhotoSection from "./components/PhotoSection";
import ContactUs from "./components/ContactUs";
import Footer from "./components/Footer";

import { Routes, Route } from "react-router-dom";

function App() {
  return (
    <>
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Header />
              <Navbar />

              <div id="home">
                <HeroSection />
              </div>

              <div id="about-us">
                <AboutSection />
              </div>

              <div id="our-product-range">
                <OurProductRange />
              </div>

              <div id="photos">
                <PhotoSection />
              </div>

              <div id="contact-us">
                <ContactUs />
              </div>
              <Footer />
            </>
          }
        />
      </Routes>
    </>
  );
}

export default App;


