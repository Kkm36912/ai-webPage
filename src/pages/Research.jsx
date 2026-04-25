import React from 'react';
import researchHero from '../assets/research-hero.jpg'; // Hero background
import industryCollabImg from '../assets/industry-collab.png';
import wuriRankingImg from '../assets/wuri-ranking.jpg'; // The WURI certificate

export default function Research() {
  return (
    <div className="bg-white text-slate-800">
      
      {/* 1. HERO SECTION (Screenshot 510) */}
      <section 
        className="relative text-white py-24 sm:py-32 md:py-48 border-b-8 border-[#d8a849] flex flex-col items-center justify-center min-h-[50vh] md:min-h-[70vh]"
        style={{
          // Navy gradient overlay - Replace url with ${researchHero} when ready
          backgroundImage: `linear-gradient(to right, rgba(10, 25, 49, 0.85), rgba(10, 25, 49, 0.6)), url(${researchHero})`, 
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 md:px-16 text-center flex flex-col items-center">
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-black tracking-tight mb-4 md:mb-6 drop-shadow-2xl leading-tight font-serif">
            Research & Development
          </h1>
          <p className="text-lg sm:text-2xl md:text-3xl text-[#d8a849] font-bold drop-shadow-lg px-2">
            Inspiring excellence through Artificial Intelligence
          </p>
        </div>
      </section>

      {/* 2. INTRO TEXT (Screenshots 510 & 511) */}
      <section className="w-full max-w-[1400px] mx-auto py-16 md:py-24 px-4 sm:px-6 md:px-16 text-lg md:text-2xl leading-relaxed text-justify text-slate-700">
        <p className="mb-6 md:mb-8">
          Research and development form a key component of the AI@Integral Initiative, driving innovation and knowledge creation in Artificial Intelligence and related technologies. Through the IUCARE - Integral University Centre for AI Research & Education, the university promotes interdisciplinary research, collaborative projects, and technological development aimed at solving real-world challenges. The centre provides a platform for faculty members, researchers, and students to engage in advanced research activities and develop innovative AI-based solutions.
        </p>
      </section>

      {/* 3. KEY FOCUS AREAS & RESEARCH ACTIVITIES (Screenshots 511 & 512) */}
      <section className="bg-slate-50 border-y border-slate-200 py-16 md:py-24">
        <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 md:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16">
            
            {/* Key Focus Areas */}
            <div className="bg-white p-8 md:p-12 rounded-3xl shadow-lg border border-slate-200 border-t-8 border-t-[#0a1931]">
              <h2 className="text-3xl md:text-4xl font-bold text-[#0a1931] font-serif mb-6 md:mb-8">
                Key Focus Areas
              </h2>
              <p className="text-lg md:text-xl text-slate-800 mb-6 md:mb-8">
                The research activities at IUCARE focus on several emerging domains of Artificial Intelligence, including:
              </p>
              <ul className="space-y-3 md:space-y-4 text-lg md:text-xl text-slate-800">
                <li className="flex items-start gap-3"><span className="font-bold text-[#d8a849] mt-[-2px]">•</span> Generative Artificial Intelligence</li>
                <li className="flex items-start gap-3"><span className="font-bold text-[#d8a849] mt-[-2px]">•</span> Machine Learning and Deep Learning</li>
                <li className="flex items-start gap-3"><span className="font-bold text-[#d8a849] mt-[-2px]">•</span> Natural Language Processing</li>
                <li className="flex items-start gap-3"><span className="font-bold text-[#d8a849] mt-[-2px]">•</span> Computer Vision</li>
                <li className="flex items-start gap-3"><span className="font-bold text-[#d8a849] mt-[-2px]">•</span> Intelligent Automation</li>
                <li className="flex items-start gap-3"><span className="font-bold text-[#d8a849] mt-[-2px]">•</span> AI for Healthcare</li>
                <li className="flex items-start gap-3"><span className="font-bold text-[#d8a849] mt-[-2px]">•</span> AI for Smart Systems</li>
              </ul>
            </div>

            {/* Research Activities */}
            <div className="bg-white p-8 md:p-12 rounded-3xl shadow-lg border border-slate-200 border-t-8 border-t-[#d8a849]">
              <h2 className="text-3xl md:text-4xl font-bold text-[#0a1931] font-serif mb-6 md:mb-8">
                Research Activities
              </h2>
              <p className="text-lg md:text-xl text-slate-800 mb-6 md:mb-8">
                The centre promotes a variety of research and innovation activities such as:
              </p>
              <ul className="space-y-3 md:space-y-4 text-lg md:text-xl text-slate-800">
                <li className="flex items-start gap-3"><span className="font-bold text-[#d8a849] mt-[-2px]">•</span> Interdisciplinary research projects</li>
                <li className="flex items-start gap-3"><span className="font-bold text-[#d8a849] mt-[-2px]">•</span> Collaborative research with industry and institutions</li>
                <li className="flex items-start gap-3"><span className="font-bold text-[#d8a849] mt-[-2px]">•</span> Student research and innovation projects</li>
                <li className="flex items-start gap-3"><span className="font-bold text-[#d8a849] mt-[-2px]">•</span> Publication of research papers in reputed journals and conferences</li>
                <li className="flex items-start gap-3"><span className="font-bold text-[#d8a849] mt-[-2px]">•</span> Development of AI-based applications and prototypes</li>
              </ul>
            </div>

          </div>
        </div>
      </section>

      {/* 4. INNOVATION & COLLABORATION (Screenshots 513 & 514) */}
      <section className="w-full max-w-[1400px] mx-auto py-16 md:py-24 px-4 sm:px-6 md:px-16">
        <h2 className="text-3xl md:text-5xl font-bold text-[#0a1931] font-serif mb-8 md:mb-10 border-b-4 border-[#d8a849] pb-3 md:pb-4 inline-block">
          Innovation and Collaboration
        </h2>
        <p className="text-lg md:text-2xl leading-relaxed text-slate-800 text-justify md:text-left mb-16 md:mb-20">
          The Research & Development initiatives at IUCARE encourage collaboration between faculty members, students, and external partners to create impactful technological solutions. These collaborations help strengthen the university's research ecosystem while contributing to advancements in Artificial Intelligence and emerging technologies.
        </p>

        <div className="flex flex-col lg:flex-row items-center gap-12 md:gap-16">
          <div className="w-full lg:w-1/2">
            <h3 className="text-2xl md:text-4xl font-bold text-[#0a1931] font-serif mb-6 md:mb-8">
              Industry Collaboration
            </h3>
            <p className="text-lg md:text-xl text-slate-800 mb-6 md:mb-8">
              AI@Integral fosters strong partnerships through:
            </p>
            <ul className="space-y-4 md:space-y-5 text-lg md:text-xl text-slate-800">
              <li className="flex items-start gap-3"><span className="font-bold text-[#d8a849] mt-[-2px]">•</span> Industry-linked research projects</li>
              <li className="flex items-start gap-3"><span className="font-bold text-[#d8a849] mt-[-2px]">•</span> Consultancy & solution development</li>
              <li className="flex items-start gap-3"><span className="font-bold text-[#d8a849] mt-[-2px]">•</span> Joint certification programs</li>
              <li className="flex items-start gap-3"><span className="font-bold text-[#d8a849] mt-[-2px]">•</span> Corporate AI training initiatives</li>
            </ul>
          </div>
          
          <div className="w-full lg:w-1/2 flex justify-center lg:justify-end">
            <img 
              src= {industryCollabImg}
              alt="Industry Collaboration Icons" 
              className="w-full max-w-md h-auto"
              onError={(e) => { e.target.style.display = 'none'; }}
            />
          </div>
        </div>
      </section>

      {/* 5. RESEARCH & INNOVATION MANDATE (Screenshot 514) */}
      <section className="bg-[#0a1931] text-white py-16 md:py-24 border-t-8 border-[#d8a849]">
        <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 md:px-16 text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-[#d8a849] font-serif mb-12 md:mb-16">
            Research & Innovation Mandate
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 text-lg md:text-2xl text-slate-200 max-w-4xl mx-auto text-left">
            <ul className="space-y-6">
              <li className="flex items-start gap-4">
                <span className="font-bold text-[#d8a849] mt-1">•</span> 
                AI publications in indexed journals
              </li>
              <li className="flex items-start gap-4">
                <span className="font-bold text-[#d8a849] mt-1">•</span> 
                AI-based patents & IP development
              </li>
            </ul>
            <ul className="space-y-6">
              <li className="flex items-start gap-4">
                <span className="font-bold text-[#d8a849] mt-1">•</span> 
                Funded interdisciplinary projects
              </li>
              <li className="flex items-start gap-4">
                <span className="font-bold text-[#d8a849] mt-1">•</span> 
                AI for social & community impact
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* 6. GLOBAL POSITIONING (Screenshots 515 & 516) */}
      <section className="w-full max-w-[1400px] mx-auto py-16 md:py-24 px-4 sm:px-6 md:px-16">
        <div className="flex flex-col lg:flex-row items-center gap-12 md:gap-20">
          
          <div className="w-full lg:w-1/2">
            <h2 className="text-3xl md:text-5xl font-bold text-[#0a1931] font-serif mb-8 md:mb-10">
              Global Positioning
            </h2>
            <p className="text-xl md:text-2xl leading-relaxed text-slate-800 text-justify md:text-left">
              Recognition in the <strong className="text-[#0a1931] italic">World's Universities with Real Impact (WURI) Rankings 2024</strong> reinforces Integral University's commitment to innovation-driven, impact-oriented education.
            </p>
          </div>

          <div className="w-full lg:w-1/2 flex flex-col items-center">
            <div className="bg-white p-4 rounded-2xl shadow-xl border border-slate-200">
              <img 
                src= {wuriRankingImg} 
                alt="WURI 2024 Rankings" 
                className="w-full max-w-sm h-auto rounded-xl"
                onError={(e) => { e.target.style.display = 'none'; }}
              />
            </div>
            <p className="mt-6 font-bold text-[#0a1931] text-lg md:text-xl flex items-center gap-2">
              <span className="text-[#d8a849]">🏆</span> Featured in WURI Rankings 2024
            </p>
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