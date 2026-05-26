import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import SearchBar from "../components/SearchBar";
import { 
  FaLeaf, FaFileDownload, FaSearch, FaFlask, FaDna, FaChevronRight, FaDatabase, FaTable 
} from "react-icons/fa";

function Navegacao() {
  const [substances, setSubstances] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  const filteredSubstances = substances.filter((sub) => {
    if (!searchTerm.trim()) return true;

    const terms = searchTerm
      .toLowerCase()
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    if (terms.length === 0) return true;

    return terms.some((term) => {
      return (
        sub.nome?.toLowerCase().includes(term) ||
        sub.nome_quimico?.toLowerCase().includes(term) ||
        sub.formula_molecular?.toLowerCase().includes(term) ||
        sub.smile?.toLowerCase().includes(term) ||
        sub.familia?.some((f) => f.toLowerCase().includes(term)) ||
        sub.genero?.some((g) => g.toLowerCase().includes(term)) ||
        sub.especie?.some((e) => e.toLowerCase().includes(term)) ||
        sub.uso_tradicional?.toLowerCase().includes(term)
      );
    });
  });

  const handleExportCSV = () => {
    if (filteredSubstances.length === 0) {
      alert("Nenhuma substância para exportar.");
      return;
    }

    const escapeCSV = (value) => {
      if (value == null) return "";
      const stringValue = String(value);
      if (
        stringValue.includes(",") ||
        stringValue.includes('"') ||
        stringValue.includes("\n")
      ) {
        return `"${stringValue.replace(/"/g, '""')}"`;
      }
      return stringValue;
    };

    const formatArray = (arr) => {
      if (!Array.isArray(arr) || arr.length === 0) return "";
      return arr.join("; ");
    };

    const headers = [
      "ID",
      "Nome",
      "Nome Químico",
      "Fórmula Molecular",
      "SMILES",
      "Peso Molecular (MW)",
      "Lipofilicidade (MLOGP)",
      "Doadores H-Bond (nHBDon)",
      "Aceitadores H-Bond (nHBAcc)",
      "Pontes Rotacionáveis (RBN)",
      "Área Polar (TPSA)",
      "Família",
      "Gênero",
      "Espécie",
      "Atividade Biológica",
      "Uso Tradicional",
    ];

    const rows = filteredSubstances.map((sub) => [
      escapeCSV(sub.id),
      escapeCSV(sub.nome),
      escapeCSV(sub.nome_quimico),
      escapeCSV(sub.formula_molecular),
      escapeCSV(sub.smile),
      escapeCSV(sub.mw),
      escapeCSV(sub.mlogp),
      escapeCSV(sub.nhbdon),
      escapeCSV(sub.nhbacc),
      escapeCSV(sub.rbn),
      escapeCSV(sub.tpsa),
      escapeCSV(formatArray(sub.familia)),
      escapeCSV(formatArray(sub.genero)),
      escapeCSV(formatArray(sub.especie)),
      escapeCSV(sub.atividade_biologica),
      escapeCSV(sub.uso_tradicional),
    ]);

    const csvContent = [
      headers.join(","),
      ...rows.map((row) => row.join(",")),
    ].join("\n");

    const blob = new Blob(["\ufeff" + csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    const fileName = `substancias_filtradas_${new Date().toISOString().slice(0, 10)}.csv`;

    link.setAttribute("href", url);
    link.setAttribute("download", fileName);
    link.style.display = "none";

    document.body.appendChild(link);
    link.click();

    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  useEffect(() => {
    const fetchSubstances = async () => {
      try {
        const response = await axios.get(
          "http://localhost:3000/public/substances",
        );
        setSubstances(response.data);
      } catch (error) {
        console.error("Erro ao carregar substâncias:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchSubstances();
  }, []);

  return (
    <div className="bg-slate-50/50 min-h-screen py-10 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        
        {/* CABEÇALHO DA PÁGINA */}
        <div className="bg-white border border-slate-200/80 rounded-3xl p-6 md:p-8 shadow-[0_8px_30px_rgb(0,0,0,0.02)] mb-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-teal-50 border border-teal-200 rounded-full text-teal-700 text-xs font-semibold uppercase tracking-wider">
              <FaDatabase className="w-3 h-3" /> Banco de Dados Ativo
            </div>
            <h1 className="text-3xl font-light text-slate-800 tracking-tight">
              Catálogo de Ativos Naturais
            </h1>
            <p className="text-slate-400 text-sm font-light">
              Explore fichas técnicas de PNs.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto items-stretch sm:items-center shrink-0">
            <div className="w-full sm:w-72">
              <SearchBar
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
                placeholder="Filtrar por nome, fórmula..."
              />
            </div>
            <button
              onClick={handleExportCSV}
              className="flex items-center justify-center gap-2 bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white px-5 py-3 rounded-2xl font-medium shadow-md shadow-teal-900/10 hover:shadow-teal-900/15 transition-all duration-300 cursor-pointer active:scale-98 shrink-0 text-sm"
            >
              <FaFileDownload className="w-4 h-4" />
              Exportar CSV
            </button>
          </div>
        </div>

        {/* LISTAGEM DE SUBSTÂNCIAS COM CARREGAMENTO SKELETON */}
        {loading ? (
          // Grid de Skeletons animando com efeito de pulso
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="bg-white border border-slate-200/60 rounded-2xl p-6 shadow-sm animate-pulse space-y-4">
                <div className="h-6 bg-slate-200 rounded w-2/3" />
                <div className="h-4 bg-slate-200 rounded w-1/2" />
                <div className="space-y-2 pt-2">
                  <div className="h-3 bg-slate-200 rounded w-full" />
                  <div className="h-3 bg-slate-200 rounded w-5/6" />
                </div>
                <div className="h-4 bg-slate-200 rounded w-1/4 pt-4" />
              </div>
            ))}
          </div>
        ) : filteredSubstances.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredSubstances.map((sub) => (
              <Link
                to={`/substance/${sub.id}`}
                key={sub.id}
                className="group block bg-white border border-slate-200/80 rounded-2xl p-6 shadow-[0_4px_20px_rgba(0,0,0,0.015)] hover:shadow-md hover:border-teal-500 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Badge Taxonômica Superior */}
                  <div className="flex justify-between items-start mb-3 gap-2">
                    <span className="inline-flex items-center gap-1 text-[10px] uppercase font-bold text-slate-400 bg-slate-100 px-2 py-0.5 rounded">
                      <FaLeaf className="w-2.5 h-2.5 text-emerald-500" /> Produto Natural
                    </span>
                    {sub.formula_molecular && (
                      <span className="text-[10px] font-mono bg-teal-50 text-teal-700 px-2 py-0.5 rounded border border-teal-100">
                        {sub.formula_molecular}
                      </span>
                    )}
                  </div>

                  <h2 className="text-xl font-bold text-slate-800 group-hover:text-teal-700 transition-colors leading-tight mb-1">
                    {sub.nome}
                  </h2>
                  
                  {sub.nome_quimico && (
                    <p className="text-slate-400 text-xs truncate italic mb-4 font-light">
                      {sub.nome_quimico}
                    </p>
                  )}

                  {sub.familia && sub.familia.length > 0 && (
                    <div className="flex flex-wrap gap-1 mb-4">
                      {sub.familia.map((f, index) => (
                        <span key={index} className="text-[10px] uppercase font-semibold text-slate-500 bg-slate-50 border border-slate-200/60 px-2 py-0.5 rounded-md">
                          {f}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-teal-700 font-semibold text-xs mt-4">
                  <span className="text-[10px] text-slate-400 font-mono font-light">ID: {sub.id}</span>
                  <span className="group-hover:translate-x-1 transition-transform flex items-center gap-1">
                    Ver ficha técnica <FaChevronRight className="w-2.5 h-2.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          /* Estado de Busca Sem Resultados */
          <div className="bg-white border border-slate-200/80 rounded-3xl p-16 text-center shadow-[0_8px_30px_rgb(0,0,0,0.015)] max-w-xl mx-auto">
            <div className="w-16 h-16 bg-slate-50 text-slate-400 rounded-full flex items-center justify-center mx-auto mb-4 border border-slate-100">
              <FaFlask className="w-6 h-6" />
            </div>
            <h2 className="text-xl font-bold text-slate-800 mb-1">
              {substances.length === 0 ? "Catálogo Vazio" : "Nenhum ativo encontrado"}
            </h2>
            <p className="text-slate-400 text-sm font-light leading-relaxed mb-6">
              {substances.length === 0 
                ? "Nenhuma substância está cadastrada no sistema neste momento." 
                : `Não encontramos nenhum resultado correspondente ao termo "${searchTerm}".`}
            </p>
            {substances.length > 0 && (
              <button 
                onClick={() => setSearchTerm("")}
                className="px-6 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-xl transition-all cursor-pointer"
              >
                Limpar Busca
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default Navegacao;
