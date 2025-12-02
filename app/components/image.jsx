"use client";
import React, { useState } from "react";

const ImageSection = () => {
  const [openVideo, setOpenVideo] = useState(false);

  return (
    <>
      <div className="relative w-full overflow-hidden">
        <img
          src="https://themewagon.github.io/kaira/images/video-image.jpg"
          alt="Video Thumbnail"
          className="w-full h-auto object-cover block"
        />
        <img
          src="https://themewagon.github.io/kaira/images/text-pattern.png"
          alt="Pattern Overlay"
          className="absolute top-1/2 left-1/2 w-[280px] h-[280px] -translate-x-1/2 -translate-y-1/2 animate-spin-medium opacity-90"
        />
        <button
          onClick={() => setOpenVideo(true)}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 bg-white w-20 h-20 rounded-full flex items-center justify-center shadow-xl hover:scale-110 transition-transform duration-300"
        >
          <span className="text-3xl text-black">▶</span>
        </button>
      </div>

      {openVideo && (
        <div className="fixed inset-0 bg-black bg-opacity-70 backdrop-blur-sm flex items-center justify-center z-[999] px-4 overflow-auto">
          <div className="relative w-full max-w-4xl aspect-video">
            <button
              onClick={() => setOpenVideo(false)}
              className="absolute -top-10 right-0 text-white text-4xl hover:opacity-80 transition-opacity"
            >
              ✕
            </button>
            <iframe
              src="https://www.youtube.com/embed/ItbKeFcOXuU?autoplay=1"
              title="YouTube video"
              className="w-full h-full rounded-lg shadow-lg"
              allow="autoplay; encrypted-media"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      )}
    </>
  );
};

export default ImageSection;
