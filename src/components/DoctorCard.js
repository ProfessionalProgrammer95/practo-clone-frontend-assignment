import { useState } from 'react';
import { HiPhone, HiCheckCircle, HiThumbUp } from 'react-icons/hi';
import Image from 'next/image';
 function DoctorCard({ doctor }) {

const [image, setImage] = useState(doctor.image || '/avatar-placeholder.png')
  return (
    <div className="rounded border border-[#e5e7eb]">
      <div className="px-5 pt-5 pb-4 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div className="flex items-start gap-4">
          <Image src={image} alt={doctor.name || 'Doctor avatar'} width={300} height={300} className="w-50 h-50 rounded-full object-cover border border-[#4B9DD4] bg-white" onError={() => setImage('/avatar-placeholder.png')}
          />
          <div className="text-[14px]">
            <a href="#" className="text-[#4B9DD4] font-semibold text-[18px] hover:underline">
             {doctor.clinic}
            </a>
             <div className="mt-1">
              <a href="#" className="text-[#1a73e8] font-bold hover:underline">
                {doctor.name}
              </a>
            </div>

            <div className="mt-1">
              <a href="#" className="text-black underline text-gray-500 hover:underline">
                {doctor.speciality}
              </a>
            </div>

            <div className="mt-1 text-black text-gray-500">
            {doctor.experience} years experience
            </div>

            <div className="text-[#374151] py-3 bold font-bold">{doctor.area}</div>

            <div className="mt-1 text-[#1f2937] font-bold">
              ₹{doctor.fee} <span className="text-[#6b7280] font-semibold">Consultation Fees</span>
            </div>

            <div className="mt-2 flex items-center gap-3">
              <span className="inline-flex items-center font-bold gap-1 bg-[#15a34a] text-white text-[12px] px-3 py-1 rounded">
               <span className="bg-white/20 w-4 h-4 inline-flex items-center justify-center rounded">
                <HiThumbUp className="w-10 h-4" />
              </span>
               {doctor.rating}% 
              </span>
              <a href="#" className="text-gray-600 text-[13px] underline font-bold hover:underline">
                {doctor.reviews} Patient Stories
              </a>
            </div>
          </div>
        </div>

        <div className="md:ml-8 mt-4 md:mt-0 min-w-[240px] flex flex-col justify-bottom items-bottom text-center">
        {doctor.available && (
         <>
          <div className="mb-2 inline-flex items-center justify-center gap-2 text-[14px] font-bold text-[#159947]">
            <HiCheckCircle className="text-[#159947]" />
            <span>Available Today</span>
          </div>
        <button className="bg-[#4B9DD4] w-80 text-white hover:bg-[#1558b2]text-white rounded-md py-1 px-4 text-[14px] font-semibold transition">Book Clinic Visit
          <div className="text-[11px] font-normal opacity-90 -mt-0.5">
            No Booking Fee
          </div>
        </button>
        <button
            className="mt-2 border border-gray-400 font-semibold text-[#4B9DD4] hover:border-[#1b73f9] hover:text-[#1a73e8]  rounded-md py-3 px-4 text-[14px] font-medium inline-flex items-center justify-center gap-2 transition">
            <HiPhone className="text-[16px]" />
            Contact Clinic
          </button>
         </>
        )}
        {!doctor.available && (
         <>
        <button
          className="bg-[#4B9DD4] hover:bg-[#1558b2] text-white rounded-md py-3 w-80 px-4 text-[14px] font-semibold transition">Book Clinic Visit</button>
        </>
        )}
      </div>
      </div>
    </div>
  );
}
export default DoctorCard
