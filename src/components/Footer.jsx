

import { motion } from "framer-motion";
import {
  FaFacebookF,
  FaLinkedinIn,
  FaTwitter,
  FaWhatsapp,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaDirections,
  FaEnvelope,
} from "react-icons/fa";

export default function Footer() {

  // ✅ Smooth Scroll Function
  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      window.scrollTo({
        top: section.offsetTop - 80,
        behavior: "smooth",
      });
    }
  };

  return (
    <footer className="w-full bg-gradient-to-b from-white to-[#eef2ff] pt-12 pb-6 px-6">
      {/* Top Title Bar */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="max-w-7xl mx-auto bg-[#2a2ea6] text-white rounded-2xl py-4 px-6 md:text-center text-xl md:text-3xl font-semibold shadow-lg mb-12"
      >
        Get in touch with us
      </motion.div>

      {/* Footer Content */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
        
        {/* Left Section */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <h3 className="text-lg font-semibold text-[#2a2ea6] mb-4 border-l-4 border-[#2a2ea6] pl-2">
            Our Company
          </h3>

          <ul className="space-y-2 text-gray-700">
            <li>
              <span
                onClick={() => scrollToSection("about-us")}
                className="hover:text-[#2a2ea6] transition cursor-pointer"
              >
                About Us
              </span>
            </li>

            <li>
              <span
                onClick={() => scrollToSection("our-product-range")}
                className="hover:text-[#2a2ea6] transition cursor-pointer"
              >
                Our Product Range
              </span>
            </li>

            <li>
              <span
                onClick={() => scrollToSection("photos")}
                className="hover:text-[#2a2ea6] transition cursor-pointer"
              >
                Photos
              </span>
            </li>

            <li>
              <span
                onClick={() => scrollToSection("contact-us")}
                className="hover:text-[#2a2ea6] transition cursor-pointer"
              >
                Contact Us
              </span>
            </li>
          </ul>

          <p className="text-gray-600 mt-6">Share us via</p>

          <div className="flex gap-4 mt-3">
            {[FaFacebookF, FaLinkedinIn, FaTwitter, FaWhatsapp].map((Icon, i) => (
              <div
                key={i}
                className="w-10 h-10 rounded-full bg-white shadow flex items-center justify-center hover:bg-[#2a2ea6] hover:text-white transition cursor-pointer"
              >
                <Icon />
              </div>
            ))}
          </div>
        </motion.div>

        {/* Center Map */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="w-full h-64 rounded-2xl overflow-hidden shadow-lg"
        >
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.117192604287!2d83.3040987755316!3d17.721194183755704!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a394300a1ef3bbc%3A0x2f2331e0adceda33!2sDabagardens%2C%20Visakhapatnam%2C%20Andhra%20Pradesh!5e0!3m2!1sen!2sin!4v1709877082610!5m2!1sen!2sin"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            loading="lazy"
            allowFullScreen
          ></iframe>
        </motion.div>

        {/* Right Section */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <h3 className="text-lg font-semibold text-[#2a2ea6] mb-4 border-l-4 border-[#2a2ea6] pl-2">
            Reach Us
          </h3>

          <h4 className="font-bold text-gray-800 mb-2">VTC Corporation</h4>

          <p className="flex gap-3 text-gray-700 leading-relaxed mb-4">
            <FaMapMarkerAlt className="text-[#2a2ea6] mt-1" />
            Ground Floor, 31-32-28, Near Captain Ramarao Junction, Dabagardens,
            Visakhapatnam-530020, Andhra Pradesh, India
          </p>

          <a
            href="https://maps.app.goo.gl/"
            className="flex items-center gap-2 text-[#2a2ea6] font-semibold mb-4 hover:underline"
          >
            <FaDirections /> Get Directions
          </a>

          <p className="flex items-center gap-3 text-gray-700 mb-2">
            <FaPhoneAlt className="text-[#2a2ea6]" /> Arpi (Employee)
          </p>

          <a
            href="tel:+919389927234"
            className="flex items-center gap-2 text-[#2a2ea6] font-semibold hover:underline"
          >
            +91 93989 22734
          </a>

          <div className="flex gap-4 mt-6">
            <button className="border border-[#2a2ea6] text-[#2a2ea6] px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-[#2a2ea6] hover:text-white transition">
              <span>📩</span> Send SMS
            </button>

            <button className="border border-[#2a2ea6] text-[#2a2ea6] px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-[#2a2ea6] hover:text-white transition">
              <FaEnvelope /> Send Email
            </button>
          </div>
        </motion.div>
      </div>

      <hr className="max-w-7xl mx-auto mt-12 border-gray-300" />

      <p className="text-center text-gray-600 mt-6 text-sm">
        © {new Date().getFullYear()} VTC Corporation. All Rights Reserved.
      </p>
    </footer>
  );
}
