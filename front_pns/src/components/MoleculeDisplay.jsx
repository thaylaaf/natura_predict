import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const MoleculeDisplay = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [moleculeData, setMoleculeData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchMoleculeData = async () => {
      try {
        setIsLoading(true);
        const response = await axios.get(`http://localhost:3000/public/substances/${id}`);
        setMoleculeData(response.data);
      } catch (err) {
        console.error("Erro ao buscar detalhes:", err);
        setError("Não foi possível conectar ao servidor.");
      } finally {
        setIsLoading(false);
      }
    };

    if (id) fetchMoleculeData();
  }, [id]);

  if (isLoading) return <div className="text-center p-20 text-[#0F7A73]">Carregando ficha técnica...</div>;
  
  if (error || !moleculeData) {
    return (
      <div className="text-center p-20">
        <p className="text-red-600 font-bold">{error || "Substância não encontrada."}</p>
        <button onClick={() => navigate('/')} className="mt-4 text-[#0F7A73] underline">Voltar para a busca</button>
      </div>
    );
  }

  return (
    <div className="bg-white p-8 rounded-xl shadow-xl w-full max-w-5xl mx-auto my-10 border border-gray-100">
      <button 
        onClick={() => navigate(-1)} 
        className="text-[#0F7A73] mb-6 hover:font-bold transition-all flex items-center gap-2"
      >
        ← Voltar
      </button>

      <div className="border-b-4 border-[#0F7A73] mb-8 pb-4">
        <h1 className="text-4xl font-extrabold text-[#0F7A73] capitalize">
          {moleculeData.nome}
        </h1>
        <p className="text-gray-500 italic mt-1 text-lg">{moleculeData.nome_quimico}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Fórmula molecular, estrutura, propriedades físico quimicas (organizadas do lado direito)*/}
        <div className="space-y-6">
          <section className="bg-slate-50 p-5 rounded-lg border-l-4 border-teal-500">
            <h2 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-2">Fórmula Molecular</h2>
            <p className="text-xl font-semibold text-gray-800">{moleculeData.formula_molecular}</p>
          </section>

          <section className="bg-slate-50 p-5 rounded-lg border-l-4 border-teal-500">
            <h2 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-2">Estrutura SMILES</h2>
            <p className="text-sm font-mono break-all bg-white p-3 rounded border text-gray-700">
              {moleculeData.smile}
            </p>
          </section>

          <section className="bg-slate-50 p-5 rounded-lg border-l-4 border-teal-500">
            <h2 className="text-sm font-bold text-teal-700 uppercase tracking-widest mb-3">Propriedades Físico-Químicas</h2>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white p-3 rounded border border-gray-100 shadow-sm">
                <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider block">Peso Molecular (MW)</span>
                <span className="text-base font-bold text-gray-800">{moleculeData.mw} <span className="text-xs font-normal text-gray-500">g/mol</span></span>
              </div>
              <div className="bg-white p-3 rounded border border-gray-100 shadow-sm">
                <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider block">Lipofilicidade (MLOGP)</span>
                <span className="text-base font-bold text-gray-800">{moleculeData.mlogp}</span>
              </div>
              <div className="bg-white p-3 rounded border border-gray-100 shadow-sm">
                <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider block">Doadores H-Bond (nHBDon)</span>
                <span className="text-base font-bold text-gray-800">{moleculeData.nhbdon}</span>
              </div>
              <div className="bg-white p-3 rounded border border-gray-100 shadow-sm">
                <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider block">Aceitadores H-Bond (nHBAcc)</span>
                <span className="text-base font-bold text-gray-800">{moleculeData.nhbacc}</span>
              </div>
              <div className="bg-white p-3 rounded border border-gray-100 shadow-sm">
                <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider block">Pontes Rotacionáveis (RBN)</span>
                <span className="text-base font-bold text-gray-800">{moleculeData.rbn}</span>
              </div>
              <div className="bg-white p-3 rounded border border-gray-100 shadow-sm">
                <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider block">Área Polar (TPSA)</span>
                <span className="text-base font-bold text-gray-800">{moleculeData.tpsa} <span className="text-xs font-normal text-gray-500">Å²</span></span>
              </div>
            </div>
          </section>
        </div>

        {/* Atividade biológica, origem, uso tradicionar (organizadas lado esquerdo) */}
        <div className="space-y-6">
          <section className="bg-teal-50 p-5 rounded-lg border-l-4 border-[#0F7A73]">
            <h2 className="text-sm font-bold text-[#0F7A73] uppercase tracking-widest mb-2">Atividade Biológica</h2>
            <p className="text-gray-700 leading-relaxed font-medium">{moleculeData.atividade_biologica}</p>
          </section>

          <section className="bg-teal-50 p-5 rounded-lg border-l-4 border-[#0F7A73]">
            <h2 className="text-sm font-bold text-[#0F7A73] uppercase tracking-widest mb-2">Origem/Família</h2>
            <div className="space-y-3 mt-1">
              <div>
                <span className="font-semibold text-xs text-gray-500 uppercase block tracking-wider">Família</span>
                <div className="flex flex-wrap gap-1 mt-1">
                  {moleculeData.familia && moleculeData.familia.length > 0 ? (
                    moleculeData.familia.map(f => (
                      <span key={f} className="inline-block bg-teal-100 text-teal-800 text-xs px-2.5 py-1 rounded font-medium">{f}</span>
                    ))
                  ) : (
                    <span className="text-sm text-gray-400 italic">Não informada</span>
                  )}
                </div>
              </div>
              <div>
                <span className="font-semibold text-xs text-gray-500 uppercase block tracking-wider">Gênero</span>
                <div className="flex flex-wrap gap-1 mt-1">
                  {moleculeData.genero && moleculeData.genero.length > 0 ? (
                    moleculeData.genero.map(g => (
                      <span key={g} className="inline-block bg-emerald-100 text-emerald-800 text-xs px-2.5 py-1 rounded font-medium italic">{g}</span>
                    ))
                  ) : (
                    <span className="text-sm text-gray-400 italic">Não informado</span>
                  )}
                </div>
              </div>
              <div>
                <span className="font-semibold text-xs text-gray-500 uppercase block tracking-wider">Espécie</span>
                <div className="flex flex-wrap gap-1 mt-1">
                  {moleculeData.especie && moleculeData.especie.length > 0 ? (
                    moleculeData.especie.map(e => (
                      <span key={e} className="inline-block bg-cyan-100 text-cyan-800 text-xs px-2.5 py-1 rounded font-medium italic">{e}</span>
                    ))
                  ) : (
                    <span className="text-sm text-gray-400 italic">Não informada</span>
                  )}
                </div>
              </div>
            </div>
          </section>

          <section className="bg-teal-50 p-5 rounded-lg border-l-4 border-[#0F7A73]">
            <h2 className="text-sm font-bold text-[#0F7A73] uppercase tracking-widest mb-2">Uso Tradicional</h2>
            <p className="text-gray-700 leading-relaxed italic">{moleculeData.uso_tradicional}</p>
          </section>
        </div>

      </div>

      <div className="mt-10 text-center text-xs text-gray-400 border-t pt-4">
        ID Interno: {moleculeData.id} | Dados extraídos do banco NaturaPREDICT
      </div>
    </div>
  );
};

export default MoleculeDisplay;