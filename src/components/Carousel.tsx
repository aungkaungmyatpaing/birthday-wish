'use client';

import { useState, useEffect } from 'react';
import { IoIosArrowBack, IoIosArrowForward } from 'react-icons/io';
import { FaHeart, FaStar } from 'react-icons/fa';
import { GiPartyPopper } from 'react-icons/gi';

const IMAGES = [
  "/photo1.jpeg",
  "/photo2.jpeg",
  "/photo3.jpeg"
];

export default function Carousel() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % IMAGES.length);
    }, 5000); // 5 seconds per slide
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % IMAGES.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + IMAGES.length) % IMAGES.length);

  return (
    <div className="relative p-4 w-full">
      <div className="relative w-full h-[250px] sm:h-[400px] flex rounded-2xl overflow-hidden bg-black/5 shadow-inner">
        
        {/* Animated Background Icons to fill empty spaces */}
        <div className="absolute inset-0 pointer-events-none z-0">
          <FaHeart className="absolute top-8 left-[10%] text-[#ff4081]/40 animate-bounce" size={40} />
          <FaStar className="absolute bottom-6 right-[15%] text-[#ffd700]/50 animate-pulse-custom" size={35} />
          <FaHeart className="absolute top-1/2 right-[5%] text-[#ff4081]/30 animate-pulse" size={25} />
          <GiPartyPopper className="absolute bottom-1/4 left-[5%] text-purple-400/50 animate-wobble" size={50} />
          <FaStar className="absolute top-6 right-[30%] text-[#ffd700]/30 animate-pulse" size={20} />
          <FaHeart className="absolute bottom-10 left-[25%] text-[#ff4081]/40 animate-bounce" style={{ animationDelay: '0.5s' }} size={30} />
        </div>

        {IMAGES.map((src, index) => (
          <img
            key={index}
            src={src}
            alt={`Memory ${index + 1}`}
            className={`absolute top-0 left-0 w-full h-full object-contain backdrop-blur-sm transition-opacity duration-500 ease-in-out z-10 ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ))}
      </div>

      {/* Navigation Buttons */}
      <button 
        onClick={prevSlide}
        className="absolute top-1/2 left-6 transform -translate-y-1/2 bg-white/50 hover:bg-white/80 backdrop-blur-sm text-gray-800 p-2 rounded-full transition-colors z-20 shadow-md"
      >
        <IoIosArrowBack size={24} />
      </button>
      <button 
        onClick={nextSlide}
        className="absolute top-1/2 right-6 transform -translate-y-1/2 bg-white/50 hover:bg-white/80 backdrop-blur-sm text-gray-800 p-2 rounded-full transition-colors z-20 shadow-md"
      >
        <IoIosArrowForward size={24} />
      </button>

      {/* Indicators */}
      <div className="flex justify-center gap-2 mt-4">
        {IMAGES.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentSlide ? 'bg-brand-primary scale-125' : 'bg-white/50'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
