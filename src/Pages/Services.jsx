import React from "react";
import { Link } from "react-router-dom";

// Replace these imports with your actual service images
import Adopt from "../assets/adopt.jpg";
import Boarding from "../assets/boarding.jpeg";
import Training from "../assets/training.webp";
import Walking from "../assets/walking.avif";
import Bathing from "../assets/bathing.webp";
import Daycare from "../assets/daycare.jpg";
import Check from "../assets/check.jpeg";
import Photoshoot from "../assets/photoshoot.jpeg";
import Taxi from "../assets/taxi.jpg";

const services = [
  { 
    title: "Adopt a Pet", 
    description: "Give a furry friend a forever home! We help you find the perfect pet match and guide you on care, love, and fun so your new companion feels happy and safe from day one.", 
    image: Adopt 
  },
  { 
    title: "Pet Boarding", 
    description: "Going away? No worries! Our cozy boarding ensures your pets get comfy beds, tasty meals, and lots of playtime, so they feel loved even while you’re away.", 
    image: Boarding 
  },
  { 
    title: "Pet Training", 
    description: "Turn your pets into the goodest boys and girls! Our friendly trainers use fun, positive techniques to teach obedience, tricks, and good manners, tailored to your pet’s personality.", 
    image: Training 
  },
  { 
    title: "Dog Walking", 
    description: "Keep tails wagging! Our dog walking service makes sure your pups get fresh air, exercise, and playful social time to stay happy and healthy every day.", 
    image: Walking 
  },
  { 
    title: "Pet Grooming / Spa", 
    description: "Pamper your pets with spa treatments, gentle baths, fur trimming, and nail care. They’ll feel fresh, look adorable, and leave with wagging tails and happy purrs!", 
    image: Bathing
  },
  { 
    title: "Pet Daycare", 
    description: "A fun playground for your pets while you work! Activities, games, and social time keep your furry friends entertained, active, and smiling all day.", 
    image: Daycare 
  },
  { 
    title: "Veterinary Checkup", 
    description: "Keep your pets healthy and happy! Our caring vets provide checkups, vaccinations, and advice, so your companions stay strong and full of life.", 
    image: Check
  },
  { 
    title: "Pet Photoshoot", 
    description: "Capture your pets’ cutest moments with our professional photoshoots! Perfect memories, social media fun, or a gift to treasure forever.", 
    image: Photoshoot 
  },
  { 
    title: "Pet Taxi / Pickup", 
    description: "Safe rides for your furry pals! We transport pets to vets, grooming, or daycare in comfort, ensuring stress-free trips with loving care along the way.", 
    image: Taxi 
  },
];

const Services = () => {
  return (
    <div className="relative min-h-screen bg-orange-100 py-12 px-6">
      
      {/* Floating Paw Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-10 left-5 text-orange-200 text-6xl animate-bounce opacity-20">🐾</div>
        <div className="absolute bottom-20 right-10 text-orange-200 text-6xl animate-pulse opacity-20">🐾</div>
      </div>

      <h1 className="text-4xl font-bold text-center text-orange-800 mb-12 relative z-10">
        Our Services
      </h1>

      <div className="max-w-6xl mx-auto space-y-16 relative z-10">
        {services.map((service, index) => (
          <div
            key={index}
            className={`flex flex-col md:flex-row items-center gap-8 transform transition duration-300 bg-white rounded-2xl shadow-lg hover:shadow-2xl hover:scale-105 overflow-hidden ${
              index % 2 !== 0 ? "md:flex-row-reverse" : ""
            }`}
          >
            <img
              src={service.image}
              alt={service.title}
              className="w-full md:w-1/2 h-64 md:h-80 object-cover"
            />
            <div className="p-8 md:w-1/2 flex flex-col justify-between">
              <div>
                <h2 className="text-2xl font-semibold text-orange-700 mb-4 flex items-center gap-2">
                  🐾 {service.title}
                </h2>
                <p className="text-gray-700 mb-6">{service.description}</p>
              </div>
              
            </div>
          </div>
        ))}
      </div>

      {/* Floating Book Now Button */}
      <Link
        to="/booking"
        className="fixed bottom-8 right-8 bg-orange-500 text-white px-6 py-4 rounded-full shadow-lg hover:bg-orange-600 transition duration-300 z-50 flex items-center gap-2"
      >
        🐾 Book Now
      </Link>
    </div>
  );
};

export default Services;