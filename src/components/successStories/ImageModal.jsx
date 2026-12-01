import React, { useEffect } from "react";
import { createPortal } from "react-dom";
import { FaTimes } from "react-icons/fa";

const ImageModal = ({ selectedImage, onClose }) => {
  useEffect(() => {
    if (!selectedImage) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedImage, onClose]);

  if (!selectedImage) return null;

  const imgSrc =
    typeof selectedImage === "string"
      ? selectedImage
      : selectedImage?.src || selectedImage?.image || selectedImage?.url || "";

  const imgAlt =
    typeof selectedImage === "string"
      ? "Expanded view"
      : selectedImage?.alt || selectedImage?.title || "Expanded view";

  return createPortal(
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6 bg-slate-950/85 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close modal"
        className="fixed top-4 right-4 sm:top-6 sm:right-6 z-10 w-10 h-10 bg-white/15 hover:bg-red-500 text-white rounded-full flex items-center justify-center transition-colors duration-200 cursor-pointer"
      >
        <FaTimes size={18} />
      </button>

      <div
        className="relative max-w-5xl w-full max-h-[90vh] flex flex-col justify-center items-center"
        onClick={(e) => e.stopPropagation()}
      >
        {imgSrc ? (
          <img
            src={imgSrc}
            alt={imgAlt}
            className="max-w-full max-h-[85vh] w-auto h-auto object-contain rounded-xl shadow-2xl border-4 border-white/20"
          />
        ) : (
          <p className="text-sm text-red-300 bg-slate-900 px-4 py-2 rounded-lg">
            Could not resolve image URL from selection.
          </p>
        )}
      </div>
    </div>,
    document.body
  );
};

export default ImageModal;