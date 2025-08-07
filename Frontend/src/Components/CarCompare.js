import React, { useContext, useEffect, useState } from "react";
import { CompareContext } from "../Components/CarCompareContext";
import { useNavigate } from "react-router-dom";

export default function CarCompare() {
  const { selectedCars, clear } = useContext(CompareContext);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1000); // simulare delay 1s
    return () => clearTimeout(timer);
  }, []);

  if (selectedCars.length !== 2) {
    return (
      <div className="p-6 text-center text-red-600 font-semibold">
        Selectează exact două mașini pentru a le compara.
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-blue-500 border-solid"></div>
      </div>
    );
  }

  const [car1, car2] = selectedCars;

  const compare = (a, b, higherIsBetter = true) => {
    if (a === b) return "";
    const better = higherIsBetter ? a > b : a < b;
    return better ? "bg-green-100 font-bold" : "bg-red-100";
  };

  const renderRow = (label, val1, val2, isNumeric = true, higherIsBetter = true, suffix = "") => (
    <tr key={label} className="border-b">
      <td className="p-3 text-left font-medium">{label}</td>
      <td className={`p-3 ${isNumeric ? compare(val1, val2, higherIsBetter) : ""}`}>
        {val1 !== undefined ? val1 + suffix : "—"}
      </td>
      <td className={`p-3 ${isNumeric ? compare(val2, val1, higherIsBetter) : ""}`}>
        {val2 !== undefined ? val2 + suffix : "—"}
      </td>
    </tr>
  );

  return (
    <div className="p-6 rounded-xl bg-white shadow-lg max-w-4xl mx-auto mt-8">
      <h2 className="text-3xl font-bold text-center mb-8 text-blue-800">Compară mașinile</h2>

      <table className="w-full table-fixed border border-gray-300 rounded-lg overflow-hidden">
        <thead className="bg-gray-100 text-gray-700 text-sm uppercase">
          <tr>
            <th className="p-3 text-left">Specificație</th>
            <th className="p-3">{car1.make} {car1.model}</th>
            <th className="p-3">{car2.make} {car2.model}</th>
          </tr>
        </thead>
        <tbody className="text-sm text-gray-800 text-center">
          {renderRow("An fabricație", car1.year, car2.year)}
          {renderRow("Kilometri", car1.kilometers, car2.kilometers, true, false, " km")}
          {renderRow("Motorizare", car1.engine, car2.engine, true, true, " L")}
          {renderRow("Cai putere", car1.horsepower, car2.horsepower, true, true, " CP")}
          {renderRow("Caroserie", car1.bodyType, car2.bodyType, false)}
          {renderRow("Transmisie", car1.transmission, car2.transmission, false)}
          {renderRow("Preț", car1.price, car2.price, true, false, " €")}
        </tbody>
      </table>

      <div className="text-center mt-8">
        <button
          onClick={() => navigate("/Platform")}
          className="px-5 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
        >
          Golește comparația
        </button>
      </div>
    </div>
  );
}
