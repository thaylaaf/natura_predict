import React, { useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import SearchBar from './SearchBar'; 
import { FaCompass, FaChevronRight, FaDatabase, FaInfoCircle, FaSyncAlt } from 'react-icons/fa';

const SearchContainer = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false); 
  const [searchPerformed, setSearchPerformed] = useState(false); 

  const quickTags = [
    { label: 'Terpenos', value: 'Terpeno' },
    { label: 'Flavonoides', value: 'Flavonoide' },
    { label: 'Limoneno', value: 'Limoneno' },
    { label: 'Cafeína', value: 'Cafeína' },
    { label: 'Antioxidante', value: 'Antioxidante' },
    { label: 'Anti-inflamatório', value: 'Anti-inflamatório' }
  ];

  // Limpa os avisos da barra de pesquisa ao digitar
  const handleInputChange = (newValue) => {
    setSearchTerm(newValue);
    
    // Se o usuário está digitando, a busca anterior "expirou"
    setSearchPerformed(false); 
    setError(false);

    // Limpa os resultados se o campo ficar vazio
    if (newValue.trim() === '') {
      setResults([]);
    }
  };

  const executeSearch = async (termToSearch) => {
    if (!termToSearch) return;

    setLoading(true);
    setError(false);
    setSearchPerformed(false); 

    try {
      const response = await axios.get(`http://localhost:3000/public/substances/suggestions`, {
        params: { termo: termToSearch }
      });
      
      setResults(response.data);
      setSearchPerformed(true); 
    } catch (error) {
      console.error("Erro ao buscar no banco de dados:", error);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = () => {
    executeSearch(searchTerm.trim());
  };

  const handleTagClick = (tagValue) => {
    setSearchTerm(tagValue);
    executeSearch(tagValue);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    handleSearch();
  };

  return (
    <div className="w-full max-w-3xl mx-auto">
      <form onSubmit={handleSubmit} className="flex flex-col items-center gap-4 w-full">
        
        {/* Barra de Pesquisa */}
        <div className="w-full">
          <SearchBar 
            searchTerm={searchTerm} 
            setSearchTerm={handleInputChange} 
            placeholder="Nome, fórmula, SMILES ou uso tradicional..."
          />
        </div>

        {/* Sugestões de Busca Rápida (Tags) */}
        <div className="flex flex-wrap items-center justify-center gap-2 mt-1 px-4">
          <span className="text-xs text-slate-400 font-light flex items-center gap-1 mr-1">
            <FaCompass className="w-3.5 h-3.5" /> Pesquisas rápidas:
          </span>
          {quickTags.map((tag) => (
            <button
              key={tag.label}
              type="button"
              onClick={() => handleTagClick(tag.value)}
              className="px-3.5 py-1 text-xs bg-slate-100 hover:bg-teal-50 text-slate-600 hover:text-teal-700 rounded-full border border-slate-200 hover:border-teal-200 transition-all duration-200 cursor-pointer font-light"
            >
              {tag.label}
            </button>
          ))}
        </div>

        {/* Botão de Submissão Principal */}
        <button 
          type="submit"
          disabled={loading}
          className="mt-3 px-12 py-3 bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white rounded-xl shadow-lg shadow-teal-600/10 hover:shadow-teal-600/20 active:scale-[0.98] transition-all disabled:opacity-50 font-medium text-base cursor-pointer tracking-wide flex items-center gap-2"
        >
          {loading ? (
            <>
              <FaSyncAlt className="w-4 h-4 animate-spin" />
              Buscando...
            </>
          ) : 'Buscar PNs'}
        </button>
      </form>

      {/* Resultados e Estados (Erro / Vazio / Resultados) */}
      <div className="w-full mt-8">
        
        {error && (
          <div className="p-4 bg-rose-50 border border-rose-200/80 text-rose-700 rounded-2xl text-center text-sm shadow-sm flex items-center justify-center gap-2">
            ⚠️ Ocorreu um problema ao conectar com o servidor. Certifique-se de que o backend está ativo.
          </div>
        )}

        {searchPerformed && results.length === 0 && !error && (
          <div className="p-8 bg-slate-50/50 border border-dashed border-slate-300 text-slate-500 rounded-2xl text-center shadow-sm">
            <p className="text-base font-light text-slate-600 mb-1">
              Nenhuma substância encontrada para "<span className="font-medium text-slate-800">{searchTerm}</span>".
            </p>
            <p className="text-xs text-slate-400 font-light">
              Tente utilizar termos mais genéricos, fórmulas ou busque no menu superior.
            </p>
          </div>
        )}

        {results.length > 0 && (
          <div className="space-y-3">
            <h3 className="text-xs font-bold text-slate-400 tracking-wider uppercase px-1 mb-2 flex items-center gap-1.5">
              <FaDatabase className="w-3 h-3" /> Resultados Encontrados ({results.length})
            </h3>
            <div className="grid grid-cols-1 gap-3">
              {results.map((item) => (
                <Link 
                  to={`/substance/${item.id}`} 
                  key={item.id} 
                  className="no-underline block group"
                >
                  <div className="p-5 bg-white border border-slate-200/80 rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.02)] hover:border-teal-500 hover:shadow-[0_8px_30px_rgb(0,0,0,0.05)] active:scale-[0.99] transition-all duration-300 flex justify-between items-center cursor-pointer">
                    <div className="flex flex-col gap-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-semibold text-teal-700 group-hover:text-teal-600 text-lg group-hover:underline transition-colors leading-tight">
                          {item.nome}
                        </span>
                        
                        {item.formula_molecular && (
                          <span className="text-xs font-mono bg-slate-100 text-slate-600 px-2 py-0.5 rounded-md">
                            {item.formula_molecular}
                          </span>
                        )}
                      </div>
                      
                      {item.familia && item.familia.length > 0 && (
                        <div className="flex flex-wrap gap-1 mt-0.5">
                          {item.familia.map((f, i) => (
                            <span key={i} className="text-[10px] uppercase font-bold text-slate-400 bg-slate-50 px-2 py-0.5 rounded border border-slate-200/50">
                              {f}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                    
                    <div className="flex items-center gap-1.5 text-teal-600 font-medium text-sm group-hover:translate-x-1 transition-transform">
                      <span className="hidden sm:inline">Ver detalhes</span>
                      <FaChevronRight className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchContainer;