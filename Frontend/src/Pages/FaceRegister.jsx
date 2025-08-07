import React, { useRef, useEffect, useState } from 'react';
import * as faceapi from 'face-api.js';
import { Button, Typography, Box } from '@mui/material';

export default function FaceRegister({ onCapture }) {
  const videoRef = useRef(null);
  const [modelsLoaded, setModelsLoaded] = useState(false);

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

  useEffect(() => {
    if (!modelsLoaded) return;
    navigator.mediaDevices
      .getUserMedia({ video: true })
      .then(stream => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      })
      .catch(console.error);
  }, [modelsLoaded]);

  const handleCapture = async () => {
    if (!videoRef.current || !modelsLoaded) return;
    await new Promise(res => setTimeout(res, 500));

    const detection = await faceapi
      .detectSingleFace(videoRef.current, new faceapi.SsdMobilenetv1Options({ minConfidence: 0.5 }))
      .withFaceLandmarks()
      .withFaceDescriptor();

    if (!detection) {
      alert(' Nu e nicio față în cadru.');
      return;
    }
    if (detection.landmarks.positions.length < 68) {
      alert(' Imagine neclară.');
      return;
    }

    alert(' Față capturată cu succes!');
    onCapture(detection.descriptor);
  };

  return (
    <Box textAlign="center" p={2}>
      <Typography variant="h6" gutterBottom>
        Înregistrare Facială
      </Typography>
      <video
        ref={videoRef}
        autoPlay
        muted
        width={320}
        height={240}
        style={{ borderRadius: 8, border: '2px solid #1976d2', marginBottom: 12 }}
        onCanPlay={() => videoRef.current?.play()}
      />
      <br />
      <Button
        variant="contained"
        color="primary"
        onClick={handleCapture}
        disabled={!modelsLoaded}
      >
        {modelsLoaded ? 'Capturează fața' : 'Se încarcă modelele...'}
      </Button>
    </Box>
  );
}

