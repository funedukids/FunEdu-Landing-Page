// import { useState } from 'react'
// import 'bootstrap/dist/css/bootstrap.min.css';
// import './App.css'
// import Header from './Components/Header/Header';
// import { Route, Router, Routes } from 'react-router-dom';
// import Home from './Pages/Home/Home';
// import Footer from './Components/Footer/Footer';

// function App() {

//   return (

//       <div className='App'>
//         <Header />
//         {/* <Footer /> */}
//         <Routes>
//         <Route path="/" element={<Home />} />
// </Routes>
//       </div>

//   );
// }

// export default App


export default function App() {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      height: '100vh',
      fontFamily: 'sans-serif',
      textAlign: 'center',
      background: '#0f172a',
      color: '#f8fafc'
    }}>
      <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>🚧 Coming Soon</h1>
      <p style={{ fontSize: '1.1rem', color: '#94a3b8' }}>
        We're putting the finishing touches on something great.
      </p>
    </div>
  )
}
