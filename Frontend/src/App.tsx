
import { RouterProvider } from 'react-router-dom';
import './App.css';
import { router } from './Router/router';
import { JSX } from 'react';
import 'leaflet/dist/leaflet.css';
import 'react-toastify/dist/ReactToastify.css';
// export const App = (): JSX.Element => {
//   return <RouterProvider router={router} />
// }

 export const App = (): JSX.Element => {
  return (
    <div >
      <RouterProvider router={router} />
    </div>
  );
};

export default App; 