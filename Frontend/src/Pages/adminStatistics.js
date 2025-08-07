import React, { useEffect, useState } from "react";
import axios from '../Utils/AxiosInstance';
import { Doughnut } from "react-chartjs-2";
import { Bar } from "react-chartjs-2";
import { Chart as ChartJS,ArcElement, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from "chart.js";
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

ChartJS.register(ArcElement, Tooltip, Legend);

export default function AdminStatistics() {
  const [offerData, setOfferData] = useState(null);
 const [managerChartData, setManagerChartData] = useState(null);
const [carChartData, setCarChartData] = useState(null);

useEffect(() => {
  axios.get("/Offer/admin/offerStatus").then((res) => {

      console.log("Date brute statusuri:", res.data); 

    const statusMeta = {
      PENDING: { label: "În așteptare", color: "#facc15" },
      ACCEPTED: { label: "Acceptată", color: "#4ade80" },
      REJECTED: { label: "Respinsă", color: "#f87171" },
      TEST_DRIVE: { label: "Test drive", color: "#60a5fa" },
      WITHDRAWN: { label: "Retrasă", color: "#a78bfa" },
    };

    const labels = [];
    const counts = [];
    const colors = [];

    res.data.forEach((item) => {
      const meta = statusMeta[item.status];
      labels.push(meta?.label || item.status);
      counts.push(item.count);
      colors.push(meta?.color || "#d1d5db"); 
    });

    setOfferData({
      labels,
      datasets: [
        {
          label: "Număr oferte",
          data: counts,
          backgroundColor: colors,
          borderWidth: 1,
        },
      ],
    });
  });
}, []);
useEffect(() => {
  axios.get("Offer/admin/mostOffered").then((res) => {
    const labels = res.data.map((car) => car.carName);
    const data = res.data.map((car) => car.offerCount);

    setCarChartData({
      labels,
      datasets: [
        {
          label: "Număr oferte",
          data,
          backgroundColor: "#a78bfa", 
        },
      ],
    });
  });
}, []);


useEffect(() => {
  axios.get("/Offer/admin/topManagers").then((res) => {
    const labels = res.data.map((m) => m.managerName);
    const data = res.data.map((m) => m.acceptedOffers);

    setManagerChartData({
      labels,
      datasets: [
        {
          label: "Oferte acceptate",
          data,
          backgroundColor: "#60a5fa", // albastru
        },
      ],
    });
  });
}, []);
  return (
    <div className="p-8 min-h-screen bg-gray-50">
      <h1 className="text-3xl font-bold mb-8 text-center">Statistici Administrative</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-md">
          <h2 className="text-xl font-semibold mb-4 text-center">Statusul ofertelor</h2>
          {offerData ? (
            <Doughnut data={offerData} />
          ) : (
            <p className="text-center text-gray-500">Se încarcă...</p>
          )}
        </div>

<div className="bg-white p-6 rounded-xl shadow-md">
  <h2 className="text-xl font-semibold mb-4 text-center">Cele mai ofertate mașini</h2>
  {carChartData ? (
    <Bar
      data={carChartData}
      options={{
        responsive: true,
        plugins: {
          legend: { display: false },
          title: { display: false },
        },
        scales: {
          y: {
            beginAtZero: true,
            ticks: { stepSize: 1 },
          },
        },
      }}
    />
  ) : (
    <p className="text-center text-gray-500 italic">Se încarcă...</p>
  )}
</div>


<div className="bg-white p-6 rounded-xl shadow-md">
  <h2 className="text-xl font-semibold mb-4 text-center">
    Top manageri după oferte acceptate
  </h2>
  {managerChartData ? (
    <Bar
      data={managerChartData}
      options={{
        indexAxis: "y", 
        responsive: true,
        plugins: {
          legend: { display: false },
          title: { display: false },
        },
      }}
    />
  ) : (
    <p className="text-center text-gray-500 italic">Se încarcă...</p>
  )}
</div>

      </div>
    </div>
  );
}
