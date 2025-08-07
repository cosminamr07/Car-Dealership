import React, { useState, useEffect } from "react";
import axios from "../Utils/AxiosInstance";
function ViewDetails({ onClose }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    role: ""
  });

  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    const userInfo = JSON.parse(localStorage.getItem("userInfo") || "{}");
    setFormData({
      name: userInfo.name || "",
      email: userInfo.email || "",
      phone: userInfo.phone || "",
      address: userInfo.address || "",
      role: userInfo.role || ""
    });
  }, []);
  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

const handleSave = async () => {
  try {
    const userInfo = JSON.parse(localStorage.getItem("userInfo") || "{}");

    const payload = { ...formData, id: userInfo.userId };

    const response = await axios.post("http://localhost:8080/User/UpdateUser", payload);

   
    localStorage.setItem("userInfo", JSON.stringify(payload));
    console.log("Actualizare reușită:", response.data);
    setIsEditing(false);

    console.log("Actualizare reușită pentru user ID:", response.data); // sau toast
  } catch (err) {
    console.error("Eroare reală la rețea sau backend:", err.response?.status || err.message);
  }
};

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl shadow-xl p-6 w-full max-w-md">
        <h2 className="text-xl font-semibold mb-4">Detalii cont</h2>

        {["name", "email", "phone", "address", "role"].map((field) => (
          <div key={field} className="mb-3">
            <label className="block text-sm font-medium text-gray-600 mb-1 capitalize">
              {field === "name"
                ? "Nume"
                : field === "email"
                ? "Email"
                : field === "phone"
                ? "Telefon"
                : field === "address"
                ? "Adresă"
                : "Rol"}
            </label>

            {field === "role" || !isEditing ? (
              <div className="text-gray-800">{formData[field] || "—"}</div>
            ) : (
              <input
                name={field}
                value={formData[field]}
                onChange={handleChange}
                className="w-full px-3 py-2 border rounded text-gray-800"
              />
            )}
          </div>
        ))}

        <div className="mt-6 flex justify-end gap-2">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded bg-gray-300 text-gray-800 hover:bg-gray-400"
          >
            Închide
          </button>
          {!isEditing ? (
            <button
              onClick={() => setIsEditing(true)}
              className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700"
            >
              Editează
            </button>
          ) : (
            <button
              onClick={handleSave}
              className="px-4 py-2 rounded bg-green-600 text-white hover:bg-green-700"
            >
              Salvează
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default ViewDetails;
