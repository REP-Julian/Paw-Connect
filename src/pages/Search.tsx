import { Filter, SlidersHorizontal } from 'lucide-react';

const SEARCH_RESULTS = [
  { id: 10, name: 'Charlie', species: 'DOG', breed: 'Labrador Retriever', age: '3 yrs', distance: '2.5 mi', image: 'https://images.unsplash.com/photo-1574158622682-e40e69881006?auto=format&fit=crop&q=80&w=400&h=400' },
  { id: 11, name: 'Mittens', species: 'CAT', breed: 'Maine Coon', age: '1 yr', distance: '5 mi', image: 'https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?auto=format&fit=crop&q=80&w=400&h=400' },
  { id: 12, name: 'Max', species: 'DOG', breed: 'German Shepherd', age: '4 yrs', distance: '1.2 mi', image: 'https://images.unsplash.com/photo-1589941013453-ec89f33b6e95?auto=format&fit=crop&q=80&w=400&h=400' },
  { id: 13, name: 'Chloe', species: 'CAT', breed: 'Siamese', age: '2 yrs', distance: '8 mi', image: 'https://images.unsplash.com/photo-1513245543132-31f507417b26?auto=format&fit=crop&q=80&w=400&h=400' },
  { id: 14, name: 'Cooper', species: 'DOG', breed: 'Pug', age: '8 mos', distance: '3 mi', image: 'https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&q=80&w=400&h=400' },
  { id: 15, name: 'Daisy', species: 'DOG', breed: 'Mixed', age: '5 yrs', distance: '12 mi', image: 'https://images.unsplash.com/photo-1534361960057-19889db9621e?auto=format&fit=crop&q=80&w=400&h=400' },
];

export default function Search() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-10 py-8 flex flex-col md:flex-row gap-8 w-full">
      {/* Sidebar Filters */}
      <aside className="w-full md:w-72 shrink-0">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col gap-8 sticky top-28">
          <div className="flex items-center gap-2 pb-4 border-b border-gray-100">
            <Filter className="h-5 w-5 text-[#334155]" />
            <h2 className="text-xl font-bold text-[#1E293B]">Filters</h2>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold text-[#1E293B]">Species</h3>
            <div className="space-y-3">
              <label className="flex items-center gap-3 cursor-pointer group">
                <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-[#FF9F66] focus:ring-[#FF9F66] cursor-pointer" defaultChecked />
                <span className="text-sm font-medium text-[#64748B] group-hover:text-[#FF9F66] transition-colors">Dogs</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer group">
                <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-[#FF9F66] focus:ring-[#FF9F66] cursor-pointer" defaultChecked />
                <span className="text-sm font-medium text-[#64748B] group-hover:text-[#FF9F66] transition-colors">Cats</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer group">
                <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-[#FF9F66] focus:ring-[#FF9F66] cursor-pointer" />
                <span className="text-sm font-medium text-[#64748B] group-hover:text-[#FF9F66] transition-colors">Other</span>
              </label>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex justify-between items-center text-sm">
              <h3 className="font-semibold text-[#1E293B]">Age</h3>
              <span className="text-xs text-[#64748B] font-bold bg-[#F1F5F9] px-2 py-0.5 rounded-md">Any</span>
            </div>
            <input type="range" min="0" max="15" className="w-full accent-[#FF9F66] hover:accent-[#F28C55] cursor-pointer" />
            <div className="flex justify-between text-[11px] text-[#64748B] font-medium opacity-80">
              <span>Puppy/Kitten</span>
              <span>Senior</span>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex justify-between items-center text-sm">
              <h3 className="font-semibold text-[#1E293B]">Distance</h3>
              <span className="text-xs text-[#64748B] font-bold bg-[#F1F5F9] px-2 py-0.5 rounded-md">15 Miles</span>
            </div>
            <input type="range" min="1" max="50" defaultValue="15" className="w-full accent-[#FF9F66] hover:accent-[#F28C55] cursor-pointer" />
            <div className="flex justify-between text-[11px] text-[#64748B] font-medium opacity-80">
              <span>1 mi</span>
              <span>50 mi</span>
            </div>
          </div>

          <button className="w-full mt-2 bg-[#F1F5F9] text-[#1E293B] hover:bg-gray-200 font-bold py-2.5 rounded-lg transition-colors flex items-center justify-center gap-2 text-sm">
            <SlidersHorizontal className="h-4 w-4" />
            Reset Filters
          </button>
        </div>
      </aside>

      {/* Main Gallery Area */}
      <div className="flex-1">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-4">
          <h1 className="text-2xl font-bold text-[#1E293B]">
            {SEARCH_RESULTS.length} Pets Available
          </h1>
          <select className="bg-white border border-gray-100 text-sm font-medium text-[#334155] rounded-xl px-4 py-2 outline-none focus:border-[#FF9F66] cursor-pointer shadow-sm">
            <option>Sort by: Newest Initial</option>
            <option>Sort by: Closest to me</option>
            <option>Sort by: Age (Youngest)</option>
          </select>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SEARCH_RESULTS.map((pet) => (
            <div key={pet.id} className="bg-white rounded-2xl p-3 shadow-sm border border-gray-100 hover:shadow-md transition-shadow flex flex-col group">
              <div className="aspect-square bg-gray-100 rounded-xl mb-3 overflow-hidden relative">
                <img 
                  src={pet.image} 
                  alt={pet.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                />
                <span className="absolute top-2 right-2 px-2 py-1 bg-white/90 backdrop-blur text-[10px] font-bold rounded-lg text-[#60A5FA]">
                  {pet.species}
                </span>
                <span className="absolute bottom-2 left-2 px-2 py-1 bg-white/90 backdrop-blur text-[10px] font-bold rounded-lg text-[#1E293B]">
                  {pet.distance} away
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
      </div>
    </div>
  );
}
