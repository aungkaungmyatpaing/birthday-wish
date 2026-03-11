"use client";

import { useState, useCallback } from "react";
import confetti from "canvas-confetti";
import GiftBox from "@/components/GiftBox";
import Carousel from "@/components/Carousel";
import QRModal from "@/components/QRModal";
import VideoPlayer from "@/components/VideoPlayer";

export default function Home() {
  const [isOpen, setIsOpen] = useState(false);
  const [showQR, setShowQR] = useState(false);

  const handleOpen = useCallback(() => {
    // Fire Confetti
    const duration = 3 * 1000;
    const end = Date.now() + duration;

    (function frame() {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ["#ff4081", "#ffd700", "#a1c4fd"],
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ["#ff4081", "#ffd700", "#a1c4fd"],
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    })();

    // Transition state
    setIsOpen(true);
  }, []);

  return (
    <main className="relative min-h-screen flex flex-col justify-center items-center overflow-hidden">
      {/* Splash Screen */}
      <div
        className={`fixed inset-0 flex justify-center items-center z-50 backdrop-blur-md transition-all duration-1000 ${isOpen ? "opacity-0 pointer-events-none" : "opacity-100"}`}
      >
        <div className="-mt-[10vh]">
          {" "}
          {/* Slight offset for perfect visual balance */}
          <GiftBox onClick={handleOpen} />
        </div>
      </div>

      {/* Main Content */}
      <div
        className={`w-full max-w-4xl px-4 py-8 flex flex-col items-center transition-all duration-1000 delay-500 ${isOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
      >
        {/* Floating Particles */}
        <div className="particles absolute inset-0 pointer-events-none -z-10">
          <div className="particle"></div>
          <div className="particle"></div>
          <div className="particle"></div>
          <div className="particle"></div>
          <div className="particle"></div>
          <div className="particle"></div>
        </div>

        <header className="text-center mb-8 mt-4">
          <h1 className="font-dancing text-6xl md:text-7xl text-white glow-text mb-2">
            Happy Birthday!
          </h1>
          <p className="text-white text-lg md:text-xl font-light drop-shadow-md">
            Wishing you the most amazing day ever 💖
          </p>
        </header>

        <div className="w-full flex gap-8 flex-col items-center">
          <div className="glass-panel w-full">
            <Carousel />
          </div>

          <div className="glass-panel animate-slide-up animation-delay-500 w-full">
            <h3 className="font-dancing text-4xl md:text-5xl text-brand-primary mb-4">
              To My Dearest Ma Gyi,
            </h3>
            <p className="text-lg leading-relaxed text-gray-800 mb-4 font-sans">
              Happy Birthday, Ma Gyi! You’re becoming even more charming and
              beautiful every single day. Hope your day is as bright as your
              smile. 🩷🩷
            </p>
            <p className="font-dancing text-3xl text-brand-primary text-right mt-6">
              - With Best Wishes
            </p>
          </div>

          <div className="glass-panel animate-slide-up animation-delay-700 w-full my-4">
            <VideoPlayer isPlaying={isOpen} />
          </div>

          <button
            onClick={() => setShowQR(true)}
            className="bg-gradient-to-r from-brand-primary to-[#ff6b6b] text-white font-semibold py-4 px-8 rounded-full text-xl shadow-[0_4px_15px_rgba(255,64,129,0.4)] hover:shadow-[0_6px_20px_rgba(255,64,129,0.6)] hover:-translate-y-1 transition-all duration-300 mt-4 mb-8"
          >
            Generate QR to Share 🎁
          </button>
        </div>
      </div>

      <QRModal isOpen={showQR} onClose={() => setShowQR(false)} />
    </main>
  );
}
