import { FaMapMarkerAlt, FaCheckCircle } from "react-icons/fa";
import logo from "../assets/logo.png";

export default function Header() {
  return (
    <div
      className="
        w-full fixed top-0 left-0 z-50
        bg-gradient-to-r from-[#0b2343] via-[#1e3a5f] to-[#bba14f]
        text-white py-3 md:py-4 px-4 md:px-6 shadow
        flex flex-wrap md:flex-nowrap justify-between items-center gap-3
        animate-headerFade
      "
    >
      {/* Logo + Name */}
      <div className="flex items-center gap-3 animate-slideUp">
  <img
    src={logo}
    alt="VTC Logo"
    className="h-12 w-12 md:h-14 md:w-14 rounded-md bg-white p-2 shadow animate-scaleIn"
  />
  <h1 className="text-2xl md:text-3xl font-bold tracking-wide text-center md:text-left">
    VTC CORPORATION
  </h1>
</div>


      {/* Location & GST */}
      <div
        className="
          text-sm md:text-base text-right
          w-full md:w-auto animate-slideUp delay-100
        "
      >
        <div className="flex items-center justify-center md:justify-end gap-2">
          <FaMapMarkerAlt className="text-yellow-400" />
          <span>Visakhapatnam, Andhra Pradesh</span>
        </div>

        <div className="flex items-center justify-center md:justify-end gap-2 mt-1">
          <FaCheckCircle className="text-yellow-400" />
          <span>GST - 37AGKPP9430H1ZZ</span>
        </div>
      </div>
    </div>
  );
}
