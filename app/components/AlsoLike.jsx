"use client";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { motion } from "framer-motion";
import "swiper/css";
import "swiper/css/navigation";

const AlsoLike = () => {
  const items = [
    {
      img: "https://themewagon.github.io/kaira/images/product-item-4.jpg",
      title: "DARK FLORISH ONE PIECE",
      price: "$45.00",
    },
    {
      img: "https://themewagon.github.io/kaira/images/product-item-3.jpg",
      title: "BAGGY SHIRT",
      price: "$32.00",
    },
    {
      img: "https://themewagon.github.io/kaira/images/product-item-5.jpg",
      title: "Stylish Chair",
      price: "$32.00",
    },
    {
      img: "https://themewagon.github.io/kaira/images/product-item-6.jpg",
      title: "Stylish Chair",
      price: "$32.00",
    },
    {
      img: "https://themewagon.github.io/kaira/images/product-item-9.jpg",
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
    <motion.section
      className="py-20 px-6 lg:px-16 w-full bg-gray-100"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <div className="max-w-[1320px] mx-auto flex justify-between mb-12">
        <h2 className="text-3xl font-serif uppercase">You May Also Like</h2>
        <a
          href="#"
          className="text-sm tracking-widest border-b pb-1 hover:opacity-70"
        >
          VIEW ALL PRODUCTS
        </a>
      </div>

      <div className="max-w-[1320px] mx-auto">
        <Swiper
          slidesPerView={3}
          spaceBetween={30}
          navigation
          modules={[Navigation]}
          className="mySwiper relative"
        >
          {items.map((item, i) => (
            <SwiperSlide key={i}>
              <div className="relative group cursor-pointer bg-white rounded-xl shadow-lg overflow-hidden">
                {/* HEART BUTTON */}
                <button className="absolute right-4 top-4 z-10 bg-white p-2 rounded shadow opacity-0 -translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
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
                  <button className="absolute bottom-4 left-1/2 -translate-x-1/2 opacity-0 translate-y-6 group-hover:translate-y-0 group-hover:opacity-100 bg-black text-white px-6 py-2 rounded-full transition-all duration-300 cursor-pointer">
                    Add to Cart
                  </button>
                </div>

                {/* CARD CONTENT */}
                <div className="p-4 text-center">
                  <h3 className="text-lg font-marcellus text-gray-800 transition-colors duration-300 group-hover:text-black">
                    {item.title}
                  </h3>
                  <p className="text-gray-500 mt-2 transition-colors duration-300 group-hover:text-black">
                    {item.price}
                  </p>
                </div>
              </div>
            </SwiperSlide>
          ))}

          <style jsx>{`
            :global(.swiper-button-next),
            :global(.swiper-button-prev) {
              color: #000;
              top: 50%;
              transform: translateY(-50%);
              width: 40px;
              height: 40px;
              border-radius: 50%;
              background-color: rgba(255, 255, 255, 0.8);
              box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2);
              display: flex;
              align-items: center;
              justify-content: center;
              transition: all 0.3s ease;
            }
            :global(.swiper-button-next:hover),
            :global(.swiper-button-prev:hover) {
              transform: translateY(-50%) scale(1.15);
              background-color: rgba(255, 255, 255, 1);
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
    </motion.section>
  );
};

export default AlsoLike;
