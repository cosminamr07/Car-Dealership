import React, { createContext, useContext, useState } from "react";

export const CompareContext = createContext();

export function CompareProvider({ children }) {
  const [selectedCars, setSelectedCars] = useState([]);

  const toggleCar = (car) => {
    const exists = selectedCars.find(c => c.id === car.id);
    if (exists) {
      setSelectedCars(prev => prev.filter(c => c.id !== car.id));
    } else if (selectedCars.length < 2) {
      setSelectedCars(prev => [...prev, car]);
    }
  };

  const clear = () => setSelectedCars([]);

  return (
    <CompareContext.Provider value={{ selectedCars, toggleCar, clear }}>
      {children}
    </CompareContext.Provider>
  );
}

export function useCompare() {
  return useContext(CompareContext);
}
