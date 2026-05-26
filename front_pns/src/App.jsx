import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import MoleculeDisplay from './components/MoleculeDisplay';
import Home from './pages/Home';
import Login from './pages/Login';
import PainelControle from './pages/PainelControle';
import Navegacao from './pages/Navegacao';
import DefinirSenha from './pages/DefinirSenha';
import GerenciarUsuarios from './pages/GerenciarUsuarios';


import Header from './components/Header'; 
import Footer from './components/Footer';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [pathname]);

  return null;
}

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen"> 
        <ScrollToTop />
        
        <Header />
        
        <main className="flex-grow"> 
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/PainelControle" element={<PainelControle />} />
            <Route path="/substance/:id" element={<MoleculeDisplay />} />
            <Route path="/Navegacao" element={<Navegacao />} />
            <Route path="/DefinirSenha" element={<DefinirSenha />} />
            <Route path="/usuarios" element={<GerenciarUsuarios />} />
          </Routes>
        </main>

        <Footer /> 
        
      </div>
    </Router>
  );
}

export default App;
