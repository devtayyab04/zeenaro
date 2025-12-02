"use client";

import React, { useEffect, useRef } from "react";

const instaImages = [
  "insta-item1.jpg",
  "insta-item2.jpg",
  "insta-item3.jpg",
  "insta-item4.jpg",
  "insta-item5.jpg",
  "insta-item6.jpg",
];

const NewsLetter = ({ showInstagramSlider = true }) => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("fade-slide-up");
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full text-center opacity-0 transform translate-y-5 py-20 bg-gradient-to-b from-[#FEFEFE] to-[#F8F8F6]"
    >
      <div className="container mx-auto px-6 lg:px-20">
        {/* Newsletter Title */}
        <h2 className="text-4xl md:text-5xl font-serif font-semibold mb-10 tracking-wide text-gray-900">
          SIGN UP FOR OUR NEWSLETTER
        </h2>

        {/* Newsletter Form */}
        <div className="max-w-xl mx-auto mb-12 flex flex-col sm:flex-row gap-4">
          <input
            type="email"
            placeholder="Your Email Address"
            className="flex-1 py-3 px-5 rounded-md border border-gray-300 text-lg font-inter focus:ring-2 focus:ring-gray-300 focus:outline-none transition"
          />
          <button className="bg-black text-white py-3 px-8 rounded-md text-lg font-semibold font-inter hover:opacity-90 transition">
            SIGN UP
          </button>
        </div>

        {/* Optional Instagram Slider */}
        {showInstagramSlider && (
          <div className="overflow-hidden mb-16">
            <div className="flex animate-slide gap-6 py-8">
              {instaImages.concat(instaImages).map((img, idx) => (
                <img
                  key={idx}
                  src={`https://themewagon.github.io/kaira/images/${img}`}
                  alt={`insta-${idx}`}
                  className="w-44 h-44 md:w-60 md:h-60 object-cover rounded-lg shadow-md flex-shrink-0 transition-transform duration-300 hover:scale-105"
                />
              ))}
            </div>
            <button className="mt-4 bg-black text-white px-12 py-3 rounded-md text-sm font-semibold hover:opacity-90 transition">
              Follow us on Instagram
            </button>
          </div>
        )}
      </div>

      {/* Slider Animation */}
      <style jsx>{`
        @keyframes slide {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-slide {
          display: flex;
          width: max-content;
          animation: slide 25s linear infinite;
        }
        .fade-slide-up {
          opacity: 1;
          transform: translateY(0);
          transition: all 1s ease;
        }
      `}</style>
    </section>
  );
};

export default NewsLetter;
