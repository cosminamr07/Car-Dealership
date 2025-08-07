import React, { useState } from 'react';

export default function CarImageCarousel({ images }) {
  const [selectedImage, setSelectedImage] = useState(0);

  if (!images || images.length === 0) return null;

  return (
    <div className="mb-8">
      <div className="relative w-[full] h-[600px]  rounded-lg overflow-hidden shadow flex items-center justify-center">
        {images.map((img, idx) => (
          <img
            key={idx}
            src={`http://localhost:8080${img.url}`}
            alt={`img-${idx}`}
            className={`absolute w-auto max-w-full h-full object-contain transition-opacity duration-500 ease-in-out ${
              selectedImage === idx ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ))}

        {/* Butoane navigare */}
        {selectedImage > 0 && (
          <button
            onClick={() => setSelectedImage((prev) => prev - 1)}
            className="absolute left-2 top-1/2 -translate-y-1/2 bg-white p-2 rounded-full shadow hover:bg-gray-100 z-10"
          >
            ◀
          </button>
        )}
        {selectedImage < images.length - 1 && (
          <button
            onClick={() => setSelectedImage((prev) => prev + 1)}
            className="absolute right-2 top-1/2 -translate-y-1/2 bg-white p-2 rounded-full shadow hover:bg-gray-100 z-10"
          >
            ▶
          </button>
        )}
      </div>

      {/* Thumbnails */}
      <div className="flex justify-center mt-4 gap-2 overflow-x-auto">
        {images.map((img, idx) => (
          <img
            key={idx}
            src={`http://localhost:8080${img.url}`}
            alt={`thumb-${idx}`}
            onClick={() => setSelectedImage(idx)}
            className={`w-24 h-20 object-cover rounded border-2 cursor-pointer ${
              selectedImage === idx ? 'border-blue-500' : 'border-transparent'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
