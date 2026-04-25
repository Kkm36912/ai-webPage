import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import facultyHero from '../assets/faculty-hero.jpg'; 
import microsoftBootcampImg from '../assets/microsoft-bootcamp.jpg'; 
import airsaVbconImg from '../assets/airsa-vbcon.jpg'; 
import initiativesImg from '../assets/initiatives.jpg'; 

export default function Faculty() {
  return (
    <div className="bg-white text-slate-800">
      
      {/* 1. HERO SECTION (Screenshot 500) */}
      <section 
        className="relative text-white py-24 sm:py-32 md:py-48 border-b-8 border-[#d8a849] flex flex-col items-center justify-center min-h-[50vh] md:min-h-[70vh]"
        style={{
          // Navy gradient overlay - Replace url with ${facultyHero} when ready
          backgroundImage: `linear-gradient(to right, rgba(10, 25, 49, 0.85), rgba(10, 25, 49, 0.6)), url(${facultyHero})`, 
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 md:px-16 text-center flex flex-col items-center">
          <h1 className="text-3xl sm:text-5xl md:text-7xl font-black tracking-tight mb-4 md:mb-6 drop-shadow-2xl leading-tight font-serif">
            Faculty Development and AI <br className="hidden sm:block" /> Upskilling
          </h1>
          <p className="text-lg sm:text-2xl md:text-3xl text-[#d8a849] font-bold drop-shadow-lg px-2">
            Inspiring excellence through Artificial Intelligence
          </p>
        </div>
      </section>

      {/* 2. INTRO TEXT (Screenshots 500 & 501) */}
      <section className="w-full max-w-[1400px] mx-auto py-16 md:py-24 px-4 sm:px-6 md:px-16 text-center">
        <h2 className="text-3xl md:text-5xl font-bold text-[#0a1931] font-serif mb-8 md:mb-12 border-b-4 border-[#d8a849] pb-3 md:pb-4 inline-block">
          Faculty Development and AI Upskilling
        </h2>
        <p className="text-lg md:text-2xl leading-relaxed text-slate-800 text-justify md:text-center max-w-6xl mx-auto">
          Faculty development is an essential component of the AI@Integral Initiative. Continuous professional development programs are organized to help faculty members integrate AI technologies into teaching and research. These initiatives enable educators to remain updated with emerging technologies and adopt innovative pedagogical practices.
        </p>
      </section>

      {/* 3. EVENTS AND WORKSHOPS (Screenshots 501, 502, 503) */}
      <section className="bg-slate-50 border-y border-slate-200 py-16 md:py-24">
        <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 md:px-16">
          <h2 className="text-3xl md:text-5xl font-bold text-[#0a1931] font-serif mb-12 md:mb-20 text-center">
            Events and Workshops
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16">
            
            {/* Event 1: Microsoft Bootcamp */}
            <div className="flex flex-col h-full bg-white p-6 md:p-10 rounded-3xl shadow-lg border border-slate-200 border-t-8 border-t-[#0a1931]">
              <h3 className="text-2xl md:text-3xl font-bold text-[#0a1931] font-serif mb-6 leading-tight">
                Microsoft Bootcamp and Artificial Intelligence (AI) Workshops
              </h3>
              <div className="text-lg md:text-xl text-slate-800 space-y-2 mb-6">
                <p><strong className="text-[#d8a849]">Date:</strong> January 5–6, 2026</p>
                <p><strong className="text-[#d8a849]">Venue:</strong> Indian Institute of Technology (IIT) Delhi</p>
              </div>
              <div className="text-lg md:text-xl text-slate-700 leading-relaxed space-y-4 mb-8 flex-grow text-justify md:text-left">
                <p>
                  Integral Startups Foundation (ISF), Integral University, led a delegation at the <strong className="text-[#0a1931]">Microsoft Bootcamp & Artificial Intelligence (AI) Workshops</strong>, coordinated by <strong className="text-[#0a1931]">Itech Innovation Foundation</strong> in collaboration with the Foundation for Innovation and Technology Transfer (FITT), IIT Delhi, and Microsoft.
                </p>
                <p>
                  The program served as a platform for knowledge exchange, strengthening digital capabilities, and promoting industry-academia collaboration in emerging technologies such as Artificial Intelligence and advanced digital systems.
                </p>
              </div>
              {/* Event 1 Image */}
              <img 
                src= {microsoftBootcampImg} 
                alt="Microsoft Bootcamp Delegation" 
                className="w-full h-auto rounded-xl shadow-md border border-slate-200 mt-auto"
                onError={(e) => { e.target.style.display = 'none'; }}
              />
            </div>

            {/* Event 2: AIRSA-VBCON */}
            <div className="flex flex-col h-full bg-white p-6 md:p-10 rounded-3xl shadow-lg border border-slate-200 border-t-8 border-t-[#d8a849]">
              <h3 className="text-2xl md:text-3xl font-bold text-[#0a1931] font-serif mb-6 leading-tight">
                International Congress on Unlocking Artificial Intelligence and Robotics Driven Smart Agriculture for Viksit Bharat (AIRSA-VBCON 2025)
              </h3>
              <div className="text-lg md:text-xl text-slate-800 space-y-2 mb-6">
                <p><strong className="text-[#d8a849]">Date:</strong> December 22–23, 2025</p>
                <p><strong className="text-[#d8a849]">Venue:</strong> Integral University, Lucknow</p>
              </div>
              <div className="text-lg md:text-xl text-slate-700 leading-relaxed space-y-4 mb-8 flex-grow text-justify md:text-left">
                <p>
                  The <strong className="text-[#0a1931]">International Congress on Unlocking Artificial Intelligence and Robotics Driven Smart Agriculture for Viksit Bharat (AIRSA-VBCON 2025)</strong> was held on December 22–23, 2025, and was jointly organized by the <strong className="text-[#0a1931]">Integral Institute of Agricultural Science and Technology (IIAST)</strong>, Integral University, and the <strong className="text-[#0a1931]">U.P. Council of Agricultural Research (UPCAR)</strong>.
                </p>
                <p>
                  AIRSA-VBCON 2025 provided an excellent platform for <strong className="text-[#0a1931]">national and international</strong> participants to network, exchange ideas, and contribute towards shaping a technologically advanced agricultural ecosystem aligned with the vision of <strong className="text-[#0a1931]">Viksit Bharat</strong>.
                </p>
              </div>
              {/* Event 2 Image */}
              <img 
                src= {airsaVbconImg} 
                alt="AIRSA-VBCON Stage" 
                className="w-full h-auto rounded-xl shadow-md border border-slate-200 mt-auto"
                onError={(e) => { e.target.style.display = 'none'; }}
              />
            </div>

          </div>
        </div>
      </section>

      {/* 4. FACULTY INITIATIVES (Screenshots 504 & 505) */}
      <section className="w-full max-w-[1400px] mx-auto py-16 md:py-24 px-4 sm:px-6 md:px-16">
        <div className="flex flex-col lg:flex-row gap-10 md:gap-16 items-center">
          
          <div className="w-full lg:w-1/2">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0a1931] font-serif mb-8 md:mb-10">
              Faculty Initiatives:
            </h2>
            <ul className="space-y-4 md:space-y-6 text-lg md:text-2xl text-slate-800">
              <li className="flex items-start gap-3 md:gap-4">
                <span className="font-bold text-[#d8a849] mt-[-2px]">•</span> 
                <span>AI training workshops and seminars</span>
              </li>
              <li className="flex items-start gap-3 md:gap-4">
                <span className="font-bold text-[#d8a849] mt-[-2px]">•</span> 
                <span>Faculty certification programs in AI tools</span>
              </li>
              <li className="flex items-start gap-3 md:gap-4">
                <span className="font-bold text-[#d8a849] mt-[-2px]">•</span> 
                <span>Interdisciplinary AI research collaborations</span>
              </li>
              <li className="flex items-start gap-3 md:gap-4">
                <span className="font-bold text-[#d8a849] mt-[-2px]">•</span> 
                <span>Expert lectures and knowledge-sharing sessions</span>
              </li>
            </ul>
          </div>

          <div className="w-full lg:w-1/2">
            <img 
              src= {initiativesImg} 
              alt="Faculty Initiative Lecture" 
              className="w-full h-auto rounded-2xl shadow-xl border border-slate-200"
              onError={(e) => { e.target.style.display = 'none'; }}
            />
          </div>

        </div>
      </section>

      {/* 5. FACULTY DEVELOPMENT IN AI CARDS (Screenshots 505 to 508) */}
      <section className="bg-slate-50 border-y border-slate-200 py-16 md:py-24">
        <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 md:px-16">
          <h2 className="text-3xl md:text-5xl font-bold text-[#0a1931] font-serif mb-12 md:mb-16 text-center">
            Faculty Development in Artificial Intelligence
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 items-start">
            
            {/* Column 1 */}
            <div className="flex flex-col gap-6 md:gap-8">
              <div className="bg-[#f3f0ff] p-6 md:p-8 rounded-3xl shadow-sm border border-purple-100">
                <h3 className="text-xl md:text-2xl font-bold text-slate-900 mb-6 text-center">Faculty Development Programs (FDP)</h3>
                <ul className="space-y-3 md:space-y-4 text-base md:text-lg text-slate-800 list-disc pl-5">
                  <li>MATLAB for Artificial Intelligence (Sep 22, 2025)</li>
                  <li>AI Tools – Electronics & Communication Engineering (Feb 17, 2025)</li>
                  <li>AI in Teaching & Research Paper Writing (Jun 26, 2024)</li>
                  <li>AI Concepts & Practices for Civil Engineers (Sep 16, 2024)</li>
                  <li>Interdisciplinary AI & ML Applications FDP (Jan 8, 2026)</li>
                </ul>
              </div>

              <div className="bg-[#fefce8] p-6 md:p-8 rounded-3xl shadow-sm border border-yellow-100">
                <h3 className="text-xl md:text-2xl font-bold text-slate-900 mb-6 text-center">Academic Lectures & Conferences</h3>
                <ul className="space-y-3 md:space-y-4 text-base md:text-lg text-slate-800 list-disc pl-5">
                  <li>Deep Learning Expert Lecture (Mar 18, 2024)</li>
                  <li>Machine Learning Applications in Scientific Problems (May 4, 2024)</li>
                  <li>International Conference on AI & Sustainability (Mar 5, 2024)</li>
                  <li>AIRSA-VBCON 2025 Congress on AI & Robotics in Agriculture (Dec 22, 2025)</li>
                </ul>
              </div>
            </div>

            {/* Column 2 */}
            <div className="flex flex-col gap-6 md:gap-8">
              <div className="bg-[#fff1f2] p-6 md:p-8 rounded-3xl shadow-sm border border-rose-100">
                <h3 className="text-xl md:text-2xl font-bold text-slate-900 mb-6 text-center">Short Term Courses</h3>
                <ul className="space-y-3 md:space-y-4 text-base md:text-lg text-slate-800 list-disc pl-5">
                  <li>Generative AI – Short Term Course (Aug 18, 2025)</li>
                  <li>AI/ML & Data Science for Industry 4.0 (Feb 26, 2024)</li>
                  <li>AI and IoT Applications (Jan 19, 2026)</li>
                </ul>
              </div>
            </div>

            {/* Column 3 */}
            <div className="flex flex-col gap-6 md:gap-8">
              <div className="bg-[#f0fdf4] p-6 md:p-8 rounded-3xl shadow-sm border border-green-100">
                <h3 className="text-xl md:text-2xl font-bold text-slate-900 mb-6 text-center">Refresher Courses</h3>
                <ul className="space-y-3 md:space-y-4 text-base md:text-lg text-slate-800 list-disc pl-5">
                  <li>AI and Current Research (Aug 19, 2023)</li>
                  <li>Artificial Intelligence – Faculty of Architecture (Aug 28, 2023)</li>
                </ul>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* GLOBAL FOOTER */}
      <footer className="bg-[#0a1931] text-white py-12 md:py-16 text-center border-t-4 border-[#d8a849]">
        <p className="text-2xl md:text-4xl font-bold italic text-[#d8a849] font-serif mb-6 md:mb-8 px-4 md:px-6">
          "At Integral University, AI is not an add-on. AI is not a trend. AI is a culture."
        </p>
        <div className="w-24 md:w-32 h-1 bg-white/20 mx-auto mb-6 md:mb-8"></div>
        <p className="text-sm md:text-base text-slate-400 uppercase tracking-widest px-4">
          © {new Date().getFullYear()} Integral University AI Initiative
        </p>
      </footer>
      
    </div>
  );
}