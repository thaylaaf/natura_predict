import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import SearchContainer from '../components/SearchContainer';
import { 
  FaFlask, FaLeaf, FaDatabase, FaChartLine, FaArrowDown, 
  FaBookOpen, FaDna, FaSearch, FaChevronRight, FaHeartbeat, FaInfoCircle 
} from 'react-icons/fa';

const MOCK_COMPOUNDS = [
  {
    id: 'mock-resveratrol',
    nome: "Resveratrol",
    nome_quimico: "trans-3,5,4'-trihydroxystilbene",
    formula_molecular: "C14H12O3",
    familia: ["Stilbeno", "Polifenol"],
    uso_tradicional: "Cardioprotetor e antioxidante celular",
    atividade_biologica: "Forte ação antioxidante, antienvelhecimento e anti-inflamatória.",
    origem: "Uva roxa (Vitis vinifera)",
    mw: 228.25
  },
  {
    id: 'mock-curcumina',
    nome: "Curcumina",
    nome_quimico: "(1E,6E)-1,7-bis(4-hydroxy-3-methoxyphenyl)hepta-1,6-diene-3,5-dione",
    formula_molecular: "C21H20O6",
    familia: ["Curcuminoide", "Polifenol"],
    uso_tradicional: "Anti-inflamatório natural e cicatrizante",
    atividade_biologica: "Potente modulador inflamatório, antioxidante e imunomodulador.",
    origem: "Cúrcuma (Curcuma longa)",
    mw: 368.38
  },
  {
    id: 'mock-limoneno',
    nome: "Limoneno",
    nome_quimico: "1-methyl-4-(prop-1-en-2-yl)cyclohexene",
    formula_molecular: "C10H16",
    familia: ["Monoterpeno", "Terpeno"],
    uso_tradicional: "Flavorizante e ansiolítico na aromaterapia",
    atividade_biologica: "Agente antisséptico, estimulante imunológico e calmante suave.",
    origem: "Limão / Cascas Cítricas (Citrus sp.)",
    mw: 136.24
  },
  {
    id: 'mock-cafeina',
    nome: "Cafeína",
    nome_quimico: "1,3,7-Trimethylpurine-2,6-dione",
    formula_molecular: "C8H10N4O2",
    familia: ["Alcaloide", "Metilxantina"],
    uso_tradicional: "Estimulante físico e mental, foco",
    atividade_biologica: "Estimulante do sistema nervoso central, termogênico e cognitivo.",
    origem: "Café (Coffea arabica)",
    mw: 194.19
  }
];

function Home() {
  const [dbSubstances, setDbSubstances] = useState([]);
  const [loadingDb, setLoadingDb] = useState(true);
  const searchSectionRef = useRef(null);

  useEffect(() => {
    const fetchSubstances = async () => {
      try {
        const response = await axios.get("http://localhost:3000/public/substances");
        if (response.data && Array.isArray(response.data)) {
          setDbSubstances(response.data);
        }
      } catch (error) {
        console.error("Erro ao verificar substâncias no banco:", error);
      } finally {
        setLoadingDb(false);
      }
    };
    fetchSubstances();
  }, []);

  const handleScrollToSearch = () => {
    searchSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  // Se o banco tiver elementos, mostramos os quatro cadastros mais recentes. Caso contrário, usamos os fallbacks de amostra.
  const hasRealData = dbSubstances.length > 0;
  const recentCompounds = [...dbSubstances]
    .sort((a, b) => {
      const dateA = a.created_at ? new Date(a.created_at).getTime() : 0;
      const dateB = b.created_at ? new Date(b.created_at).getTime() : 0;

      if (dateA !== dateB) return dateB - dateA;
      return Number(b.id) - Number(a.id);
    })
    .slice(0, 4)
    .sort((a, b) => (a.nome || '').localeCompare(b.nome || '', 'pt-BR'));
  const displayCompounds = loadingDb ? [] : hasRealData ? recentCompounds : MOCK_COMPOUNDS;

  return (
    <div className="w-full bg-slate-50/50">
      
      {/* 1. SEÇÃO HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-teal-950 to-slate-900 text-white py-20 lg:py-28 px-4">
        {/* Efeitos visuais de fundo */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(20,184,166,0.15),transparent_45%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(16,185,129,0.1),transparent_40%)]" />
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl" />

        <div className="relative max-w-6xl mx-auto flex flex-col items-center text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-teal-500/10 border border-teal-500/30 rounded-full text-teal-400 text-xs font-medium mb-6 uppercase tracking-wider animate-pulse">
            <FaDna className="w-3.5 h-3.5" /> Ciência de Dados e PNs
          </div>

          {/* Título Principal */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-light tracking-tight leading-none mb-6">
            <span className="font-extrabold bg-gradient-to-r from-teal-400 to-emerald-400 bg-clip-text text-transparent">NaturaPREDICT</span>
            <span className="text-slate-200">:<br className="sm:hidden" /> Desenvolvida para revolucionar a análise de Produtos Naturais</span>
          </h1>

          {/* Subtítulo descritivo */}
          <p className="max-w-2xl text-slate-300 text-base sm:text-lg lg:text-xl font-light leading-relaxed mb-10 px-2">
            Ciência, dados e natureza em um só lugar
          </p>

          {/* Botões de Ação */}
          <div className="flex flex-col sm:flex-row gap-4 w-full justify-center px-4">
            <button 
              onClick={handleScrollToSearch}
              className="px-8 py-4 bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-600 hover:to-emerald-600 text-slate-900 hover:text-white font-semibold rounded-xl shadow-lg shadow-teal-500/10 hover:shadow-teal-500/20 transition-all duration-300 transform active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
            >
              Começar Pesquisa <FaArrowDown className="w-4 h-4" />
            </button>
            <Link 
              to="/navegacao"
              className="px-8 py-4 bg-white/10 hover:bg-white/15 border border-white/20 hover:border-white/30 text-white font-medium rounded-xl transition-all duration-300 flex items-center justify-center gap-2"
            >
              Explorar Catálogo <FaChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* 2. HUB DE BUSCA CENTRALIZADA */}
      <section ref={searchSectionRef} className="relative z-10 -mt-10 px-4 mb-16">
        <div className="max-w-4xl mx-auto bg-white/85 backdrop-blur-xl border border-slate-200/80 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.06)] p-6 sm:p-10">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-light text-slate-800 tracking-tight flex items-center justify-center gap-2 mb-2">
              <FaSearch className="w-5 h-5 text-teal-600" /> Painel de Análise e Busca
            </h2>
            <p className="text-sm font-light text-slate-400 max-w-md mx-auto">
              Digite propriedades, nomenclaturas ou clique em uma de nossas sugestões rápidas.
            </p>
          </div>
          <SearchContainer />
        </div>
      </section>

      {/* 3. VITRINE DE COMPOSTOS (Dinamico / Fallback) */}
      <section className="max-w-6xl mx-auto px-4 py-10 mb-16">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-3 border-b border-slate-200 pb-4">
          <div>
            <span className="text-xs font-bold text-teal-600 uppercase tracking-widest block mb-1">
              Fichas Científicas
            </span>
            <h2 className="text-3xl font-light tracking-tight text-slate-800">
              {loadingDb ? "Carregando Compostos" : hasRealData ? "Compostos Recentes" : "Compostos em Destaque"}
            </h2>
          </div>
          {!loadingDb && !hasRealData && (
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-50 border border-amber-200 rounded-lg text-amber-800 text-xs font-light shadow-sm">
              <FaInfoCircle className="w-3.5 h-3.5" /> Demonstração: Banco de dados inicial vazio.
            </div>
          )}
        </div>

        {loadingDb ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((item) => (
              <div key={item} className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-sm animate-pulse space-y-4">
                <div className="h-5 bg-slate-200 rounded w-2/3" />
                <div className="h-3 bg-slate-200 rounded w-1/2" />
                <div className="space-y-2 pt-2">
                  <div className="h-3 bg-slate-200 rounded w-full" />
                  <div className="h-3 bg-slate-200 rounded w-5/6" />
                </div>
                <div className="h-4 bg-slate-200 rounded w-1/3 mt-6" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {displayCompounds.map((comp) => (
            <Link
              to={String(comp.id).startsWith('mock-') ? '#' : `/substance/${comp.id}`}
              key={comp.id}
              onClick={(e) => {
                if (comp.id.startsWith('mock-')) {
                  e.preventDefault();
                  alert(`Esta é uma demonstração do composto "${comp.nome}". Os detalhes completos estarão disponíveis assim que o banco for povoado.`);
                }
              }}
              className="group block bg-white border border-slate-200/80 rounded-2xl p-6 shadow-sm hover:shadow-md hover:border-teal-500 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex justify-between items-start gap-2 mb-2">
                  <h3 className="text-xl font-bold text-slate-800 group-hover:text-teal-700 transition-colors">
                    {comp.nome}
                  </h3>
                  {comp.mw && (
                    <span className="text-[10px] font-mono bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded">
                      {comp.mw} g/mol
                    </span>
                  )}
                </div>
                
                <p className="text-xs text-slate-400 italic font-light mb-4">
                  {comp.origem || (Array.isArray(comp.familia) ? comp.familia.join(', ') : comp.familia)}
                </p>

                <p className="text-slate-600 text-xs leading-relaxed font-light line-clamp-3 mb-6">
                  {comp.atividade_biologica}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-teal-700 font-medium text-xs">
                <span>{comp.formula_molecular}</span>
                <span className="group-hover:translate-x-1 transition-transform flex items-center gap-1 font-semibold">
                  Ficha Técnica →
                </span>
              </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* 4. PILARES CIENTÍFICOS */}
      <section className="bg-slate-100/60 border-y border-slate-200/80 py-16 px-4 mb-16">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-xl mx-auto mb-12">
            <span className="text-xs font-bold text-teal-600 uppercase tracking-widest block mb-1">Tecnologia e Farmácia</span>
            <h2 className="text-3xl font-light text-slate-800 tracking-tight">Pilares da Nossa Plataforma</h2>
            <p className="text-sm font-light text-slate-400 mt-2">
              Unimos excelência acadêmica com acessibilidade digital para otimizar pesquisas e análises de compostos orgânicos.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white p-6 rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.01)] border border-slate-200/50 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-teal-50 text-teal-600 rounded-xl flex items-center justify-center mb-4">
                <FaFlask className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-semibold text-slate-800 mb-2">Propriedades Físico-Químicas</h3>
              <p className="text-slate-500 text-xs leading-relaxed font-light">
                Dados detalhados como peso molecular (MW), lipofilicidade (MLOGP), pontes rotacionáveis (RBN) e área de superfície polar (TPSA).
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.01)] border border-slate-200/50 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center mb-4">
                <FaLeaf className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-semibold text-slate-800 mb-2">Conexão Biológica</h3>
              <p className="text-slate-500 text-xs leading-relaxed font-light">
                Precisão taxonômica com indexação de família, gênero e espécie para cada PNs catalogado.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.01)] border border-slate-200/50 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-4">
                <FaDatabase className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-semibold text-slate-800 mb-2">Exportação Científica</h3>
              <p className="text-slate-500 text-xs leading-relaxed font-light">
                Extração rápida de relatórios formatados em planilhas CSV com um clique, facilitando o uso em softwares estatísticos.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.01)] border border-slate-200/50 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-cyan-50 text-cyan-600 rounded-xl flex items-center justify-center mb-4">
                <FaChartLine className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-semibold text-slate-800 mb-2">Modelos Preditivos<br />(em breve)</h3>
              <p className="text-slate-500 text-xs leading-relaxed font-light">
                Integração do modelo QSAR, permitindo a realização de análises preditivas de forma automatizada e eficiente.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* 5. SEÇÃO DE ESTATÍSTICAS */}
      <section className="max-w-5xl mx-auto px-4 py-8 mb-20 text-center">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 md:gap-4 p-8 bg-gradient-to-br from-teal-900 to-slate-900 rounded-3xl text-white shadow-xl">
          <div className="flex flex-col items-center">
            <span className="text-3xl sm:text-4xl font-extrabold text-teal-300">100%</span>
            <span className="text-xs sm:text-sm text-slate-300 font-light mt-1">Acesso científico</span>
          </div>
          <div className="flex flex-col items-center border-l border-slate-700/50">
            <span className="text-3xl sm:text-4xl font-extrabold text-teal-300">24/7</span>
            <span className="text-xs sm:text-sm text-slate-300 font-light mt-1">Disponibilidade</span>
          </div>
        </div>
      </section>

    </div>
  );
}

export default Home;
