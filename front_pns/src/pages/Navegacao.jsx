import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import SearchBar from "../components/SearchBar";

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

    // Função auxiliar para escapar valores CSV
    const escapeCSV = (value) => {
      if (value == null) return "";
      const stringValue = String(value);
      // Se contém vírgula, aspas ou quebra de linha, envolve em aspas e duplica aspas internas
      if (
        stringValue.includes(",") ||
        stringValue.includes('"') ||
        stringValue.includes("\n")
      ) {
        return `"${stringValue.replace(/"/g, '""')}"`;
      }
      return stringValue;
    };

    // Função auxiliar para processar arrays
    const formatArray = (arr) => {
      if (!Array.isArray(arr) || arr.length === 0) return "";
      return arr.join("; ");
    };

    // Cabeçalhos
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

    // Linhas de dados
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

    // Monta o conteúdo CSV
    const csvContent = [
      headers.join(","),
      ...rows.map((row) => row.join(",")),
    ].join("\n");

    // Cria e baixa o arquivo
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

    // Cleanup
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  useEffect(() => {
    const fetchSubstances = async () => {
      try {
        // Mesma rota pública que o Painel usa para listar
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

  if (loading)
    return (
      <div className="p-20 text-center text-teal-700 font-bold">
        Carregando catálogo...
      </div>
    );

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4 border-b pb-4">
        <h1 className="text-3xl font-light text-[#0F7A73]">
          Catálogo de Ativos Naturais
        </h1>
        <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto items-stretch sm:items-center">
          <div className="w-full sm:w-80">
            <SearchBar
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
              placeholder="Filtrar catálogo..."
            />
          </div>
          <button
            onClick={handleExportCSV}
            className="flex items-center justify-center gap-2 bg-[#0F7A73] hover:bg-[#0A5A53] text-white px-4 py-2 rounded-lg font-medium shadow-sm transition"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
              />
            </svg>
            Exportar CSV
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredSubstances.map((sub) => (
          <Link
            to={`/substance/${sub.id}`}
            key={sub.id}
            className="group block bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md hover:border-[#0F7A73] transition-all"
          >
            <h2 className="text-xl font-bold text-[#0F7A73] group-hover:underline mb-2">
              {sub.nome}
            </h2>
            <p className="text-sm text-gray-600 mb-4 italic">
              {sub.familia?.join(", ")}
            </p>
            <div className="text-xs text-gray-400 font-mono">
              {sub.formula_molecular}
            </div>
            <div className="mt-4 text-right text-[#0F7A73] font-medium text-sm">
              Ver ficha técnica →
            </div>
          </Link>
        ))}
      </div>

      {substances.length === 0 ? (
        <div className="text-center p-20 text-gray-500">
          Nenhuma substância cadastrada no momento.
        </div>
      ) : filteredSubstances.length === 0 ? (
        <div className="text-center p-20 text-gray-500 italic">
          Nenhuma substância encontrada para "{searchTerm}".
        </div>
      ) : null}
    </div>
  );
}

export default Navegacao;
