import React, { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import {
  FaArrowLeft,
  FaAtom,
  FaCopy,
  FaDna,
  FaExclamationTriangle,
  FaFlask,
  FaLeaf,
  FaSeedling,
  FaVial,
} from "react-icons/fa";

const formatValue = (value, fallback = "Não informado") => {
  if (value === null || value === undefined || value === "") return fallback;
  return value;
};

const InfoCard = ({ icon, label, value, unit, tone = "teal" }) => {
  const tones = {
    teal: "bg-teal-50 text-teal-700 border-teal-100",
    emerald: "bg-emerald-50 text-emerald-700 border-emerald-100",
    cyan: "bg-cyan-50 text-cyan-700 border-cyan-100",
    slate: "bg-slate-50 text-slate-700 border-slate-200",
  };

  return (
    <div className="bg-white border border-slate-200/80 rounded-2xl p-4 shadow-[0_4px_20px_rgba(0,0,0,0.015)]">
      <div className="flex items-start justify-between gap-3">
        <div>
          <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400 block mb-1">
            {label}
          </span>
          <span className="text-lg sm:text-xl font-bold text-slate-800 break-words">
            {formatValue(value)}
            {value !== null && value !== undefined && value !== "" && unit && (
              <span className="text-xs font-normal text-slate-400 ml-1">{unit}</span>
            )}
          </span>
        </div>
        <div className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${tones[tone]}`}>
          {React.createElement(icon, { className: "w-4 h-4" })}
        </div>
      </div>
    </div>
  );
};

const PropertyCard = ({ label, code, value, unit }) => (
  <div className="bg-slate-50/80 border border-slate-200/70 rounded-2xl p-4">
    <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400 block">
      {label}
    </span>
    <span className="text-xs font-mono text-teal-700 block mt-0.5">{code}</span>
    <p className="text-xl font-bold text-slate-800 mt-3">
      {formatValue(value)}
      {value !== null && value !== undefined && value !== "" && unit && (
        <span className="text-xs font-normal text-slate-400 ml-1">{unit}</span>
      )}
    </p>
  </div>
);

const TagList = ({ label, values, tone = "teal", italic = false }) => {
  const tones = {
    teal: "bg-teal-50 text-teal-700 border-teal-100",
    emerald: "bg-emerald-50 text-emerald-700 border-emerald-100",
    cyan: "bg-cyan-50 text-cyan-700 border-cyan-100",
  };

  const items = Array.isArray(values) ? values.filter(Boolean) : [];

  return (
    <div>
      <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400 block mb-2">
        {label}
      </span>
      {items.length > 0 ? (
        <div className="flex flex-wrap gap-2">
          {items.map((item) => (
            <span
              key={item}
              className={`inline-flex items-center border px-3 py-1 rounded-full text-xs font-semibold ${tones[tone]} ${italic ? "italic" : ""}`}
            >
              {item}
            </span>
          ))}
        </div>
      ) : (
        <span className="text-sm text-slate-400 italic">Não informado</span>
      )}
    </div>
  );
};

const MoleculeDisplay = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [moleculeData, setMoleculeData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const fetchMoleculeData = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const response = await axios.get(`http://localhost:3000/public/substances/${id}`);
        setMoleculeData(response.data);
      } catch (err) {
        console.error("Erro ao buscar detalhes:", err);
        setError("Não foi possível carregar a ficha técnica desta substância.");
      } finally {
        setIsLoading(false);
      }
    };

    if (id) fetchMoleculeData();
  }, [id]);

  const quickStats = useMemo(() => {
    if (!moleculeData) return [];

    return [
      {
        icon: FaAtom,
        label: "Fórmula",
        value: moleculeData.formula_molecular,
        tone: "teal",
      },
      {
        icon: FaVial,
        label: "Peso Molecular",
        value: moleculeData.mw,
        unit: "g/mol",
        tone: "emerald",
      },
      {
        icon: FaDna,
        label: "Lipofilicidade",
        value: moleculeData.mlogp,
        tone: "cyan",
      },
      {
        icon: FaFlask,
        label: "Área Polar",
        value: moleculeData.tpsa,
        unit: "Å²",
        tone: "slate",
      },
    ];
  }, [moleculeData]);

  const handleCopySmiles = async () => {
    if (!moleculeData?.smile) return;

    try {
      await navigator.clipboard.writeText(moleculeData.smile);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch (err) {
      console.error("Erro ao copiar SMILES:", err);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-50/50 px-4 py-10">
        <div className="max-w-6xl mx-auto animate-pulse space-y-6">
          <div className="h-10 bg-slate-200 rounded-xl w-36" />
          <div className="bg-white border border-slate-200/80 rounded-3xl p-6 md:p-8 space-y-5">
            <div className="h-5 bg-teal-100 rounded-full w-32" />
            <div className="h-10 bg-slate-200 rounded-xl w-2/3 max-w-xl" />
            <div className="h-4 bg-slate-200 rounded w-1/2 max-w-lg" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((item) => (
              <div key={item} className="h-28 bg-white border border-slate-200/80 rounded-2xl" />
            ))}
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
            <div className="lg:col-span-3 h-96 bg-white border border-slate-200/80 rounded-3xl" />
            <div className="lg:col-span-2 h-96 bg-white border border-slate-200/80 rounded-3xl" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !moleculeData) {
    return (
      <div className="min-h-screen bg-slate-50/50 px-4 py-16 flex items-start justify-center">
        <div className="bg-white border border-slate-200/80 rounded-3xl p-8 max-w-xl w-full text-center shadow-[0_8px_30px_rgba(0,0,0,0.02)]">
          <div className="w-14 h-14 rounded-2xl bg-rose-50 text-rose-600 border border-rose-100 flex items-center justify-center mx-auto mb-5">
            <FaExclamationTriangle className="w-5 h-5" />
          </div>
          <h1 className="text-2xl font-bold text-slate-800 mb-2">Ficha indisponível</h1>
          <p className="text-sm text-slate-500 font-light leading-relaxed mb-6">
            {error || "Substância não encontrada no banco de dados."}
          </p>
          <button
            onClick={() => navigate("/navegacao")}
            className="inline-flex items-center justify-center gap-2 bg-teal-600 hover:bg-teal-700 text-white px-5 py-3 rounded-2xl text-sm font-semibold transition-all cursor-pointer"
          >
            <FaArrowLeft className="w-3.5 h-3.5" />
            Voltar ao catálogo
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50/50 px-4 md:px-8 py-8 md:py-10">
      <div className="max-w-6xl mx-auto">
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 text-sm font-semibold text-teal-700 hover:text-teal-900 bg-white border border-slate-200/80 hover:border-teal-200 px-4 py-2.5 rounded-2xl shadow-sm transition-all cursor-pointer mb-6"
        >
          <FaArrowLeft className="w-3.5 h-3.5" />
          Voltar
        </button>

        <section className="bg-white border border-slate-200/80 rounded-3xl p-6 md:p-8 shadow-[0_8px_30px_rgba(0,0,0,0.02)] mb-6 overflow-hidden relative">
          <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-teal-600 via-emerald-500 to-cyan-500" />
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
            <div className="min-w-0">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-teal-50 border border-teal-200 rounded-full text-teal-700 text-[10px] font-bold uppercase tracking-widest mb-4">
                <FaLeaf className="w-3 h-3" />
                Ativo Natural
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-light tracking-tight text-slate-800 leading-tight break-words">
                <span className="font-extrabold text-teal-700">{formatValue(moleculeData.nome)}</span>
              </h1>
              <p className="text-sm sm:text-base text-slate-400 italic font-light mt-3 break-words max-w-3xl">
                {formatValue(moleculeData.nome_quimico)}
              </p>
            </div>

            <div className="bg-slate-50 border border-slate-200/80 rounded-2xl px-4 py-3 shrink-0">
              <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400 block">
                Registro
              </span>
              <span className="text-sm font-mono font-semibold text-slate-700">ID {moleculeData.id}</span>
            </div>
          </div>
        </section>

        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {quickStats.map((stat) => (
            <InfoCard key={stat.label} {...stat} />
          ))}
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          <main className="lg:col-span-3 space-y-6">
            <section className="bg-white border border-slate-200/80 rounded-3xl p-6 shadow-[0_4px_20px_rgba(0,0,0,0.015)]">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 bg-teal-50 text-teal-700 rounded-xl border border-teal-100 flex items-center justify-center">
                  <FaFlask className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs font-bold text-teal-600 uppercase tracking-widest block">
                    Parâmetros
                  </span>
                  <h2 className="text-xl font-bold text-slate-800">Propriedades físico-químicas</h2>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                <PropertyCard label="Peso Molecular" code="MW" value={moleculeData.mw} unit="g/mol" />
                <PropertyCard label="Lipofilicidade" code="MLOGP" value={moleculeData.mlogp} />
                <PropertyCard label="Doadores H-Bond" code="nHBDon" value={moleculeData.nhbdon} />
                <PropertyCard label="Aceitadores H-Bond" code="nHBAcc" value={moleculeData.nhbacc} />
                <PropertyCard label="Pontes Rotacionáveis" code="RBN" value={moleculeData.rbn} />
                <PropertyCard label="Área Polar" code="TPSA" value={moleculeData.tpsa} unit="Å²" />
              </div>
            </section>

            <section className="bg-white border border-slate-200/80 rounded-3xl p-6 shadow-[0_4px_20px_rgba(0,0,0,0.015)]">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-cyan-50 text-cyan-700 rounded-xl border border-cyan-100 flex items-center justify-center">
                    <FaDna className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-cyan-600 uppercase tracking-widest block">
                      Estrutura
                    </span>
                    <h2 className="text-xl font-bold text-slate-800">SMILES</h2>
                  </div>
                </div>

                <button
                  onClick={handleCopySmiles}
                  disabled={!moleculeData.smile}
                  className="inline-flex items-center justify-center gap-2 bg-slate-100 hover:bg-slate-200 disabled:opacity-50 disabled:cursor-not-allowed text-slate-700 px-4 py-2.5 rounded-2xl text-xs font-semibold transition-all cursor-pointer"
                >
                  <FaCopy className="w-3.5 h-3.5" />
                  {copied ? "Copiado" : "Copiar"}
                </button>
              </div>

              <p className="font-mono text-sm text-slate-700 bg-slate-950/[0.03] border border-slate-200 rounded-2xl p-4 leading-relaxed break-all">
                {formatValue(moleculeData.smile)}
              </p>
            </section>
          </main>

          <aside className="lg:col-span-2 space-y-6">
            <section className="bg-white border border-slate-200/80 rounded-3xl p-6 shadow-[0_4px_20px_rgba(0,0,0,0.015)]">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-emerald-50 text-emerald-700 rounded-xl border border-emerald-100 flex items-center justify-center">
                  <FaSeedling className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest block">
                    Evidências
                  </span>
                  <h2 className="text-xl font-bold text-slate-800">Perfil</h2>
                </div>
              </div>

              <div className="space-y-5">
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400 block mb-2">
                    Atividade biológica
                  </span>
                  <p className="text-sm text-slate-600 leading-relaxed font-light">
                    {formatValue(moleculeData.atividade_biologica)}
                  </p>
                </div>

                <div className="pt-5 border-t border-slate-100">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400 block mb-2">
                    Uso tradicional
                  </span>
                  <p className="text-sm text-slate-600 leading-relaxed font-light italic">
                    {formatValue(moleculeData.uso_tradicional)}
                  </p>
                </div>
              </div>
            </section>

            <section className="bg-white border border-slate-200/80 rounded-3xl p-6 shadow-[0_4px_20px_rgba(0,0,0,0.015)]">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 bg-teal-50 text-teal-700 rounded-xl border border-teal-100 flex items-center justify-center">
                  <FaLeaf className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs font-bold text-teal-600 uppercase tracking-widest block">
                    Taxonomia
                  </span>
                  <h2 className="text-xl font-bold text-slate-800">Origem</h2>
                </div>
              </div>

              <div className="space-y-5">
                <TagList label="Família" values={moleculeData.familia} tone="teal" />
                <TagList label="Gênero" values={moleculeData.genero} tone="emerald" italic />
                <TagList label="Espécie" values={moleculeData.especie} tone="cyan" italic />
              </div>
            </section>
          </aside>
        </div>

        <p className="text-center text-[11px] text-slate-400 font-light mt-8">
          Dados extraídos do banco NaturaPREDICT.
        </p>
      </div>
    </div>
  );
};

export default MoleculeDisplay;
