import React from 'react';
import { useCompare } from "../Components/CarCompareContext";

export default function CarCard({ car, disabled,compareMode }) {
  const { selectedCars, toggleCar } = useCompare();
  const isSelected = selectedCars.some(c => c.id === car.id);

  return (
    <div className="flex flex-col md:flex-row justify-between bg-white shadow p-3 hover:shadow-lg transition-shadow duration-200 space-y-4 md:space-y-0 md:space-x-6">
    {/* select box   */}
        <div className="relative">
  {compareMode && (
    <div className="absolute top-3 right-3 z-10 bg-white p-1 rounded shadow">
      <input
        type="checkbox"
        checked={isSelected}
        onChange={() => toggleCar(car)}
        className="w-5 h-5 cursor-pointer"
      />
    </div>
  )}
  {/* restul cardului */ }
</div>

      {/* poza */}
      <img
        src={car.images?.[0]?.url ? `http://localhost:8080${car.images[0].url}` : '/placeholder.jpg'}
        alt={`${car.make} ${car.model}`}
        onClick={() => window.location.href = `/Platform/Car/${car.id}`}
        className="w-full md:w-1/3 h-56 object-cover"
      />

      <div className="flex-1 flex flex-col justify-center text-gray-700">
        <h3 className="text-2xl font-semibold text-gray-800 mb-4">
          {car.make} {car.model}
        </h3>

   <ul className="space-y-2 text-sm">
  <li>📅 <strong>An:</strong> {car.year}</li>
  <li>⚙️ <strong>Motorizare:</strong> {car.engine}L cu {car.horsepower ?? '—'} CP</li>
  <li>⛽ <strong>Combustibil:</strong> {car.fuelType  ?? '—'}</li>
  <li>🛣️ <strong>Kilometri:</strong> {car.kilometers?.toLocaleString()}</li>
  <li>⚡ <strong>Transmisie:</strong> {car.transmission ?? '—'}</li>

</ul>
        {car.sketchfabUrl && (
          <p className="text-green-600 font-medium mt-3">
             Această mașină are disponibil model 3D
          </p>
        )}

          <button
          disabled={disabled}
          onClick={() => window.location.href = `/Platform/Car/${car.id}`}
          className="mt-6 self-start bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded text-sm font-medium transition disabled:opacity-50"        >
          Vezi detalii
        </button>
      </div>

      <div className="flex items-center justify-center md:justify-end text-2xl font-bold text-blue-700">
        {Number(car.price).toLocaleString()} €
      </div>
    </div>
  );
}
