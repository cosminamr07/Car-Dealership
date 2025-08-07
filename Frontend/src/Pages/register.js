import React, { useState, useRef, useEffect } from 'react';
import { Box, TextField, Button, Typography } from '@mui/material';
import axios from 'axios';
import bgImage from '../Images/back1.jpeg';
import { useNavigate } from 'react-router-dom';
import * as faceapi from 'face-api.js';
import CircularProgress from '@mui/material/CircularProgress';
import FormControlLabel from '@mui/material/FormControlLabel';
import Switch from '@mui/material/Switch';

export default function RegisterPage() {
  const [email, setEmail] = useState('');
  const [emailVerified, setEmailVerified] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [code, setCode] = useState('');
  const [name, setName] = useState("Cosmin Amarandei");
  const [password, setPassword] = useState('cosmin123');
  const [phone, setPhone] = useState('0745294463');
  const [address, setAddress] = useState('Baritiu 25');
  const [role, setRole] = useState('Client'); 
const videoRef = useRef(null);
  const navigate = useNavigate();
const [loading, setLoading] = useState(false);
const [enableFaceRegistration, setEnableFaceRegistration] = useState(false);
const [faceCaptured, setFaceCaptured] = useState(false);

  useEffect(() => {
    const loadModels = async () => {
      const MODEL_URL = process.env.PUBLIC_URL + '/models';
      await Promise.all([
        faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL),
        faceapi.nets.faceLandmark68Net.loadFromUri(MODEL_URL),
        faceapi.nets.faceRecognitionNet.loadFromUri(MODEL_URL),
      ]);
    };
    loadModels();
  }, []);

  useEffect(() => {
  if (enableFaceRegistration) {
    const delayStart = setTimeout(() => {
      startCamera();
    }, 200); 

    return () => clearTimeout(delayStart);
  }
}, [enableFaceRegistration]);
const startCamera = () => {
  navigator.mediaDevices.getUserMedia({ video: true }).then((stream) => {
    if (videoRef.current) {
      videoRef.current.srcObject = stream;
    } else {
      console.warn('videoRef nu este încă disponibil.');
    }
  }).catch((err) => {
    console.error('Eroare la accesarea camerei:', err);
  });
};

  const handleSendCode = async () => {
      setLoading(true);

    try {
      await axios.post('http://localhost:8080/User/send-verification-code', { email });
      setOtpSent(true);
      alert('Codul a fost trimis pe email!');
    } catch (err) {
      if (err.response?.status === 409) {
        alert('Emailul este deja folosit!');
        return;
      }
      alert('Eroare la trimiterea codului!');
    }finally {
    setLoading(false);
  }
  };

  const handleVerifyCode = async () => {
    try {
      const res = await axios.post('http://localhost:8080/User/verify-code', { email, code });
      if (res.data.verified) {
        setEmailVerified(true);
        alert('Email verificat cu succes!');
        startCamera();
      } else {
        alert('Cod greșit!');
      }
    } catch {
      alert('Eroare la verificarea codului!');
    }
  };
  const handleCaptureFace = async () => {
    const detection = await faceapi
      .detectSingleFace(videoRef.current, new faceapi.TinyFaceDetectorOptions())
      .withFaceLandmarks()
      .withFaceDescriptor();

    if (!detection) {
      alert("Nu s-a detectat nicio față!");
      return;
    }

    const descriptor = Array.from(detection.descriptor);
    const db = JSON.parse(localStorage.getItem("face-db") || "[]");
    db.push({ label: email, descriptor, password });
    localStorage.setItem("face-db", JSON.stringify(db));

    setFaceCaptured(true);
    alert("Fața a fost capturată cu succes!");
  };  const handleRegister = async (e) => {
    e.preventDefault();

  if (enableFaceRegistration) {
  const db = JSON.parse(localStorage.getItem("face-db") || "[]");
  const found = db.find((entry) => entry.label === email);
  if (!found) {
    alert("⚠️ Trebuie să capturezi fața înainte de a continua!");
    return;
  }
}
    try {
      await axios.post('http://localhost:8080/User/InsertUser', {
        name, email, password, phone, address,role
      });
      alert('Înregistrare completă!');
      navigate('/Login');
    } catch {
      alert('Eroare la înregistrare!');
    }
  };

  return (
    <Box
      sx={{
        display: 'flex',
        height: '100vh',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundImage: `url(${bgImage})`,
        backgroundSize: 'cover',
        overflowY: 'auto'
      }}
    >
      <Box
        sx={{
          width: '100%',
          maxWidth: 420,
          p: 4,
          background: 'rgba(255,255,255,0.9)',
          borderRadius: 4,
          boxShadow: '0 8px 24px rgba(0,0,0,0.3)',
        }}
      >
        <Typography variant="h4" fontWeight="bold" mb={3} textAlign="center">
          Înregistrare
        </Typography>

        <TextField
          label="Email"
          fullWidth
          margin="normal"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={emailVerified}
        />
       {!otpSent && !emailVerified && (
  loading ? (
    <Button fullWidth sx={{ mt: 1 }} variant="contained" disabled>
      Se trimite...
    </Button>
  ) : (
    <Button fullWidth sx={{ mt: 1 }} variant="contained" onClick={handleSendCode}>
      Trimite codul
    </Button>
  )
)}
        {otpSent && !emailVerified && (
          <>
            <TextField
              label="Cod primit pe email"
              fullWidth
              margin="normal"
              value={code}
              onChange={(e) => setCode(e.target.value)}
            />
            <Button fullWidth sx={{ mt: 1 }} variant="outlined" onClick={handleVerifyCode}>
              Verifică codul
            </Button>
          </>
        )}

        {/* restul formularului */}
        {emailVerified && (
          <>
            <form onSubmit={handleRegister}>
              <TextField
                label="Nume complet"
                fullWidth
                margin="normal"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              <TextField
                label="Parolă"
                type="password"
                fullWidth
                margin="normal"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <TextField
                label="Telefon"
                fullWidth
                margin="normal"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
              <TextField
                label="Adresă"
                fullWidth
                margin="normal"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
              />
<FormControlLabel
  control={
    <Switch
      checked={enableFaceRegistration}
      onChange={(e) => setEnableFaceRegistration(e.target.checked)}
      color="primary"
    />
  }
  label="Activează autentificarea facială (opțional)"
/>

{enableFaceRegistration && (
  <>
    <video
      ref={videoRef}
      autoPlay
      muted
      width="100%"
      style={{ borderRadius: 8, marginTop: 12 }}
    />

    <Button
      variant="outlined"
      fullWidth
      sx={{ mt: 2 }}
      onClick={handleCaptureFace}
    >
      Capturează fața
    </Button>
  </>
)}


         <Button
  type="submit"
  fullWidth
  variant="contained"
  disabled={enableFaceRegistration && !faceCaptured}
  sx={{
    mt: 2,
    backgroundColor: !enableFaceRegistration || faceCaptured ? 'black' : 'gray',
    '&:hover': {
      backgroundColor: !enableFaceRegistration || faceCaptured ? '#333' : 'gray'
    }
  }}
>
  Creează cont
</Button>
            </form>
          </>
        )}
      </Box>
    </Box>
  );
}
