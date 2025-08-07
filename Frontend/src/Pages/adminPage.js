import { useNavigate } from 'react-router-dom';

export default function AdminPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white rounded-lg shadow-md p-8 w-full max-w-md text-center">
        <h1 className="text-3xl font-bold mb-2">Admin Dashboard</h1>
        <p className="text-gray-600 mb-6">Welcome, admin!</p>

        <div className="flex flex-col gap-4">
          <button
            className="bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
            onClick={() => navigate("/admin/users")}
          >
            Administrare utilizatori
          </button>
          <button
            className="bg-green-600 text-white py-2 rounded hover:bg-green-700"
            onClick={() => navigate("/admin/cars")}
          >
            Administrare mașini
          </button>
          <button
            className="bg-green-600 text-white py-2 rounded hover:bg-green-700"
            onClick={() => navigate("/admin/statistics")}
          >
            Vizualizare statistici platformă
          </button>
          <button
            className="bg-red-600 text-white py-2 rounded hover:bg-red-700"
            onClick={() => {
              localStorage.removeItem("userInfo");
              navigate("/login");
            }}
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}
