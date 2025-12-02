"use client";
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

const slides = [
  {
    text: "More than expected crazy soft, flexible and best fitted white simple denim shirt.",
    author: "CASUAL WAY",
  },
  {
    text: "Best fitted white denim shirt more than expected crazy soft, flexible.",
    author: "UPTOP",
  },
  {
    text: "Absolutely stylish, comfortable and perfect for any casual occasion!",
    author: "URBAN STREET",
  },
  {
    text: "Quality material and lasting durability. Really happy with the purchase!",
    author: "DENIM HOUSE",
  },
];

const Slider = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="w-full py-28 bg-[#F8F8F6] text-center">
      {/* Header */}
      <h3 className="tracking-[2px] text-sm text-gray-500 mb-12 uppercase">
        We Love Good Compliments
      </h3>

      {/* Slider */}
      <div className="relative h-[240px] flex items-center justify-center">
        {slides.map((slide, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            animate={i === index ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.8 }}
            className={`absolute w-full px-6 max-w-3xl mx-auto`}
          >
            <p className="text-[28px] md:text-[32px] text-gray-700 leading-snug font-serif italic">
              “{slide.text}”
            </p>
            <p className="mt-6 text-sm md:text-base tracking-wider text-gray-400">
              — {slide.author}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Dots Indicator */}
      <div className="mt-14 flex justify-center gap-3">
        {slides.map((_, i) => (
          <button
            key={i}
            className={`w-3 h-3 rounded-full transition-colors duration-300 ${
              i === index ? "bg-gray-700" : "bg-gray-300"
            }`}
            onClick={() => setIndex(i)}
          ></button>
        ))}
      </div>
    </section>
  );
};

export default Slider;
