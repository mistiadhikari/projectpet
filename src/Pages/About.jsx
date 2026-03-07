import React from "react";
import Handshake from "../assets/handshake.avif"
import Love from '../assets/love.webp'

const About = () => {
  return (
    <div className="bg-white relative py-12 px-6">

      {/* Paw Background (subtle) */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-9 text-orange-100 text-5xl md:text-7xl animate-bounce opacity-20">🐾</div>
        <div className="absolute bottom-20 right-5 text-orange-100 text-6xl md:text-9xl animate-pulse opacity-10">🐾</div>
                </div>

      <div className="relative max-w-6xl mx-auto space-y-20">

        {/* Section 1: Vision */}
        <div className="flex flex-col md:flex-row md:items-center md:gap-12">
          <img
            src={Love} // replace with your image
            alt="Vision"
            className="rounded-xl shadow-2xl w-full md:w-1/2 object-cover"
          />
          <div className="mt-6 md:mt-0 md:w-1/2">
            <h2 className="text-3xl md:text-4xl font-bold text-orange-500 mb-4">Our Vision</h2>
            <p className="text-gray-700 text-base md:text-lg">
              To create a world where every pet and street animal feels safe, loved, and cared for.
            </p>
          </div>
        </div>

        {/* Section 2: Mission */}
        <div className="flex flex-col md:flex-row-reverse md:items-center md:gap-12">
          
          <img
            src={Handshake}
            alt="Mission"
            className="rounded-xl shadow-2xl w-full md:w-1/2 object-cover"
          />
          <div className="mt-6 md:mt-0 md:w-1/2">
            <h2 className="text-3xl md:text-4xl font-bold text-orange-500 mb-4">Our Mission</h2>
            <p className="text-gray-700 text-base md:text-lg">
              Provide high-quality pet care services, educate owners about responsible care, and rescue homeless animals in need.
            </p>
          </div>
        </div>

        {/* Section 3: Goals & Rescue Impact */}
        <div className="bg-orange-50 p-6 md:p-8 rounded-xl shadow-md text-center space-y-8">
          <h2 className="text-3xl md:text-4xl font-bold text-orange-500">Our Goals</h2>
          <p className="text-gray-700 text-base md:text-lg max-w-2xl mx-auto">
            Reduce street animal suffering by rescuing, rehabilitating, and finding loving homes for as many animals as possible.
          </p>

          {/* Rescue Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-6">
            <div className="bg-white p-6 rounded-xl shadow hover:scale-105 transition transform">
              <p className="text-4xl md:text-5xl font-bold text-orange-500">120+</p>
              <p className="text-gray-700 mt-2 text-sm md:text-base">Animals Rescued</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow hover:scale-105 transition transform">
              <p className="text-4xl md:text-5xl font-bold text-orange-500">85+</p>
              <p className="text-gray-700 mt-2 text-sm md:text-base">Animals Adopted</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow hover:scale-105 transition transform">
              <p className="text-4xl md:text-5xl font-bold text-orange-500">200+</p>
              <p className="text-gray-700 mt-2 text-sm md:text-base">Vaccinations Done</p>
            </div>
          </div>
        </div>

       {/* Unique Emotional Slogan */}
<div className="relative text-center mt-12">
  {/* Floating Paw Icons behind the slogan */}
  <div className="absolute inset-0 pointer-events-none">
    {[...Array(6)].map((_, i) => (
      <div
        key={i}
        className="absolute text-orange-200 text-4xl animate-bounce opacity-20"
        style={{
          top: `${Math.random() * 80 + 10}%`,
          left: `${Math.random() * 80 + 10}%`,
          animationDuration: `${2 + Math.random() * 2}s`,
        }}
      >
        🐾
      </div>
    ))}
  </div>

  {/* Gradient Headline */}
  <h2 className="text-3xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-yellow-500 animate-pulse">
    🐾 Hope for the Helpless, Love for the Hopeless 🐾
  </h2>

  {/* Supporting text */}
  <p className="text-gray-700 mt-4 text-lg md:text-xl max-w-2xl mx-auto">
    Every paw deserves a second chance. Join us in rescuing, caring, and giving homes to animals in need.
  </p>
</div>

      </div>
    </div>
  );
};

export default About;