import http from 'k6/http';
import { check, sleep } from 'k6';

export let options = {
  stages: [
    { duration: '20s', target: 100 }, // stres mediu
  { duration: '20s', target: 800 },  // stres foarte mare
    { duration: '10s', target: 0 },   // ramp-down
  ],
  thresholds: {
    http_req_duration: ['p(95)<1500'], // 95% din requesturi < 1.5 secunde
    http_req_failed: ['rate<0.05'],    // <5% eșecuri permise
  },
};

export default function () {
  const payload = JSON.stringify({
    email: 'client@gmail.com',
    password: 'client'
  });

  const headers = {
    'Content-Type': 'application/json',
  };

  const res = http.post('http://localhost:8080/User/login', payload, { headers });

  check(res, {
    ' Status 200': (r) => r.status === 200,
    'Sub 1s': (r) => r.timings.duration < 1000,
  });

//  sleep(1);
}
