'use client';

import { QRCodeCanvas } from 'qrcode.react';
import { useEffect, useState } from 'react';

export default function QRModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [url, setUrl] = useState('');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setUrl(window.location.href);
    }
  }, []);

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 bg-black/50 backdrop-blur-sm flex justify-center items-center z-50 transition-opacity"
      onClick={onClose}
    >
      <div 
        className="glass-panel max-w-sm m-4 relative flex flex-col items-center"
        onClick={(e) => e.stopPropagation()} // Prevent click from closing modal
      >
        <button 
          onClick={onClose}
          className="absolute top-4 right-6 text-3xl text-gray-800 hover:text-brand-primary transition-colors"
        >
          &times;
        </button>
        <h3 className="font-dancing text-4xl text-brand-primary mb-2">Scan & Share!</h3>
        <p className="text-gray-700 mb-6">Scan this QR code to view this page on your mobile device.</p>
        
        <div className="bg-white p-4 rounded-xl shadow-inner">
          {url && (
            <QRCodeCanvas 
              value={url} 
              size={200}
              fgColor="#ff4081"
              bgColor="#ffffff"
              level="H"
            />
          )}
        </div>
      </div>
    </div>
  );
}
