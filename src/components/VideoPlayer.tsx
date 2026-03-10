'use client';

export default function VideoPlayer() {
  return (
    <div className="w-full relative flex flex-col items-center">
      <div className="relative w-full max-w-lg rounded-2xl overflow-hidden shadow-lg border-[3px] border-white/50 bg-black/5">
        <video
          src="/IMG_5836.MOV"
          autoPlay
          loop
          muted
          playsInline
          controls
          className="w-full h-auto object-contain max-h-[500px]"
        />
      </div>
      <p className="mt-4 font-dancing text-2xl text-brand-primary drop-shadow-[0_1px_2px_rgba(255,255,255,0.8)]">
        A special memory... ✨
      </p>
    </div>
  );
}
