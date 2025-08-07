
import React, { useEffect, useState } from "react";
import axios from "../Utils/AxiosInstance";
import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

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

const slotToHour = (i) => ["09:00 – 10:30", "11:00 – 12:30", "14:00 – 15:30", "16:00 – 17:30"][i];

export default function TestDriveModal({ show, onClose, offer, userId, onSuccess }) {
  const [testDriveDate, setTestDriveDate] = useState("");
  const [availableSlots, setAvailableSlots] = useState([]);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [location, setLocation] = useState(null);
  const [licenseResult, setLicenseResult] = useState(null);
const [isValidating, setIsValidating] = useState(false);

  const [licenseImage, setLicenseImage] = useState(null);
const tomorrow = new Date();
tomorrow.setDate(tomorrow.getDate() + 1);
useEffect(() => {
  if (show && offer) {
    setTestDriveDate("");
    setAvailableSlots([]);
    setSelectedSlot(null);
    setLocation(null);
    setLicenseImage(null);
    setLicenseResult(null);
  }
}, [show, offer]);

  useEffect(() => {
    if (testDriveDate && offer) {
      axios
        .get(`http://localhost:8080/TestDrive/availableSlots`, {
          params: { carId: offer.carId, date: testDriveDate },
        })
    .then((res) => {
        console.log("Sloturi disponibile:", res.data);
        setAvailableSlots(res.data);
      })        .catch(() => setAvailableSlots([]));
    }
  }, [testDriveDate, offer]);

  const handleLicenseValidation = async () => {
  if (!licenseImage) {
    alert("Încarcă permisul înainte!");
    return null;
  }

  setIsValidating(true);

  const formData = new FormData();
  formData.append("file", licenseImage);

  try {
    const res = await axios.post("http://127.0.0.1:5001/license/check", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    setLicenseResult(res.data);
    return res.data;
  } catch (err) {
    console.error("Eroare validare permis:", err);
    alert("Eroare validare permis.");
    return null;
  } finally {
    setIsValidating(false);
  }
};

  const handleSubmit = async () => {
    const licenseResult = await handleLicenseValidation();
    if (!licenseResult || licenseResult.status !== "VALID") {
      alert("Permis invalid");
      return;
    }

    const payload = {
      idUser: userId,
      idCar: offer.carId,
      date: testDriveDate,
      slotIndex: selectedSlot,
      location: `${location?.lat},${location?.lng}`,
    };

    try {
      await axios.post("http://localhost:8080/TestDrive/create", payload);
      await axios.post(`http://localhost:8080/Offer/updateStatus/${offer.id}?status=TEST_DRIVE`);
      alert("Test drive rezervat cu succes!");
      onSuccess();
      onClose();
    } catch (err) {
      console.error(err);
      alert("Eroare la rezervare.");
    }
  };

if (!show || !offer) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-30 backdrop-blur-sm flex justify-center items-center z-50">
      <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-lg">
        <h3 className="text-xl font-semibold mb-4">Rezervare test drive</h3>

<div className="mb-4 relative z-10">
          <label className="block mb-1">Data:</label>
<DatePicker
  selected={testDriveDate ? new Date(testDriveDate) : null}
  onChange={(date) => {
 const pad = (n) => n.toString().padStart(2, '0');
const isoDate = `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
   setTestDriveDate(isoDate);

    if (offer?.carId) {
      axios
        .get("http://localhost:8080/TestDrive/availableSlots", {
          params: { carId: offer.carId, date: isoDate },
        })
        .then((res) => {
          console.log("Sloturi disponibile:", res.data);
          setAvailableSlots(res.data);
        })
        .catch(() => setAvailableSlots([]));
    }
  }}
  minDate={tomorrow}
  dateFormat="yyyy-MM-dd"
  placeholderText="Selectează data"
  className="w-full border rounded px-3 py-2"
/>

        </div>

        {testDriveDate && (
          <div className="mb-4">
            <label className="block mb-1">Alege intervalul orar:</label>
            <div className="grid grid-cols-2 gap-2">
              {[0, 1, 2, 3].map((i) => (
                <button
                  key={i}
                  disabled={!availableSlots.includes(i)}
                  onClick={() => setSelectedSlot(i)}
                  className={`px-3 py-2 rounded border ${
                    selectedSlot === i ? "bg-blue-600 text-white" : "bg-gray-200"
                  } ${!availableSlots.includes(i) && "opacity-50 cursor-not-allowed"}`}
                >
                  {slotToHour(i)}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="mb-4">
          <label className="block mb-1">Alege locația pe hartă:</label>
          <div className="h-64 rounded overflow-hidden">
            <MapContainer center={[46.77, 23.6]} zoom={13} style={{ height: "100%", width: "100%" }}>
              <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
              <LocationPicker setLocation={setLocation} />
              {location && <Marker position={[location.lat, location.lng]} />}
            </MapContainer>
          </div>
        </div>

        <div className="mb-4">
          <label className="block mb-1">Permis de conducere (față):</label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setLicenseImage(e.target.files[0])}
            className="w-full"
          />
          {isValidating && (
  <div className="mt-2 text-blue-600 font-medium animate-pulse">
    Verificare permis în curs...
  </div>
)}
        </div>
{licenseResult && (
  <div className="mt-2 p-2 border rounded bg-gray-100">
    <p><strong>Status:</strong> {licenseResult.status}</p>
    {licenseResult.categories && (
      <p><strong>Categorii:</strong> {licenseResult.categories}</p>
    )}
    {licenseResult.expires && (
      <p><strong>Expiră la:</strong> {licenseResult.expires}</p>
    )}
  </div>
)}



        <div className="flex justify-end gap-4 mt-4">
{isValidating && (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
    <div className="bg-white p-6 rounded-xl shadow-md text-center">
      <div className="loader mb-4 mx-auto border-4 border-blue-200 border-t-blue-600 rounded-full w-12 h-12 animate-spin"></div>
      <p className="text-lg font-semibold text-gray-800">Se verifică permisul...</p>
    </div>
  </div>
)}

<button
  onClick={handleSubmit}
  disabled={isValidating}
  className={`px-4 py-2 rounded text-white ${
    isValidating ? "bg-green-400 cursor-not-allowed" : "bg-green-600 hover:bg-green-700"
  }`}
>
  Confirmă
</button>

          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
          >
            Anulează
          </button>
        </div>
      </div>
    </div>
  );
}
