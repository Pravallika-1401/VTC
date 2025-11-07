import React, { useEffect, useRef } from "react";
import Slider from "react-slick";
import { gsap } from "gsap";

// Images
import electricalImg from "../assets/electrical.png";
import tilesImg from "../assets/tiles.png";
import plumbingImg from "../assets/plumbing.png";
import sanitaryImg from "../assets/sanitary.png";
import appliancesImg from "../assets/appliances.png";

const slides = [
  {
    title: "Electrical Solutions",
    subtitle: "Reliable & Premium Brands",
    img: electricalImg,
  },
  {
    title: "Tiles & Interior Materials",
    subtitle: "Upgrade Your Home Aesthetics",
    img: tilesImg,
  },
  {
    title: "Plumbing Systems",
    subtitle: "Strong, Durable & Trusted Quality",
    img: plumbingImg,
  },
  {
    title: "Sanitaryware & Kitchenware",
    subtitle: "Designed for Comfort & Style",
    img: sanitaryImg,
  },
  {
    title: "Home Appliances",
    subtitle: "Efficient & Smart Living",
    img: appliancesImg,
  },
];

export default function HeroSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      sectionRef.current,
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 1, ease: "power3.out" }
    );
  }, []);

  const settings = {
    infinite: true,
    autoplay: true,
    speed: 1400,
    autoplaySpeed: 3200,
    fade: true,
    slidesToShow: 1,
    arrows: false,
    dots: false,
    pauseOnHover: false,
    beforeChange: (current, next) => {
      gsap.fromTo(
        `.slide-${next} .slide-title`,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 1, ease: "power3.out" }
      );
      gsap.fromTo(
        `.slide-${next} .slide-sub`,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 1.2, delay: 0.2, ease: "power3.out" }
      );
    },
  };

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-[80vh] md:h-[92vh] overflow-hidden pt-[128px] md:pt-0"
    >
      <Slider {...settings}>
        {slides.map((slide, index) => (
          <div key={index} className={`relative slide-${index} w-full h-full`}>
            {/* Background wrapper */}
            <div className="w-full h-full flex items-center justify-center bg-[#0b2343] relative overflow-hidden">
              
              {/* Ken Burns Image Animation */}
              <img
                src={slide.img}
                alt={slide.title}
                className="h-[60%] md:h-[70%] object-contain drop-shadow-2xl animate-kenburns"
              />
            </div>

            {/* Text */}
           <div className="absolute inset-0 flex flex-col items-center justify-end pb-3 md:pb-28 text-center px-6">

              <h2 className="slide-title text-3xl md:text-5xl font-bold text-blue drop-shadow-xl">
                {slide.title}
              </h2>
              <p className="slide-sub text-lg md:text-2xl text-[#bba14f] font-medium drop-shadow-md mt-2">
                {slide.subtitle}
              </p>
            </div>
          </div>
        ))}
      </Slider>
    </section>
  );
}
