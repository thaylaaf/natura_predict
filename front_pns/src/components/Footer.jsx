import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import LAAB_LOGO from '../assets/LAAB_CASE.png';
import ufs_logo from '../assets/logo_ufs.png';
import { FaLeaf, FaMapMarkerAlt } from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const location = useLocation();
  const [isAdminLogged, setIsAdminLogged] = useState(false);

  const updateAdminVisibility = () => {
    const token = localStorage.getItem('token');
    const nivel = localStorage.getItem('nivel');
    setIsAdminLogged(!!token && ['administrador', 'super_administrador'].includes(nivel));
  };

  useEffect(() => {
    updateAdminVisibility();

    window.addEventListener('storage', updateAdminVisibility);
    return () => window.removeEventListener('storage', updateAdminVisibility);
  }, [location]);

  const scrollToTop = () => {
    window.setTimeout(() => {
      window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
    }, 0);
  };

  return (
    <footer className="w-full bg-slate-900 text-slate-300 border-t border-slate-800">
      
      {/* Linha de acento de gradiente superior */}
      <div className="h-1 w-full bg-gradient-to-r from-teal-600 via-emerald-500 to-teal-700" />
      
      <div className="max-w-6xl mx-auto px-6 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          
          {/* Coluna 1: Sobre a Plataforma */}
          <div className="space-y-4">
            <Link to="/" onClick={scrollToTop} className="flex items-center gap-2 text-white hover:opacity-90 transition-opacity">
              <FaLeaf className="w-5 h-5 text-teal-400" />
              <span className="text-lg font-bold tracking-wide">
                Natura<span className="font-light text-teal-300">PREDICT</span>
              </span>
            </Link>
            <p className="text-xs sm:text-sm text-slate-400 font-light leading-relaxed">
              Plataforma científica dedicada ao mapeamento, catalogação e predição computacional de Produtos Naturais.
            </p>
          </div>

          {/* Coluna 2: Links Rápidos */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold uppercase text-slate-400 tracking-widest">
              Navegação
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm font-light">
              <li>
                <Link to="/" onClick={scrollToTop} className="text-slate-400 hover:text-teal-400 transition-colors">
                  Início
                </Link>
              </li>
              <li>
                <Link to="/Navegacao" onClick={scrollToTop} className="text-slate-400 hover:text-teal-400 transition-colors">
                  Navegar no Catálogo
                </Link>
              </li>
              <li>
                <Link to="/login" onClick={scrollToTop} className="text-slate-400 hover:text-teal-400 transition-colors">
                  Acesso Administrativo (Login)
                </Link>
              </li>
              {isAdminLogged && (
                <li>
                  <Link to="/PainelControle" onClick={scrollToTop} className="text-slate-400 hover:text-teal-400 transition-colors">
                    Painel de Controle
                  </Link>
                </li>
              )}
            </ul>
          </div>

          {/* Coluna 3: Institucional e Marcas */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold uppercase text-slate-400 tracking-widest">
              Realização Institucional
            </h4>
            
            <div className="flex flex-row items-center gap-4 max-w-xs">
              <img 
                src={LAAB_LOGO}
                alt="LAAB Logo" 
                className="h-10 md:h-12 w-auto object-contain"
              />
              
              <img 
                src={ufs_logo}
                alt="UFS Logo" 
                className="h-10 md:h-12 w-auto object-contain"
              />
            </div>

            <div className="text-[11px] sm:text-xs text-slate-400 font-light space-y-1">
              <p className="font-semibold text-slate-300">
                Universidade Federal de Sergipe (UFS)
              </p>
              <p>LAAB - Laboratório de Alimentos e Bebidas</p>
              <p>DFA/UFS - Departamento de Farmácia</p>
              <p className="flex items-center gap-1.5 mt-1 text-slate-500">
                <FaMapMarkerAlt className="w-3 h-3 text-slate-600" /> São Cristóvão, Sergipe, Brasil
              </p>
            </div>
          </div>

        </div>

        {/* Linha de Direitos Autorais */}
        <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row justify-between items-center text-[11px] sm:text-xs text-slate-500 gap-4">
          <p>© {currentYear} NaturaPREDICT. Todos os direitos reservados.</p>
          <p className="font-light">
            Desenvolvido para fins de pesquisa científica.
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
