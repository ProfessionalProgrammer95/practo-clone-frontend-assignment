import { useState } from 'react';
import { HiChevronDown } from 'react-icons/hi';


 function FiltersBar(props) {
 const {gender = 'Any',onGenderChange,minReviews = 0, onMinReviewsChange, minExperience = 0, onMinExperienceChange,sort = 'relevance', onSortChange, onOpenAllFilters,} = props
  const sortOptions = [
  { value: 'relevance', label: 'Relevance' },
  { value: 'experience_desc', label: 'Experience' },
  { value: 'rating_desc', label: 'Rating' },
  { value: 'fee_asc', label: 'Fee (Low to High)' },
  { value: 'fee_desc', label: 'Fee (High to Low)' },
];
  const Dropdown = ({ label, children }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative">
      <button type="button" onClick={() => setOpen(o => !o)}className="h-9 w-50 px-3 text-[13px] leading-none text-[#E6ECFF]rounded bg-[rgba(88,102,178,0.35)] border border-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] hover:bg-[rgba(88,102,178,0.5)] transition inline-flex items-center gap-2 min-w-[132px] justify-between">
        <span className="truncate">{label}</span>
        <HiChevronDown className="opacity-80 -mr-1" size={25} />
      </button>
      {open && (
        <div onMouseLeave={() => setOpen(false)} className="absolute z-20 mt-2 w-56 bg-white text-gray-800 rounded shadow-lg border border-gray-200">
          {children({ close: () => setOpen(false) })}
        </div>
      )}
    </div>
  );
}
return (
  <div className="w-full bg-[#2A3287]">
    <div className="max-w-6xl mx-auto px-4 py-2 h-14 flex items-center gap-3 text-[#E6ECFF]">
        <Dropdown label={`Gender${gender !== 'Any' ? `: ${gender}` : ''}`}>
          {({ close }) => (
            <div className="py-2">
              {['Any','Male','Female'].map(gender => (
                <button key={gender} className={`w-56 text-left px-3 py-2 text-[14px] hover:bg-gray-100 ${gender===gender ? 'bg-gray-50 font-medium' : ''}`}onClick={() => { onGenderChange?.(gender); close(); }}>
                  {gender}
                </button>
              ))}
            </div>
          )}
        </Dropdown>
        <Dropdown label={`Patient Stories${minReviews ? `: ${minReviews}+` : ''}`}>
          {({ close }) => (
            <div className="py-2">
              {[0,100,300,500,1000].map(minReviews => (
                <button key={minReviews} className={`w-[75%] text-left px-3 py-2 text-[14px] hover:bg-gray-100 ${Number(minReviews)===minReviews? 'bg-gray-50 font-medium' : ''}`} onClick={() => { onMinReviewsChange?.(minReviews);close(); }}>
                  {minReviews===0 ? 'Any' : `${minReviews}+ stories`}
                </button>
              ))}
            </div>
          )}
        </Dropdown>
        <Dropdown label={`Experience${minExperience ? `: ${minExperience}+` : ''}`}>
          {({ close }) => (
            <div className="py-2">
              {[0,5,10,15,20].map(minExperience => (
                <button key={minExperience} className={`w-full text-left px-3 py-2 text-[14px] hover:bg-gray-100 ${Number(minExperience)===minExperience ? 'bg-gray-50 font-medium' : ''}`} onClick={() => { onMinExperienceChange?.(minExperience); close(); }}>
                  {minExperience===0 ? 'Any' : `${minExperience}+ years`}
                </button>
              ))}
            </div>
          )}
        </Dropdown>
        <button type="button" onClick={onOpenAllFilters} className="h-9  px-3 text-[13px] leading-none text-[#E6ECFF] rounded shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] hover:bg-[rgba(88,102,178,0.5)] transition inline-flex items-center gap-2">
          <span>All Filters</span>
          <HiChevronDown className="opacity-80 -mr-1" size={25} />
        </button>
        <div className="ml-auto flex items-center gap-3">
          <span className="text-[13px] text-[#C7CDF2]">Sort By</span>
          <Dropdown
            label={
              {relevance: 'Relevance',experience_desc: 'Experience',rating_desc: 'Rating', fee_asc: 'Fee', fee_desc: 'Fee',} [sort] || 'Relevance'
            }>
            {({ close }) => (
             <div className="py-2">
              {sortOptions.map(({ value, label }) => (
              <button key={value} className={`w-full text-left px-3 py-2 text-[14px] hover:bg-gray-100 ${sort === value ? 'bg-gray-50 font-medium' : ''}`} onClick={() => {onSortChange?.(value); close();}}>
              {label}
              </button>
            ))}
            </div>
            )}
          </Dropdown>
        </div>
      </div>
    </div>
  );
}
export default FiltersBar