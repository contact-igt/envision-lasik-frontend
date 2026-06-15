"use client";

import Image from "next/image";
import { Zap, Eye, Heart } from "lucide-react";

export default function LasikDoctorSection() {
  return (
    <section className="py-20 bg-white overflow-hidden" id="about-doctor">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black text-[#3b7dba] mb-4">
            About the Surgeon
          </h2>
          <div className="h-1.5 w-24 bg-[#a6c516] mx-auto rounded-full" />
        </div>

        {/* Main Content Layout */}
        <div className="flex flex-col mid:flex-row items-center gap-12">
          
          {/* Left: Image Column */}
          <div className="w-full mid:w-2/5 relative">
            <div className="relative w-full max-w-[420px] mx-auto">
              
              {/* Decorative Arrow (Fixed Position) */}
              <div className="absolute -top-10 -right-12 z-20 hidden mid:block">
                <Image 
                  src="/assets/arrow.png" 
                  alt="Decorative Arrow" 
                  width={140} 
                  height={140}
                  className="rotate-[15deg]"
                />
              </div>
              
              {/* Arch Image */}
              <div className="relative aspect-[4/5] rounded-t-[300px] overflow-hidden shadow-2xl border-b-[12px] border-[#a6c516]">
                <Image
                  src="/assets/doctor.png"
                  alt={`Dr. Vaishalli Sathe - LASIK & SMILE Specialist`}
                  fill
                  className="object-cover object-top"
                />
              </div>

              {/* Float Badge */}
              <div className="absolute -bottom-6 -left-6 bg-white shadow-xl rounded-2xl p-4 border-l-4 border-[#3b7dba] hidden md:block z-20">
                <p className="text-[#3b7dba] font-black text-lg leading-tight uppercase">
                  SMILE / LASIK <br />
                  <span className="text-[#a6c516] text-sm">Specialist</span>
                </p>
              </div>
            </div>
          </div>

          {/* Right: Content Grid */}
          <div className="w-full mid:w-3/5 grid grid-cols-1 mid:grid-cols-2 gap-8">
            
            {/* Card 1: Specialization Card (Green Badge layout) */}
            <div className="bg-[#a6c516]/5 border-2 border-[#a6c516]/20 rounded-[2.5rem] p-8 md:p-10 flex flex-col hover:border-[#a6c516] transition-colors duration-300">
              <div className="mb-8">
                 <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#a6c516] text-white font-bold rounded-xl text-xs uppercase tracking-widest mb-6 shadow-lg shadow-[#a6c516]/20">
                   <Zap size={14} fill="currentColor" />
                   Specialization
                 </div>
                 <h3 className="text-3xl font-black text-[#3b7dba] leading-[1.1]">
                   Advanced Vision Correction
                 </h3>
              </div>
              
              <ul className="space-y-8 mt-auto">
                <li className="flex items-center gap-5 group">
                  <div className="w-14 h-14 rounded-2xl bg-[#a6c516] flex items-center justify-center text-white shrink-0 shadow-lg shadow-[#a6c516]/30 group-hover:scale-110 transition-transform">
                    <Zap size={28} />
                  </div>
                  <div>
                    <p className="font-black text-[#3b7dba] text-lg">SMILE Surgery</p>
                    <p className="text-sm text-gray-600 font-semibold tracking-wide">Bladeless Vision Correction</p>
                  </div>
                </li>
                <li className="flex items-center gap-5 group">
                  <div className="w-14 h-14 rounded-2xl bg-[#a6c516] flex items-center justify-center text-white shrink-0 shadow-lg shadow-[#a6c516]/30 group-hover:scale-110 transition-transform">
                    <Eye size={28} />
                  </div>
                  <div>
                    <p className="font-black text-[#3b7dba] text-lg">LASIK & PRK</p>
                    <p className="text-sm text-gray-600 font-semibold tracking-wide">Precision Laser Tech</p>
                  </div>
                </li>
                <li className="flex items-center gap-5 group">
                  <div className="w-14 h-14 rounded-2xl bg-[#a6c516] flex items-center justify-center text-white shrink-0 shadow-lg shadow-[#a6c516]/30 group-hover:scale-110 transition-transform">
                    <Heart size={28} />
                  </div>
                  <div>
                    <p className="font-black text-[#3b7dba] text-lg">Precision Planning</p>
                    <p className="text-sm text-gray-600 font-semibold tracking-wide">Personalised Care Plan</p>
                  </div>
                </li>
              </ul>
            </div>

            {/* Card 2: Bio Card (Blue Overlap style) */}
            <div className="bg-[#3b7dba] rounded-[2.5rem] p-8 md:p-10 shadow-2xl text-white relative overflow-hidden flex flex-col">
              {/* Subtle pattern overlay */}
              <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(circle_at_top_right,#fff_0%,transparent_60%)]" />
              
              <h3 className="text-2xl md:text-3xl font-black mb-8 leading-tight relative z-10 text-white/90">
                Meet Your LASIK Surgeon: <br />
                <span className="text-[#a6c516] block mt-1">Dr. Vaishalli Sathe</span>
              </h3>
              
              <div className="space-y-6 mb-10 relative z-10">
                <p className="text-blue-50/90 leading-relaxed font-semibold text-[1.05rem]">
                  Dr Vaishalli Sathe got trained in <span className="text-[#a6c516] font-extrabold">LASIK/SMILE Surgery</span> under a renowned LASIK Surgeon who is a pioneer of SMILE SURGERY in India.
                </p>
                <p className="text-blue-50/90 leading-relaxed font-semibold text-[1.05rem]">
                  Trained at renowned institutes in India and <span className="italic border-b-2 border-[#a6c516] pb-0.5">Moorfields Eye Hospital, London</span>, she brings world-class precision to Aundh.
                </p>
              </div>
              
              <div className="mt-auto grid grid-cols-1 gap-6 relative z-10">
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-5 border-l-4 border-[#a6c516]">
                  <p className="text-4xl font-black text-white leading-none">5,000+</p>
                  <p className="text-xs font-bold text-[#a6c516] uppercase tracking-[0.2em] mt-2">Surgeries Performed</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-5 border-l-4 border-[#a6c516]">
                  <p className="text-4xl font-black text-white leading-none">18+ Years</p>
                  <p className="text-xs font-bold text-[#a6c516] uppercase tracking-[0.2em] mt-2">Surgical Expertise</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
