


import { motion } from "framer-motion";
import { FaMapMarkerAlt, FaEnvelope, FaPhone } from "react-icons/fa";

export default function ContactUs() {
  return (
    <section className="w-full py-20 px-6 bg-gradient-to-b from-[#e6f9fc] to-white flex justify-center">

      <div className="w-full max-w-4xl">
        {/* Title */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-[#00324e]">Contact Us</h1>
          <p className="text-lg text-gray-600 mt-2">
            Reach out to <span className="font-semibold text-[#008c94]">VTC Corporation</span> — we’re here to assist you.
          </p>
        </div>

        {/* Form */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-white rounded-3xl shadow-xl p-10 md:p-14 w-full"
        >
          <form className="space-y-8">
            <div>
              <label className="block text-[#00324e] font-semibold mb-3">Full Name</label>
              <input
                type="text"
                placeholder="Enter your full name"
                className="w-full px-5 py-3.5 rounded-xl border border-gray-300 focus:border-[#008c94] outline-none"
              />
            </div>

            <div>
              <label className="block text-[#00324e] font-semibold mb-3">Email Address</label>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full px-5 py-3.5 rounded-xl border border-gray-300 focus:border-[#008c94] outline-none"
              />
            </div>

            <div>
              <label className="block text-[#00324e] font-semibold mb-3">Phone Number</label>
              <input
                type="text"
                placeholder="Enter your phone number"
                className="w-full px-5 py-3.5 rounded-xl border border-gray-300 focus:border-[#008c94] outline-none"
              />
            </div>

            <div>
              <label className="block text-[#00324e] font-semibold mb-3">Your Message</label>
              <textarea
                rows="6"
                placeholder="Write your message..."
                className="w-full px-5 py-3.5 rounded-xl border border-gray-300 focus:border-[#008c94] outline-none resize-none"
              ></textarea>
            </div>

            <button className="w-full py-4 text-lg font-semibold text-white bg-gradient-to-r from-[#008c94] to-[#00b8a9] rounded-xl hover:opacity-90 transition">
              Send Message
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
