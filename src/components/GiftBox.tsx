'use client';

export default function GiftBox({ onClick }: { onClick: () => void }) {
  return (
    <div 
      className="cursor-pointer flex flex-col items-center transition-transform hover:scale-105"
      onClick={onClick}
    >
      <div className="relative w-[150px] h-[120px] bg-brand-primary rounded shadow-lg animate-wobble">
        <div className="absolute -top-5 -left-2.5 w-[170px] h-[30px] bg-[#ff1a66] rounded shadow-md z-10"></div>
        <div className="absolute -top-5 left-[65px] w-[20px] h-[140px] bg-brand-accent z-20"></div>
        <div className="absolute top-[45px] left-0 w-[150px] h-[20px] bg-brand-accent z-0"></div>
        
        {/* Bow */}
        <div className="absolute -top-10 left-[45px] w-[60px] h-[30px] bg-transparent z-30">
          <div className="absolute w-[30px] h-[30px] border-[5px] border-brand-accent rounded-[50%_50%_0_50%] top-0 -left-1 rotate-45"></div>
          <div className="absolute w-[30px] h-[30px] border-[5px] border-brand-accent rounded-[50%_50%_50%_0] top-0 left-[25px] -rotate-45"></div>
        </div>
      </div>
      <h2 className="font-padauk text-white text-3xl tracking-widest mt-8 uppercase font-semibold animate-pulse-custom">
        Tap to Open
      </h2>
    </div>
  );
}
