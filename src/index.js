import React from 'react';
import ReactDOM from 'react-dom/client';
import './style.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
// import { UserProvider } from './components/UserContext';
import { DataProvider } from './components/Dashboard/DataContext';
import { BrowserRouter } from 'react-router-dom';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
    <BrowserRouter basename='/dev' >

  <React.StrictMode>
      {/* <UserProvider> */}
      <DataProvider>


    <App />
    </DataProvider>
    {/* </UserProvider> */}
  </React.StrictMode>
  </BrowserRouter>
    // "homepage": "/dev",basename="/dev"

);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
