import { FaSearch, FaBars, FaTimes } from "react-icons/fa";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const menuItems = [
    { name: "Home", id: "home" },
    { name: "About Us", id: "about-us" },
    { name: "Our Product Range", id: "our-product-range" },
    { name: "Photos", id: "photos" },
    { name: "Contact Us", id: "contact-us" },
  ];

  return (
    <>
      <div className="w-full flex justify-center px-3 fixed top-[52px] left-0 z-50">
        <nav className="max-w-6xl w-full bg-white/20 backdrop-blur-md rounded-xl shadow-[0_3px_15px_rgba(0,0,0,0.15)] px-6 py-3 mt-4 flex items-center justify-between border border-white/30">

          {/* Desktop Menu */}
          <ul className="hidden md:flex gap-6 text-white font-medium text-[15px]">
            {menuItems.map((item) => (
              <a
                key={item.name}
                href={`#${item.id}`}
                className="cursor-pointer px-4 py-[6px] rounded-lg transition-all duration-300 hover:bg-white/20"
              >
                {item.name}
              </a>
            ))}
          </ul>

          {/* Desktop Search */}
          <div className="hidden md:flex items-center gap-2 bg-white/80 border border-white/40 rounded-full px-4 py-1 w-[230px] shadow-sm">
            <FaSearch className="text-gray-600 text-xs" />
            <input type="text" placeholder="Search Products/Services" className="w-full bg-transparent outline-none text-sm text-gray-800" />
          </div>

          {/* Mobile Button */}
          <button className="md:hidden text-white" onClick={() => setOpen(true)}>
            <FaBars size={22} />
          </button>
        </nav>
      </div>

      {/* Mobile Sidebar */}
      {open && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm" onClick={() => setOpen(false)}>
          <div className="bg-white w-[260px] h-full p-6 shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <FaTimes className="absolute right-4 top-4 text-gray-700 cursor-pointer" size={22} onClick={() => setOpen(false)} />

            <ul className="flex flex-col gap-5 text-[#0A2542] font-medium text-[16px] mt-10">
              {menuItems.map((item) => (
                <a
                  key={item.name}
                  href={`#${item.id}`}
                  onClick={() => setOpen(false)}
                  className="cursor-pointer px-3 py-2 rounded-md transition duration-300 hover:bg-gray-100"
                >
                  {item.name}
                </a>
              ))}
            </ul>
          </div>
        </div>
      )}
    </>
  );
}
