// src/pages/AdminCarPage.jsx
import React, { useEffect, useState } from 'react';
import axios from '../Utils/AxiosInstance';

export default function AdminCarPage() {
  const [cars, setCars] = useState([]);
  console.log(localStorage.getItem("userInfo"))
  const [newCar, setNewCar] = useState({
    make: '',
    model: '',
    color: '',
    engine: '',
    price: '',
    year: '',
    sketchfabUrl: '',
    kilometers: '',
    bodyType: '',
    transmission: '',
    horsepower: '',
    fuelType: ''
  });
  const [editCar, setEditCar] = useState(null);
const [showEditModal, setShowEditModal] = useState(false);

  const [images, setImages] = useState([]);
  const [managers, setManagers] = useState([]);
  const [selectedManagerId, setSelectedManagerId] = useState('');
  const [serviceHistory, setServiceHistory] = useState([
    { date: '', description: '' }
  ]);
const handleDeleteCar = async (id) => {
  if (!window.confirm("Sigur dorești să ștergi această mașină?")) return;

  try {
    await axios.post("/Car/DeleteCar", { id });
    setCars(prev => prev.filter(c => c.id !== id));
  } catch (err) {
    console.error("Eroare la ștergerea mașinii:", err);
    alert("A apărut o eroare la ștergere.");
  }
};
const handleEditCar = async (updatedCar) => {
  try {
    const res = await axios.post("/Car/UpdateCar", updatedCar);
    const updatedId = res.data;

    setCars(prev =>
      prev.map(c => (c.id === updatedId ? updatedCar : c))
    );
  } catch (err) {
    console.error("Eroare la editare:", err);
    alert("Eroare la actualizarea mașinii.");
  }
};

  const bodyTypes = [
    "Sedan", "Hatchback", "SUV", "Coupe",
    "Combi", "Cabrio", "Pickup", "Van"
  ];
  const fuelTypes = [
    "Benzină", "Motorină", "Hibrid", "Electric"
  ];

  useEffect(() => {
    axios.get("/Car/GetAllCars")
      .then(res => setCars(res.data))
      .catch(err => console.error("Eroare mașini:", err));
  }, []);

  useEffect(() => {
    axios.get("/User/getAllManagers")
      .then(res => setManagers(res.data))
      .catch(err => console.error("Eroare la fetch manageri:", err));
  }, []);

  const handleImageChange = e => {
    const newFiles = Array.from(e.target.files).slice(0, 5);
    setImages(prev => [...prev, ...newFiles].slice(0, 5));
  };

  const handleAddCar = async () => {
    if (!selectedManagerId) {
      alert("Selectează un manager înainte de a adăuga mașina!");
      return;
    }

    try {
      const carData = {
        ...newCar,
           horsePower: newCar.horsepower && !isNaN(newCar.horsepower)
    ? parseInt(newCar.horsepower, 10)
    : null,
        managerId: Number(selectedManagerId)
      };
      const res = await axios.post("/Car/InsertCar", carData);
      const carId = res.data.id;

      if (images.length) {
        const formData = new FormData();
        images.forEach(file => formData.append("files", file));
        await axios.post(`/images/${carId}/uploadImages`, formData);
      }

      await Promise.all(
        serviceHistory
          .filter(e => e.date && e.description)
          .map(e =>
            axios.post(`/Car/${carId}/history`, {
              date: e.date,
              description: e.description
            })
          )
      );

      setCars(prev => [...prev, res.data]);
setNewCar({
  make: '',
  model: '',
  color: '',
  engine: '',
  price: '',
  year: '',
  sketchfabUrl: '',
  kilometers: '',
  bodyType: '',
  fuelType: '',
  transmission: '',
  horsepower: ''
});

      setSelectedManagerId('');
      setImages([]);
      setServiceHistory([{ date: '', description: '' }]);
    } catch (err) {
      console.error("Eroare la adăugarea mașinii:", err);
      alert("A apărut o eroare. Verifică consola.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h2 className="text-2xl font-bold mb-4">Administrare mașini</h2>

      <div className="grid grid-cols-2 gap-4 mb-6">
        {[
  'make', 'model', 'engine', 'year',
  'color', 'price', 'sketchfabUrl',  
].map(field => (

          <input
            key={field}
            type="text"
            placeholder={field}
            className="p-2 border rounded"
            value={newCar[field]}
            onChange={e =>
              setNewCar({ ...newCar, [field]: e.target.value })
            }
          />
        ))}

        {/* kilometri */}
        <input
          type="number"
          placeholder="Număr kilometri"
          className="p-2 border rounded"
          value={newCar.kilometers}
          onChange={e =>
            setNewCar({ ...newCar, kilometers: e.target.value })
          }
        />
                <input
              type="number"
              placeholder="Cai putere"
              className="p-2 border rounded"
              value={newCar.horsepower}
              onChange={e =>
                setNewCar({ ...newCar, horsepower: e.target.value })
              }
            />

        {/* caroserie */}
        <select
          className="p-2 border rounded"
          value={newCar.bodyType}
          onChange={e =>
            setNewCar({ ...newCar, bodyType: e.target.value })
          }
        >
          <option value="">Selectează caroseria</option>
          {bodyTypes.map(type => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>

        {/* motorizare */}
        <select
          className="p-2 border rounded"
          value={newCar.fuelType}
          onChange={e =>
            setNewCar({ ...newCar, fuelType: e.target.value })
          }
        >
          <option value="">Selectează motorizarea</option>
          {fuelTypes.map(type => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
        {/* cai putere */}

        
          <select
            className="p-2 border rounded"
            value={newCar.transmission}
            onChange={e => setNewCar({ ...newCar, transmission: e.target.value })}
          >
            <option value="">Selectează transmisia</option>
            <option value="manuala">Manuală</option>
            <option value="automata">Automată</option>
          </select>

        {/* manager */}
        <select
          className="p-2 border rounded"
          value={selectedManagerId}
          onChange={e => setSelectedManagerId(e.target.value)}
        >
          <option value="">Selectează manager</option>
          {managers.map(m => (
            <option key={m.id} value={m.id}>
              {m.name}
            </option>
          ))}
        </select>

        {/* upload imagini */}
        <input
          type="file"
          multiple
          accept="image/*"
          className="col-span-2"
          onChange={handleImageChange}
        />

        {/* Istoric service dinamic */}
        <div className="col-span-full mt-4">
          <h4 className="font-medium mb-2">Istoric service</h4>

          {serviceHistory.map((entry, idx) => (
            <div
              key={idx}
              className="flex gap-2 mb-2 items-end"
            >
              <input
                type="date"
                value={entry.date}
                onChange={e => {
                  const copy = [...serviceHistory];
                  copy[idx].date = e.target.value;
                  setServiceHistory(copy);
                }}
                className="p-2 border rounded text-sm w-32"
              />
              <input
                type="text"
                placeholder="Descriere operațiune"
                value={entry.description}
                onChange={e => {
                  const copy = [...serviceHistory];
                  copy[idx].description = e.target.value;
                  setServiceHistory(copy);
                }}
                className="flex-1 p-2 border rounded text-sm"
              />
              <button
                type="button"
                onClick={() =>
                  setServiceHistory(s =>
                    s.filter((_, i) => i !== idx)
                  )
                }
                className="text-red-500 hover:text-red-700 text-lg"
                title="Șterge"
              >
                ×
              </button>
            </div>
          ))}

          <button
            type="button"
            onClick={() =>
              setServiceHistory(s => [
                ...s,
                { date: '', description: '' }
              ])
            }
            className="text-blue-600 hover:underline text-sm"
          >
            + Adaugă operațiune
          </button>
        </div>
      </div>

      {/* Buton Adaugă mașină */}
      <button
        onClick={handleAddCar}
        className="bg-green-600 text-white px-4 py-2 rounded mb-6"
      >
        Adaugă mașină
      </button>

      {/* Tabel mașini existente */}
      <h3 className="text-xl font-semibold mb-4">Lista mașinilor</h3>
      <table className="w-full bg-white rounded shadow text-sm">
        <thead>
          <tr className="bg-gray-200">
            <th>ID</th>
            <th>Marcă</th>
            <th>Model</th>
            <th>Culoare</th>
            <th>Engine</th>
            <th>Preț</th>
            <th>Kilometri</th>
            <th>Caroserie</th>
            <th>Motorizare</th>
            <th>Sketchfab</th>
            <th>Acțiuni</th>
          <th>Cai putere</th>
          <th>Transmisie</th>

          </tr>
        </thead>
       <tbody>
  {cars.map(car => (
    <tr key={car.id} className="border-t text-center">
      <td className="p-2">{car.id}</td>
      <td>{car.make}</td>
      <td>{car.model}</td>
      <td>{car.color}</td>
      <td>{car.engine}</td>
      <td>{car.price}</td>
      <td>{car.kilometers}</td>
      <td>{car.bodyType}</td>
      <td>{car.fuelType}</td>
      <td>{car.horsepower}</td>
<td>{car.transmission}</td>

      <td>
        <a
          href={car.sketchfabUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 underline"
        >
          link
        </a>
      </td>
     <td className="flex gap-2 justify-center py-2">
  <button
    className="bg-blue-500 text-white px-4 py-1 rounded hover:bg-blue-600 transition text-sm w-28"
    onClick={() => {
  setEditCar(car);
  setShowEditModal(true);
}}
  >
    ✏️ Editează
  </button>
  <button
    className="bg-red-500 text-white px-4 py-1 rounded hover:bg-red-600 transition text-sm w-28"
    onClick={() => handleDeleteCar(car.id)}
  >
    🗑️ Șterge
  </button>
</td>

    </tr>
  ))}
</tbody>

      </table>
      {showEditModal && editCar && (
  <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
    <div className="bg-white p-6 rounded shadow-md w-full max-w-lg">
      <h2 className="text-xl font-bold mb-4">Editează mașina</h2>

      <div className="grid grid-cols-2 gap-4 mb-4">
        {[
  "make", "model", "engine", "year",
  "color", "price", "kilometers", "bodyType",
  "fuelType", "horsepower", "transmission", "sketchfabUrl"
]
.map((field) => (
          <input
            key={field}
            type="text"
            placeholder={field}
            className="p-2 border rounded col-span-1"
            value={editCar[field]}
            onChange={(e) => setEditCar({ ...editCar, [field]: e.target.value })}
          />
        ))}
      </div>

      <div className="flex justify-end gap-2">
        <button
          onClick={() => setShowEditModal(false)}
          className="bg-gray-400 px-4 py-2 rounded hover:bg-gray-500"
        >
          Anulează
        </button>
        <button
          onClick={async () => {
            await handleEditCar(editCar);
            setShowEditModal(false);
          }}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Salvează
        </button>
      </div>
    </div>
  </div>
)}

    </div>
  );
}
