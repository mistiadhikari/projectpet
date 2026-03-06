import React from "react";

const Contact = () => {
  return (
    <div className="bg-white min-h-screen py-12 px-6 relative">

      {/* Floating Paws Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-10 left-5 text-orange-100 text-5xl md:text-7xl animate-bounce opacity-20">🐾</div>
        <div className="absolute bottom-20 right-5 text-orange-100 text-6xl md:text-9xl animate-pulse opacity-10">🐾</div>
        <div className="absolute top-1/2 left-1/3 text-orange-100 text-6xl animate-spin-slow opacity-10">🐾</div>
        <div className="absolute bottom-1/3 right-1/4 text-orange-100 text-5xl animate-bounce opacity-15">🐾</div>
      </div>

      <div className="relative max-w-6xl mx-auto">
        
        {/* Heading */}
        <h1 className="text-4xl font-bold text-center text-orange-500 mb-4">
          Contact Us
        </h1>
        <p className="text-center text-gray-600 mb-12">
          Have questions about our pet care services? We'd love to hear from you!
        </p>

        <div className="grid md:grid-cols-2 gap-10">

          {/* Contact Form */}
          <div className="bg-orange-50 p-8 rounded-xl shadow-md">
            <h2 className="text-2xl font-semibold text-orange-500 mb-6">
              Send Message
            </h2>

            <form className="space-y-4">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full p-3 border rounded-lg focus:outline-none focus:border-orange-400"
              />

              <input
                type="email"
                placeholder="Your Email"
                className="w-full p-3 border rounded-lg focus:outline-none focus:border-orange-400"
              />

              <input
                type="text"
                placeholder="Subject"
                className="w-full p-3 border rounded-lg focus:outline-none focus:border-orange-400"
              />

              <textarea
                rows="4"
                placeholder="Your Message"
                className="w-full p-3 border rounded-lg focus:outline-none focus:border-orange-400"
              ></textarea>

              <button className="bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-600 transition">
                Send Message
              </button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="flex flex-col justify-center">
            <h2 className="text-2xl font-semibold text-orange-500 mb-6">
              Get in Touch
            </h2>

            <p className="text-gray-600 mb-4">
              📍 Location: Bhairawaha-9, Nepal
            </p>

            <p className="text-gray-600 mb-4">
              📞 Phone: +977 9821594700
            </p>

            <p className="text-gray-600 mb-4">
              📧 Email: petcare24@gmail.com
            </p>

            <p className="text-gray-600">
              🕒 Working Hours:  
              <br />
              Sunday - Friday: 8:00 AM - 6:00 PM
            </p>
             {/* Emergency Contact */}
  <p className="text-gray-700 mt-4 font-semibold">
    🚨 Emergency Services available <span className="text-orange-500">24/7</span> — Call immediately if your pet needs urgent care!
  </p>
  {/* Floating Emergency Call Button */}
<a
  href="tel:+9779821594700"
  className="fixed bottom-6 right-6 bg-red-500 text-white px-6 py-3 rounded-full shadow-lg hover:bg-red-600 transition z-50"
>
  🚨 Emergency Call
</a>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Contact;