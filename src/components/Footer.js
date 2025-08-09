import React from 'react';
import { FaUserMd, FaPills, FaFileMedical, FaFlask, FaBookOpen, FaBriefcaseMedical } from 'react-icons/fa';

 function Footer() {
  return (
    <footer className="bg-[#1e2360] relative top-16 flex flex-wrap text-gray-400 text-xs sm:text-sm py-4 px-4 md:px-10 py-1 flex flex-wrap justify-around items-center gap-4">
     <div className="w-[75%] mx-auto flex flex-wrap justify-between items-center text-center text-xs sm:text-sm">
         <div className="flex flex-col items-center gap-1">
        <FaUserMd className="text-xl" />
        <span>Consult with a doctor</span>
      </div>
      <div className="h-8 w-px bg-gray-500"></div>
      <div className="flex flex-col items-center gap-1">
        <FaPills className="text-xl" />
        <span>Order Medicines</span>
      </div>
      <div className="h-8 w-px bg-gray-500"></div>
      <div className="flex flex-col items-center gap-1">
        <FaFileMedical className="text-xl" />
        <span>View medical records</span>
      </div>
      <div className="h-8 w-px bg-gray-500"></div>
      <div className="flex flex-col items-center gap-1 relative">
        <FaFlask className="text-xl" />
        <span>Book test</span>
        <span className="absolute -top-3 -right-3 text-[10px] bg-green-600 text-white px-1 pt-1 rounded-sm font-bold border border-white">NEW</span>      
     </div>
      <div className="h-8 w-px bg-gray-500"></div>
      <div className="flex flex-col items-center gap-1">
        <FaBookOpen className="text-xl" />
        <span>Read articles</span>
      </div>
      <div className="h-8 w-px bg-gray-500"></div>
      <div className="flex flex-col items-center gap-1">
        <FaBriefcaseMedical className="text-xl" />
        <span>For healthcare providers</span>
      </div>
     </div>
    </footer>
  );
}

export default Footer
