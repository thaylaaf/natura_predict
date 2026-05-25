import { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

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
      <label className="block text-xs font-semibold text-gray-600">{label}</label>
      <div className="flex gap-2">
        <input
          placeholder={`Adicionar ${label.toLowerCase()}...`}
          className="border p-2 rounded flex-grow text-sm bg-white"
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
          className="bg-teal-700 text-white px-3 py-2 rounded text-sm hover:bg-teal-800 font-bold transition-all"
        >
          +
        </button>
      </div>
      <div className="flex flex-wrap gap-1 mt-1 max-h-24 overflow-y-auto">
        {items && items.length > 0 ? (
          items.map((item, idx) => (
            <span key={idx} className="inline-flex items-center gap-1 bg-gray-50 border border-gray-200 text-gray-700 text-xs px-2 py-0.5 rounded font-medium">
              {item}
              <button
                type="button"
                onClick={() => onRemove(idx)}
                className="text-red-500 font-bold hover:text-red-700 ml-1 select-none focus:outline-none"
              >
                ×
              </button>
            </span>
          ))
        ) : (
          <span className="text-[10px] text-gray-400 italic">Lista vazia</span>
        )}
      </div>
    </div>
  );
};

function PainelControle() {
  const [substances, setSubstances] = useState([]);
  const [loading, setLoading] = useState(true);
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
    if (!confirm("Excluir substância?")) return;
    const token = localStorage.getItem('token');
    try {
      await axios.delete(`http://localhost:3000/substances/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchSubstances();
    } catch (error) { alert("Erro ao remover."); }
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
    } catch (error) { alert("Erro ao editar."); }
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
      alert(error.response?.data?.erro || "Erro ao cadastrar.");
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

  if (loading) return <div className="p-10 text-center">Carregando...</div>;

  return (
    <div className="p-4 md:p-8 max-w-6xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <h1 className="text-xl md:text-2xl font-bold text-gray-800">Painel de Controle</h1>
        
        <div className="flex flex-col sm:flex-row w-full md:w-auto gap-3">
          {nivelUsuarioLogado === 'super_administrador' && (
            <>
              <button 
                onClick={() => navigate('/usuarios')} 
                className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition shadow-sm w-full sm:w-auto text-sm"
              >
                Ver Usuários
              </button>
              <button 
                onClick={() => setIsAddingAdmin(true)}
                className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition shadow-sm w-full sm:w-auto text-sm"
              >
                + Novo Administrador
              </button>
            </>
          )}
          <button 
            onClick={() => setIsAdding(true)}
            className="bg-teal-700 text-white px-4 py-2 rounded-lg hover:bg-teal-800 transition shadow-sm w-full sm:w-auto text-sm"
          >
            + Nova Substância
          </button>
        </div>
      </div>

      {isAddingAdmin && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <form onSubmit={handleSaveNewAdmin} className="bg-white p-6 rounded-xl shadow-2xl w-full max-w-md space-y-4">
            <h2 className="text-xl font-bold text-indigo-700 border-b pb-2">Cadastrar Novo Administrador</h2>
            <div className="space-y-3">
              <input 
                placeholder="Nome do Usuário" 
                className="w-full border p-2 rounded" 
                onChange={(e) => setNewAdmin({...newAdmin, nome: e.target.value})} 
                required 
              />
              <input 
                type="email" 
                placeholder="E-mail Institucional" 
                className="w-full border p-2 rounded" 
                onChange={(e) => setNewAdmin({...newAdmin, email: e.target.value})} 
                required 
              />
              <select 
                className="w-full border p-2 rounded bg-white"
                value={newAdmin.nivel}
                onChange={(e) => setNewAdmin({...newAdmin, nivel: e.target.value})}
              >
                <option value="administrador">Administrador</option>
                <option value="super_administrador">Super Administrador</option>
              </select>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t">
              <button type="submit" className="flex-1 bg-indigo-600 text-white font-bold py-2 rounded order-1 sm:order-none">Finalizar Cadastro</button>
              <button type="button" onClick={() => setIsAddingAdmin(false)} className="flex-1 bg-gray-200 py-2 rounded">Cancelar</button>
            </div>
          </form>
        </div>
      )}

      {isAdding && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 overflow-y-auto">
          <form onSubmit={handleSaveNew} className="bg-white p-6 rounded-xl shadow-2xl w-full max-w-2xl space-y-4 my-8">
            <h2 className="text-xl font-bold text-teal-700 border-b pb-2">Cadastrar Nova Substância</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input placeholder="Nome Comum" className="border p-2 rounded" onChange={(e) => setNewSubstance({...newSubstance, nome: e.target.value})} required />
              <input placeholder="Nome Químico" className="border p-2 rounded" onChange={(e) => setNewSubstance({...newSubstance, nome_quimico: e.target.value})} required />
              <input placeholder="Fórmula Molecular" className="border p-2 rounded" onChange={(e) => setNewSubstance({...newSubstance, formula_molecular: e.target.value})} required />
              <input placeholder="SMILES" className="border p-2 rounded" onChange={(e) => setNewSubstance({...newSubstance, smile: e.target.value})} required />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-slate-50 p-4 rounded-lg border">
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
            <div className="bg-slate-50 p-4 rounded-lg border space-y-3">
              <h3 className="text-sm font-semibold text-teal-700">Propriedades Físico-Químicas</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <label className="text-xs text-gray-500 font-medium">MW (Peso Molecular)</label>
                  <div className="flex items-center gap-1">
                    <input type="number" step="any" placeholder="ex: 180.16" className="border p-2 rounded flex-grow text-sm bg-white" value={newSubstance.mw} onChange={(e) => setNewSubstance({...newSubstance, mw: e.target.value})} required />
                    <span className="text-xs text-gray-500 font-medium whitespace-nowrap bg-gray-100 border p-2 rounded">g/mol</span>
                  </div>
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs text-gray-500 font-medium">MLOGP (Lipofilicidade)</label>
                  <input type="number" step="any" placeholder="ex: -0.4" className="border p-2 rounded text-sm bg-white" value={newSubstance.mlogp} onChange={(e) => setNewSubstance({...newSubstance, mlogp: e.target.value})} required />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs text-gray-500 font-medium">nHBDon (Doadores H-Bond)</label>
                  <input type="number" step="any" placeholder="ex: 5" className="border p-2 rounded text-sm bg-white" value={newSubstance.nhbdon} onChange={(e) => setNewSubstance({...newSubstance, nhbdon: e.target.value})} required />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs text-gray-500 font-medium">nHBAcc (Aceitadores H-Bond)</label>
                  <input type="number" step="any" placeholder="ex: 10" className="border p-2 rounded text-sm bg-white" value={newSubstance.nhbacc} onChange={(e) => setNewSubstance({...newSubstance, nhbacc: e.target.value})} required />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs text-gray-500 font-medium">RBN (Ligações Rotacionáveis)</label>
                  <input type="number" step="any" placeholder="ex: 4" className="border p-2 rounded text-sm bg-white" value={newSubstance.rbn} onChange={(e) => setNewSubstance({...newSubstance, rbn: e.target.value})} required />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs text-gray-500 font-medium">TPSA (Área de Superfície Polar)</label>
                  <div className="flex items-center gap-1">
                    <input type="number" step="any" placeholder="ex: 140.2" className="border p-2 rounded flex-grow text-sm bg-white" value={newSubstance.tpsa} onChange={(e) => setNewSubstance({...newSubstance, tpsa: e.target.value})} required />
                    <span className="text-xs text-gray-500 font-medium whitespace-nowrap bg-gray-100 border p-2 rounded">Å²</span>
                  </div>
                </div>
              </div>
            </div>
            <textarea placeholder="Atividade Biológica" className="w-full border p-2 rounded h-20 bg-white" onChange={(e) => setNewSubstance({...newSubstance, atividade_biologica: e.target.value})} required />
            <textarea placeholder="Uso Tradicional" className="w-full border p-2 rounded h-20" onChange={(e) => setNewSubstance({...newSubstance, uso_tradicional: e.target.value})} required />
            <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t">
              <button type="submit" className="flex-1 bg-teal-700 text-white font-bold py-2 rounded order-1 sm:order-none">Cadastrar</button>
              <button type="button" onClick={() => setIsAdding(false)} className="flex-1 bg-gray-200 py-2 rounded">Cancelar</button>
            </div>
          </form>
        </div>
      )}

      <div className="bg-white shadow-md rounded-lg border">
        <div className="overflow-x-auto">
          <table className="w-full text-left min-w-[500px]">
            <thead className="bg-gray-100 font-bold">
              <tr>
                <th className="p-4 border-b">Nome</th>
                <th className="p-4 border-b">Família</th>
                <th className="p-4 border-b text-center">Ações</th>
              </tr>
            </thead>
            <tbody>
              {substances.map((sub) => (
                <tr key={sub.id} className="hover:bg-gray-50 border-b">
                  <td className="p-4 text-sm">{sub.nome}</td>
                  <td className="p-4 text-sm">{sub.familia?.join(', ') || ''}</td>
                  <td className="p-4 text-center space-x-4">
                    <button onClick={() => { setCurrentSubstance(sub); setIsEditing(true); }} className="text-blue-600 hover:underline text-sm">Editar</button>
                    <button onClick={() => handleDelete(sub.id)} className="text-red-600 hover:underline text-sm">Excluir</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <p className="text-[10px] text-gray-400 p-2 text-center sm:hidden italic border-t">
          * Deslize para o lado para ver todas as ações
        </p>
      </div>

      {isEditing && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 overflow-y-auto">
          <form onSubmit={handleSaveEdit} className="bg-white p-6 rounded-xl shadow-2xl w-full max-w-2xl space-y-4 my-8">
            <h2 className="text-xl font-bold text-teal-700 border-b pb-2">Editar Substância</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input className="border p-2 rounded" value={currentSubstance.nome} onChange={(e) => setCurrentSubstance({...currentSubstance, nome: e.target.value})} />
              <input className="border p-2 rounded" value={currentSubstance.nome_quimico} onChange={(e) => setCurrentSubstance({...currentSubstance, nome_quimico: e.target.value})} />
              <input className="border p-2 rounded" value={currentSubstance.formula_molecular} onChange={(e) => setCurrentSubstance({...currentSubstance, formula_molecular: e.target.value})} />
              <input className="border p-2 rounded" value={currentSubstance.smile} onChange={(e) => setCurrentSubstance({...currentSubstance, smile: e.target.value})} />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-slate-50 p-4 rounded-lg border">
              <ArrayFieldInput 
                label="Família" 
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
            <div className="bg-slate-50 p-4 rounded-lg border space-y-3">
              <h3 className="text-sm font-semibold text-teal-700">Propriedades Físico-Químicas</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <label className="text-xs text-gray-500 font-medium">MW (Peso Molecular)</label>
                  <div className="flex items-center gap-1">
                    <input type="number" step="any" className="border p-2 rounded flex-grow text-sm bg-white" value={currentSubstance.mw ?? ''} onChange={(e) => setCurrentSubstance({...currentSubstance, mw: e.target.value})} required />
                    <span className="text-xs text-gray-500 font-medium whitespace-nowrap bg-gray-100 border p-2 rounded">g/mol</span>
                  </div>
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs text-gray-500 font-medium">MLOGP (Lipofilicidade)</label>
                  <input type="number" step="any" className="border p-2 rounded text-sm bg-white" value={currentSubstance.mlogp ?? ''} onChange={(e) => setCurrentSubstance({...currentSubstance, mlogp: e.target.value})} required />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs text-gray-500 font-medium">nHBDon (Doadores H-Bond)</label>
                  <input type="number" step="any" className="border p-2 rounded text-sm bg-white" value={currentSubstance.nhbdon ?? ''} onChange={(e) => setCurrentSubstance({...currentSubstance, nhbdon: e.target.value})} required />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs text-gray-500 font-medium">nHBAcc (Aceitadores H-Bond)</label>
                  <input type="number" step="any" className="border p-2 rounded text-sm bg-white" value={currentSubstance.nhbacc ?? ''} onChange={(e) => setCurrentSubstance({...currentSubstance, nhbacc: e.target.value})} required />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs text-gray-500 font-medium">RBN (Ligações Rotacionáveis)</label>
                  <input type="number" step="any" className="border p-2 rounded text-sm bg-white" value={currentSubstance.rbn ?? ''} onChange={(e) => setCurrentSubstance({...currentSubstance, rbn: e.target.value})} required />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs text-gray-500 font-medium">TPSA (Área de Superfície Polar)</label>
                  <div className="flex items-center gap-1">
                    <input type="number" step="any" className="border p-2 rounded flex-grow text-sm bg-white" value={currentSubstance.tpsa ?? ''} onChange={(e) => setCurrentSubstance({...currentSubstance, tpsa: e.target.value})} required />
                    <span className="text-xs text-gray-500 font-medium whitespace-nowrap bg-gray-100 border p-2 rounded">Å²</span>
                  </div>
                </div>
              </div>
            </div>
            <textarea className="w-full border p-2 rounded h-20 bg-white" value={currentSubstance.atividade_biologica} onChange={(e) => setCurrentSubstance({...currentSubstance, atividade_biologica: e.target.value})} />
            <textarea className="w-full border p-2 rounded h-20" value={currentSubstance.uso_tradicional} onChange={(e) => setCurrentSubstance({...currentSubstance, uso_tradicional: e.target.value})} />
            <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t">
              <button type="submit" className="flex-1 bg-teal-700 text-white font-bold py-2 rounded order-1 sm:order-none">Salvar Alterações</button>
              <button type="button" onClick={() => setIsEditing(false)} className="flex-1 bg-gray-200 py-2 rounded">Cancelar</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

export default PainelControle;