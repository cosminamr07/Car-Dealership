import React from "react";

export default function CredibilityUI({ score }) {

 const angle = -90 + score * 180; // scorul variază de la 0 (stânga) la 1 (dreapta)

  const getLabel = () => {
    if (score >= 0.9) return "Client de încredere";
    if (score >= 0.7) return "Client incert";
    return "Client neserios";
  };
 return (
    <div className="flex flex-col items-center mt-12">
      <h2 className="text-xl font-bold mb-4">Scor de credibilitate</h2>

      <div className="relative w-64 h-32">
        <svg viewBox="0 0 200 100" className="w-full h-full">
          <path d="M10,100 A90,90 0 0,1 70,20" stroke="#dc2626" strokeWidth="20" fill="none" />
          <path d="M70,20 A90,90 0 0,1 130,20" stroke="#facc15" strokeWidth="20" fill="none" />
          <path d="M130,20 A90,90 0 0,1 190,100" stroke="#16a34a" strokeWidth="20" fill="none" />

          <text x="28" y="95" className="text-[10px] fill-red-600 font-semibold">Neserios</text>
          <text x="87" y="35" className="text-[10px] fill-yellow-500 font-semibold text-center">Incert</text>
          <text x="110" y="95" className="text-[10px] fill-green-600 font-semibold">De încredere</text>
        </svg>

        {/* ac */}
        <div
          className="absolute bottom-0 left-1/2 w-[2px] h-[70px] bg-black origin-bottom transition-transform duration-700 ease-out"
          style={{ transform: `rotate(${angle}deg)` }}
        />
      </div>

      <p className="mt-4 font-semibold text-gray-700 text-lg">{Math.round(score * 100)} / 100</p>
      <p className="italic text-sm text-gray-600">{getLabel()}</p>
    </div>
  );
}