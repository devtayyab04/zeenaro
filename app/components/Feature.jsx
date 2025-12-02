"use client";
import { CalendarDays, ShoppingBag, Gift, RefreshCw } from "lucide-react";
import { motion } from "framer-motion";

export default function FeatureSection() {
  const features = [
    {
      icon: <CalendarDays size={42} className="text-[#d4c29c]" />,
      title: "Book An Appointment",
      desc: "At imperdiet dui accumsan sit amet nulla risus est ultricies quis.",
    },
    {
      icon: <ShoppingBag size={42} className="text-[#d4c29c]" />,
      title: "Pick Up In Store",
      desc: "At imperdiet dui accumsan sit amet nulla risus est ultricies quis.",
    },
    {
      icon: <Gift size={42} className="text-[#d4c29c]" />,
      title: "Special Packaging",
      desc: "At imperdiet dui accumsan sit amet nulla risus est ultricies quis.",
    },
    {
      icon: <RefreshCw size={42} className="text-[#d4c29c]" />,
      title: "Free Global Returns",
      desc: "At imperdiet dui accumsan sit amet nulla risus est ultricies quis.",
    },
  ];

  return (
    <section className="bg-[#0F0F0F] w-full py-24 px-4 sm:px-8">
      <div className="max-w-[1200px] mx-auto grid md:grid-cols-4 sm:grid-cols-2 grid-cols-1 gap-16 text-center">
        {features.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.15, ease: "easeOut" }}
            whileHover={{
              y: -6,
              scale: 1.04,
              transition: { duration: 0.25 },
            }}
            className="bg-[#111] rounded-xl p-8 shadow-lg hover:shadow-[#d4c29c]/30 transition-shadow duration-300"
          >
            <div className="flex justify-center mb-6">{item.icon}</div>
            <h3 className="text-white text-2xl font-serif mb-3">
              {item.title}
            </h3>
            <p className="text-gray-300 max-w-[260px] mx-auto leading-relaxed">
              {item.desc}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
