import React, { useRef, useEffect, useState } from 'react';
import * as faceapi from 'face-api.js';
import axios from 'axios';
import { Button, Box } from '@mui/material';
import Swal from 'sweetalert2';

export default function FaceLogin({ onLoginSuccess }) {
  const videoRef = useRef(null);
  const [modelsLoaded, setModelsLoaded] = useState(false);
  const [loading, setLoading] = useState(false);

  const MODEL_URL = process.env.PUBLIC_URL + '/models';

  useEffect(() => {
    faceapi.nets.ssdMobilenetv1.loadFromUri(MODEL_URL)
      .then(() => Promise.all([
        faceapi.nets.faceLandmark68Net.loadFromUri(MODEL_URL),
        faceapi.nets.faceRecognitionNet.loadFromUri(MODEL_URL)
      ]))
      .then(() => setModelsLoaded(true))
      .catch(console.error);
  }, []);

  const startCamera = async () => {
    if (!videoRef.current) return;
    const stream = await navigator.mediaDevices.getUserMedia({ video: true });
    videoRef.current.srcObject = stream;
  };

  const stopCamera = () => {
    const stream = videoRef.current?.srcObject;
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
    }
    if (videoRef.current) videoRef.current.srcObject = null;
  };
const handleFaceLogin = async () => {
  if (!modelsLoaded) {
    Swal.fire({
      text: 'Modelele se încarcă încă',
      icon: 'info',
      confirmButtonText: 'OK',
      backdrop: false,
    });
    return;
  }

  setLoading(true);
  await startCamera();
  await new Promise(res => setTimeout(res, 500));

  const detection = await faceapi
    .detectSingleFace(videoRef.current, new faceapi.SsdMobilenetv1Options({ minConfidence: 0.3 }))
    .withFaceLandmarks()
    .withFaceDescriptor();

  let message = '';
  let success = false;
  let bestMatch = null;
  let token = null, name = null, role = null, userId = null,phone = null, address = null;

  if (!detection) {
    message = 'Nu e nicio față în cadru.';
  } else if (detection.landmarks.positions.length < 68) {
    message = 'Imagine neclară sau față parțială.';
  } else {
    const descriptor = detection.descriptor;
    const db = JSON.parse(localStorage.getItem('face-db') || '[]');
    let minDistance = 0.5;

    db.forEach(entry => {
      const dist = faceapi.euclideanDistance(descriptor, entry.descriptor);
      if (dist < minDistance) {
        minDistance = dist;
        bestMatch = entry;
      }
    });

    if (!bestMatch) {
      message = ' Autentificare eșuată: utilizator necunoscut.';
    } else {
      try {
        const res = await axios.post('http://localhost:8080/User/login', {
          email: bestMatch.label,
          password: bestMatch.password,
        });

        token = res.data.token;
        name = res.data.name;
        role = res.data.role;
        userId = res.data.userId;
        phone = res.data.phone;
        address = res.data.address;
        message = ' Autentificare facială reușită!';
        success = true;
      } catch {
        message = ' Autentificare eșuată: față necunoscută';
      }
    }
  }

  Swal.fire({
    text: message,
    icon: success ? 'success' : 'error',
    confirmButtonText: 'OK',
    backdrop: false,
    customClass: {
      popup: 'swal-wide',
      confirmButton: 'swal-button'
    }
  }).then(() => {
    setTimeout(() => {
      stopCamera();
      setLoading(false);

      if (success) {
        onLoginSuccess({
          token,
          name,
          phone,
          address,
          email: bestMatch.label,
          role,
          userId,
        });
      }
    }, 200);
  });
};

  return (
    <Box display="flex" flexDirection="column" alignItems="center" gap={1} p={2}>
      <video
        ref={videoRef}
        autoPlay
        muted
        width={280}
        height={210}
        style={{ borderRadius: 8, display: loading ? 'block' : 'none' }}
      />
      <Button
        variant="outlined"
        onClick={handleFaceLogin}
        disabled={loading}
      >
        {loading ? 'Se autentifică...' : 'Autentificare facială'}
      </Button>
    </Box>
  );
}
