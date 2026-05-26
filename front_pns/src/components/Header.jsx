import React, { useState, useEffect } from 'react';
import logo from '../assets/logo_predict.png'; 
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { FaBars, FaTimes, FaUser, FaSignOutAlt, FaCompass, FaHome } from 'react-icons/fa';

const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isLogado, setIsLogado] = useState(!!localStorage.getItem('token'));
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    // Escuta rolagem para mudar opacidade e sombra do header
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    // Sempre fecha o menu mobile ao mudar de página
    setIsMobileMenuOpen(false);
    // Atualiza estado do token caso tenha mudado
    setIsLogado(!!localStorage.getItem('token'));
  }, [location]);

  const handleSair = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('usuarioNome'); 
    setIsLogado(false);
    navigate('/'); 
    window.location.reload();
  };

  const isActive = (path) => {
    return location.pathname.toLowerCase() === path.toLowerCase();
  };

  return (
    <header 
      className={`sticky top-0 z-50 w-full h-[80px] md:h-[90px] flex items-center justify-between px-6 md:px-12 transition-all duration-300 ${
        isScrolled 
          ? 'bg-teal-950/95 backdrop-blur-md shadow-lg border-b border-teal-500/10' 
          : 'bg-[#0F7A73] border-b border-transparent'
      }`}
    >
      {/* LOGO E TÍTULO */}
      <Link 
        to="/" 
        className="flex items-center gap-3 hover:opacity-90 transition-all duration-300 group shrink-0"
      >
        <img
          src={logo}
          alt="Logo NaturaPREDICT"
          className="h-[40px] md:h-[50px] w-auto transition-transform duration-300 group-hover:scale-105"
        />
        <span className="text-white text-lg md:text-xl font-bold tracking-wide font-sans">
          Natura<span className="font-light text-teal-200">PREDICT</span>
        </span>
      </Link>

      {/* NAVEGAÇÃO DESKTOP */}
      <nav className="hidden md:flex gap-10 items-center">
        <Link
          to="/"
          className={`text-sm tracking-widest font-semibold transition-all duration-300 relative py-1 ${
            isActive('/') 
              ? 'text-teal-200' 
              : 'text-white/85 hover:text-white'
          }`}
        >
          INÍCIO
          <span className={`absolute bottom-0 left-0 w-full h-0.5 bg-teal-300 transition-transform duration-300 origin-left ${
            isActive('/') ? 'scale-x-100' : 'scale-x-0 hover:scale-x-100'
          }`} />
        </Link>
        
        <Link
          to="/Navegacao"
          className={`text-sm tracking-widest font-semibold transition-all duration-300 relative py-1 ${
            isActive('/Navegacao') || isActive('/navegacao')
              ? 'text-teal-200' 
              : 'text-white/85 hover:text-white'
          }`}
        >
          NAVEGAR
          <span className={`absolute bottom-0 left-0 w-full h-0.5 bg-teal-300 transition-transform duration-300 origin-left ${
            isActive('/Navegacao') || isActive('/navegacao') ? 'scale-x-100' : 'scale-x-0'
          }`} />
        </Link>

        {isLogado ? (
          <div className="flex gap-6 items-center">
            <Link 
              to="/PainelControle" 
              className={`text-sm tracking-widest font-bold transition-all duration-300 px-4 py-2 rounded-xl flex items-center gap-1.5 ${
                isActive('/PainelControle')
                  ? 'bg-teal-400/20 text-teal-200 border border-teal-400/30'
                  : 'bg-white/10 hover:bg-white/15 text-white border border-white/10'
              }`}
            >
              <FaUser className="w-3 h-3" /> PAINEL
            </Link>
            
            <button 
              onClick={handleSair}
              className="text-white hover:text-rose-200 bg-rose-600/80 hover:bg-rose-600 px-4 py-2 rounded-xl transition-all duration-300 font-semibold text-xs tracking-wider flex items-center gap-1.5 cursor-pointer shadow-md shadow-rose-900/10"
            >
              <FaSignOutAlt className="w-3.5 h-3.5" /> SAIR
            </button>
          </div>
        ) : (
          <Link 
            to="/login" 
            className={`text-sm tracking-widest font-bold px-5 py-2.5 rounded-xl transition-all duration-300 ${
              isActive('/login')
                ? 'bg-teal-300 text-teal-950 font-extrabold shadow-md shadow-teal-900/20'
                : 'bg-white hover:bg-teal-50 text-[#0F7A73] hover:shadow-lg shadow-sm font-semibold'
            }`}
          >
            LOGIN
          </Link>
        )}
      </nav>

      {/* MENU HAMBÚRGUER MOBILE TOGGLE */}
      <button
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        className="flex md:hidden text-white hover:text-teal-200 p-2 focus:outline-none transition-colors cursor-pointer"
        aria-label="Alternar menu"
      >
        {isMobileMenuOpen ? (
          <FaTimes className="w-6 h-6" />
        ) : (
          <FaBars className="w-6 h-6" />
        )}
      </button>

      {/* NAVEGAÇÃO MOBILE (Drawer Slide-Down) */}
      {isMobileMenuOpen && (
        <div className="absolute top-[80px] left-0 w-full bg-teal-950/98 backdrop-blur-lg border-b border-teal-800 shadow-2xl flex flex-col p-6 gap-5 md:hidden animate-[fadeIn_0.2s_ease-out] z-50">
          <Link
            to="/"
            className={`py-3 px-4 rounded-xl flex items-center gap-2.5 text-base font-medium transition-all ${
              isActive('/') 
                ? 'bg-teal-500/10 text-teal-300 font-bold border-l-4 border-teal-400' 
                : 'text-white/80 hover:text-white hover:bg-white/5'
            }`}
          >
            <FaHome className="w-4 h-4" /> Início
          </Link>

          <Link
            to="/Navegacao"
            className={`py-3 px-4 rounded-xl flex items-center gap-2.5 text-base font-medium transition-all ${
              isActive('/Navegacao') || isActive('/navegacao')
                ? 'bg-teal-500/10 text-teal-300 font-bold border-l-4 border-teal-400' 
                : 'text-white/80 hover:text-white hover:bg-white/5'
            }`}
          >
            <FaCompass className="w-4 h-4" /> Navegar Catálogo
          </Link>

          {isLogado ? (
            <div className="flex flex-col gap-4 pt-3 border-t border-teal-800/80">
              <Link 
                to="/PainelControle" 
                className={`py-3 px-4 rounded-xl flex items-center gap-2.5 text-base font-bold transition-all ${
                  isActive('/PainelControle')
                    ? 'bg-teal-500/15 text-teal-300 border-l-4 border-teal-400'
                    : 'text-white/80 hover:text-white hover:bg-white/5'
                }`}
              >
                <FaUser className="w-4 h-4" /> Painel de Controle
              </Link>
              
              <button 
                onClick={handleSair}
                className="w-full text-white bg-rose-600 hover:bg-rose-700 py-3 rounded-xl transition-all font-bold text-sm tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-lg"
              >
                <FaSignOutAlt className="w-4 h-4" /> SAIR DA CONTA
              </button>
            </div>
          ) : (
            <div className="pt-3 border-t border-teal-800/80">
              <Link 
                to="/login" 
                className="w-full block text-center text-teal-950 bg-white hover:bg-teal-50 font-bold py-3.5 rounded-xl transition-all shadow-md"
              >
                LOGIN
              </Link>
            </div>
          )}
        </div>
      )}
    </header>
  );
};

export default Header;