"use client";
import React from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

// Swiper styles
import "swiper/css";
import "swiper/css/navigation";

export default function Arrival() {
  const items = [
    {
      img: "https://themewagon.github.io/kaira/images/product-item-1.jpg",
      title: "DARK FLORISH ONE PIECE",
      price: "$45.00",
    },
    {
      img: "https://themewagon.github.io/kaira/images/product-item-2.jpg",
      title: "BAGGY SHIRT",
      price: "$32.00",
    },
    {
      img: "https://themewagon.github.io/kaira/images/product-item-3.jpg",
      title: "Stylish Chair",
      price: "$32.00",
    },
    {
      img: "https://themewagon.github.io/kaira/images/product-item-4.jpg",
      title: "Stylish Chair",
      price: "$32.00",
    },
    {
      img: "https://themewagon.github.io/kaira/images/product-item-10.jpg",
      title: "Stylish Chair",
      price: "$32.00",
    },
  ];

  return (
    <section className="py-28 w-screen bg-[#0F0F0F]">
      {/* HEADER */}
      <div className="max-w-[1200px] mx-auto flex justify-between items-center mb-14 px-6">
        <h2 className="text-4xl md:text-5xl font-serif uppercase text-white tracking-tight">
          Our New Arrivals
        </h2>
        <a
          href="#"
          className="text-sm tracking-widest border-b border-gray-500 text-gray-300 hover:border-white hover:text-white transition-all"
        >
          VIEW ALL PRODUCTS
        </a>
      </div>

      {/* CAROUSEL */}
      <div className="max-w-[1200px] mx-auto px-6">
        <Swiper
          slidesPerView={3}
          spaceBetween={30}
          navigation={true}
          modules={[Navigation]}
          className="mySwiper relative"
        >
          {items.map((item, i) => (
            <SwiperSlide key={i}>
              <div className="relative group cursor-pointer bg-[#111] rounded-xl overflow-hidden shadow-lg">
                {/* HEART BUTTON */}
                <button className="absolute right-4 top-4 z-10 bg-white/10 p-2 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                  </svg>
                </button>

                {/* IMAGE */}
                <div className="overflow-hidden relative">
                  <Image
                    src={item.img}
                    alt={item.title}
                    width={500}
                    height={600}
                    className="w-full h-[500px] object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {/* ADD TO CART BUTTON */}
                  <button className="absolute bottom-4 left-1/2 transform -translate-x-1/2 opacity-0 translate-y-6 group-hover:translate-y-0 group-hover:opacity-100 bg-white text-black px-6 py-2 rounded-full transition-all duration-300 cursor-pointer">
                    Add to Cart
                  </button>
                </div>

                {/* CARD CONTENT */}
                <div className="p-5 text-center">
                  <h3 className="text-lg font-serif text-white transition-all duration-300 group-hover:text-gray-300">
                    {item.title}
                  </h3>
                  <p className="text-gray-400 mt-2 transition-all duration-300 group-hover:text-white">
                    {item.price}
                  </p>
                </div>
              </div>
            </SwiperSlide>
          ))}

          {/* SWIPER NAVIGATION STYLING */}
          <style jsx>{`
            :global(.swiper-button-next),
            :global(.swiper-button-prev) {
              color: #fff;
              top: 50%;
              transform: translateY(-50%);
              width: 40px;
              height: 40px;
              border-radius: 50%;
              background-color: rgba(255, 255, 255, 0.1);
              box-shadow: 0 2px 6px rgba(0, 0, 0, 0.3);
              display: flex;
              align-items: center;
              justify-content: center;
              transition: all 0.3s ease;
            }
            :global(.swiper-button-next:hover),
            :global(.swiper-button-prev:hover) {
              transform: translateY(-50%) scale(1.15);
              background-color: rgba(255, 255, 255, 0.3);
            }
            :global(.swiper-button-next) {
              right: -20px;
            }
            :global(.swiper-button-prev) {
              left: -20px;
            }
          `}</style>
        </Swiper>
      </div>
    </section>
  );
}
