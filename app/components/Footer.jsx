"use client";

import React, { useEffect, useRef } from "react";

const socialIcons = [
  "facebook.svg",
  "twitter.svg",
  "youtube.svg",
  "pinterest.svg",
  "instagram.svg",
];

const Footer = () => {
  const footerRef = useRef(null);

  useEffect(() => {
    const el = footerRef.current;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("visible");
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
  }, []);

  return (
    <footer
      ref={footerRef}
      className="fadeUp w-full bg-gradient-to-t from-[#F8F8F6] to-[#FEFEFE] pt-24 pb-12 md:px-20 transform translate-y-5 opacity-0 transition-all duration-1000"
    >
      <div className="max-w-[1320px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-16">
        {/* BRAND */}
        <div>
          <h1 className="text-4xl md:text-5xl font-serif mb-6 text-gray-900">
            KAIRA
          </h1>
          <p className="text-gray-600 leading-relaxed mb-6">
            Gravida massa volutpat aenean odio. Amet, turpis erat nullam
            fringilla elementum diam in. Nisi, purus vitae, ultrices nunc. Sit
            ac sit suscipit hendrerit.
          </p>
          <div className="flex items-center space-x-5">
            {socialIcons.map((icon) => (
              <img
                key={icon}
                src={`https://themewagon.github.io/kaira/images/${icon}`}
                alt={icon.replace(".svg", "")}
                className="h-6 cursor-pointer transition-transform duration-300 hover:scale-125"
              />
            ))}
          </div>
        </div>

        {/* QUICK LINKS */}
        <div>
          <h3 className="text-xl md:text-2xl font-serif mb-6 text-gray-900">
            QUICK LINKS
          </h3>
          <ul className="space-y-2 text-gray-700">
            {["HOME", "ABOUT", "SERVICES", "SINGLE ITEM", "CONTACT"].map(
              (link) => (
                <li
                  key={link}
                  className="cursor-pointer hover:text-black transition-colors"
                >
                  {link}
                </li>
              )
            )}
          </ul>
        </div>

        {/* HELP & INFO */}
        <div>
          <h3 className="text-xl md:text-2xl font-serif mb-6 text-gray-900">
            HELP & INFO
          </h3>
          <ul className="space-y-2 text-gray-700">
            {[
              "TRACK YOUR ORDER",
              "RETURNS + EXCHANGES",
              "SHIPPING + DELIVERY",
              "CONTACT US",
              "FIND US EASY",
              "FAQS",
            ].map((item) => (
              <li
                key={item}
                className="cursor-pointer hover:text-black transition-colors"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* CONTACT */}
        <div>
          <h3 className="text-xl md:text-2xl font-serif mb-6 text-gray-900">
            CONTACT US
          </h3>
          <p className="text-gray-600 mb-3">
            Do you have any questions or suggestions?
          </p>
          <p className="font-semibold mb-6 text-gray-800">
            contact@yourcompany.com
          </p>
          <p className="text-gray-600 mb-2">
            Do you need support? Give us a call.
          </p>
          <p className="font-semibold text-gray-800">+43 720 11 52 78</p>
        </div>
      </div>

      {/* BOTTOM SECTION */}
      <div className="mt-20 border-t border-gray-200 pt-12">
        <div className="max-w-[1320px] mx-auto text-center space-y-6">
          <p className="text-gray-600">
            We ship with:
            <img
              src="https://themewagon.github.io/kaira/images/dhl-logo-gray.png"
              className="h-6 inline ml-3 opacity-80"
              alt="DHL"
            />
          </p>

          <p className="text-gray-600">
            Payment Options:
            <img
              src="https://themewagon.github.io/kaira/images/payment-systems.png"
              className="h-6 inline ml-3 opacity-80"
              alt="Payment Options"
            />
          </p>

          <p className="text-gray-500 text-sm">
            © 2022 Kaira. All rights reserved. Design by TemplatesJungle —
            Distributed by ThemeWagon
          </p>
        </div>
      </div>

      <style jsx>{`
        .fadeUp.visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}</style>
    </footer>
  );
};

export default Footer;
