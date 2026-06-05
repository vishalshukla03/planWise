"use client";

import { useEffect } from "react";

interface PopupProps {
  message: string;
  onClose: () => void;
}

export default function Popup({ message, onClose }: PopupProps) {

  useEffect(() => {
    const timer = setTimeout(onClose, 3000); 
    return () => clearTimeout(timer);        
  }, [onClose]);

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl shadow-xl p-6 w-full max-w-sm text-center">

        <p className="text-gray-800 font-medium text-lg mb-5">
          {message}
        </p>

        <button
          onClick={onClose}
          className="bg-black text-white px-6 py-2 rounded-xl font-medium hover:opacity-90 transition"
        >
          OK
        </button>

      </div>
    </div>
  );
}