import React from 'react';
import logo from '../assets/logo_predict.png'; 
import { Link, useNavigate } from 'react-router-dom';

const Header = () => {
  const navigate = useNavigate();
  const isLogado = !!localStorage.getItem('token');

  const handleSair = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('usuarioNome'); 
    navigate('/'); 
    window.location.reload();
  };

  return (
    <header className="flex justify-between items-center px-4 md:px-13 bg-[#0F7A73] h-[90px] w-full">
      
      <Link to="/" className="flex items-center gap-2 md:gap-5.5 hover:opacity-90 transition-opacity shrink-0">
        <img
          src={logo}
          alt="Logo NaturaPREDICT"
          className="h-[40px] md:h-[60px] w-auto"
        />
        <span className="text-white text-sm md:text-lg font-light tracking-wide">
          NaturaPREDICT
        </span>
      </Link>

      <nav className="flex gap-3 md:gap-12 items-center">
        <Link
          to="/navegacao"
          className="text-white no-underline text-[12px] sm:text-xs md:text-base font-light tracking-wide transition hover:underline whitespace-nowrap"
        >
          NAVEGAR
        </Link>

        {isLogado ? (
          <div className="flex gap-3 md:gap-6 items-center">
            <Link to="/PainelControle" className="text-white font-bold hover:underline text-xs md:text-base">
              PAINEL
            </Link>
            
            <button 
              onClick={handleSair}
              className="text-white bg-teal-800 px-2 py-1 md:px-4 md:py-1.5 rounded-lg hover:bg-teal-900 transition font-medium text-[10px] md:text-sm"
            >
              SAIR
            </button>
          </div>
        ) : (
          <Link to="/login" className="text-white hover:underline text-xs md:text-base">
            LOGIN
          </Link>
        )}
      </nav>
    </header>
  );
};

export default Header;