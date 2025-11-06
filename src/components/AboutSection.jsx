

import React from "react";
import AOS from "aos";
import "aos/dist/aos.css";

export default function AboutSection() {
  React.useEffect(() => {
    AOS.init({ duration: 900, easing: "ease-in-out", once: true });
  }, []);

  const stats = [
    { icon: "🤝", title: "Trusted Customers", value: "10K+" },
    { icon: "⭐", title: "Years of Service", value: "15+" },
    { icon: "👜", title: "Nature of Business", value: "Trader / Distributor" },
    { icon: "⚖️", title: "Legal Status of Firm", value: "Proprietorship" },
    { icon: "💰", title: "Annual Turnover", value: "₹5 - ₹25 Cr" },
    { icon: "👥", title: "Total Employees", value: "Up to 10 People" },
    { icon: "✅", title: "IndiaMART Certification", value: "Trust Seal Verified" },
    { icon: "🏷️", title: "Brands Associated", value: "40+" },
  ];

  return (
    <section className="w-full py-16 bg-[#EAF4FF]">
      <div className="max-w-7xl mx-auto px-6 text-center" data-aos="fade-up">
        <h2 className="text-3xl md:text-5xl font-bold text-[#0b2343] mb-4">
          About Us
        </h2>
        <p className="text-gray-600 md:text-lg max-w-4xl mx-auto">
          We provide a wide range of quality building materials and solutions across Andhra Pradesh.
        </p>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-12">
          {stats.map((item, index) => (
            <div key={index}
              data-aos="fade-zoom-in"
              data-aos-delay={index * 120}
              className="bg-white rounded-2xl shadow-md p-6 flex flex-col items-center hover:-translate-y-2 hover:shadow-xl transition">
              <div className="text-4xl mb-3 bg-[#dff4ff] p-4 rounded-full">
                {item.icon}
              </div>
              <h4 className="text-lg font-semibold text-[#0b2343]">{item.title}</h4>
              <p className="text-gray-700 mt-1 font-medium">{item.value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
