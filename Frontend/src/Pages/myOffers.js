  import React, { useEffect, useState } from "react";
  import axios from '../Utils/AxiosInstance'; 
  import Navbar from "../Components/Navbar";
  import CredibilityUI from "../Components/CredibilityUI";

  import L from "leaflet";
  import "leaflet/dist/leaflet.css";
  import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
  import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
  import markerIcon from 'leaflet/dist/images/marker-icon.png';
  import markerShadow from 'leaflet/dist/images/marker-shadow.png';
import TestDriveModal from "../Components/TestDriveModal";

  L.Icon.Default.mergeOptions({
    iconRetinaUrl: markerIcon2x,
    iconUrl: markerIcon,
    shadowUrl: markerShadow,
  });

  function LocationPicker({ setLocation }) {
    useMapEvents({
      click(e) {
        setLocation({ lat: e.latlng.lat, lng: e.latlng.lng });
      },
    });
    return null;
  }

  export default function MyOffers() {
    const [offers, setOffers] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [selectedOffer, setSelectedOffer] = useState(null);
    const [credibility, setCredibility] = useState({});
    const [selectedCar, setSelectedCar] = useState(null);
  const userInfo = JSON.parse(localStorage.getItem("userInfo"));
  const userId = userInfo?.userId;
  const [carImageUrl, setCarImageUrl] = useState(null);

    const carId = localStorage.getItem("idCar");
    useEffect(() => {
      axios
        .get(`http://localhost:8080/Offer/userOffers/${userId}`)
        .then((res) => setOffers(res.data))
        .catch((err) => console.error("Eroare la încărcarea ofertelor:", err));
    }, [userId]);



  useEffect(() => {
    if (selectedCar) {
      axios
        .get(`http://localhost:8080/Car/firstImage/${selectedCar.carId}`) 
        .then((res) => {
                  console.log("Imagine primită:", res.data); 
          if (res.data && res.data.length > 0) {
            setCarImageUrl(res.data); 
          } else {
            setCarImageUrl(null);
          }
        })
        .catch(() => setCarImageUrl(null));
    }
  }, [selectedCar]);

    useEffect(() => {
      axios
        .get(`http://localhost:8080/Offer/credibility/${userId}`)
        .then((res) => setCredibility(res.data))
        .catch((err) => console.error("Eroare la credibilitate:", err));
    }, [userId]);

  
    const fetchOffers = () => {
      axios.get(`http://localhost:8080/Offer/userOffers/${userId}`)
        .then((response) => setOffers(response.data))
        .catch((error) => console.error("Eroare la încărcarea ofertelor userului:", error));
      console.log("Offers fetched:", offers);
      };

    const handleWithdrawOffer = (offerId) => {
      
      axios
        .post(`http://localhost:8080/Offer/withdrawOffer/${offerId}`)
        .then(() => {
          alert("Oferta retrasă cu succes!");
          fetchOffers();
        })
        .catch((err) => console.error("Eroare la retragerea ofertei:", err));
    };


    return (
      <>
        <Navbar />
        <div className="pt-24 px-6 min-h-screen bg-gray-100">
          <h1 className="text-2xl font-bold mb-6">Ofertele Mele</h1>

          <div className="overflow-x-auto shadow rounded-lg">
            <table className="min-w-full text-sm text-left bg-white">
            <thead className="bg-gray-800 text-white">
    <tr>
      <th className="p-3">Nume Mașină</th>
      <th className="p-3">Preț Mașină (€)</th>
      <th className="p-3">Suma Oferită (€)</th>
      <th className="p-3">Status</th>
      <th className="p-3">Acțiune</th>
    </tr>
  </thead>
  <tbody>
    {offers.length > 0 ? (
      offers.map((offer) => (
        <tr key={offer.id} className="border-t hover:bg-gray-50">
          <td className="p-3 text-blue-600 underline cursor-pointer" onClick={() => setSelectedCar(offer)}>
            {offer.carName}
          </td>
          <td className="p-3">{offer.carPrice}</td>
          <td className="p-3">{offer.moneyAmount}</td>
          <td className="p-3">{offer.status}</td>
          <td className="p-3 space-x-2">
            {offer.status === "PENDING" && (
              <button onClick={() => handleWithdrawOffer(offer.id)} className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700">
                Retrage
              </button>
            )}
            {offer.status === "ACCEPTED" && (
              <button onClick={() => {   console.log("Offer selectat:", offer);
  setSelectedOffer(offer); setShowModal(true); }} className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700">
                Test Drive
              </button>
            )}
          </td>
        </tr>
      ))
    ) : (
      <tr>
        <td colSpan="5" className="p-4 text-center">Nu ai nicio ofertă trimisă.</td>
      </tr>
    )}
  </tbody>

            </table>
          </div>

      {credibility?.score !== undefined && (
    <CredibilityUI score={credibility.score} />
  )}
  {selectedCar && (
    <div className="fixed inset-0 bg-black bg-opacity-30 backdrop-blur-sm flex justify-center items-center z-50">
      <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-lg">

        <h3 className="text-xl font-bold mb-2">{selectedCar.carName}</h3>
          {carImageUrl ? (
            <img
              src={`http://localhost:8080${carImageUrl}`}
              alt={selectedCar.carName}
              className="w-full h-49 object-cover rounded mb-4"
            />
          ) : (
            <p className="italic text-gray-500 mb-4">Imagine indisponibilă</p>
          )}
        <p><strong>Preț:</strong> {selectedCar.carPrice} €</p>
        <p><strong>Suma oferită:</strong> {selectedCar.moneyAmount} €</p>
        <p><strong>Status ofertă:</strong> {selectedCar.status}</p>
          <button
      onClick={() => setSelectedCar(null)}

    ><div className="flex justify-center mt-6">
    <button
      onClick={() => setSelectedCar(null)}
      className="px-4 py-2 border border-blue-600 text-blue-600 rounded hover:bg-blue-600 hover:text-white transition"
    >
      Închide
    </button>
  </div>

    </button>
      </div>
      
    </div>  
  )}

<TestDriveModal
  show={showModal}
  onClose={() => setShowModal(false)}
  offer={selectedOffer}
  userId={userId}
  onSuccess={() => {
    fetchOffers();
    setSelectedOffer(null);
  }}
/>

        </div>
      </>
    );
  }
