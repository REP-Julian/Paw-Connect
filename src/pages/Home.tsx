import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const FEATURED_PETS = [
  {
    id: 1,
    name: 'Bella',
    breed: 'Golden Retriever',
    age: '2 Years',
    species: 'DOG',
    image: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=400&h=400',
    location: 'Downtown Shelter',
  },
  {
    id: 2,
    name: 'Simba',
    breed: 'Tabby Cat',
    age: '1 Year',
    species: 'CAT',
    image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=400&h=400',
    location: 'Westside Rescue',
  },
  {
    id: 3,
    name: 'Cooper',
    breed: 'Beagle',
    age: '4 Years',
    species: 'DOG',
    image: 'https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?auto=format&fit=crop&q=80&w=400&h=400',
    location: 'North Pet Center',
  },
  {
    id: 4,
    name: 'Luna',
    breed: 'Persian Cat',
    age: '3 Years',
    species: 'CAT',
    image: 'https://images.unsplash.com/photo-1526336024174-e58f5cdd8e13?auto=format&fit=crop&q=80&w=400&h=400',
    location: 'Eastwood Shelter',
  },
];

export default function Home() {
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/search');
  };

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <header className="relative px-4 sm:px-10 py-12 lg:py-20 bg-gradient-to-r from-[#EBF3FF] to-[#FDFBF7] border-b border-gray-100 shrink-0 overflow-hidden">
        <div className="absolute right-20 top-1/2 -translate-y-1/2 w-48 h-48 bg-orange-100/50 rounded-full blur-3xl mix-blend-multiply pointer-events-none hidden md:block"></div>
        <div className="max-w-3xl relative z-10 mx-auto md:mx-0 text-center md:text-left flex flex-col items-center md:items-start text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-[#1E293B] leading-tight mb-4 text-center">
            Find your new <span className="text-[#FF9F66]">best friend</span> today.
          </h1>
          <p className="text-lg text-[#64748B] mb-8 text-center max-w-2xl">
            Join a community of animal lovers helping pets find their forever homes and reuniting lost companions with their families.
          </p>

          {/* Search Bar Dropdowns */}
          <div className="flex flex-col md:flex-row items-stretch md:items-center p-2 bg-white rounded-2xl shadow-xl shadow-orange-100/50 border border-orange-50 w-full max-w-2xl gap-2 md:gap-0 mx-auto md:mx-0">
            <form onSubmit={handleSearch} className="flex flex-col md:flex-row w-full gap-2 md:gap-0">
              <div className="flex-1 px-4 py-2 border-b md:border-b-0 md:border-r border-gray-100 flex flex-col justify-center">
                <label className="block text-[10px] uppercase tracking-wider font-bold text-gray-400 mb-1">Action</label>
                <select className="w-full text-sm font-medium bg-transparent outline-none cursor-pointer text-[#1E293B]">
                  <option value="adopt">Adopt a Pet</option>
                  <option value="found">Report a found pet</option>
                  <option value="lost">Find a lost pet</option>
                </select>
              </div>
              <div className="flex-1 px-4 py-2 border-b md:border-b-0 md:border-r border-gray-100 flex flex-col justify-center">
                <label className="block text-[10px] uppercase tracking-wider font-bold text-gray-400 mb-1">Location</label>
                <select className="w-full text-sm font-medium bg-transparent outline-none cursor-pointer text-[#1E293B]">
                  <option>San Francisco, CA</option>
                  <option>New York, NY</option>
                  <option>Austin, TX</option>
                  <option>Any Location</option>
                </select>
              </div>
              <button 
                type="submit"
                className="mt-2 md:mt-0 md:ml-2 px-8 py-3 bg-[#FF9F66] text-white rounded-xl font-bold shadow-lg shadow-orange-200 hover:bg-[#F28C55] transition-colors"
              >
                Search
              </button>
            </form>
          </div>
        </div>
      </header>

      {/* Featured Pets Grid */}
      <main className="flex-1 px-4 sm:px-10 py-8 mx-auto w-full max-w-7xl">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-[#1E293B]">Featured Pets Near You</h2>
          <Link to="/search" className="text-sm font-bold text-[#60A5FA] flex items-center gap-1 hover:underline">
            <span className="hidden sm:inline">View All Pets</span>
            <span className="sm:hidden">View All</span>
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURED_PETS.map((pet) => (
            <div key={pet.id} className="bg-white rounded-2xl p-3 shadow-sm border border-gray-100 hover:shadow-md transition-shadow flex flex-col">
              <div className="aspect-square bg-gray-100 rounded-xl mb-3 overflow-hidden relative">
                <img 
                  src={pet.image} 
                  alt={pet.name} 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500 ease-out"
                />
                <span className="absolute top-2 right-2 px-2 py-1 bg-white/90 backdrop-blur text-[10px] font-bold rounded-lg text-[#60A5FA]">
                  {pet.species}
                </span>
              </div>
              <h3 className="font-bold text-lg text-[#1E293B]">{pet.name}</h3>
              <p className="text-xs text-gray-500 mb-4">{pet.breed} • {pet.age}</p>
              
              <div className="mt-auto">
                <button className="w-full py-2 bg-[#F1F5F9] text-[#1E293B] rounded-lg text-sm font-bold hover:bg-[#FF9F66] hover:text-white transition-colors">
                  Meet Me
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
