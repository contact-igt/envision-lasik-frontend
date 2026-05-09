"use client";

import Image from "next/image";
import { CheckCircle, Phone, ArrowRight } from "lucide-react";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import { companyData, heroContent } from "@/constants/siteData";

interface HeroSectionProps {
  onBookClick: () => void;
}


import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";

const schema = yup.object().shape({
  name: yup.string().required("Name is required."),
  phone: yup.string()
    .required("Mobile number is required.")
    .matches(/^[6-9]\d{9}$/, "Enter a valid 10-digit mobile number."),
});

type FormData = yup.InferType<typeof schema>;

export default function HeroSection({ onBookClick }: HeroSectionProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>({
    resolver: yupResolver(schema),
    defaultValues: {
      name: "",
      phone: "",
    },
  });

  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const onSubmit = async (data: FormData) => {
    try {
      setLoading(true);
      setSubmitError("");
      const ipResponse = await fetch("https://api.ipify.org?format=json");
      const ipData = await ipResponse.json();

      const newFormData = {
        Name: data.name,
        MobileNumber: data.phone,
        IP_Address: ipData.ip,
        utm_source: typeof window !== "undefined" ? localStorage.getItem("utm_source") || "" : "",
      };

      await fetch(
        "https://script.google.com/macros/s/AKfycbw3UTmzA7Z7JLeGV51JT9jcYSXRtbldWoDScfoix5AwXQY9oQw77eGFtBcFtamYt_J92w/exec",
        {
          method: "POST",
          mode: "no-cors",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: new URLSearchParams(newFormData).toString(),
        }
      );
      setLoading(false);
      reset();
      router.push("/thank-you");
    } catch (error) {
      console.error(error);
      setLoading(false);
      setSubmitError("Something went wrong. Please try again.");
    }
  };
  return (
    <>
      <section className="relative !pt-32 pb-0 md:pt-36 overflow-hidden bg-[#f6f8f3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row items-center justify-between min-h-[550px] gap-8 lg:gap-0 pb-12 lg:pb-0">

            {/* Left Content */}
            <div className="w-full lg:w-[42%] z-20 pt-4 lg:pt-10 lg:pb-14">
              <div className="inline-block bg-[#3b7dba]/10 px-4 py-1.5 rounded-full text-sm font-extrabold text-[#3b7dba] mb-6">
                {heroContent.badge}
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-[52px] font-extrabold text-[#3b7dba] leading-[1.15] mb-8 text-balance">
                {heroContent.title}
                <span className="text-gray-800 text-3xl md:text-4xl lg:text-[40px] mt-3 block font-bold">
                  {heroContent.subtitle}
                </span>
              </h1>

              <ul className="space-y-5 mb-7">
                {heroContent.stats.map((text, i) => (
                  <li key={i} className="flex items-center gap-4 text-balance">
                    <div className="w-4 h-7 bg-[#a6c516] rounded-r-full shadow-sm flex-shrink-0" />
                    <span className="text-lg md:text-xl font-bold text-gray-800">
                      {text}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="md:pl-8 mb-8">
                <p className="text-gray-600 font-semibold max-w-sm text-lg leading-relaxed">
                  {heroContent.description}
                </p>
              </div>

              {/* Primary CTAs */}
              <div className="flex flex-wrap gap-4 mt-8">
                <Button
                  onClick={onBookClick}
                  className="px-8 py-4 text-base shadow-lg !bg-[#3b7dba] !hover:bg-[#2c6396] text-white font-bold px-7 py-4 rounded-full transition-all duration-200 shadow-lg text-sm hover:scale-105 active:scale-95"
                >
                  {heroContent.formButton} <ArrowRight size={18} className="ml-2" />
                </Button>
                <a
                  href={`tel:${companyData.phoneRaw}`}
                  className="inline-flex items-center gap-2 bg-[#3b7dba] hover:bg-[#2c6396] text-white font-bold px-7 py-4 rounded-full transition-all duration-200 shadow-lg text-sm hover:scale-105 active:scale-95"
                >
                  <Phone size={18} /> Call Us Directly
                </a>
              </div>
            </div>

            {/* Center Doctor Image */}
            <div className="lg:absolute lg:bottom-0 lg:left-[35%] lg:w-[40%] flex justify-center items-end z-10 pointer-events-none">
              <div className="relative">
                <div className="absolute inset-0 rounded-[40%_60%_60%_40%/50%_50%_50%_50%] bg-[#3b7dba]/10 blur-2xl scale-110" />
                <Image
                  src="/assets/doctor.png"
                  alt="Dr. Vaishalli Sathe - Vision Correction Expert"
                  width={700}
                  height={600}
                  className="max-h-[350px] lg:max-h-[600px] w-full md:w-auto object-contain object-bottom opacity-90 lg:opacity-100 drop-shadow-2xl rounded-[50%_60%_60%_50%/50%_50%_50%_50%]"
                  priority
                />
              </div>
            </div>

            {/* Right Booking Form */}
            <div className="w-full lg:w-[35%] z-20 lg:pb-12" id="booking-form">
              <div className="bg-white rounded-3xl shadow-[0_20px_60px_rgba(0,0,0,0.08)] p-10 border border-gray-100 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-2 bg-[#a6c516]" />

                <h2 className="text-2xl font-extrabold text-gray-800 mb-6 text-center leading-tight">
                  {heroContent.formHeader}
                </h2>

                <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
                  <Input
                    type="text"
                    placeholder="Enter your full name"
                    {...register("name")}
                    error={errors.name?.message}
                  />
                  <Input
                    type="tel"
                    placeholder="+91 98765 XXXXX"
                    {...register("phone")}
                    error={errors.phone?.message}
                  />



                  <Button
                    type="submit"
                    loading={loading}
                    loadingText="Booking..."
                    className="w-full py-3 text-lg mt-2 !bg-[#3b7dba]"
                  >
                    {heroContent.formButton}
                  </Button>

                  {submitError && (
                    <p className="text-red-500 text-sm text-center mt-2 font-bold">
                      {submitError}
                    </p>
                  )}

                  <p className="text-[10px] text-center text-gray-400 font-bold mt-4 flex items-start justify-center gap-1">
                    <CheckCircle size={12} className="text-[#a6c516] flex-shrink-0 mt-0.5" />
                    {heroContent.reassurance}
                  </p>
                </form>
              </div>
            </div>

          </div>
        </div>
      </section>

    </>
  );
}
