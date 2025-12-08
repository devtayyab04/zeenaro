"use client";
import React, { useRef } from "react";

const products = [
  {
    image: "https://themewagon.github.io/kaira/images/banner-image-6.jpg",
    title: "Leather Jacket",
  },
  {
    image: "https://themewagon.github.io/kaira/images/banner-image-3.jpg",
    title: "Winter Coat",
  },
  {
    image: "https://themewagon.github.io/kaira/images/banner-image-2.jpg",
    title: "Luxury Bag",
  },
  {
    image: "https://themewagon.github.io/kaira/images/banner-image-4.jpg",
    title: "Hoodie Collection",
  },
  {
    image: "https://themewagon.github.io/kaira/images/banner-image-5.jpg",
    title: "Summer Jacket",
  },
];

const Hero = () => {
  const scrollRef = useRef(null);

  const scroll = (offset) => {
    scrollRef.current?.scrollBy({ left: offset, behavior: "smooth" });
  };

  return (
    <>
      {/* ============================= HERO ============================= */}
      <section className="relative h-[92vh] w-full overflow-hidden">
        {/* YouTube Background Video */}
        <div className="absolute inset-0 w-full h-full overflow-hidden">
          <video
            className="absolute top-1/2 left-1/2 w-[200%] h-[200%] -translate-x-1/2 -translate-y-1/2 object-cover"
            autoPlay
            muted
            loop
            playsInline
          >
            <source src="/bg-video.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>

        {/* Dark cinematic overlay */}
        <div className="absolute inset-0 bg-black/60 backdrop-blur-[1px]" />

        {/* Hero Content */}
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6 mt-8 ">
          <h1 className="text-white font-serif text-6xl md:text-7xl tracking-tight uppercase">
            Luxury Redefined
          </h1>

          <p className="text-gray-300 text-lg md:text-xl mt-6 max-w-2xl tracking-wide">
            Effortless elegance crafted for the modern generation.
          </p>

          <button className="mt-12 px-14 py-4 border border-white/40 text-white tracking-wider text-sm uppercase rounded-full hover:bg-white hover:text-black transition-all duration-300">
            Discover Collection
          </button>
        </div>
      </section>

      {/* ========================== PREMIUM CAROUSEL ========================== */}
      <section className="w-full bg-[#0F0F0F] py-20">
        <h2 className="text-center text-4xl md:text-5xl font-serif text-white mb-14">
          Featured Pieces
        </h2>

        <div className="relative max-w-7xl mx-auto">
          {/* Scroll Buttons */}
          <button
            onClick={() => scroll(-350)}
            className="absolute left-0 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 text-white px-4 py-3 rounded-full z-20 backdrop-blur-md"
          >
            &#10094;
          </button>

          <div
            ref={scrollRef}
            className="flex gap-8 overflow-x-auto scroll-smooth no-scrollbar px-10"
          >
            {products.map((item, i) => (
              <div
                key={i}
                className="min-w-[260px] bg-[#111] rounded-xl overflow-hidden shadow-lg hover:scale-105 transition-all duration-500 cursor-pointer"
              >
                <img
                  src={item.image}
                  className="w-full h-80 object-cover"
                  alt={item.title}
                />
                <div className="p-5">
                  <h3 className="text-white text-lg tracking-wide font-light text-center">
                    {item.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={() => scroll(350)}
            className="absolute right-0 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 text-white px-4 py-3 rounded-full z-20 backdrop-blur-md"
          >
            &#10095;
          </button>

          {/* Edge Fade */}
          <div className="pointer-events-none absolute left-0 top-0 h-full w-32 bg-gradient-to-r from-[#0F0F0F] to-transparent"></div>
          <div className="pointer-events-none absolute right-0 top-0 h-full w-32 bg-gradient-to-l from-transparent to-[#0F0F0F]"></div>
        </div>
      </section>
    </>
  );
};

export default Hero;
