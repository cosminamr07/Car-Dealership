import React, { useEffect, useState } from "react";
import axios from "../Utils/AxiosInstance";
import Navbar from "../Components/Navbar";
import { useNavigate } from "react-router-dom";
import { useNotificationSocket } from "../Hooks/useNotificationSocket";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import CarDetailsModal from "../Components/CarDetailsModal";
export default function ManagerPage() {
  const [cars, setCars] = useState([]);
  const [selectedCar, setSelectedCar] = useState(null);
  const [offers, setOffers] = useState([]);
  const [testDrives, setTestDrives] = useState([]);
  const [loadingScoreId, setLoadingScoreId] = useState(null);
  const [carImages, setCarImages] = useState({});

  const userInfo = JSON.parse(localStorage.getItem("userInfo") || "{}");
  const managerId = userInfo.userId ? Number(userInfo.userId) : null;

const handleMarkCompleted = async (testDriveId, date, time) => {
  const now = new Date();
  const driveDateTime = new Date(`${date}T${time}`);

  if (driveDateTime > now) {
    alert("Nu poți finaliza un test drive care este programat în viitor.");
    return;
  }

  try {
    await axios.post(`http://localhost:8080/TestDrive/${testDriveId}/update-status?status=COMPLETED`);

    setTestDrives(prev =>
      prev.map(td =>
        td.id === testDriveId ? { ...td, status: "COMPLETED" } : td
      )
    );
  } catch (err) {
    console.error("Eroare la marcarea test drive-ului:", err);
  }
};

  // });
  useEffect(() => {
    axios.get(`http://localhost:8080/Car/manager/${managerId}`)
      .then(res => {
        setCars(res.data);
        console.log("Mașini pentru manager:", res.data);

        // Fetch imagine pentru fiecare mașină
        res.data.forEach(car => {
          axios.get(`http://localhost:8080/Car/firstImage/${car.id}`)
            .then(imgRes => {
              setCarImages(prev => ({
                ...prev,
                [car.id]: imgRes.data
              }));
            })
            .catch(() => {
              setCarImages(prev => ({
                ...prev,
                [car.id]: null
              }));
            });
        });
      })
      .catch(err => console.error("Eroare la preluarea mașinilor:", err));
  }, [managerId]);

  const handleSelectCar = (car) => {
    setSelectedCar(car);
    loadDetails(car.id);
  };

  const loadDetails = async (carId) => {
    try {
      const [offersRes, testDriveRes] = await Promise.all([
        axios.get(`http://localhost:8080/Offer/byCar/${carId}`),
        axios.get(`http://localhost:8080/TestDrive/byCar/${carId}`)
      ]);
      setOffers(offersRes.data);
      setTestDrives(testDriveRes.data);
    } catch (err) {
      console.error("Eroare la încărcarea detaliilor:", err);
    }
  };

  const handleLoadScore = async (offerId) => {
    setLoadingScoreId(offerId);
    try {
      const res = await axios.get(`http://localhost:8080/Offer/calculateScore/${offerId}`);
      const score = typeof res.data === 'number' ? res.data : res.data.score;

      setOffers((prev) =>
        prev.map((o) =>
          o.id === offerId ? { ...o, score } : o
        )
      );
    } catch (err) {
      console.error("Eroare la calcul scor:", err);
    } finally {
      setLoadingScoreId(null);
    }
  };

  const handleStatusChange = async (offerId, newStatus) => {
    try {
    axios.post(`http://localhost:8080/Offer/updateStatus/${offerId}?status=${newStatus}`)
      setOffers((prev) =>
        prev.map((offer) =>
          offer.id === offerId ? { ...offer, status: newStatus } : offer
        )
      );
    } catch (err) {
      console.error("Eroare la actualizarea statusului:", err);
    }
  };

  return (
    <>
   {/* <ToastContainer /> */}
      <Navbar />
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Mașinile tale</h1>

      <div className="flex flex-col gap-6">
  {cars.map((car) => (
    <div
      key={car.id}
      onClick={() => handleSelectCar(car)}
      className="bg-white shadow-md rounded-xl p-4 cursor-pointer hover:shadow-lg transition flex flex-col sm:flex-row items-start"
    >
      <img
        src={
          carImages[car.id]
            ? `http://localhost:8080${carImages[car.id]}`
            : "/placeholder_car.png"
        }
        alt="Car"
        className="w-full md:w-1/4 h-56 object-cover rounded sm:mb-0 sm:mr-6"
      />
        <div className="mt-2 sm:mt-0">
        <h3 className="text-xl font-bold mt-2 mb-1">
          {car.make} {car.model}
        </h3>
        <p className="text-base"><strong>Preț:</strong> {car.price} €</p>
        <p className="text-base"><strong>An fabricație:</strong> {car.year}</p>
        <p className="text-base"><strong>Motorizare:</strong> {car.engine}L cu {car.horsepower ?? '—'} CP</p>
        <p className="text-base"><strong>Combustibil:</strong> {car.fuelType ?? '—'}</p>
        <p className="text-base"><strong>Kilometri:</strong> {car.kilometers?.toLocaleString()}</p>
      </div>
    </div>
  ))}
</div>

{selectedCar && (
  <CarDetailsModal
    car={selectedCar}
    offers={offers}
    testDrives={testDrives}
    onClose={() => setSelectedCar(null)}
    onStatusChange={handleStatusChange}
    onLoadScore={handleLoadScore}
    loadingScoreId={loadingScoreId}
    onMarkCompleted={handleMarkCompleted}
  />
)}

    </div>
    </>

  );
  
}
