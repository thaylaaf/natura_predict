import { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { 
  FaFlask, FaUserPlus, FaUsers, FaPlus, FaSearch, FaTrash, FaEdit, 
  FaDna, FaShieldAlt, FaClipboardList, FaFileMedicalAlt, FaInfoCircle, FaTimes 
} from 'react-icons/fa';

const ArrayFieldInput = ({ label, items = [], onAdd, onRemove }) => {
  const [inputValue, setInputValue] = useState('');

  const handleAdd = () => {
    if (inputValue.trim()) {
      onAdd(inputValue.trim());
      setInputValue('');
    }
  };

  return (
    <div className="space-y-1.5 w-full">
      <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider px-1">{label}</label>
      <div className="flex gap-2">
        <input
          placeholder={`Adicionar ${label.toLowerCase()}...`}
          className="border border-slate-200 focus:border-teal-500 focus:ring-4 focus:ring-teal-100 outline-none p-2.5 rounded-xl flex-grow text-xs bg-white transition-all duration-200"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              handleAdd();
            }
          }}
        />
        <button
          type="button"
          onClick={handleAdd}
          className="bg-teal-600 hover:bg-teal-700 text-white w-10 h-10 rounded-xl flex items-center justify-center font-bold transition-all cursor-pointer shadow-sm shadow-teal-900/10 active:scale-95"
        >
          <FaPlus className="w-3.5 h-3.5" />
        </button>
      </div>
      <div className="flex flex-wrap gap-1.5 mt-2 max-h-24 overflow-y-auto p-1 bg-slate-50 border border-slate-100 rounded-xl">
        {items && items.length > 0 ? (
          items.map((item, idx) => (
            <span key={idx} className="inline-flex items-center gap-1.5 bg-white border border-slate-200 text-slate-600 text-[11px] pl-2.5 pr-1.5 py-1 rounded-full font-medium shadow-sm">
              {item}
              <button
                type="button"
                onClick={() => onRemove(idx)}
                className="text-slate-400 hover:text-rose-500 font-bold ml-1 select-none focus:outline-none w-4 h-4 hover:bg-rose-50 rounded-full flex items-center justify-center cursor-pointer transition-colors"
              >
                <FaTimes className="w-2.5 h-2.5" />
              </button>
            </span>
          ))
        ) : (
          <span className="text-[10px] text-slate-400 font-light italic px-2 py-1">Nenhum adicionado</span>
        )}
      </div>
    </div>
  );
};

function PainelControle() {
  const [substances, setSubstances] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterTerm, setFilterTerm] = useState('');
  const navigate = useNavigate();

  // Estados para Edição
  const [isEditing, setIsEditing] = useState(false);
  const [currentSubstance, setCurrentSubstance] = useState(null);

  // Estados para Cadastro de PNs
  const [isAdding, setIsAdding] = useState(false);
  const [newSubstance, setNewSubstance] = useState({
    nome: '',
    nome_quimico: '',
    formula_molecular: '',
    smile: '',
    mw: '',
    mlogp: '',
    nhbdon: '',
    nhbacc: '',
    rbn: '',
    tpsa: '',
    atividade_biologica: '',          
    familia: [],
    especie: [],
    genero: [],
    uso_tradicional: ''
  });

  // Estados para administradores
  const [isAddingAdmin, setIsAddingAdmin] = useState(false);
  const [nivelUsuarioLogado, setNivelUsuarioLogado] = useState('');
  const [newAdmin, setNewAdmin] = useState({
    nome: '',
    email: '',
    nivel: 'administrador'
  });

  // Segurança
  useEffect(() => {
    const token = localStorage.getItem('token');
    const nivel = localStorage.getItem('nivel');
    if (!token) {
      navigate('/login');
    } else {
      setNivelUsuarioLogado(nivel);
    }
  }, [navigate]);

  // Busca
  const fetchSubstances = async () => {
    try {
      const response = await axios.get('http://localhost:3000/public/substances');
      setSubstances(response.data);
      setLoading(false);
    } catch (error) {
      console.error(error);
      setLoading(false);
    }
  };

  useEffect(() => { fetchSubstances(); }, []);

  // Deletar substâncias
  const handleDelete = async (id) => {
    if (!confirm("Tem certeza que deseja excluir esta substância permanentemente?")) return;
    const token = localStorage.getItem('token');
    try {
      await axios.delete(`http://localhost:3000/substances/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchSubstances();
    } catch (error) { console.error(error); alert("Erro ao remover substância."); }
  };

  // Salvar edição
  const handleSaveEdit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    try {
      const payload = {
        ...currentSubstance,
        mw: parseFloat(currentSubstance.mw),
        mlogp: parseFloat(currentSubstance.mlogp),
        nhbdon: parseFloat(currentSubstance.nhbdon),
        nhbacc: parseFloat(currentSubstance.nhbacc),
        rbn: parseFloat(currentSubstance.rbn),
        tpsa: parseFloat(currentSubstance.tpsa)
      };
      await axios.put(`http://localhost:3000/substances/${currentSubstance.id}`, payload, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setIsEditing(false);
      fetchSubstances();
    } catch (error) { console.error(error); alert("Erro ao salvar alterações da substância."); }
  };

  // Salvar novo cadastro
  const handleSaveNew = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    try {
      const payload = {
        ...newSubstance,
        mw: parseFloat(newSubstance.mw),
        mlogp: parseFloat(newSubstance.mlogp),
        nhbdon: parseFloat(newSubstance.nhbdon),
        nhbacc: parseFloat(newSubstance.nhbacc),
        rbn: parseFloat(newSubstance.rbn),
        tpsa: parseFloat(newSubstance.tpsa)
      };
      await axios.post('http://localhost:3000/substances', payload, {
        headers: { Authorization: `Bearer ${token}` }
      });
      alert("Substância cadastrada com sucesso!");
      setIsAdding(false);
      setNewSubstance({ 
        nome: '', nome_quimico: '', formula_molecular: '', smile: '', 
        mw: '', mlogp: '', nhbdon: '', nhbacc: '', rbn: '', tpsa: '',
        atividade_biologica: '', 
        familia: [], especie: [], genero: [], uso_tradicional: '' 
      });
      fetchSubstances();
    } catch (error) {
      alert(error.response?.data?.erro || "Erro ao cadastrar substância.");
    }
  };

  const handleSaveNewAdmin = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    try {
      const response = await axios.post('http://localhost:3000/admins', newAdmin, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const senhaTemp = response.data.senha_temporaria;
      alert(`Usuário cadastrado com sucesso!\n\nSenha temporária: ${senhaTemp}\n\nInforme esta senha ao novo administrador.`);
      setIsAddingAdmin(false);
      setNewAdmin({ nome: '', email: '', nivel: 'administrador' });
    } catch (error) {
      alert(error.response?.data?.erro || "Erro ao cadastrar administrador.");
    }
  };

  // Filtragem local inteligente na tabela
  const filteredSubstances = substances.filter(sub => 
    sub.nome?.toLowerCase().includes(filterTerm.toLowerCase()) ||
    sub.formula_molecular?.toLowerCase().includes(filterTerm.toLowerCase()) ||
    sub.familia?.some(f => f.toLowerCase().includes(filterTerm.toLowerCase()))
  );

  if (loading) return <div className="p-20 text-center text-teal-700 font-bold">Carregando painel...</div>;

  return (
    <div className="bg-slate-50/50 min-h-screen py-10 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        
        {/* 1. HEADER OPERACIONAL */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-8 gap-6 border-b border-slate-200 pb-6">
          <div className="space-y-1">
            <h1 className="text-3xl font-light text-slate-800 tracking-tight flex items-center gap-2">
              <FaShieldAlt className="w-7 h-7 text-teal-600" /> Painel de Controle
            </h1>
            <p className="text-slate-400 text-sm font-light">
              Gerencie a base de compostos ativos e permissões administrativas do sistema.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row w-full lg:w-auto gap-3 shrink-0">
            {nivelUsuarioLogado === 'super_administrador' && (
              <>
                <button 
                  onClick={() => navigate('/usuarios')} 
                  className="bg-indigo-50 hover:bg-indigo-100 text-indigo-700 px-5 py-3 rounded-2xl border border-indigo-200 font-medium shadow-sm transition w-full sm:w-auto text-sm flex items-center justify-center gap-2 cursor-pointer"
                >
                  <FaUsers className="w-4 h-4" /> Gerenciar Usuários
                </button>
                <button 
                  onClick={() => setIsAddingAdmin(true)}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-3 rounded-2xl font-medium shadow-md shadow-indigo-900/10 transition w-full sm:w-auto text-sm flex items-center justify-center gap-2 cursor-pointer"
                >
                  <FaUserPlus className="w-4 h-4" /> Novo Admin
                </button>
              </>
            )}
            <button 
              onClick={() => setIsAdding(true)}
              className="bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white px-5 py-3 rounded-2xl font-medium shadow-md shadow-teal-900/10 transition w-full sm:w-auto text-sm flex items-center justify-center gap-2 cursor-pointer"
            >
              <FaPlus className="w-3.5 h-3.5" /> Nova Substância
            </button>
          </div>
        </div>

        {/* 2. DASHBOARD CARDS (ESTATÍSTICAS RÁPIDAS) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-[0_4px_20px_rgba(0,0,0,0.015)] flex items-center gap-4">
            <div className="w-12 h-12 bg-teal-50 text-teal-600 rounded-xl flex items-center justify-center border border-teal-100 shrink-0">
              <FaFlask className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs text-slate-400 font-light uppercase tracking-wider block">PNs ativos</span>
              <span className="text-2xl font-bold text-slate-800">{substances.length}</span>
            </div>
          </div>

          <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-[0_4px_20px_rgba(0,0,0,0.015)] flex items-center gap-4">
            <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center border border-indigo-100 shrink-0">
              <FaShieldAlt className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs text-slate-400 font-light uppercase tracking-wider block">Nível de Acesso</span>
              <span className={`inline-block text-xs font-bold uppercase px-2.5 py-0.5 rounded-full mt-0.5 ${
                nivelUsuarioLogado === 'super_administrador'
                  ? 'bg-indigo-100 text-indigo-800 border border-indigo-200'
                  : 'bg-teal-100 text-teal-800 border border-teal-200'
              }`}>
                {nivelUsuarioLogado === 'super_administrador' ? 'Super Admin' : 'Administrador'}
              </span>
            </div>
          </div>

          <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-[0_4px_20px_rgba(0,0,0,0.015)] flex items-center gap-4">
            <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center border border-emerald-100 shrink-0">
              <FaClipboardList className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs text-slate-400 font-light uppercase tracking-wider block">Pesquisa de Compostos</span>
              <span className="text-sm font-light text-slate-500">Banco NaturaPREDICT Ativo</span>
            </div>
          </div>
        </div>

        {/* 3. Tabela de Listagem Operacional com Barra de Busca Interna */}
        <div className="bg-white border border-slate-200/80 rounded-3xl shadow-[0_12px_40px_rgba(0,0,0,0.02)] overflow-hidden">
          
          {/* Barra de Filtro Local */}
          <div className="p-5 border-b border-slate-100 bg-slate-50/50 flex flex-col sm:flex-row justify-between items-center gap-4">
            <h3 className="text-base font-semibold text-slate-700 flex items-center gap-2">
              <FaFileMedicalAlt className="w-4 h-4 text-teal-600" /> Banco de Ativos Cadastrados
            </h3>
            <div className="relative w-full sm:w-64">
              <FaSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-3.5 h-3.5" />
              <input
                type="text"
                placeholder="Pesquisar localmente..."
                className="w-full pl-9 pr-4 py-2 border border-slate-200/80 rounded-xl focus:border-teal-500 focus:ring-4 focus:ring-teal-100 outline-none text-xs bg-white transition-all duration-200"
                value={filterTerm}
                onChange={(e) => setFilterTerm(e.target.value)}
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left min-w-[600px]">
              <thead className="bg-slate-50 border-b border-slate-100 font-bold text-slate-500 uppercase tracking-wider text-xs">
                <tr>
                  <th className="p-4 pl-6">Substância</th>
                  <th className="p-4">Fórmula</th>
                  <th className="p-4">Família</th>
                  <th className="p-4 text-center">Ações</th>
                </tr>
              </thead>
              <tbody className="text-slate-700 text-sm font-light divide-y divide-slate-100">
                {filteredSubstances.length > 0 ? (
                  filteredSubstances.map((sub) => (
                    <tr key={sub.id} className="hover:bg-slate-50/70 transition-colors">
                      <td className="p-4 pl-6 font-semibold text-slate-800 whitespace-nowrap">{sub.nome}</td>
                      <td className="p-4 font-mono text-xs text-slate-500">{sub.formula_molecular}</td>
                      <td className="p-4 whitespace-nowrap">
                        {sub.familia && sub.familia.length > 0 ? (
                          <div className="flex flex-wrap gap-1">
                            {sub.familia.map((f, i) => (
                              <span key={i} className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded border border-slate-200/40">
                                {f}
                              </span>
                            ))}
                          </div>
                        ) : (
                          <span className="text-slate-400 italic text-xs">Sem família</span>
                        )}
                      </td>
                      <td className="p-4 text-center whitespace-nowrap space-x-4">
                        <button 
                          onClick={() => { setCurrentSubstance(sub); setIsEditing(true); }} 
                          className="inline-flex items-center gap-1 text-teal-600 hover:text-teal-800 hover:underline font-semibold cursor-pointer text-xs"
                        >
                          <FaEdit className="w-3.5 h-3.5" /> Editar
                        </button>
                        <button 
                          onClick={() => handleDelete(sub.id)} 
                          className="inline-flex items-center gap-1 text-rose-600 hover:text-rose-800 hover:underline font-semibold cursor-pointer text-xs"
                        >
                          <FaTrash className="w-3 h-3" /> Excluir
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="4" className="p-10 text-center text-slate-400 italic">
                      Nenhuma substância encontrada.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          
          <p className="text-[10px] text-slate-400 p-3 text-center sm:hidden italic bg-slate-50/50 border-t border-slate-100">
            * Deslize para os lados para ver a tabela completa de ações
          </p>
        </div>

        {/* 4. MODAL: CADASTRAR NOVO ADMINISTRADOR */}
        {isAddingAdmin && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
            <form 
              onSubmit={handleSaveNewAdmin} 
              className="bg-white p-6 sm:p-8 rounded-3xl shadow-2xl w-full max-w-md space-y-4 border border-slate-200/50 animate-[scaleIn_0.2s_ease-out]"
            >
              <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                <h2 className="text-xl font-bold text-indigo-700 flex items-center gap-2">
                  <FaUserPlus className="w-5 h-5" /> Novo Administrador
                </h2>
                <button type="button" onClick={() => setIsAddingAdmin(false)} className="text-slate-400 hover:text-slate-600">
                  <FaTimes className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-4 pt-2">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest px-1">Nome completo</label>
                  <input 
                    placeholder="Ex: Dr. Carlos Silva" 
                    className="w-full border border-slate-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 outline-none p-3 rounded-2xl text-sm" 
                    onChange={(e) => setNewAdmin({...newAdmin, nome: e.target.value})} 
                    required 
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest px-1">E-mail institucional</label>
                  <input 
                    type="email" 
                    placeholder="carlos@instituto.org" 
                    className="w-full border border-slate-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 outline-none p-3 rounded-2xl text-sm" 
                    onChange={(e) => setNewAdmin({...newAdmin, email: e.target.value})} 
                    required 
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest px-1">Nível hierárquico</label>
                  <select 
                    className="w-full border border-slate-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 outline-none p-3 rounded-2xl text-sm bg-white"
                    value={newAdmin.nivel}
                    onChange={(e) => setNewAdmin({...newAdmin, nivel: e.target.value})}
                  >
                    <option value="administrador">Administrador</option>
                    <option value="super_administrador">Super Administrador</option>
                  </select>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-5 border-t border-slate-100">
                <button type="submit" className="flex-grow bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-2xl order-1 sm:order-none shadow-md shadow-indigo-900/10 cursor-pointer text-sm">
                  Salvar Usuário
                </button>
                <button type="button" onClick={() => setIsAddingAdmin(false)} className="flex-grow bg-slate-100 hover:bg-slate-200 text-slate-600 py-3 rounded-2xl cursor-pointer text-sm">
                  Cancelar
                </button>
              </div>
            </form>
          </div>
        )}

        {/* 5. MODAL: CADASTRAR NOVA SUBSTÂNCIA */}
        {isAdding && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 overflow-y-auto">
            <form 
              onSubmit={handleSaveNew} 
              className="bg-white p-6 sm:p-8 rounded-3xl shadow-2xl w-full max-w-3xl space-y-6 my-8 border border-slate-200/50 animate-[scaleIn_0.3s_ease-out] overflow-y-auto max-h-[90vh]"
            >
              <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                <h2 className="text-xl font-bold text-teal-700 flex items-center gap-2">
                  <FaFlask className="w-5.5 h-5.5" /> Ficha de Nova Substância
                </h2>
                <button type="button" onClick={() => setIsAdding(false)} className="text-slate-400 hover:text-slate-600">
                  <FaTimes className="w-4 h-4" />
                </button>
              </div>

              {/* SEÇÃO 1: IDENTIFICAÇÃO E ESTRUTURA */}
              <div className="bg-slate-50/50 p-4 sm:p-5 rounded-2xl border border-slate-200/60 space-y-4">
                <h3 className="text-xs font-bold text-teal-700 uppercase tracking-widest flex items-center gap-1.5">
                  <FaDna className="w-3.5 h-3.5" /> 1. Identificação Estrutural
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-500">Nome Comum</label>
                    <input placeholder="Ex: Curcumina" className="w-full border border-slate-200 focus:border-teal-500 focus:ring-4 focus:ring-teal-100 outline-none p-2.5 rounded-xl text-sm" onChange={(e) => setNewSubstance({...newSubstance, nome: e.target.value})} required />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-500">Nome IUPAC / Químico</label>
                    <input placeholder="Nome químico sistemático..." className="w-full border border-slate-200 focus:border-teal-500 focus:ring-4 focus:ring-teal-100 outline-none p-2.5 rounded-xl text-sm" onChange={(e) => setNewSubstance({...newSubstance, nome_quimico: e.target.value})} required />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-500">Fórmula Molecular</label>
                    <input placeholder="Ex: C21H20O6" className="w-full border border-slate-200 focus:border-teal-500 focus:ring-4 focus:ring-teal-100 outline-none p-2.5 rounded-xl text-sm font-mono" onChange={(e) => setNewSubstance({...newSubstance, formula_molecular: e.target.value})} required />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-500">SMILES Estrutural</label>
                    <input placeholder="Ex: CC=C(C)C1CC=C(C)C(=O)C1" className="w-full border border-slate-200 focus:border-teal-500 focus:ring-4 focus:ring-teal-100 outline-none p-2.5 rounded-xl text-sm font-mono" onChange={(e) => setNewSubstance({...newSubstance, smile: e.target.value})} required />
                  </div>
                </div>
              </div>

              {/* SEÇÃO 2: TAXONOMIA */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-slate-50/50 p-4 sm:p-5 rounded-2xl border border-slate-200/60">
                <ArrayFieldInput 
                  label="Família" 
                  items={newSubstance.familia} 
                  onAdd={(val) => setNewSubstance({...newSubstance, familia: [...newSubstance.familia, val]})} 
                  onRemove={(idx) => setNewSubstance({...newSubstance, familia: newSubstance.familia.filter((_, i) => i !== idx)})} 
                />
                <ArrayFieldInput 
                  label="Gênero" 
                  items={newSubstance.genero} 
                  onAdd={(val) => setNewSubstance({...newSubstance, genero: [...newSubstance.genero, val]})} 
                  onRemove={(idx) => setNewSubstance({...newSubstance, genero: newSubstance.genero.filter((_, i) => i !== idx)})} 
                />
                <ArrayFieldInput 
                  label="Espécie" 
                  items={newSubstance.especie} 
                  onAdd={(val) => setNewSubstance({...newSubstance, especie: [...newSubstance.especie, val]})} 
                  onRemove={(idx) => setNewSubstance({...newSubstance, especie: newSubstance.especie.filter((_, i) => i !== idx)})} 
                />
              </div>

              {/* SEÇÃO 3: PROPRIEDADES FÍSICO QUÍMICAS */}
              <div className="bg-slate-50/50 p-4 sm:p-5 rounded-2xl border border-slate-200/60 space-y-4">
                <h3 className="text-xs font-bold text-teal-700 uppercase tracking-widest flex items-center gap-1.5">
                  <FaDna className="w-3.5 h-3.5" /> 2. Propriedades Físico-Químicas
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  <div className="flex flex-col gap-1">
                    <label className="text-xs text-slate-500 font-semibold">Peso Molecular (MW)</label>
                    <div className="flex items-center">
                      <input type="number" step="any" placeholder="180.16" className="w-full border border-slate-200 border-r-0 rounded-l-xl focus:border-teal-500 focus:ring-4 focus:ring-teal-100 outline-none p-2.5 text-xs" value={newSubstance.mw} onChange={(e) => setNewSubstance({...newSubstance, mw: e.target.value})} required />
                      <span className="text-xs text-slate-500 font-medium bg-slate-100 border border-slate-200 p-2.5 rounded-r-xl whitespace-nowrap">g/mol</span>
                    </div>
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-xs text-slate-500 font-semibold">Lipofilicidade (MLOGP)</label>
                    <input type="number" step="any" placeholder="Ex: -0.4" className="w-full border border-slate-200 focus:border-teal-500 focus:ring-4 focus:ring-teal-100 outline-none p-2.5 rounded-xl text-xs bg-white" value={newSubstance.mlogp} onChange={(e) => setNewSubstance({...newSubstance, mlogp: e.target.value})} required />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-xs text-slate-500 font-semibold">Doadores H-Bond</label>
                    <input type="number" step="any" placeholder="Ex: 5" className="w-full border border-slate-200 focus:border-teal-500 focus:ring-4 focus:ring-teal-100 outline-none p-2.5 rounded-xl text-xs bg-white" value={newSubstance.nhbdon} onChange={(e) => setNewSubstance({...newSubstance, nhbdon: e.target.value})} required />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-xs text-slate-500 font-semibold">Aceitadores H-Bond</label>
                    <input type="number" step="any" placeholder="Ex: 10" className="w-full border border-slate-200 focus:border-teal-500 focus:ring-4 focus:ring-teal-100 outline-none p-2.5 rounded-xl text-xs bg-white" value={newSubstance.nhbacc} onChange={(e) => setNewSubstance({...newSubstance, nhbacc: e.target.value})} required />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-xs text-slate-500 font-semibold">Pontes Rotacionáveis</label>
                    <input type="number" step="any" placeholder="Ex: 4" className="w-full border border-slate-200 focus:border-teal-500 focus:ring-4 focus:ring-teal-100 outline-none p-2.5 rounded-xl text-xs bg-white" value={newSubstance.rbn} onChange={(e) => setNewSubstance({...newSubstance, rbn: e.target.value})} required />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-xs text-slate-500 font-semibold">Área Polar (TPSA)</label>
                    <div className="flex items-center">
                      <input type="number" step="any" placeholder="140.2" className="w-full border border-slate-200 border-r-0 rounded-l-xl focus:border-teal-500 focus:ring-4 focus:ring-teal-100 outline-none p-2.5 text-xs" value={newSubstance.tpsa} onChange={(e) => setNewSubstance({...newSubstance, tpsa: e.target.value})} required />
                      <span className="text-xs text-slate-500 font-medium bg-slate-100 border border-slate-200 p-2.5 rounded-r-xl whitespace-nowrap">Å²</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* SEÇÃO 4: AÇÕES E USOS */}
              <div className="grid grid-cols-1 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest px-1">Atividade Biológica Principal</label>
                  <textarea placeholder="Descreva os efeitos biológicos, modulações inflamatórias ou atuações descobertas..." className="w-full border border-slate-200 focus:border-teal-500 focus:ring-4 focus:ring-teal-100 outline-none p-3 rounded-2xl h-20 bg-white text-sm font-light" onChange={(e) => setNewSubstance({...newSubstance, atividade_biologica: e.target.value})} required />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest px-1">Uso Tradicional</label>
                  <textarea placeholder="Uso histórico na medicina tradicional, chás, extratos vegetais..." className="w-full border border-slate-200 focus:border-teal-500 focus:ring-4 focus:ring-teal-100 outline-none p-3 rounded-2xl h-20 text-sm font-light bg-white" onChange={(e) => setNewSubstance({...newSubstance, uso_tradicional: e.target.value})} required />
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-5 border-t border-slate-100">
                <button type="submit" className="flex-grow bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white font-bold py-3.5 rounded-2xl order-1 sm:order-none shadow-md shadow-teal-900/10 cursor-pointer text-sm">
                  Salvar Cadastro
                </button>
                <button type="button" onClick={() => setIsAdding(false)} className="flex-grow bg-slate-100 hover:bg-slate-200 text-slate-600 py-3.5 rounded-2xl cursor-pointer text-sm">
                  Cancelar
                </button>
              </div>
            </form>
          </div>
        )}

        {/* 6. MODAL: EDITAR SUBSTÂNCIA EXISTENTE */}
        {isEditing && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 overflow-y-auto">
            <form 
              onSubmit={handleSaveEdit} 
              className="bg-white p-6 sm:p-8 rounded-3xl shadow-2xl w-full max-w-3xl space-y-6 my-8 border border-slate-200/50 animate-[scaleIn_0.3s_ease-out] overflow-y-auto max-h-[90vh]"
            >
              <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                <h2 className="text-xl font-bold text-teal-700 flex items-center gap-2">
                  <FaEdit className="w-5.5 h-5.5" /> Editar Ficha Técnica
                </h2>
                <button type="button" onClick={() => setIsEditing(false)} className="text-slate-400 hover:text-slate-600">
                  <FaTimes className="w-4 h-4" />
                </button>
              </div>

              {/* SEÇÃO 1: IDENTIFICAÇÃO E ESTRUTURA */}
              <div className="bg-slate-50/50 p-4 sm:p-5 rounded-2xl border border-slate-200/60 space-y-4">
                <h3 className="text-xs font-bold text-teal-700 uppercase tracking-widest flex items-center gap-1.5">
                  <FaDna className="w-3.5 h-3.5" /> 1. Identificação Estrutural
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-500">Nome Comum</label>
                    <input className="w-full border border-slate-200 focus:border-teal-500 focus:ring-4 focus:ring-teal-100 outline-none p-2.5 rounded-xl text-sm" value={currentSubstance.nome} onChange={(e) => setCurrentSubstance({...currentSubstance, nome: e.target.value})} required />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-500">Nome IUPAC / Químico</label>
                    <input className="w-full border border-slate-200 focus:border-teal-500 focus:ring-4 focus:ring-teal-100 outline-none p-2.5 rounded-xl text-sm" value={currentSubstance.nome_quimico} onChange={(e) => setCurrentSubstance({...currentSubstance, nome_quimico: e.target.value})} required />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-500">Fórmula Molecular</label>
                    <input className="w-full border border-slate-200 focus:border-teal-500 focus:ring-4 focus:ring-teal-100 outline-none p-2.5 rounded-xl text-sm font-mono" value={currentSubstance.formula_molecular} onChange={(e) => setCurrentSubstance({...currentSubstance, formula_molecular: e.target.value})} required />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-500">SMILES Estrutural</label>
                    <input className="w-full border border-slate-200 focus:border-teal-500 focus:ring-4 focus:ring-teal-100 outline-none p-2.5 rounded-xl text-sm font-mono" value={currentSubstance.smile} onChange={(e) => setCurrentSubstance({...currentSubstance, smile: e.target.value})} required />
                  </div>
                </div>
              </div>

              {/* SEÇÃO 2: TAXONOMIA */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-slate-50/50 p-4 sm:p-5 rounded-2xl border border-slate-200/60">
                <ArrayFieldInput 
                  label="Família Botânica" 
                  items={currentSubstance.familia} 
                  onAdd={(val) => setCurrentSubstance({...currentSubstance, familia: [...(currentSubstance.familia || []), val]})} 
                  onRemove={(idx) => setCurrentSubstance({...currentSubstance, familia: (currentSubstance.familia || []).filter((_, i) => i !== idx)})} 
                />
                <ArrayFieldInput 
                  label="Gênero" 
                  items={currentSubstance.genero} 
                  onAdd={(val) => setCurrentSubstance({...currentSubstance, genero: [...(currentSubstance.genero || []), val]})} 
                  onRemove={(idx) => setCurrentSubstance({...currentSubstance, genero: (currentSubstance.genero || []).filter((_, i) => i !== idx)})} 
                />
                <ArrayFieldInput 
                  label="Espécie" 
                  items={currentSubstance.especie} 
                  onAdd={(val) => setCurrentSubstance({...currentSubstance, especie: [...(currentSubstance.especie || []), val]})} 
                  onRemove={(idx) => setCurrentSubstance({...currentSubstance, especie: (currentSubstance.especie || []).filter((_, i) => i !== idx)})} 
                />
              </div>

              {/* SEÇÃO 3: PROPRIEDADES FÍSICO QUÍMICAS */}
              <div className="bg-slate-50/50 p-4 sm:p-5 rounded-2xl border border-slate-200/60 space-y-4">
                <h3 className="text-xs font-bold text-teal-700 uppercase tracking-widest flex items-center gap-1.5">
                  <FaDna className="w-3.5 h-3.5" /> 2. Propriedades Computacionais
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  <div className="flex flex-col gap-1">
                    <label className="text-xs text-slate-500 font-semibold">Peso Molecular (MW)</label>
                    <div className="flex items-center">
                      <input type="number" step="any" className="w-full border border-slate-200 border-r-0 rounded-l-xl focus:border-teal-500 focus:ring-4 focus:ring-teal-100 outline-none p-2.5 text-xs" value={currentSubstance.mw ?? ''} onChange={(e) => setCurrentSubstance({...currentSubstance, mw: e.target.value})} required />
                      <span className="text-xs text-slate-500 font-medium bg-slate-100 border border-slate-200 p-2.5 rounded-r-xl whitespace-nowrap">g/mol</span>
                    </div>
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-xs text-slate-500 font-semibold">Lipofilicidade (MLOGP)</label>
                    <input type="number" step="any" className="w-full border border-slate-200 focus:border-teal-500 focus:ring-4 focus:ring-teal-100 outline-none p-2.5 rounded-xl text-xs bg-white" value={currentSubstance.mlogp ?? ''} onChange={(e) => setCurrentSubstance({...currentSubstance, mlogp: e.target.value})} required />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-xs text-slate-500 font-semibold">Doadores H-Bond</label>
                    <input type="number" step="any" className="w-full border border-slate-200 focus:border-teal-500 focus:ring-4 focus:ring-teal-100 outline-none p-2.5 rounded-xl text-xs bg-white" value={currentSubstance.nhbdon ?? ''} onChange={(e) => setCurrentSubstance({...currentSubstance, nhbdon: e.target.value})} required />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-xs text-slate-500 font-semibold">Aceitadores H-Bond</label>
                    <input type="number" step="any" className="w-full border border-slate-200 focus:border-teal-500 focus:ring-4 focus:ring-teal-100 outline-none p-2.5 rounded-xl text-xs bg-white" value={currentSubstance.nhbacc ?? ''} onChange={(e) => setCurrentSubstance({...currentSubstance, nhbacc: e.target.value})} required />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-xs text-slate-500 font-semibold">Pontes Rotacionáveis</label>
                    <input type="number" step="any" className="w-full border border-slate-200 focus:border-teal-500 focus:ring-4 focus:ring-teal-100 outline-none p-2.5 rounded-xl text-xs bg-white" value={currentSubstance.rbn ?? ''} onChange={(e) => setCurrentSubstance({...currentSubstance, rbn: e.target.value})} required />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-xs text-slate-500 font-semibold">Área Polar (TPSA)</label>
                    <div className="flex items-center">
                      <input type="number" step="any" className="w-full border border-slate-200 border-r-0 rounded-l-xl focus:border-teal-500 focus:ring-4 focus:ring-teal-100 outline-none p-2.5 text-xs" value={currentSubstance.tpsa ?? ''} onChange={(e) => setCurrentSubstance({...currentSubstance, tpsa: e.target.value})} required />
                      <span className="text-xs text-slate-500 font-medium bg-slate-100 border border-slate-200 p-2.5 rounded-r-xl whitespace-nowrap">Å²</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* SEÇÃO 4: AÇÕES E USOS */}
              <div className="grid grid-cols-1 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest px-1">Atividade Biológica Principal</label>
                  <textarea className="w-full border border-slate-200 focus:border-teal-500 focus:ring-4 focus:ring-teal-100 outline-none p-3 rounded-2xl h-20 bg-white text-sm font-light leading-relaxed" value={currentSubstance.atividade_biologica} onChange={(e) => setCurrentSubstance({...currentSubstance, atividade_biologica: e.target.value})} />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest px-1">Uso Tradicional Histórico</label>
                  <textarea className="w-full border border-slate-200 focus:border-teal-500 focus:ring-4 focus:ring-teal-100 outline-none p-3 rounded-2xl h-20 text-sm font-light bg-white leading-relaxed" value={currentSubstance.uso_tradicional} onChange={(e) => setCurrentSubstance({...currentSubstance, uso_tradicional: e.target.value})} />
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-5 border-t border-slate-100">
                <button type="submit" className="flex-grow bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white font-bold py-3.5 rounded-2xl order-1 sm:order-none shadow-md shadow-teal-900/10 cursor-pointer text-sm">
                  Salvar Alterações
                </button>
                <button type="button" onClick={() => setIsEditing(false)} className="flex-grow bg-slate-100 hover:bg-slate-200 text-slate-600 py-3.5 rounded-2xl cursor-pointer text-sm">
                  Cancelar
                </button>
              </div>
            </form>
          </div>
        )}

      </div>
    </div>
  );
}

export default PainelControle;
