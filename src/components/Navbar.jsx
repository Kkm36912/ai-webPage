import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, ChevronDown, Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  // THE MISSING LINE IS BACK:
  const [isMoreOpen, setIsMoreOpen] = useState(false); 
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setIsSearchOpen(false);
      setSearchQuery('');
      setIsMobileOpen(false);
    }
  };

  return (
    <nav className="bg-[#0a1931] text-white shadow-xl sticky top-0 z-50">
      <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 md:px-12 lg:px-16">
        <div className="flex justify-between items-center h-20 md:h-24">
          
          {/* Logo & Brand */}
          <Link to="/" className="flex items-center gap-3 md:gap-4">
            <img 
              src="/logo.png" 
              alt="Integral University" 
              className="h-12 md:h-16 w-auto bg-white rounded-md p-1 hidden sm:block shadow-sm" 
              onError={(e) => e.target.style.display='none'} 
            />
            <div className="font-bold uppercase tracking-tight leading-tight">
              <div className="text-xs sm:text-sm md:text-lg text-[#d8a849]">Integral University</div>
              <div className="text-lg sm:text-xl md:text-2xl tracking-wide font-serif">AI Initiative</div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden xl:flex items-center space-x-8 text-base font-semibold tracking-wide">
            <Link to="/" className="hover:text-[#d8a849] transition-colors duration-300">HOME</Link>
            <Link to="/iucare" className="hover:text-[#d8a849] transition-colors duration-300">IUCARE</Link>
            <Link to="/academics" className="hover:text-[#d8a849] transition-colors duration-300">AI IN ACADEMICS</Link>
            <Link to="/student-innovation" className="hover:text-[#d8a849] transition-colors duration-300">STUDENT INNOVATION</Link>
            <Link to="/faculty" className="hover:text-[#d8a849] transition-colors duration-300">FACULTY DEVELOPMENT</Link>

            {/* "More" Dropdown */}
            <div 
              className="relative py-8" 
              onMouseEnter={() => setIsMoreOpen(true)}
              onMouseLeave={() => setIsMoreOpen(false)}
            >
              <button className="flex items-center gap-1 hover:text-[#d8a849] transition-colors duration-300 focus:outline-none">
                MORE <ChevronDown className="w-5 h-5" />
              </button>
              
              {isMoreOpen && (
                <div className="absolute right-0 top-20 w-72 bg-white text-slate-800 shadow-2xl rounded-lg overflow-hidden border border-slate-100 border-t-4 border-t-[#d8a849] z-50">
                  
                  <Link to="/research" className="block px-5 py-4 hover:bg-slate-50 hover:text-[#0a1931] font-bold transition-colors text-sm">
                    Research & Development
                  </Link>
                </div>
              )}
            </div>

            {/* Desktop Search Bar Expansion */}
            <div className="relative flex items-center ml-2 h-full">
              {isSearchOpen ? (
                <form 
                  onSubmit={handleSearchSubmit} 
                  className="absolute right-0 flex items-center bg-white rounded-full shadow-2xl overflow-hidden w-64 md:w-80 border-2 border-[#d8a849] z-50"
                >
                  <input 
                    type="text" 
                    autoFocus
                    placeholder="Search..." 
                    className="px-5 py-2.5 bg-white text-[#0a1931] focus:outline-none w-full font-medium"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                  <button type="button" onClick={() => setIsSearchOpen(false)} className="p-2 text-slate-400 hover:text-red-500 bg-white transition-colors">
                    <X className="w-5 h-5" />
                  </button>
                  <button type="submit" className="p-3 bg-[#d8a849] text-[#0a1931] hover:bg-yellow-400 transition-colors duration-300">
                    <Search className="w-5 h-5" />
                  </button>
                </form>
              ) : (
                <button onClick={() => setIsSearchOpen(true)} className="p-3 bg-white/10 hover:bg-[#d8a849] hover:text-[#0a1931] rounded-full transition-all duration-300" aria-label="Search">
                  <Search className="w-5 h-5 md:w-6 md:h-6" />
                </button>
              )}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="xl:hidden flex items-center">
            <button onClick={() => setIsMobileOpen(!isMobileOpen)} className="p-2 text-[#d8a849] hover:text-white transition-colors">
              {isMobileOpen ? <X className="w-7 h-7 md:w-8 md:h-8" /> : <Menu className="w-7 h-7 md:w-8 md:h-8" />}
            </button>
          </div>
        </div>
      </div>

      {/* MOBILE NAVIGATION MENU */}
      {isMobileOpen && (
        <div className="xl:hidden bg-[#0a1931] border-t border-white/10 absolute w-full left-0 shadow-2xl">
          <div className="px-4 pt-6 pb-8 space-y-3 flex flex-col">
            
            {/* Mobile Search Input */}
            <form onSubmit={handleSearchSubmit} className="flex items-center mb-6 px-4">
              <input 
                type="text" 
                placeholder="Search..." 
                className="w-full px-4 py-3 rounded-l-md bg-white text-[#0a1931] focus:outline-none font-medium"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button type="submit" className="p-3 bg-[#d8a849] text-[#0a1931] rounded-r-md transition-colors hover:bg-white">
                <Search className="w-6 h-6" />
              </button>
            </form>

            <Link to="/" onClick={() => setIsMobileOpen(false)} className="block px-4 py-3 text-base font-semibold hover:text-[#d8a849] border-b border-white/5">HOME</Link>
            <Link to="/iucare" onClick={() => setIsMobileOpen(false)} className="block px-4 py-3 text-base font-semibold hover:text-[#d8a849] border-b border-white/5">IUCARE</Link>
            <Link to="/academics" onClick={() => setIsMobileOpen(false)} className="block px-4 py-3 text-base font-semibold hover:text-[#d8a849] border-b border-white/5">AI IN ACADEMICS</Link>
            <Link to="/student-innovation" onClick={() => setIsMobileOpen(false)} className="block px-4 py-3 text-base font-semibold hover:text-[#d8a849] border-b border-white/5">STUDENT INNOVATION</Link>
            <Link to="/faculty" onClick={() => setIsMobileOpen(false)} className="block px-4 py-3 text-base font-semibold hover:text-[#d8a849] border-b border-white/5">FACULTY DEVELOPMENT</Link>
            
            <div className="px-4 py-2">
              <div className="text-[#d8a849] font-bold mb-3 flex items-center gap-2">MORE <ChevronDown className="w-4 h-4" /></div>
              <div className="flex flex-col space-y-2 pl-4 border-l-2 border-[#d8a849]/30">
                <Link to="/research" onClick={() => setIsMobileOpen(false)} className="py-2 text-sm text-slate-300 hover:text-white">Research & Development</Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}