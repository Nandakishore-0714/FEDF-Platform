import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import RegisterPage from './pages/RegisterPage';
import LoginPage from './pages/LoginPage';

function Placeholder({ role }) {
  return <div style={{ textAlign: 'center', marginTop: '3rem' }}><h2>{role} Dashboard</h2></div>;
}

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/register" element={<RegisterPage />} />   
        <Route path="/login" element={<LoginPage />} /> 
        <Route path="/admin" element={<Placeholder role="Admin" />} />
        <Route path="/farmer" element={<Placeholder role="Farmer" />} />
        <Route path="/buyer" element={<Placeholder role="Buyer" />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;