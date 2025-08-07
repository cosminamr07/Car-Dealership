import http from 'k6/http';
import { check, sleep } from 'k6';

export let options = {
  stages: [
    { duration: '15s', target: 50 },    
    { duration: '15s', target: 100 },  
    { duration: '10s', target: 0 },    
  ],
};

export default function () {
  let loginRes = http.post('http://localhost:8080/User/login', JSON.stringify({
  email: 'client@gmail.com',
    password: 'client'
  }), {
    headers: { 'Content-Type': 'application/json' }
  });

  let token = JSON.parse(loginRes.body).token;

  check(loginRes, {
    'login OK': (r) => r.status === 200 && token !== undefined,
  });

 const offerPayload = JSON.stringify({
  idCar: 1,
  idUser: 2,
  moneyAmount: 10000,
  status: "PENDING",
  comment: "Test k6 load offer"
});
  const offerRes = http.post('http://localhost:8080/Offer/submitOffer', offerPayload, {
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    }
  });

  check(offerRes, {
    'offer submitted': (r) => r.status === 200 || r.status === 201,
  });

}
