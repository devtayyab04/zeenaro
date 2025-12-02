"use client";
import React from "react";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

const blogs = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1503023345310-bd7c1de61c7d",
    category: "FASHION",
    date: "JUL 11, 2022",
    title: "HOW TO LOOK OUTSTANDING IN PASTEL",
    description:
      "Dignissim lacus, turpis ut suspendisse vel tellus. Turpis purus, gravida orci, fringilla...",
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e",
    category: "FASHION",
    date: "JUL 11, 2022",
    title: "TOP 10 FASHION TREND FOR SUMMER",
    description:
      "Turpis purus, gravida orci, fringilla dignissim lacus, turpis ut suspendisse vel tellus...",
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1514996937319-344454492b37",
    category: "FASHION",
    date: "JUL 11, 2022",
    title: "CRAZY FASHION WITH UNIQUE MOMENT",
    description:
      "Turpis purus, gravida orci, fringilla dignissim lacus, turpis ut suspendisse vel tellus...",
  },
];

const logos = [
  "https://themewagon.github.io/kaira/images/logo1.png",
  "https://themewagon.github.io/kaira/images/logo2.png",
  "https://themewagon.github.io/kaira/images/logo3.png",
  "https://themewagon.github.io/kaira/images/logo4.png",
  "https://themewagon.github.io/kaira/images/logo5.png",
];

const Blog = () => {
  return (
    <section className="py-20 w-full bg-gradient-to-b from-[#FEFEFE] to-[#F8F8F6]">
      <div className="container mx-auto px-6 lg:px-20">
        {/* Header */}
        <div className="flex justify-between items-center mb-12">
          <h2 className="text-3xl md:text-4xl font-serif uppercase tracking-wider">
            READ BLOG POSTS
          </h2>
          <a
            href="#"
            className="text-sm font-medium underline underline-offset-2 text-gray-700 hover:text-black transition"
          >
            VIEW ALL
          </a>
        </div>

        {/* Blog Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-16">
          {blogs.map((blog, i) => (
            <motion.div
              key={blog.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.2 }}
              className="group bg-white rounded-xl shadow-xl overflow-hidden cursor-pointer transition-transform duration-500 hover:scale-105"
            >
              <div className="overflow-hidden relative">
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-105 group-hover:brightness-110"
                />
              </div>
              <div className="p-5 text-center">
                <p className="text-sm text-gray-400 mb-2 tracking-wide">
                  {blog.category} / {blog.date}
                </p>
                <h3 className="text-2xl md:text-3xl font-serif text-gray-800 mb-2 group-hover:text-black transition">
                  {blog.title}
                </h3>
                <p className="text-gray-500 group-hover:text-gray-800 transition leading-relaxed">
                  {blog.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Logo Slider */}
        <Swiper
          modules={[Autoplay]}
          spaceBetween={50}
          slidesPerView={2}
          loop
          autoplay={{ delay: 0, disableOnInteraction: false }}
          speed={3000}
          breakpoints={{
            640: { slidesPerView: 3 },
            768: { slidesPerView: 4 },
            1024: { slidesPerView: 5 },
          }}
          className="mySwiper py-10"
        >
          {logos.concat(logos).map((logo, i) => (
            <SwiperSlide key={i} className="flex justify-center items-center">
              <img
                src={logo}
                alt={`logo-${i}`}
                className="h-20 md:h-24 object-contain transition-transform duration-300 hover:scale-110"
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default Blog;
