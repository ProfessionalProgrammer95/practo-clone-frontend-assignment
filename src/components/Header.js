import Link from 'next/link';
import { useState, useEffect } from 'react';
import Image from 'next/image';
import { HiChevronDown } from 'react-icons/hi';

function Header() {
const [menuOpen, setMenuOpen] = useState(false);

useEffect(() => {}, []);

  return (
    <header className="fixed top-0 left-0 w-full z-10 bg-white text-black shadow px-4 md:px-8 py-3">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-2">
            <h1 className="text-xl md:text-2xl font-bold text-[#2d358a]">practo</h1>
            <Image src="https://cdn-icons-png.flaticon.com/512/3774/3774299.png" alt="logo" width={40} height={40} className="w-8 h-8 md:w-10 md:h-10"/>
          </div>
          <nav className="hidden md:flex space-x-6 font-semibold text-sm">
            <Link href="/finddoctor" legacyBehavior>
                <a className="relative text-[#2d358a] after:absolute after:left-0 after:-bottom-1 after:w-full after:h-1 after:bg-blue-400 after:rounded-full after:scale-x-0 hover:after:scale-x-100 after:origin-left after:transition-transform after:duration-300">Find Doctors</a>
            </Link>
            <Link href="#" legacyBehavior>
            <a className="relative text-[#2d358a] after:absolute after:left-0 after:-bottom-1 after:w-full after:h-1 after:bg-blue-400 after:rounded-full after:scale-x-0 hover:after:scale-x-100 after:origin-left after:transition-transform after:duration-300">Video Consult</a>
            </Link>
            <Link href="#" legacyBehavior>
            <a className="relative text-[#2d358a] after:absolute after:left-0 after:-bottom-1 after:w-full after:h-1 after:bg-blue-400 after:rounded-full after:scale-x-0 hover:after:scale-x-100 after:origin-left after:transition-transform after:duration-300">Surgeries</a>
            </Link>
          </nav>
        </div>
        <div className="hidden md:flex items-center gap-6 text-sm font-medium">
          <div className="group relative">
            <div className="flex items-center gap-1 cursor-pointer">
                <span className="bg-[#2d358a] text-[9px] text-white px-2 py-1 font-bold rounded-xl">NEW</span>
                <span className="hover:text-blue-600">For Corporates</span>
                <HiChevronDown className="w-4 h-4 text-gray-500" />
            </div>
            <div className="absolute opacity-0 scale-95 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300 bg-white text-black shadow p-2 w-48 top-full mt-2 z-50 pointer-events-none group-hover:pointer-events-auto">
                <a href="#" className="block px-2 py-1 hover:bg-gray-100">Corporate Plans</a>
                <a href="#" className="block px-2 py-1 hover:bg-gray-100">Employee Benefits</a>
            </div>
        </div>
          <div className="group relative">
            <div className="flex items-center gap-1 cursor-pointer">
              <span className="hover:text-blue-600">For Providers</span>
             <HiChevronDown className="w-4 h-4 text-gray-500" />
            </div>
            <div className="absolute opacity-0 scale-95 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300 bg-white text-black shadow p-2 w-48 top-full mt-2 z-50 pointer-events-none group-hover:pointer-events-auto">
              <a href="#" className="block px-2 py-1 hover:bg-gray-100">Provider Login</a>
              <a href="#" className="block px-2 py-1 hover:bg-gray-100">Clinic Signup</a>
            </div>
          </div>
          <div className="group relative">
            <div className="flex items-center gap-1 cursor-pointer">
              <span className="hover:text-blue-600">Security & help</span>
              <HiChevronDown className="w-4 h-4 text-gray-500" />
            </div>
            <div className="absolute opacity-0 scale-95 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300 bg-white text-black shadow p-2 w-48 top-full mt-2 z-50 pointer-events-none group-hover:pointer-events-auto"   >
              <a href="#" className="block px-2 py-1 hover:bg-gray-100">Security</a>
              <a href="#" className="block px-2 py-1 hover:bg-gray-100">Help Center</a>
            </div>
          </div>
          <button className="border border-gray-300 px-4 py-1 rounded-xl text-sm cursor-pointer">
            Login / Signup
          </button>
        </div>
        <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16"/>
          </svg>
        </button>
      </div>
      {menuOpen && (
        <div className="md:hidden mt-4 space-y-2 font-medium text-sm">
          <a href="#" className="block">Find Doctors</a>
          <a href="#" className="block">Video Consult</a>
          <a href="#" className="block">Surgeries</a>
          <a href="#" className="block">For Corporates</a>
          <a href="#" className="block">For Providers</a>
          <a href="#" className="block">Security & help</a>
          <a href="#" className="block">Login / Signup</a>
        </div>
      )}
    </header>
  );
}
export default Header