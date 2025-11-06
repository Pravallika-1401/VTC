import React, { useState } from "react";
import { FaPlay } from "react-icons/fa";

const videos = [
  {
    id: 1,
    title: "ELECTRICAL",
    src: "/videos/electrical.mp4",
  },
  {
    id: 2,
    title: "DOORS, TILES & TILE ADHESIVES",
    src: "/videos/tiles.mp4",
  },
  {
    id: 3,
    title: "PLUMBING",
    src: "/videos/plumbing.mp4",
  },
  {
    id: 4,
    title: "SANITARYWARE & KITCHENWARE",
    src: "/videos/sanitary.mp4",
  },
  {
    id: 5,
    title: "APPLIANCES",
    src: "/videos/appliances.mp4",
  },
];

export default function ProductVideos() {
  const [selectedVideo, setSelectedVideo] = useState(null);

  return (
    <section className="w-full py-16 bg-gradient-to-b from-[#dff9fb] to-white px-4">

      {/* Title */}
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-[#00324e] tracking-wide">
          PRODUCT <span className="text-[#008c94]">VIDEOS</span>
        </h2>
        <div className="w-28 h-[3px] bg-[#008c94] mx-auto mt-2"></div>
      </div>

      {/* Scrollable Row */}
      <div className="overflow-x-auto">
  <div className="flex gap-6 sm:grid sm:grid-cols-2 lg:grid-cols-5 max-w-7xl mx-auto mb-12">

    {videos.map((item) => (
      <div
        key={item.id}
        className="min-w-[230px] bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-transform duration-300 hover:-translate-y-2 cursor-pointer"
      >
        <div className="h-48 bg-[#e1eff0] rounded-t-2xl flex items-center justify-center">
          <div className="w-14 h-14 bg-white/60 backdrop-blur-md rounded-full flex items-center justify-center shadow-md">
            <FaPlay className="text-[#46a3a7] text-xl" />
          </div>
        </div>

        <div className="border-t-4 border-[#008c94]"></div>

        <p className="text-center p-4 text-[#00324e] font-semibold text-sm leading-tight uppercase">
          {item.title}
        </p>
      </div>
    ))}

  </div>
</div>


      {/* Video Modal */}
      {selectedVideo && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
          <div className="bg-black p-3 rounded-xl w-[90%] md:w-[60%]">
            <video src={selectedVideo} controls autoPlay className="w-full rounded-lg"></video>
          </div>
          <button
            onClick={() => setSelectedVideo(null)}
            className="absolute top-6 right-6 text-white text-3xl font-bold"
          >
            &times;
          </button>
        </div>
      )}

    </section>
  );
}
