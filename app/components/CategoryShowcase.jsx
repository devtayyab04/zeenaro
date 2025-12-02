"use client";
import Image from "next/image";
import { motion } from "framer-motion";

export default function CategoryShowcase() {
  const categories = [
    {
      img: "https://themewagon.github.io/kaira/images/cat-item1.jpg",
      label: "SHOP FOR MEN",
    },
    {
      img: "https://themewagon.github.io/kaira/images/cat-item2.jpg",
      label: "SHOP FOR WOMEN",
    },
    {
      img: "https://themewagon.github.io/kaira/images/cat-item3.jpg",
      label: "SHOP ACCESSORIES",
    },
  ];

  return (
    <section className="bg-[#0F0F0F] w-full py-24 px-4 sm:px-10 lg:px-20">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="max-w-[1200px] mx-auto"
      >
        <div className="grid md:grid-cols-3 gap-12">
          {categories.map((item, i) => (
            <div key={i} className="relative text-center cursor-pointer group">
              <motion.div
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden rounded-xl relative"
              >
                <Image
                  src={item.img}
                  alt={item.label}
                  width={500}
                  height={600}
                  className="w-full h-[380px] sm:h-[420px] md:h-[450px] object-cover"
                />
                {/* Gradient overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </motion.div>
              <h3 className="text-xl font-serif tracking-wide mt-4 text-white">
                {item.label}
              </h3>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
