/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import Home from './pages/Home';
import Search from './pages/Search';
import LostFound from './pages/LostFound';

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[#FDFBF7] text-[#334155] font-sans overflow-hidden flex flex-col">
        <Navigation />
        <main className="flex-1 flex flex-col">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/search" element={<Search />} />
            <Route path="/lost-found" element={<LostFound />} />
          </Routes>
        </main>
        {/* Sticky Footer Bar */}
        <footer className="px-4 sm:px-10 py-4 bg-[#1E293B] text-white flex flex-col sm:flex-row items-center justify-between shrink-0 gap-4 sm:gap-0">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-green-400 rounded-full"></span>
              <span className="text-[11px] font-medium opacity-80">1,402 Pets adopted this week</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-blue-400 rounded-full"></span>
              <span className="text-[11px] font-medium opacity-80">342 Lost pets reunited</span>
            </div>
          </div>
          <div className="flex gap-4">
            <span className="text-[11px] opacity-60">© 2024 Paws & Connect Platform</span>
          </div>
        </footer>
      </div>
    </BrowserRouter>
  );
}
