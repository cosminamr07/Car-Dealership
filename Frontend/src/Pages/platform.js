import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import Navbar from '../Components/Navbar';
import axios from '../Utils/AxiosInstance'; // interceptor configurat cu token
import SearchBar from '../Components/SearchBar';
import CarCard from '../Components/CarCard';
import { useCompare } from "../Components/CarCompareContext";

export default function PlatformPage() {
  // lista initiala si cea filtrata
  const [cars, setCars] = useState([]);
  const [filteredCars, setFilteredCars] = useState([]);
  const [offers, setOffers] = useState([]);

  // filtre de cautare
  const [make, setMake]             = useState('');
  const [model, setModel]           = useState('');
  const [year, setYear]             = useState('');
  const [engine, setEngine]         = useState('');
  const [color, setColor]           = useState('');
  const [bodyType, setBodyType]     = useState('');
  const [fuelType, setFuelType]     = useState('');
  const [minPrice, setMinPrice]     = useState('');
  const [maxPrice, setMaxPrice]     = useState('');
  const [minKm, setMinKm]           = useState('');
  const [maxKm, setMaxKm]           = useState('');
  const[transmission, setTransmission] = useState('');
  const[horsepower, setHorsepower] = useState('');

  const [compareMode, setCompareMode] = useState(false);
  const { selectedCars } = useCompare();
  const [makes, setMakes]           = useState([]);
  const [models, setModels]         = useState([]);
  const [searchTriggered, setSearchTriggered] = useState(false);

  const navigate = useNavigate();
  const userInfo = JSON.parse(localStorage.getItem('userInfo'));
  const userId   = userInfo?.userId;
  const name     = userInfo?.name;

  useEffect(() => {
    axios.get('/Car/GetAllCars')
      .then(r => setCars(r.data))
      .catch(e => console.error('Eroare la incarcarea masinilor:', e));
  }, []);

  useEffect(() => {
    axios.get('/Car/GetAllMakes')
      .then(r => setMakes(r.data))
      .catch(e => console.error('Eroare la incarcarea marcilor:', e));
  }, []);

  useEffect(() => {
    if (make) {
      axios.get('/Car/GetByMake', { params: { make } })
        .then(r => setModels(r.data))
        .catch(e => console.error('Eroare la incarcarea modelelor:', e));
    } else {
      setModels([]);
    }
  }, [make]);

useEffect(() => {
  if (userId) {
    axios.get(`/Offer/userOffers/${userId}`)
      .then(r => setOffers(Array.isArray(r.data) ? r.data : [])) // protecție
      .catch(e => {
        console.error('Eroare la incarcarea ofertelor:', e);
        setOffers([]); 
      });
  }
}, [userId]);

const offeredIds = Array.isArray(offers) ? offers.map(o => o.carId) : [];

  const handleQuickSearch = (query) => {
    setSearchTriggered(true);
    if (!query) {
      setFilteredCars([]);
      return;
    }
    const q = query.toLowerCase();
    const result = cars.filter(car => 
      car.make?.toLowerCase().includes(q) ||
      car.model?.toLowerCase().includes(q) ||
      `${car.make} ${car.model}`.toLowerCase().includes(q) ||
      car.color?.toLowerCase().includes(q)
    );
    setFilteredCars(result);
  };

  const handleSearch = () => {
    setSearchTriggered(true);
    const params = {
      make, model, year, engine, color,
      bodyType, fuelType,horsepower, transmission,
      minPrice, maxPrice,
      minKm, maxKm
    };
    Object.keys(params).forEach(key => {
      if (!params[key]) delete params[key];
    });

    axios.get('/Car/SearchCars', { params })
      .then(r => setFilteredCars(r.data))
      .catch(err => console.error('Eroare la filtrare:', err));
  };

  const handleReset = () => {
    setMake(''); setModel(''); setYear(''); setEngine(''); setColor('');
    setBodyType(''); setFuelType(''); setMinPrice(''); setMaxPrice('');setHorsepower('');setTransmission('');
    setMinKm(''); setMaxKm('');
    setFilteredCars([]);
    setSearchTriggered(false);
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gradient-to-tr from-white via-gray-50 to-red-50 pt-24 px-6 text-gray-800">
        <h2 className="mb-6 text-3xl font-semibold">Bine ai venit, {name}!</h2>

        <div className="mx-auto max-w-6xl px-4 space-y-6">
          <div className="rounded-xl bg-white p-6 shadow-md border border-gray-200">
            <div className="flex gap-4 items-center mt-4 mb-4">
        <button
          onClick={() => setCompareMode(prev => !prev)}
          className={`px-4 py-2 rounded text-white ${compareMode ? 'bg-red-600' : 'bg-cyan-600'}`}
        >
          {compareMode ? "Renunță comparare" : "🔁 Compară mașini"}
        </button>
        {compareMode && selectedCars.length === 2 && (
          <button
            className="px-4 py-2 bg-green-600 text-white rounded margin-left-40 hover:bg-green-700 transition"
            onClick={() => navigate("/CompareCars")}
          >
            Compară acum
          </button>
        )}
      </div>

      {/* <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
        {cars.map(car => (
          <CarCard key={car.id} car={car} compareMode={compareMode} />
        ))}
      </div> */}
            {/* SEARCHBAR */}
            <div className="flex justify-center mb-6">
              <SearchBar onSearch={handleQuickSearch} />
            </div>
            {/* FILTRE */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">

              {/* Marca */}
              <div>
                <label className="text-sm font-medium text-gray-600 block mb-1">Marca</label>
                <select
                  value={make}
                  onChange={e => setMake(e.target.value)}
                  className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
                >
                  <option value="">Alege marca</option>
                  {makes.map((m, idx) => <option key={idx} value={m}>{m}</option>)}
                </select>
              </div>

              {/* Model */}
              <div>
                <label className="text-sm font-medium text-gray-600 block mb-1">Model</label>
                <select
                  value={model}
                  onChange={e => setModel(e.target.value)}
                  className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
                >
                  <option value="">Alege modelul</option>
                  {models.map((m, idx) => <option key={idx} value={m}>{m}</option>)}
                </select>
              </div>

              {/* Caroserie */}
              <div>
                <label className="text-sm font-medium text-gray-600 block mb-1">Caroserie</label>
                <select
                  value={bodyType}
                  onChange={e => setBodyType(e.target.value)}
                  className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
                >
                  <option value="">Alege caroseria</option>
                  {['Sedan','Hatchback','SUV','Coupe','Combi','Cabrio','Pickup','Van'].map(t => (
                    <option key={t} value={t.toLowerCase()}>{t}</option>
                  ))}
                </select>
              </div>

              
              {/* Cutie */}
              <div>
                <label className="text-sm font-medium text-gray-600 block mb-1">Tip transmisie</label>
                <select
                  value={bodyType}
                  onChange={e => setTransmission(e.target.value)}
                  className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
                >
                  <option value="">Alege transmisia</option>
                  {['Automata','Manuala'].map(t => (
                    <option key={t} value={t.toLowerCase()}>{t}</option>
                  ))}
                </select>
              </div>

              
              {/* cai putere */}
              <div>
                <label className="text-sm font-medium text-gray-600 block mb-1">Putere maximă(CP)</label>
                <input
                  type="number"
                  value={horsepower}
                  onChange={e => setHorsepower(e.target.value)}
                  className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
                  placeholder="ex. 20000"
                />
              </div>


              {/* Combustibil */}
              <div>
                <label className="text-sm font-medium text-gray-600 block mb-1">Combustibil</label>
                <select
                  value={fuelType}
                  onChange={e => setFuelType(e.target.value)}
                  className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
                >
                  <option value="">Alege tipul</option>
                  {['benzină','motorină','hibrid','electric'].map(t => (
                    <option key={t} value={t}>{t.charAt(0).toUpperCase() + t.slice(1)}</option>
                  ))}
                </select>
              </div>

              {/* Preț minim */}
              <div>
                <label className="text-sm font-medium text-gray-600 block mb-1">Preț minim (€)</label>
                <input
                  type="number"
                  value={minPrice}
                  onChange={e => setMinPrice(e.target.value)}
                  className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
                  placeholder="ex. 5000"
                />
              </div>

              {/* Preț maxim */}
              <div>
                <label className="text-sm font-medium text-gray-600 block mb-1">Preț maxim (€)</label>
                <input
                  type="number"
                  value={maxPrice}
                  onChange={e => setMaxPrice(e.target.value)}
                  className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
                  placeholder="ex. 20000"
                />
              </div>

              {/* Km minim */}
              <div>
                <label className="text-sm font-medium text-gray-600 block mb-1">Kilometri min.</label>
                <input
                  type="number"
                  value={minKm}
                  onChange={e => setMinKm(e.target.value)}
                  className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
                  placeholder="ex. 0"
                />
              </div>

              {/* Km maxim */}
              <div>
                <label className="text-sm font-medium text-gray-600 block mb-1">Kilometri max.</label>
                <input
                  type="number"
                  value={maxKm}
                  onChange={e => setMaxKm(e.target.value)}
                  className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
                  placeholder="ex. 150000"
                />
              </div>
            </div>

            {/* BUTOANE */}
            <div className="mt-6 flex flex-wrap justify-center gap-4">
              <button
                onClick={handleSearch}
                className="rounded-lg bg-blue-600 px-6 py-2 text-sm font-medium text-white shadow hover:bg-blue-700"
              >
                Caută
              </button>
              <button
                onClick={handleReset}
                className="rounded-lg border border-blue-600 px-6 py-2 text-sm text-blue-600 hover:bg-blue-50"
              >
                Resetează
              </button>
            </div>
          </div>
        </div>

 {/* listă mașini (una sub alta) */}
 <div className="space-y-6 mt-8">
   {Array.isArray(searchTriggered ? filteredCars : cars) &&
  (searchTriggered ? filteredCars : cars).map((car) => (
    <motion.div
      key={car.id}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
    >
<CarCard
  car={car}
  disabled={offeredIds.includes(car.id)}
  userId={userId}
  compareMode={compareMode}
/>    </motion.div>
  ))
}

 </div>
      </div>
    </>
  );
}
