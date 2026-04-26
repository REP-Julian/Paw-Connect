import React, { useState } from 'react';
import { UploadCloud, CheckCircle } from 'lucide-react';

export default function LostFound() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    petName: '',
    species: '',
    lastSeen: '',
    date: '',
    description: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // basic validation is handled by HTML5 required attributes
    console.log('Submitting form:', formData);
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 w-full flex-1">
        <div className="bg-white p-10 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center">
          <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mb-6">
            <CheckCircle className="h-10 w-10 text-green-500" />
          </div>
          <h2 className="text-3xl font-bold text-[#1E293B] mb-4">Report Submitted</h2>
          <p className="text-lg text-[#64748B] max-w-lg mb-8">
            Thank you for submitting your report. We have notified our community network within your area.
          </p>
          <button 
            onClick={() => setIsSubmitted(false)}
            className="bg-[#FF9F66] hover:bg-[#F28C55] text-white font-bold py-3 px-8 rounded-xl shadow-lg shadow-orange-200 transition-colors"
          >
            Submit Another Report
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-12 lg:py-16 w-full flex-1">
      <div className="text-center mb-10">
        <h1 className="text-3xl md:text-4xl font-extrabold text-[#1E293B] mb-4">Report a Lost or Found Pet</h1>
        <p className="text-lg text-[#64748B] max-w-2xl mx-auto">
          Time is critical. Provide as much detail as possible to help our community locate and reunite pets with their families.
        </p>
      </div>

      <div className="bg-white rounded-2xl p-6 md:p-10 shadow-sm border border-gray-100">
        <form onSubmit={handleSubmit} className="space-y-8">
          
          {/* Section 1: Basic Info */}
          <div>
            <h2 className="text-xl font-bold text-[#1E293B] mb-5 border-b border-gray-100 pb-3">Pet Details</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label htmlFor="petName" className="block text-sm font-semibold text-[#1E293B]">Pet Name (if known)</label>
                <input 
                  type="text" 
                  id="petName" 
                  name="petName" 
                  value={formData.petName}
                  onChange={handleChange}
                  placeholder="e.g. Bella" 
                  className="w-full bg-slate-50 border border-gray-200 text-[#334155] rounded-xl px-4 py-3 outline-none focus:border-[#FF9F66] focus:ring-1 focus:ring-[#FF9F66] transition-all placeholder:text-gray-400 font-medium" 
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="species" className="block text-sm font-semibold text-[#1E293B]">Species <span className="text-[#FF9F66]">*</span></label>
                <select 
                  id="species" 
                  name="species" 
                  required
                  value={formData.species}
                  onChange={handleChange}
                  className="w-full bg-slate-50 border border-gray-200 text-[#334155] rounded-xl px-4 py-3 outline-none focus:border-[#FF9F66] focus:ring-1 focus:ring-[#FF9F66] transition-all cursor-pointer font-medium"
                >
                  <option value="" disabled>Select species...</option>
                  <option value="Dog">Dog</option>
                  <option value="Cat">Cat</option>
                  <option value="Bird">Bird</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>
          </div>

          {/* Section 2: Location & Time */}
          <div>
            <h2 className="text-xl font-bold text-[#1E293B] mb-5 border-b border-gray-100 pb-3">When & Where</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label htmlFor="lastSeen" className="block text-sm font-semibold text-[#1E293B]">Last Seen Location <span className="text-[#FF9F66]">*</span></label>
                <input 
                  type="text" 
                  id="lastSeen" 
                  name="lastSeen" 
                  required
                  value={formData.lastSeen}
                  onChange={handleChange}
                  placeholder="e.g. 123 Main St. park" 
                  className="w-full bg-slate-50 border border-gray-200 text-[#334155] rounded-xl px-4 py-3 outline-none focus:border-[#FF9F66] focus:ring-1 focus:ring-[#FF9F66] transition-all placeholder:text-gray-400 font-medium" 
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="date" className="block text-sm font-semibold text-[#1E293B]">Date <span className="text-[#FF9F66]">*</span></label>
                <input 
                  type="date" 
                  id="date" 
                  name="date" 
                  required
                  value={formData.date}
                  onChange={handleChange}
                  className="w-full bg-slate-50 border border-gray-200 text-[#334155] rounded-xl px-4 py-3 outline-none focus:border-[#FF9F66] focus:ring-1 focus:ring-[#FF9F66] transition-all cursor-text font-medium" 
                />
              </div>
            </div>
          </div>

          {/* Section 3: Description & Image */}
          <div>
            <h2 className="text-xl font-bold text-[#1E293B] mb-5 border-b border-gray-100 pb-3">Additional Info</h2>
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="block text-sm font-bold text-[#1E293B]">Upload Photo</label>
                <div className="w-full border-2 border-dashed border-gray-200 bg-slate-50 hover:bg-slate-100 rounded-2xl p-8 flex flex-col items-center justify-center cursor-pointer transition-colors group">
                  <div className="bg-white p-3 rounded-full mb-3 group-hover:scale-110 transition-transform shadow-sm text-gray-400 group-hover:text-[#60A5FA]">
                    <UploadCloud className="h-6 w-6" />
                  </div>
                  <p className="text-[#1E293B] font-bold text-sm mb-1">Click to upload or drag and drop</p>
                  <p className="text-gray-500 text-xs">PNG, JPG or GIF (max. 5MB)</p>
                  <input type="file" title="Upload Photo" className="hidden" accept="image/*" />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="description" className="block text-sm font-semibold text-[#1E293B]">Description <span className="text-[#FF9F66]">*</span></label>
                <textarea 
                  id="description" 
                  name="description" 
                  rows={4} 
                  required
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Provide distinguishing features, collar color, personality insights..." 
                  className="w-full bg-slate-50 border border-gray-200 text-[#334155] rounded-xl px-4 py-3 outline-none focus:border-[#FF9F66] focus:ring-1 focus:ring-[#FF9F66] transition-all placeholder:text-gray-400 font-medium resize-none"
                ></textarea>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-gray-100">
            <button 
              type="submit" 
              className="w-full md:w-auto px-10 py-3 bg-[#FF9F66] hover:bg-[#F28C55] active:bg-[#E67E48] text-white font-bold rounded-xl shadow-lg shadow-orange-200 transition-colors"
            >
              Submit Report
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
