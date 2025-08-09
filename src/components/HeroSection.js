import { useState } from 'react';
import { useRouter } from 'next/router';
import Lottie from 'lottie-react';
import animationData from '@/assets/lottie-healthcare.json';
import { AiOutlineSearch } from 'react-icons/ai';
import { GoLocation } from "react-icons/go";

function HeroSection() {
  const [location, setLocation] = useState('Location');
  const [query, setQuery] = useState('');
  const router = useRouter();

  const handleQuerySearch = () => {
    if (query.trim()) {
      router.push(`/search?speciality=${query}&location=${location}`);
    }
  };

  return (
    <section className="relative top-16 text-center w-full h-full bg-cover bg-center bg-no-repeat flex flex-col justify-center items-center px-4  md:px-8 py-0"
      style={{ backgroundImage: "url('/images/hero-bg.png')" }}>
      <div className="absolute inset-0 z-0" />
      <div className="relative z-10 max-w-4xl w-full mx-auto">
        <h2 className="mt-2 relative top-5  text-xl md:text-4xl font-bold text-white mb-1">
          Your home for health
        </h2>
        <p className="text-lg mt-2 relative top-9 md:text-xl text-white mb-1">Find and Book</p>
        <div className="relative top-10 flex flex-col gap-3 sm:flex-row items-center gap-2 bg-white rounded-lg ps-6 shadow-md">
          <GoLocation className="absolute top-1/2 left-3 transform -translate-y-1/2 text-gray-500" />
          <input type="text" placeholder="Bangalore" value={location} onChange={(e) => setLocation(e.target.value)} className="p-3 w-full sm:w-1/3 min-w-[120px] text-black outline-none rounded"/>
          <div className="h-8 w-px bg-gray-500"></div>
          <input type="text" placeholder="Search doctors, clinics, hospitals, etc." value={query} onChange={(e) => setQuery(e.target.value)} className="p-3 w-full sm:flex-grow text-black outline-none rounded"/>
          <button onClick={handleQuerySearch}
            className="flex items-center gap-2 bg-[#1064ee] text-white font-semibold  px-3 py-3 rounded cursor-pointer">
            <AiOutlineSearch size={25} />
          </button>
        </div>
        <div className="mt-2 relative top-10 col-12 text-sm md:text-base flex flex-wrap justify-start text-gray-400 w-[100%] mx-auto text-center">
          <span className="font-medium text-gray-400 pe-4 ">Popular searches:</span>
          <a href="#" className="ml-2 px-4 ">Dermatologist</a>
          <a href="#" className="ml-2 px-4 ">Pediatrician</a>
          <a href="#" className="ml-2 px-4 ">Gynecologist/Obstetrician</a>
          <a href="#" className="ml-2 px-4">Others</a>
        </div>

        <div className="mt-0 mb-0 max-w-sm mx-auto relative top-7">
          <Lottie  className="mb-0" animationData={animationData} loop={true} autoplay={true} />
        </div>
      </div>
    </section>
  );
}
export default HeroSection