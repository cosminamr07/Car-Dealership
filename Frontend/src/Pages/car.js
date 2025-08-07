import { useNavigate, useParams, useLocation } from 'react-router-dom';
import React, { useState, useEffect } from 'react';
import { TextField, Button } from '@mui/material';
import Navbar from "../Components/Navbar";
import CarImageCarousel from "../Components/CarImageCarousel";
import ServiceTimeline from "../Components/ServiceTimeline";
import html2pdf from 'html2pdf.js';
import { useRef } from 'react';
import Swal from 'sweetalert2';

import axios from '../Utils/AxiosInstance'; 
export default function CarPage() {
  const [car, setCar] = useState({});
  const [recommendedCars, setRecommendedCars] = useState([]);
  const [showOfferField, setShowOfferField] = useState(false);
  const [offerAmount, setOfferAmount] = useState('');
  const [hasOffered, setHasOffered] = useState(false);
  const location = useLocation();
const userInfo = JSON.parse(localStorage.getItem("userInfo"));
const userId = location.state?.userId || userInfo?.userId;  const navigate = useNavigate();
  const { idCar } = useParams();
const [serviceHistory, setServiceHistory] = useState([]);
const pdfRef = useRef();
const pdfExportRef = useRef(); 

  const sketchfabId = car.sketchfabUrl?.split('-').pop();

  const carId = idCar;
  useEffect(() => {
  const offeredKey = `offered-${userId}-${carId}`;
  const alreadyOffered = localStorage.getItem(offeredKey) === 'true';
  setHasOffered(alreadyOffered);
}, [userId, carId]);

const handleDownloadPDF = () => {
  if (!pdfExportRef.current) {
    console.error("PDF content not ready!");
    return;
  }

  const element = pdfExportRef.current;

  const opt = {
    margin: 0.5,
    filename: 'istoric_service.pdf',
    image: { type: 'jpeg', quality: 0.98 },
    html2canvas: { scale: 2 },
    jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' }
  };

  html2pdf().set(opt).from(element).save();
};


useEffect(() => {
  axios.get(`http://localhost:8080/Car/GetCarById/${carId}`)
    .then((response) => setCar(response.data))
    .catch((error) => console.error("Eroare la încărcarea detaliilor mașinii:", error));

  axios.get(`http://localhost:8080/Car/${carId}/history`)
    .then((res) => setServiceHistory(res.data))
    .catch((err) => console.error("Eroare la preluarea istoricului service:", err));

  axios.get(`http://localhost:8080/Offer/userOffers/${userId}`)
    .then((res) => {
      const offered = res.data.some((offer) => offer.idCar === parseInt(carId));
      setHasOffered(offered);
    })
    .catch((err) => console.error("Eroare la verificarea ofertelor existente:", err));
}, [carId, userId]);

const handleOfferClick = async () => {
  const { value: inputAmount } = await Swal.fire({
    title: 'Trimite o ofertă',
    input: 'number',
    inputLabel: 'Suma oferită (EUR)',
    inputPlaceholder: 'Ex: 15000',
    confirmButtonText: 'Trimite',
    cancelButtonText: 'Anulează',
    showCancelButton: true,
    inputAttributes: {
      min: 1,
      step: 1
    },
    customClass: {
      popup: 'swal-wide'
    }
  });

  if (inputAmount) {
    handleOfferSubmit(inputAmount);
  }
};

  const handleOfferSubmit = async (manualAmount) => {
  const offerAmountFinal = manualAmount || offerAmount;

  if (!offerAmountFinal || isNaN(offerAmountFinal) || parseInt(offerAmountFinal) <= 0) {
    alert("Introdu o sumă validă pentru ofertă!");
    return;
  }

  const offerData = {
    idCar: carId,
    idUser: userId,
    moneyAmount: parseInt(offerAmountFinal),
    status: "PENDING"
  };

  try {
    await axios.post("http://localhost:8080/Offer/submitOffer", offerData);
    alert(`Oferta a fost trimisă cu succes pentru ${car.make} ${car.model}!`);
    setOfferAmount('');
    localStorage.setItem(`offered-${userId}-${carId}`, 'true');
    setHasOffered(true);
  } catch (error) {
    console.error("Eroare la trimiterea ofertei:", error);
    alert("A apărut o problemă la conectarea cu serverul!");
  }
};

return (
  <>
    <Navbar />
    <div className="pt-24 px-6 min-h-screen bg-gray-100 text-gray-800">
      <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-lg p-6">
        <h1 className="text-2xl font-bold mb-4">{car.make} {car.model}</h1>

        {/* imagini*/}
{car.images && <CarImageCarousel images={car.images} />}

        {/* 3D */}
{car.sketchfabUrl && (
  <div className="w-full h-[500px] relative mb-6">
    <iframe
      title="3D View"
      src={`https://sketchfab.com/models/${car.sketchfabUrl.split('-').pop()}/embed?autostart=1&ui_infos=0&ui_stop=0`}
      allow="autoplay; fullscreen; xr-spatial-tracking"
      allowFullScreen
      className="absolute inset-0 w-full h-full rounded"
      frameBorder="0"
    ></iframe>
  </div>
)}

        {/* detalii*/}
<div className="mt-6 bg-gray-50 p-4 rounded-lg shadow-inner w-full max-w-4xl mx-auto overflow-hidden">
  <table className="w-full text-gray-700 table-auto">
    <tbody>
    <tr className="border-b">
  <th className="py-2 pr-4 text-left font-medium">Marcă</th>
  <td>{car.make}</td>
</tr>
<tr className="border-b">
  <th className="py-2 pr-4 text-left font-medium">Model</th>
  <td>{car.model}</td>
</tr>
<tr className="border-b">
  <th className="py-2 pr-4 text-left font-medium">An</th>
  <td>{car.year}</td>
</tr>
<tr className="border-b">
  <th className="py-2 pr-4 text-left font-medium">Motorizare</th>
  <td>{car.engine} L ({car.horsepower} CP)</td>
</tr>
<tr className="border-b">
  <th className="py-2 pr-4 text-left font-medium">Transmisie</th>
  <td>{car.transmission || '—'}</td>
</tr>
<tr className="border-b">
  <th className="py-2 pr-4 text-left font-medium">Combustibil</th>
  <td>{car.fuelType || '—'}</td>
</tr>
<tr className="border-b">
  <th className="py-2 pr-4 text-left font-medium">Culoare</th>
  <td>{car.color}</td>
</tr>
<tr className="border-b">
  <th className="py-2 pr-4 text-left font-medium">Kilometri</th>
  <td>{car.kilometers?.toLocaleString()} km</td>
</tr>
<tr className="border-b">
  <th className="py-2 pr-4 text-left font-medium">Caroserie</th>
  <td>{car.bodyType || '—'}</td>
</tr>
<tr className="border-b">
  <th className="py-2 pr-4 text-left font-medium">Preț</th>
  <td>{Number(car.price).toLocaleString()} €</td>
</tr>

    </tbody>
  </table>
  {serviceHistory.length > 0 && (
  <div className="mt-8 bg-white shadow-md rounded p-6" >
    <h3 className="text-lg font-semibold mb-6">📋 Istoric Service</h3>

    <ServiceTimeline
      history={[...serviceHistory].sort(
        (a, b) => new Date(a.date) - new Date(b.date)
      )}
    />

    <button
      onClick={handleDownloadPDF}
      className="mt-6 px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700"
    >
      Descarcă PDF
    </button>
  </div>
)}
{car && (
  <div style={{ display: 'none' }}>
    <div ref={pdfExportRef} style={{ padding: '30px', fontFamily: 'Arial, sans-serif' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2 style={{ fontWeight: 'bold', fontSize: '20px' }}>Istoric Service</h2>
        <span style={{ fontStyle: 'italic', fontSize: '14px' }}>Dealership Auto</span>
      </div>

      {/* Detalii mașină */}
      <div style={{ marginTop: '20px', fontSize: '14px' }}>
        <p><strong>Marcă:</strong> {car.make}</p>
        <p><strong>Model:</strong> {car.model}</p>
        <p><strong>An fabricație:</strong> {car.year}</p>
        <p><strong>Motorizare:</strong> {car.engine}</p>
        <p><strong>Cai putere:</strong> {car.horsepower} CP</p>
      </div>

      {/* Istoric Service */}
      <div style={{ marginTop: '30px' }}>
        <h4 style={{ fontSize: '16px', fontWeight: 'bold' }}>Operațiuni efectuate:</h4>
        <ul style={{ marginTop: '10px', paddingLeft: '20px', fontSize: '13px' }}>
          {[...serviceHistory]
            .sort((a, b) => new Date(a.date) - new Date(b.date))
            .map((entry, index) => (
              <li key={index} style={{ marginBottom: '8px' }}>
                <strong>{new Date(entry.date).toLocaleDateString()}:</strong> {entry.description}
              </li>
            ))}
        </ul>
      </div>
    </div>
  </div>
)}



</div>

{/* oferta */}
{!hasOffered ? (
  <button
    onClick={handleOfferClick}
    className="mt-6 w-full sm:w-auto px-6 py-3 text-lg font-semibold bg-blue-600 text-white rounded-xl shadow-md hover:bg-blue-700 hover:shadow-lg transition duration-200"
  >
    Trimite ofertă
  </button>
) : (
  <p className="mt-6 text-red-600 font-semibold">
    Ai trimis deja o ofertă pentru această mașină.
  </p>
)}


      </div>
    </div>
  </>
);
}