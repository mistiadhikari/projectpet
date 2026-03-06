import React, { useState } from "react";
import { FaPaw } from "react-icons/fa";

const Booking = () => {
  const [formData, setFormData] = useState({
    petName: "",
    name: "",
    email: "",
    phone: "",
    service: "",
    date: "",
    time: "",
    ampm: "AM",
    message: "",
  });

  const services = [
    "Pet Boarding",
    "Pet Grooming",
    "Dog Walking",
    "Pet Training",
    "Daycare",
    "Veterinary Checkup",
    "Pet Taxi Service",
    "Pet Photoshoot",
    "Adopt a Pet",
  ];

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Booking Data:", formData);
    alert("Your booking request has been submitted!");
    // Integrate with backend or email service here
  };

  return (
    <div className="relative bg-white min-h-screen py-12 px-4">
      {/* Floating Paws Background */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(10)].map((_, i) => (
          <div
            key={i}
            className="absolute text-orange-200 text-6xl animate-bounce"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDuration: `${2 + Math.random() * 3}s`,
            }}
          >
            <FaPaw />
          </div>
        ))}
      </div>

      <div className="relative max-w-4xl mx-auto bg-gradient-to-br from-white via-orange-50 to-white p-10 rounded-3xl shadow-2xl">
        <h2 className="text-4xl font-extrabold text-orange-600 mb-8 text-center">
          🐾 Book Your Pet Service 🐾
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Pet Name & Owner Name */}
          <div className="grid md:grid-cols-2 gap-5">
            <input
              type="text"
              name="petName"
              value={formData.petName}
              onChange={handleChange}
              placeholder="Pet Name"
              required
              className="p-4 rounded-xl border-2 border-orange-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-300 outline-none shadow-sm transition"
            />
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Your Name"
              required
              className="p-4 rounded-xl border-2 border-orange-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-300 outline-none shadow-sm transition"
            />
          </div>

          {/* Email & Phone */}
          <div className="grid md:grid-cols-2 gap-5">
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Email Address"
              required
              className="p-4 rounded-xl border-2 border-orange-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-300 outline-none shadow-sm transition"
            />
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Phone Number"
              required
              className="p-4 rounded-xl border-2 border-orange-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-300 outline-none shadow-sm transition"
            />
          </div>

          {/* Service & Date */}
          <div className="grid md:grid-cols-2 gap-5">
            <select
              name="service"
              value={formData.service}
              onChange={handleChange}
              required
              className="p-4 rounded-xl border-2 border-orange-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-300 outline-none shadow-sm transition"
            >
              <option value="">Select Service</option>
              {services.map((service, idx) => (
                <option key={idx} value={service}>
                  {service}
                </option>
              ))}
            </select>

            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              required
              className="p-4 rounded-xl border-2 border-orange-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-300 outline-none shadow-sm transition"
            />
          </div>

          {/* Time & AM/PM */}
          <div className="grid md:grid-cols-2 gap-5">
            <input
              type="text"
              name="time"
              value={formData.time}
              onChange={handleChange}
              placeholder="Time (e.g., 10:30)"
              required
              className="p-4 rounded-xl border-2 border-orange-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-300 outline-none shadow-sm transition"
            />
            <select
              name="ampm"
              value={formData.ampm}
              onChange={handleChange}
              required
              className="p-4 rounded-xl border-2 border-orange-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-300 outline-none shadow-sm transition"
            >
              <option value="AM">AM</option>
              <option value="PM">PM</option>
            </select>
          </div>

          {/* Additional Message */}
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            rows="4"
            placeholder="Additional Message / Instructions"
            className="w-full p-4 rounded-xl border-2 border-orange-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-300 outline-none shadow-sm transition"
          ></textarea>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white py-4 rounded-2xl font-bold text-lg shadow-lg hover:scale-105 transform transition"
          >
            Book Now
          </button>
        </form>
      </div>
    </div>
  );
};

export default Booking;