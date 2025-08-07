import React, { useState } from 'react';
import { TextField, Button, Typography, Box } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import FaceLogin from './FaceLogin'; // ← componenta ta externă
import bgImage from '../Images/back1.jpeg';
export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:8080/User/login', { email, password });
      const { token, role, name,phone,address, userId } = res.data;
      localStorage.setItem('userInfo', JSON.stringify({ token, role, email, name,phone,address, userId }));
      if (role === 'Admin') navigate('/AdminPage');
      else if (role === 'Manager') navigate('/ManagerPage');
      else navigate('/Platform');
    } catch {
      alert('Email sau parolă greșite!');
    }
  };

  const handleFaceLoginSuccess = (userInfo) => {
    const { token, role, email, name, userId,phone,address } = userInfo;
    localStorage.setItem('userInfo', JSON.stringify({ token, role, email, name, userId,phone,address }));
    if (role === 'Admin') navigate('/AdminPage');
    else if (role === 'Manager') navigate('/ManagerPage');
    else navigate('/Platform');
  };

  return (
    <Box sx={{ display: 'flex', height: '100vh', backgroundImage: `url(${bgImage})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
      <Box sx={{
        width: '100%', height: '70%', marginLeft: '2%', marginTop: '5%', maxWidth: 380, p: 4,
        background: 'rgba(255, 255, 255, 0.85)', borderRadius: 3, boxShadow: '0 8px 24px rgba(0,0,0,0.3)',
        display: 'flex', flexDirection: 'column', alignItems: 'center'
      }}>
        <Typography variant="h3" fontWeight="bold" mb={4}>Login</Typography>

        <Box component="form" onSubmit={handleLogin} sx={{ width: '100%', maxWidth: 360 }}>
          <TextField label="Email" fullWidth margin="normal" value={email} onChange={(e) => setEmail(e.target.value)} />
          <TextField label="Parolă" type="password" fullWidth margin="normal" value={password} onChange={(e) => setPassword(e.target.value)} />
          <Button type="submit" variant="contained" fullWidth sx={{ mt: 2, backgroundColor: 'black', '&:hover': { backgroundColor: '#333' } }}>
            Logare
          </Button>
          
        </Box>
<Box
  sx={{
    mt: 3,
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center'
  }}
>


  {/* camera + butonul */}
  <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1 }}>
    <FaceLogin onLoginSuccess={handleFaceLoginSuccess} />
  </Box>
</Box>
        <Typography variant="body2" textAlign="center" mt={2}>
          Nu ai cont? <a href="/Register">Creează unul</a>
        </Typography>
      </Box>
    </Box>
  );
}
