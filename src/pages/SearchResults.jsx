import React, { useEffect, useState } from 'react';
import { useLocation, Link } from 'react-router-dom';

// A mock index of the site's content for the search functionality
const siteIndex = [
  {
    title: "AI IN ACADEMICS",
    path: "/academics",
    snippet: "AI Integration in Academic Programs Inspiring excellence through Artificial Intelligence. Academic Initiatives X+ AI: Integration Across Disciplines...",
    category: "Academics"
  },
  {
    title: "HOME",
    path: "/",
    snippet: "Mission. Integrate Artificial Intelligence across academic programs. Promote interdisciplinary AI research and innovation...",
    category: "Overview"
  },
  {
    title: "FACULTY DEVELOPMENT AND AI UPSKILLING",
    path: "/faculty",
    snippet: "The program served as a platform for knowledge exchange, strengthening digital capabilities, and promoting industry-academia collaboration...",
    category: "Faculty"
  },
  {
    title: "IUCARE - RESEARCH & EDUCATION",
    path: "/iucare",
    snippet: "Integral University Centre for AI Research & Education. Foster Fundamental and Applied Research, Develop AI-Driven Solutions...",
    category: "Research"
  },
  {
    title: "STUDENT INNOVATION AND ENGAGEMENT",
    path: "/student-innovation",
    snippet: "Smart India Hackathon 2025. AI Innovation Clubs, Hackathons & Competitions, Project-Based Learning, AI Startups...",
    category: "Students"
  },
  {
    title: "RESEARCH & DEVELOPMENT",
    path: "/research",
    snippet: "Research and development form a key component of the AI@Integral Initiative, driving innovation and knowledge creation...",
    category: "Research"
  }
];

export default function SearchResults() {
  const location = useLocation();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);

  useEffect(() => {
    // Extract the 'q' parameter from the URL
    const searchParams = new URLSearchParams(location.search);
    const q = searchParams.get('q') || '';
    setQuery(q);

    // Simple filter logic: search title or snippet (case-insensitive)
    if (q.trim() !== '') {
      const filtered = siteIndex.filter(item => 
        item.title.toLowerCase().includes(q.toLowerCase()) || 
        item.snippet.toLowerCase().includes(q.toLowerCase())
      );
      setResults(filtered);
    } else {
      setResults([]);
    }
  }, [location.search]);

  return (
    <div className="bg-slate-50 min-h-screen text-slate-800 flex flex-col">
      
      {/* 1. RESULTS AREA (Hero section completely removed) */}
      <section className="w-full max-w-[1000px] mx-auto py-16 px-6 md:px-16 flex-grow">
        
        {results.length > 0 ? (
          <div className="space-y-6 md:space-y-8">
            <p className="text-slate-500 font-medium border-b border-slate-200 pb-4 mb-8 text-lg">
              Found {results.length} result(s) for "<strong className="text-[#0a1931]">{query}</strong>"
            </p>
            
            {results.map((result, idx) => (
              <Link 
                key={idx} 
                to={result.path} 
                className="block bg-white p-8 rounded-2xl shadow-sm border border-slate-200 hover:border-[#d8a849] hover:shadow-md transition-all duration-300 group"
              >
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-xs font-bold uppercase tracking-widest text-[#0a1931] bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
                    {result.category}
                  </span>
                </div>
                <h2 className="text-2xl font-bold text-[#0a1931] font-serif mb-4 group-hover:text-[#d8a849] transition-colors">
                  {result.title}
                </h2>
                <p className="text-slate-600 leading-relaxed text-lg">
                  {result.snippet}
                </p>
                <div className="mt-6 text-[#d8a849] font-bold text-sm uppercase tracking-widest flex items-center gap-2 group-hover:translate-x-2 transition-transform">
                  View Page <span className="text-lg">→</span>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          query && (
            <div className="text-center py-20 bg-white rounded-3xl border border-slate-200 shadow-sm mt-10">
              <h2 className="text-2xl md:text-3xl font-bold text-[#0a1931] mb-4 font-serif">No results found</h2>
              <p className="text-lg text-slate-600">
                We couldn't find anything matching "<strong className="text-[#0a1931]">{query}</strong>". Try checking your spelling or using different keywords.
              </p>
            </div>
          )
        )}
      </section>

      {/* 2. GLOBAL FOOTER */}
      <footer className="bg-[#0a1931] text-white py-12 text-center border-t-4 border-[#d8a849] mt-auto">
        <p className="text-base text-slate-400 uppercase tracking-widest px-4">
          © {new Date().getFullYear()} Integral University AI Initiative
        </p>
      </footer>

    </div>
  );
}