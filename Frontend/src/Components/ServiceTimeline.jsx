import React from "react";
import "../Style/ServiceTimeline.css"; // CSS separat
const ServiceTimeline = ({ history }) => {
  return (
    <div className="overflow-x-auto w-full">
      <div className="flex gap-4 min-w-max px-4 py-4 relative items-start">
        {/* Linie albastră */}
        <div className="absolute top-6 left-0 w-full border-t-2 border-blue-500 z-0" />

        {history.map((entry, index) => (
          <div key={index} className="flex flex-col items-center text-center z-10 min-w-[5px]">
            <div className="w-4 h-4 bg-blue-500 rounded-full mb-2" />
            <div className="font-semibold">{entry.date}</div>
            <div className="text-sm text-gray-700 mt-1">{entry.description}</div>
          </div>
        ))}
      </div>
    </div>
  );
};
export default ServiceTimeline;
