"use client";

import Image from "next/image";
import { useState, useRef } from "react";
import { CheckCircle, ArrowRight, Info, Zap, Eye, Activity, User, ClipboardCheck, Play, Pause } from "lucide-react";
import { companyData, treatmentComparison, procedureData } from "@/constants/siteData";

const stepIcons = [Eye, Activity, User, ClipboardCheck, Info];

interface TreatmentSectionProps {
  onOpenModal: () => void;
}


export default function TreatmentSection({ onOpenModal }: TreatmentSectionProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const handlePlayClick = () => {
    if (videoRef.current) {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  const handlePauseClick = () => {
    if (videoRef.current) {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  return (
    <section>
      {/* ── What Happens During Your LASIK Evaluation ── */}
      <div className="py-20 bg-[#fcfbf9]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-2xl md:text-4xl font-bold text-[#3b7dba] mb-4 tracking-tight">
              {procedureData.title}
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
              {procedureData.subtitle}
            </p>
          </div>

          {/* Steps Timeline */}
          <div className="relative">
            {/* Vertical connector line - Centered */}
            <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#3b7dba] via-[#a6c516] to-[#3b7dba] opacity-20" />

            <div className="space-y-12 md:space-y-0 relative">
              {procedureData.dayOfSection.steps.map((item, idx) => (
                <div
                  key={idx}
                  className={`relative flex flex-col items-center md:flex-row md:justify-between group ${
                    idx % 2 === 0 ? "" : "md:flex-row-reverse"
                  } md:mb-16 last:mb-0`}
                >
                  {/* Step Number - Centered on the line */}
                  <div className="md:absolute md:left-1/2 md:-translate-x-1/2 z-10 flex flex-shrink-0 items-center justify-center w-[56px] h-[56px] rounded-2xl font-black text-xl shadow-lg transition-all duration-300 group-hover:scale-110 mb-6 md:mb-0"
                    style={{
                      background: idx % 2 === 0
                        ? "linear-gradient(135deg, #3b7dba, #2c6396)"
                        : "linear-gradient(135deg, #a6c516, #8fa813)",
                      color: "#fff"
                    }}
                  >
                    {String(idx + 1).padStart(2, "0")}
                  </div>

                  {/* Card Content - Occupies half width on desktop */}
                  <div 
                    className={`w-full md:w-[44%] rounded-3xl shadow-sm p-7 md:p-8 hover:shadow-md transition-all duration-300 border`}
                    style={{
                      backgroundColor: idx % 2 === 0 ? "#f4f8fb" : "#f9fbf2",
                      borderColor: idx % 2 === 0 ? "#e2eef7" : "#eff5e1"
                    }}
                  >
                    {/* Step Tags - Top Placement */}
                    {(idx === 0 || idx === procedureData.dayOfSection.steps.length - 1) && (
                      <div className="mb-4">
                        {idx === 0 && (
                          <span className="text-[10px] font-black uppercase tracking-widest bg-[#3b7dba]/10 text-[#3b7dba] px-3 py-1 rounded-full border border-[#3b7dba]/10">
                            First Step
                          </span>
                        )}
                        {idx === procedureData.dayOfSection.steps.length - 1 && (
                          <span className="text-[10px] font-black uppercase tracking-widest bg-[#a6c516]/15 text-[#6f8b0d] px-3 py-1 rounded-full border border-[#a6c516]/15">
                            Final Step
                          </span>
                        )}
                      </div>
                    )}

                    <div className="flex items-center gap-3 mb-3">
                      <div className={`p-2 rounded-xl ${idx % 2 === 0 ? "bg-[#3b7dba]/10 text-[#3b7dba]" : "bg-[#a6c516]/10 text-[#a6c516]"}`}>
                        {(() => {
                          const Icon = stepIcons[idx % stepIcons.length];
                          return <Icon size={20} />;
                        })()}
                      </div>
                      <h3 className="text-lg font-extrabold text-gray-800 leading-snug">
                        {item.step}
                      </h3>
                    </div>
                    
                    <p className="text-gray-500 text-[15px] leading-relaxed ml-[44px]">
                      {item.desc}
                    </p>
                  </div>

                  {/* Spacer for the other side on desktop */}
                  <div className="hidden md:block md:w-[44%]" />
                </div>
              ))}
            </div>
          </div>


          {/* Recovery Tags + CTA */}
          <div className="flex flex-col items-center md:flex-row mt-12 bg-gradient-to-br from-[#3b7dba] to-[#2c6396] rounded-3xl p-8 shadow-xl">
            <div>
            <p className="text-white font-bold text-lg mb-3 text-start">What You Get at Envision</p>
            

            {/* Tags and Button */}
            <div className="flex flex-col md:flex-row  justify-between gap-6">
              <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                {procedureData.recovery.map((tag, i) => (
                  <span key={i} className="inline-flex items-center gap-1.5 bg-white/10 border border-white/20 text-white text-xs font-bold px-3 py-1.5 rounded-full">
                    <Zap size={11} className="text-[#a6c516] fill-[#a6c516]" />
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            </div>
                            <button
                onClick={onOpenModal}
                className="flex-shrink-0 w-fit h-fit inline-flex items-center gap-2 bg-[#a6c516] hover:bg-[#8fa813] text-white font-black px-8 py-4 rounded-full transition-all duration-200 shadow-lg hover:scale-105 active:scale-95 text-sm whitespace-nowrap"
              >
                Check LASIK Eligibility <ArrowRight size={16} />
              </button>
          </div>
              
        </div>
      </div>

      {/* ── Quick Procedure with Advanced Technology ── */}
      <div className="py-20 bg-gradient-to-br from-white via-[#f4f8fb] to-[#f9fbf2]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-2xl md:text-4xl font-bold text-[#3b7dba] mb-4 tracking-tight">
              Quick Procedure with Most Advanced Technology
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Experience the latest LASIK technology for faster recovery and superior results
            </p>
          </div>

          {/* Image and Video Container */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            
            {/* Left Side - Steps Image */}
            <div className="rounded-3xl overflow-hidden shadow-xl border border-[#a6c516]/20 hover:shadow-2xl transition-all duration-300">
              <Image
                src="/assets/lasik_steps.jpeg"
                alt="Advanced LASIK Steps"
                width={500}
                height={600}
                className="w-full h-auto object-cover"
                priority
              />
            </div>

            {/* Right Side - Video */}
            <div className="relative rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 bg-black group cursor-pointer">
              <video
                width={500}
                height={600}
                className="w-full h-auto"
                // poster="/assets/lasik1.png"
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
              >
                <source src="/assets/lasik.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
              {/* Play Icon Overlay */}
              {!isPlaying && (
                <div 
                  className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-100 transition-opacity duration-300 cursor-pointer"
                  onClick={() => {
                    const video = document.querySelector('video');
                    if (video && !isPlaying) {
                      video.play();
                      setIsPlaying(true);
                    }
                  }}
                >
                  <div className="flex items-center justify-center w-16 h-16 rounded-full bg-[#a6c516] hover:bg-[#8fa813] transition-colors">
                    <Play size={32} className="text-white fill-white" />
                  </div>
                </div>
              )}
              {/* Pause Icon Overlay */}
              {isPlaying && (
                <div 
                  className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 cursor-pointer"
                  onClick={() => {
                    const video = document.querySelector('video');
                    if (video && isPlaying) {
                      video.pause();
                      setIsPlaying(false);
                    }
                  }}
                >
                  <div className="flex items-center justify-center w-16 h-16 rounded-full bg-[#a6c516] hover:bg-[#8fa813] transition-colors">
                    <Pause size={32} className="text-white fill-white" />
                  </div>
                </div>
              )}
            </div>

          </div>

          {/* CTA Button */}
          <div className="mt-16 flex justify-center">
            <button
              onClick={onOpenModal}
              className="inline-flex items-center gap-2 bg-[#a6c516] hover:bg-[#8fa813] text-white font-black px-10 py-4 rounded-full transition-all duration-200 shadow-lg hover:scale-105 active:scale-95 text-base"
            >
              Book Your LASIK Consultation <ArrowRight size={18} />
            </button>
          </div>

        </div>
      </div>

      {/* ── Which Vision Correction Option? ── */}
      <div className="py-20 bg-[#eef4fb]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-4xl font-bold text-[#3b7dba] text-center mb-4 tracking-tight">
            {treatmentComparison.title}
          </h2>
          <p className="text-center text-gray-600 mb-8 max-w-2xl mx-auto">
            {treatmentComparison.subtitle}
          </p>

          <div className="pt-8 relative">
            <div className="overflow-x-auto rounded-2xl shadow-xl border border-[#a6c516]/30">
              <table className="w-full text-left bg-white min-w-[800px] table-fixed border-collapse">
                <colgroup>
                  <col style={{ width: "20%" }} />
                  <col style={{ width: "20%" }} />
                  <col style={{ width: "20%" }} />
                  <col style={{ width: "20%" }} />
                  <col style={{ width: "20%" }} />
                </colgroup>

                <thead>
                  <tr className="bg-[#3b7dba] text-white">
                    <th className="p-12 md:p-12 text-base font-bold align-middle border-r border-white/20 rounded-tl-2xl">
                      Feature
                    </th>
                    <th className="p-4 md:p-6 text-base font-bold align-middle text-center border-r border-white/20">
                      LASIK
                      <span className="block text-sm font-normal opacity-80 mt-0.5">
                        Most Popular
                      </span>
                    </th>
                    <th className="p-4 md:p-6 text-base font-bold align-middle text-center border-r border-white/20">
                      SMILE
                      <span className="block text-sm font-normal opacity-80 mt-0.5">
                        Flapless Laser
                      </span>
                    </th>
                    <th className="p-4 md:p-6 text-base font-bold align-middle text-center border-r border-white/20">
                      PRK
                      <span className="block text-sm font-normal opacity-80 mt-0.5">
                        Surface Laser
                      </span>
                    </th>
                    <th className="p-4 md:p-6 text-base font-bold align-middle text-center bg-[#7ba832] relative rounded-tr-2xl">
                      ICL
                      <span className="block text-sm font-normal opacity-80 mt-0.5">
                        Implantable Lens
                      </span>
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                  {/* Procedure Image Row */}
                  <tr className="bg-white">
                    <td className="py-5 px-4 md:px-6 font-bold text-gray-800 text-sm md:text-base align-middle border-r border-black/[0.08]">
                      Procedure View
                    </td>
                    <td className="py-5 px-4 md:px-6 align-middle border-r border-black/[0.08]">
                      <div className="w-[120px] h-[100px] flex items-center justify-center mx-auto">
                        <Image
                          src="/assets/lasik1.png"
                          alt="LASIK Procedure"
                          width={110}
                          height={90}
                          className="rounded-xl object-contain max-w-full max-h-full"
                        />
                      </div>
                    </td>
                    <td className="py-5 px-4 md:px-6 align-middle border-r border-black/[0.08]">
                      <div className="w-[120px] h-[100px] flex items-center justify-center mx-auto">
                        <Image
                          src="/assets/smile1.png"
                          alt="SMILE Procedure"
                          width={110}
                          height={90}
                          className="rounded-xl object-contain max-w-full max-h-full"
                        />
                      </div>
                    </td>
                    <td className="py-5 px-4 md:px-6 align-middle border-r border-black/[0.08]">
                      <div className="w-[120px] h-[100px] flex items-center justify-center mx-auto">
                        <Image
                          src="/assets/prk1.png"
                          alt="PRK Procedure"
                          width={110}
                          height={90}
                          className="rounded-xl object-contain max-w-full max-h-full"
                        />
                      </div>
                    </td>
                    <td className="py-5 px-4 md:px-6 align-middle bg-[#f2f8dc]">
                      <div className="w-[120px] h-[100px] flex items-center justify-center mx-auto">
                        <Image
                          src="/assets/icl1.png"
                          alt="ICL Procedure"
                          width={110}
                          height={90}
                          className="rounded-xl object-contain max-w-full max-h-full"
                        />
                      </div>
                    </td>
                  </tr>

                  {treatmentComparison.rows.map((row, idx) => (
                    <tr
                      key={idx}
                      className={idx % 2 === 0 ? "bg-gray-50/50" : "bg-white"}
                    >
                      <td className="py-4 px-4 md:px-6 font-bold text-gray-800 text-sm md:text-base align-middle leading-[1.5] border-r border-black/[0.08]">
                        {row.feature}
                      </td>

                      {[row.lasik, row.smile, row.prk, row.icl].map((val, colIdx) => (
                        <td
                          key={colIdx}
                          className={`py-4 px-4 md:px-6 align-middle leading-[1.5] ${colIdx === 3
                            ? "bg-[#f2f8dc]"
                            : "border-r border-black/[0.08]"
                            }`}
                        >
                          <div className="flex items-center justify-center gap-2">
                            {row.positive.includes(colIdx) ? (
                              <CheckCircle
                                size={17}
                                className="text-[#a6c516] flex-shrink-0"
                              />
                            ) : (
                              <span className="w-[17px] flex-shrink-0" />
                            )}
                            <span
                              className={`text-sm text-center md:text-[0.9rem] leading-[1.5] ${row.positive.includes(colIdx)
                                ? colIdx === 3
                                  ? "font-bold text-[#5a8a1a]"
                                  : "font-semibold text-gray-800"
                                : "text-gray-500"
                                }`}
                            >
                              {val}
                            </span>
                          </div>
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-5 flex items-start gap-4 bg-white border-l-4 border-[#3b7dba] rounded-2xl px-6 py-5 shadow-sm">
            <div className="bg-[#3b7dba]/10 p-2 rounded-full flex-shrink-0">
              <Info size={20} className="text-[#3b7dba]" />
            </div>
            <p className="text-sm md:text-base text-[#2c4a6e] font-medium leading-relaxed">
              <span className="font-bold text-[#3b7dba] text-lg block mb-1">A note from the Eye Surgeon:</span>
              {treatmentComparison.doctorNote}
            </p>
          </div>

          <div className="mt-10 text-center">
            <button
              onClick={onOpenModal}
              className="inline-flex items-center gap-2 bg-[#3b7dba] hover:bg-[#2c6396] text-white font-bold px-10 py-4 rounded-full transition-all duration-200 shadow-xl hover:scale-105 text-base"
            >
              {companyData.ctaText || "Get My Personalised Vision Correction Recommendation"} <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </div>

    </section>
  );
}
