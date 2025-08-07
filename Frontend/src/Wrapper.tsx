// src/Wrappers/CompareWrapper.tsx
import React from "react";
// Update the import path below if the file is named differently or located elsewhere
import { CompareProvider } from "./Components/CarCompareContext";

export const CompareWrapper = ({ children }: { children: React.ReactNode }) => {
  return <CompareProvider>{children}</CompareProvider>;
};
