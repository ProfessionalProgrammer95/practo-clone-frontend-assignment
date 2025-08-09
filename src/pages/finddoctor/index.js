import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import SearchBar from '@/components/SearchBar';
import FiltersBar from '@/components/FiltersBar';
import DoctorCard from '@/components/DoctorCard';
import { HiCheckCircle } from 'react-icons/hi';
import Header from '@/components/Header';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
const LIMIT = 5;

 function FindDoctorPage() {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [gender, setGender] = useState('Any');           
  const [minReviews, setMinReviews] = useState(0);      
  const [minExperience, setMinExperience] = useState(0);
  const [sort, setSort] = useState('relevance');
  const router = useRouter();
  const { speciality, location } = router.query;
  const totalPages = Math.max(1, Math.ceil(total / LIMIT));
  const canPrev = page > 1;
  const canNext = page < totalPages;

  useEffect(() => {
  const controller = new AbortController();
  const params = new URLSearchParams();

  if (gender !== 'Any') params.set('gender', gender.toLowerCase());
  if (minReviews) params.set('minReviews', String(minReviews));
  if (minExperience) params.set('minExperience', String(minExperience));
  if (sort && sort !== 'relevance') params.set('sort', sort);
  
  params.set('page', String(page));
  params.set('limit', String(LIMIT));
  if (speciality) params.set('speciality', String(speciality));
  if (location) params.set('location', String(location));

  setLoading(true);
  fetch(`${API_URL}/api/doctors?${params.toString()}`, { signal: controller.signal })
    .then((r) => r.json())
    .then((d) => {
      setDoctors(Array.isArray(d) ? d : d.items || []);
       setTotal(Array.isArray(d) ? d.length : d.total || 0);
    })
    .catch(() => {})
    .finally(() => setLoading(false));

  return () => controller.abort();
}, [page, gender, minReviews, minExperience, sort, speciality, location]);

const goPrev = () => {
  if (canPrev) {
    setPage(page => page - 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
};

const goNext = () => {
  if (canNext) {
    setPage(page => page + 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
};
  return (
    <div className="bg-white min-h-screen">
      <Header />
      <div className="border-b">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <SearchBar />
        </div>
        <div className="bg-[#2A3287]">
          <div className="max-w-6xl mx-auto px-4">
            <FiltersBar gender={gender} onGenderChange={setGender} minReviews={minReviews} onMinReviewsChange={setMinReviews} minExperience={minExperience} onMinExperienceChange={setMinExperience} sort={sort} onSortChange={setSort}/>
          </div>
        </div>
      </div>
      <div className="max-w-6xl mx-auto px-4 pt-6">
       <h2 className="text-[22px] font-semibold text-[#1f1f1f]">
        {loading ? 'Loading…' : `${total} ${speciality || 'Speciality'} available in ${location || 'Location'}`}
      </h2>
        <div className="flex items-center gap-2 text-[#6b7280] text-[14px] mt-2">
          <HiCheckCircle className="text-[#00a500]" />
          <span>Book appointments with minimum wait-time & verified doctor details</span>
        </div>
      </div>
      <div className="max-w-6xl mx-auto px-4 mt-6 pb-16">
        <div className="space-y-8">
          {loading ? Array.from({ length: 2 }).map((_, i) => (
            <div key={i} className="h-40 rounded border border-[#e5e7eb] animate-pulse" />
          )) : doctors.map((doc, i) => (
            <DoctorCard key={doc._id || doc.id || i} doctor={doc} />
          ))}
        </div>
        {!loading && total > 0 && (
          <div className="mt-8 flex items-center justify-between">
            <span className="text-sm text-gray-600">
              Page <strong>{page}</strong> of <strong>{totalPages}</strong>
            </span>
            <div className="flex gap-2">
              <button onClick={goPrev} disabled={!canPrev} className={`px-4 py-2 rounded border text-sm ${canPrev ? 'border-gray-300 hover:border-[#1a73e8] hover:text-[#1a73e8]' : 'border-gray-200 text-gray-400 cursor-not-allowed'}`}>
                Previous
              </button>
              <button onClick={goNext} disabled={!canNext} className={`px-4 py-2 rounded bg-[#1a73e8] text-white text-sm font-medium ${ canNext ? 'hover:bg-[#1558b2]' : 'opacity-60 cursor-not-allowed'}`}>
                Next
              </button>
            </div>
          </div>
        )}
      </div>
      <footer className="bg-[#2A3287] text-white py-6 mt-8">
      <div className="container mx-auto px-4 text-center text-sm">
        <p>&copy; {new Date().getFullYear()} Practo. All rights reserved.</p>
      </div>
    </footer>
    </div>
  );
}
export default FindDoctorPage