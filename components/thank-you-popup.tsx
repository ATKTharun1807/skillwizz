"use client";

import { useEffect } from "react";
import { CheckCircle, X } from "lucide-react";

interface ThankYouPopupProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  message?: string;
}

export default function ThankYouPopup({
  isOpen,
  onClose,
  title = "Thank You!",
  message = "Your submission has been received successfully. Our team will get back to you shortly.",
}: ThankYouPopupProps) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="thank-you-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md rounded-lg bg-[#00418d] p-6 sm:p-8 text-center text-white shadow-xl border border-white/15"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close popup"
          className="absolute right-3 top-3 rounded-full p-1.5 text-white/80 hover:bg-white/10 hover:text-white transition-colors"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex justify-center mb-4">
          <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center">
            <CheckCircle className="w-10 h-10 text-green-400" />
          </div>
        </div>

        <h2 id="thank-you-title" className="text-2xl font-bold mb-3">
          {title}
        </h2>
        <p className="text-sm sm:text-base text-gray-200 mb-6">{message}</p>

        <button
          type="button"
          onClick={onClose}
          className="px-8 py-2.5 rounded-md bg-[#d62845] hover:bg-[#b91c37] text-white font-medium transition-colors motion-reduce:transition-none"
        >
          Close
        </button>
      </div>
    </div>
  );
}
