"use client";
import Image from "next/image";
import { motion } from "framer-motion";

export default function ClassicWinterSection() {
  return (
    <section className="w-full bg-[#0F0F0F] py-24 px-6 lg:px-16 overflow-hidden">
      <div className="max-w-[1320px] mx-auto grid grid-cols-1 lg:grid-cols-2 items-center gap-12">
        {/* LEFT IMAGE */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="w-full overflow-hidden rounded-xl shadow-lg"
        >
          <Image
            src="https://themewagon.github.io/kaira/images/single-image-2.jpg"
            width={900}
            height={1200}
            alt="winter collection"
            className="w-full h-auto object-cover rounded-xl transition-transform duration-500 hover:scale-105"
          />
        </motion.div>

        {/* RIGHT TEXT */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, ease: "easeOut", delay: 0.1 }}
          className="bg-[#111] p-10 lg:p-16 rounded-xl shadow-2xl"
        >
          <h2 className="text-4xl md:text-5xl font-serif tracking-tight text-white mb-6 uppercase">
            Classic Winter <br /> Collection
          </h2>
          <p className="text-gray-400 leading-relaxed text-base mb-8">
            Dignissim lacus, turpis ut suspendisse vel tellus. Turpis purus,
            gravida orci, fringilla a. Ac sed eu fringilla odio mi. Consequat
            pharetra at magna imperdiet cursus ac faucibus sit libero. Ultricies
            quam nunc, lorem sit lorem urna, pretium aliquam ut.
          </p>
          <button className="bg-white text-black py-3 px-8 rounded-full tracking-wide uppercase hover:opacity-90 transition-all duration-300">
            Shop Collection
          </button>
        </motion.div>
      </div>
    </section>
  );
}
