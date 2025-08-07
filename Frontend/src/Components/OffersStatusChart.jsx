import React, { useEffect, useState } from "react";
import axios from "../Utils/AxiosInstance";
import { Doughnut } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

export default function OffersStatusChart() {
  const [chartData, setChartData] = useState(null);

  useEffect(() => {
    axios.get("http://localhost:8080/Offer/admin/offers/status").then((res) => {
      const labels = res.data.map((item) => item.status);
      const counts = res.data.map((item) => item.count);

      setChartData({
        labels,
        datasets: [
          {
            label: "Număr oferte",
            data: counts,
            backgroundColor: [
              "#facc15", // PENDING – galben
              "#4ade80", // ACCEPTED – verde
              "#f87171", // REJECTED – roșu
              "#60a5fa", // TEST_DRIVE – albastru
              "#a78bfa", // WITHDRAWN – mov
            ],
            borderWidth: 1,
          },
        ],
      });
    });
  }, []);

  if (!chartData) return <p>Se încarcă datele...</p>;

  return (
    <div className="bg-white p-4 rounded shadow max-w-md w-full mx-auto">
      <h2 className="text-xl font-bold mb-4 text-center">Statusul ofertelor</h2>
      <Doughnut data={chartData} />
    </div>
  );
}
