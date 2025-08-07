const axios = require("axios");

axios.get("http://localhost:8080/Car/SearchCars", {
  params: {
    bodyType: "Sedan",
    fuelType: "Benzină",
    transmission: "Automata",
    minPrice: 9000,
    maxPrice: 16000,
    minKm: 60000,
    maxKm: 95000,
    horsepower: 140
  },
  headers: {
    "Authorization": "Bearer eyJhbGciOiJIUzI1NiJ9.eyJyb2xlIjoiQ2xpZW50Iiwic3ViIjoiY2xpZW50QGdtYWlsLmNvbSIsImlhdCI6MTc1MjAwMTM2NCwiZXhwIjoxNzUyMDg3NzY0fQ.BjQiagsjNiKLpvl3N8qKt4Iubn5bJ5lkXiSSeZttI_k"
  }
})
.then(res => {
  

  console.log(" STATUS:", res.status);
  console.log(" Rezultate:");
  res.data.forEach(car => {
    console.log(`→ ${car.make} ${car.model}, ${car.year}, ${car.price} EUR`);
  });
})
.catch(err => {
  if (err.response) {
    console.log(" STATUS:", err.response.status);
    console.log(" EROARE:", err.response.data);
  } else {
    console.log(" EROARE GENERALĂ:", err.message);
  }
});
