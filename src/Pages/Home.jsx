import React from 'react'
import Dogi from '../assets/dogi.jpg'
import Groom from '../assets/groom.png'
import Food from '../assets/food.png'
import Care from '../assets/care.webp'
import Plays from '../assets/plays.avif'
import { Link } from 'react-router-dom'


const Home = () => {
  return (
    <>
    <section className="bg-orange-100 py-16 px-4 md:px-10 flex justify-center">
      <div className="bg-white rounded-3xl shadow-xl flex flex-col md:flex-row items-center justify-between max-w-6xl w-full p-8 md:p-12">
        
        
       <div className="max-w-lg text-center md:text-left">
  <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
    Welcome to <br />
    PawJimmy!
  </h1>
  <p className="text-gray-700 mb-6">
    We provide safe, loving, and playful care for your pets. 
    Book services, manage records, and keep your furry friends 
    happy and tail-wagging all in one place.
  </p>
<Link to="/Services">
  <button className="bg-green-500 text-white px-6 py-3 rounded-full hover:bg-green-600">
    Explore Services
  </button>
</Link>
</div>

       
        <div className="relative mt-8 md:mt-0">
          <div className="bg-green-200 w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden flex items-center justify-center">
            <img
            
              src={Dogi}
              alt="dog"
              className="w-full h-full object-cover rounded-full"
            />
          </div>
        </div>

      </div>
    </section>
  <section className="py-16 px-4 md:px-10 bg-orange-100">
  <h2 className="text-3xl font-bold text-center mb-12">Why Choose Us?</h2>
  <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-6xl mx-auto">
    
    {/* Feature 1 */}
   <div className="bg-white rounded-xl shadow-md p-6 text-center hover:shadow-xl hover:scale-105 transform transition duration-300">
            <img
              src={Food}
              alt="24/7 Care"
              className="w-20 h-20 mx-auto mb-4"
            />
             <h3 className="font-semibold text-xl mb-2">Healthy Meals</h3>
      <p className="text-gray-600">We provide nutritious meals tailored to your pet's needs and preferences.</p>
    </div>

     {/* Feature 2 */}
          <div className="bg-white rounded-xl shadow-md p-6 text-center hover:shadow-xl hover:scale-105 transform transition duration-300">
            <img
              src={Groom}
              alt="Professional Grooming"
              className="w-20 h-20 mx-auto mb-4"
            />
            <h3 className="font-semibold text-xl mb-2">Professional Grooming</h3>
            <p className="text-gray-600">Our trained staff ensures your pets are groomed with love and expertise.</p>
          </div>

    {/* Feature 3 */}
     <div className="bg-white rounded-xl shadow-md p-6 text-center hover:shadow-xl hover:scale-105 transform transition duration-300">
      <img
        src={Care}
        alt="24/7 Care"
        className="w-20 h-20 mx-auto mb-4"
      />
      <h3 className="font-semibold text-xl mb-2">24/7 Care</h3>
      <p className="text-gray-600">We provide round-the-clock care so your pets are always safe and happy.</p>
    </div>

    {/* Feature 4 */}
     <div className="bg-white rounded-xl shadow-md p-6 text-center hover:shadow-xl hover:scale-105 transform transition duration-300">
      <img
        src={Plays}
        alt="Playtime & Exercise"
        className="w-20 h-20 mx-auto mb-4"
      />
      <h3 className="font-semibold text-xl mb-2">Playtime & Exercise</h3>
      <p className="text-gray-600">Regular playtime keeps pets happy, active, and stress-free.</p>
    </div>

  </div>
</section>
<section className="py-16 px-4 md:px-10 bg-white">
        <h2 className="text-3xl font-bold text-center mb-12">Happy Clients</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <div className="bg-orange-50 rounded-xl shadow-md p-6">
            <p>"My dog loves this place! Staff are friendly and caring."</p>
            <h4 className="mt-4 font-semibold">— Misti.</h4>
          </div>
          <div className="bg-orange-50 rounded-xl shadow-md p-6">
            <p>"Excellent grooming services. My cat looks adorable!"</p>
            <h4 className="mt-4 font-semibold">— Aadi.</h4>
          </div>
          <div className="bg-orange-50 rounded-xl shadow-md p-6">
            <p>"Boarding was perfect. I felt safe leaving my pets here."</p>
            <h4 className="mt-4 font-semibold">— Ridhima.</h4>
          </div>
        </div>
      </section>
      <section className="bg-orange-400 text-white py-12 text-center">
        <h2 className="text-2xl md:text-3xl font-bold mb-4">Ready to give your pets the best care?</h2>
        <Link to= "/Booking">
        <button className="bg-green-500 px-6 py-3 rounded-full hover:bg-green-600">
          Book Now
        </button>
        </Link>
      </section>
    </>
  )
}

export default Home