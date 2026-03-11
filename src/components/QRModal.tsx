"use client";

import { QRCodeCanvas } from "qrcode.react";
import { useRef } from "react";
import { FaDownload } from "react-icons/fa";
import { toPng } from "html-to-image";

export default function QRModal({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const qrRef = useRef<HTMLDivElement>(null);
  const targetUrl = "https://birthday-wish-by-gugu.vercel.app/";

  const downloadQR = async () => {
    if (qrRef.current) {
      try {
        const dataUrl = await toPng(qrRef.current, {
          quality: 1.0,
          pixelRatio: 3, // High resolution
          skipFonts: false,
        });
        let downloadLink = document.createElement("a");
        downloadLink.href = dataUrl;
        downloadLink.download = "birthday-invitation.png";
        document.body.appendChild(downloadLink);
        downloadLink.click();
        document.body.removeChild(downloadLink);
      } catch (err) {
        console.error("Error generating image:", err);
      }
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black/60 backdrop-blur-md flex justify-center items-center z-50 transition-opacity"
      onClick={onClose}
    >
      <div
        className="glass-panel max-w-md m-4 relative flex flex-col items-center p-6 md:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-6 text-3xl text-gray-800 hover:text-brand-primary transition-colors"
        >
          &times;
        </button>

        <h3 className="font-dancing text-3xl md:text-4xl text-brand-primary mb-2 mt-4 md:mt-0">
          Save your Card!
        </h3>
        <p className="text-gray-700 mb-6 font-sans text-center text-sm md:text-base">
          Download this beautiful card to share with friends!
        </p>

        {/* Downloadable Card UI Container (Matches User Design) */}
        <div
          ref={qrRef}
          className="bg-white rounded-3xl shadow-sm border-[1.5px] border-gray-200 flex flex-col items-center relative overflow-hidden pb-8 w-[280px] md:w-[320px]"
        >
          {/* Top Gradient Bar */}
          <div className="w-full h-8 bg-gradient-to-r from-[#fc4a8b] to-[#f9d423]"></div>

          <h4 className="mt-8 font-sans text-[22px] md:text-2xl font-bold text-slate-800 tracking-wide text-center uppercase">
            Specially &nbsp; for &nbsp; you
          </h4>

          <div className="mt-8 mb-2 p-3 rounded-2xl bg-white shadow-[0_0_15px_rgba(0,0,0,0.05)]">
            <QRCodeCanvas
              value={targetUrl}
              size={200}
              fgColor="#1e1e1e" // Very dark color for maximum contrast (fixes Android scanning)
              bgColor="#ffffff"
              level="M" // Medium error correction for a less dense, easier to scan QR
              className="!w-[180px] !h-[180px] md:!w-[200px] md:!h-[200px]"
            />
          </div>

          <p className="mt-4 font-dancing text-4xl text-[#f43f5e]">Scan Me!</p>
        </div>

        {/* Download Button */}
        <button
          onClick={downloadQR}
          className="mt-8 flex items-center justify-center gap-2 bg-brand-primary hover:bg-[#ff1a66] text-white font-sans font-semibold py-3 px-8 rounded-full shadow-lg transition-transform hover:-translate-y-1 active:scale-95"
        >
          <FaDownload size={18} />
          Download
        </button>
      </div>
    </div>
  );
}
