import { useState, useEffect, useMemo } from 'react';
import { useRouter } from 'next/router';
import { GoLocation } from 'react-icons/go';
import { FiSearch } from 'react-icons/fi';


function SearchBar(props) {
  const {recognisedSpecialities = [], onLocationChange, onSpecialityQuick,  onSubmit,} = props;
  const router = useRouter();
  const [location, setLocation] = useState('');
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (router.query.location) setLocation(String(router.query.location));
    if (router.query.speciality) setQuery(String(router.query.speciality));
  }, [router.query.location, router.query.speciality]);

  useEffect(() => {
    onLocationChange?.(location);
  }, [location]); 

  const lowerSet = useMemo(
    () => new Set(recognisedSpecialities.map((s) => s.toLowerCase())),
    [recognisedSpecialities]
  );
  useEffect(() => {
    const val = (query || '').trim().toLowerCase();
    if (lowerSet.has(val)) {
      const match = recognisedSpecialities.find((s) => s.toLowerCase() === val);
      if (match) onSpecialityQuick?.(match);
    }
  }, [query, lowerSet, recognisedSpecialities]);

  const go = () => {
    onSubmit?.({ location, speciality: query });
    router.push(`/finddoctor?speciality=${encodeURIComponent(query)}&location=${encodeURIComponent(location)}`);
  };

  return (
    <div className="w-full py-6 mt-17">
      <div className="flex items-stretch border border-gray-400 rounded-md overflow-hidden shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
        <div className="relative flex items-center w-[280px] bg-white">
          <GoLocation className="absolute left-3 text-[#6b7280]" size={18} />
          <input className="pl-9 pr-3 py-3 w-full text-[14px] outline-none" value={location} onChange={(e) => setLocation(e.target.value)} placeholder="Location"/>
        </div>
        <div className="h-10 flex items-center w-px bg-gray-500"></div>
        <div className="w-px bg-[#e5e7eb]"/>
        <input className="px-3 py-3 flex-1 text-[14px] outline-none" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="specialities" list="speciality-suggestions"/>
        <datalist id="speciality-suggestions">
          {recognisedSpecialities.map((s) => (
            <option key={s} value={s} />
          ))}
        </datalist>
        <button
          onClick={go}
          className="flex items-center gap-2 bg-[#2A3287] text-white font-semibold  px-3 py-3 rounded cursor-pointer" aria-label="Search">
          <FiSearch className="text-gray-400" size={25} />
        </button>
      </div>
    </div>
  );
}
export default SearchBar