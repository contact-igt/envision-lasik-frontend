"use client";

import Image from "next/image";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const galleryImages = [
  {
    src: "/assets/gallery1.jpeg",
    alt: "Clinic Facility"
  },
  {
    src: "/assets/gallery2.jpeg",
    alt: "Happy Patient"
  },
  {
    src: "/assets/gallery3.jpg",
    alt: "State-of-the-art Equipment"
  },
  {
    src: "/assets/gallery4.jpg",
    alt: "Optometrist consultation"
  }
];

export default function GallerySection() {
  const settings = {
    dots: false,
    infinite: true,
    speed: 5000,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 0,
    cssEase: "linear",
    arrows: false,
    pauseOnHover: false,
    pauseOnFocus: false,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  return (
    <section className="pt-20 pb-6 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="text-center mb-16 px-4">
          <h2 className="text-3xl md:text-5xl font-extrabold mb-4 tracking-tight text-[#3b7dba]">
            Our Gallery
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed font-bold">
            Take a glimpse into our state-of-the-art facility and experience the care we provide.
          </p>
        </div>

        <div className="-mx-4 [&_.slick-track]:flex [&_.slick-track]:items-stretch [&_.slick-slide]:h-auto [&_.slick-slide>div]:h-full">
          <Slider {...settings}>
            {galleryImages.map((img, index) => (
              <div key={index} className="px-4 h-full">
                <div className="relative overflow-hidden rounded-3xl shadow-md bg-white">
                  <div className="w-full h-[240px] md:h-[280px] relative">
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </section>
  );
}
