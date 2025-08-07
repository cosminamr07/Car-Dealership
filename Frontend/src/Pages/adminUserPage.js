import { useEffect, useState } from 'react';
import axios from '../Utils/AxiosInstance'; 
export default function AdminUserPage() {
  const [users, setUsers] = useState([]);
  const [newUser, setNewUser] = useState({ email: '', password: '', name: '', address: '', phone: '', role: '' });
const [selectedUser, setSelectedUser] = useState(null); 
const [showEditModal, setShowEditModal] = useState(false);
const handleDeleteUser = async (id) => {
  if (!window.confirm("Sigur vrei să ștergi acest utilizator?")) return;

  try {
    await axios.post("http://localhost:8080/User/DeleteUser", { id });
    console.log("Utilizator șters:", id);
    setUsers(users.filter((u) => u.id !== id));
  } catch (err) {
    console.error("Eroare la ștergere:", err);
    alert("A apărut o eroare la ștergerea utilizatorului.");
  }
};

  useEffect(() => {
    axios.get("http://localhost:8080/User/GetAllUsers")
      .then((res) => setUsers(res.data))
      .catch((err) => console.error("Eroare utilizatori:", err));
  }, []);

  const handleAddUser = () => {
    axios.post("http://localhost:8080/User/InsertUser", newUser)
      .then((res) => {
        setUsers([...users, res.data]);
        setNewUser({ email: '', password: '', name: '', address: '', phone: '', role: '' });
      })
      .catch((err) => console.error("Eroare la adăugarea utilizatorului:", err));
  };
const handleSaveEdit = async () => {
  try {
    const res = await axios.post("http://localhost:8080/User/UpdateUser", selectedUser);
    const updated = users.map((u) => u.id === selectedUser.id ? selectedUser : u);
    setUsers(updated);
    setShowEditModal(false);
  } catch (err) {
    console.error("Eroare la salvare:", err);
    alert("Eroare la actualizarea utilizatorului.");
  }
};

return (
  <div className="min-h-screen bg-gray-100 p-6">
    <h2 className="text-2xl font-bold mb-4 text-center">Administrare utilizatori</h2>

    <div className="grid grid-cols-2 gap-4 mb-6 max-w-2xl mx-auto">
      {['email', 'password', 'name', 'address', 'phone', 'role'].map(field => (
        <input
          key={field}
          type="text"
          placeholder={field}
          className="p-2 border rounded"
          value={newUser[field]}
          onChange={(e) => setNewUser({ ...newUser, [field]: e.target.value })}
        />
      ))}
    </div>

    <div className="flex justify-center mb-6">
      <button onClick={handleAddUser} className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700 transition">
        ➕ Adaugă utilizator
      </button>
    </div>

    <table className="w-full bg-white rounded shadow text-sm text-center">
      <thead>
        <tr className="bg-gray-200">
          <th>ID</th>
          <th>Email</th>
          <th>Parolă</th>
          <th>Nume</th>
          <th>Adresă</th>
          <th>Telefon</th>
          <th>Rol</th>
          <th>Acțiuni</th>
        </tr>
      </thead>
      <tbody>
        {users.map((user) => (
          <tr key={user.id} className="border-b">
            <td>{user.id}</td>
            <td>{user.email}</td>
            <td>{user.password}</td>
            <td>{user.name}</td>
            <td>{user.address}</td>
            <td>{user.phone}</td>
            <td>{user.role}</td>
            <td className="align-middle">
              <div className="flex flex-col items-center gap-2">
                <button
  className="bg-blue-500 text-white w-[100px] py-1 rounded hover:bg-blue-600 transition text-sm"
  onClick={() => {
    setSelectedUser(user);
    setShowEditModal(true);
  }}
>
  ✏️ Editează
</button>
<button
  className="bg-red-500 text-white w-[100px] py-1 rounded hover:bg-red-600 transition text-sm"
  onClick={() => handleDeleteUser(user.id)}
>
  🗑️ Șterge
</button>
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>

    {showEditModal && selectedUser && (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white p-6 rounded shadow-md w-full max-w-md">
          <h2 className="text-xl font-bold mb-4">Editează utilizator</h2>
          <div className="space-y-3">
            <input value={selectedUser.email} onChange={(e) => setSelectedUser({ ...selectedUser, email: e.target.value })} className="w-full border p-2" />
            <input value={selectedUser.password} onChange={(e) => setSelectedUser({ ...selectedUser, password: e.target.value })} className="w-full border p-2" />
            <input value={selectedUser.name} onChange={(e) => setSelectedUser({ ...selectedUser, name: e.target.value })} className="w-full border p-2" />
            <input value={selectedUser.address} onChange={(e) => setSelectedUser({ ...selectedUser, address: e.target.value })} className="w-full border p-2" />
            <input value={selectedUser.phone} onChange={(e) => setSelectedUser({ ...selectedUser, phone: e.target.value })} className="w-full border p-2" />
            <input value={selectedUser.role} onChange={(e) => setSelectedUser({ ...selectedUser, role: e.target.value })} className="w-full border p-2" />
          </div>
          <div className="mt-4 flex justify-end space-x-2">
            <button onClick={() => setShowEditModal(false)} className="px-4 py-2 bg-gray-400 text-white rounded hover:bg-gray-500">Anulează</button>
            <button onClick={handleSaveEdit} className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">Salvează</button>
          </div>
        </div>
      </div>
    )}
  </div>
);
}