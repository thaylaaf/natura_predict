import { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { FaArrowLeft, FaUsers, FaShieldAlt, FaUser, FaKey, FaTrash, FaInfoCircle } from 'react-icons/fa';

function GerenciarUsuarios() {
  const [usuarios, setUsuarios] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // Acesso apenas pra superadmins
  useEffect(() => {
    const token = localStorage.getItem('token');
    const nivel = localStorage.getItem('nivel');
    if (!token || nivel !== 'super_administrador') {
      navigate('/PainelControle'); 
    }
  }, [navigate]);

  const fetchUsuarios = async () => {
    const token = localStorage.getItem('token');
    try {
      const response = await axios.get('http://localhost:3000/admins', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setUsuarios(response.data);
      setLoading(false);
    } catch (error) {
      console.error("Erro ao buscar usuários:", error);
      setLoading(false);
    }
  };

  useEffect(() => { fetchUsuarios(); }, []);

  // Rota para deletar usuário
  const handleDelete = async (id) => {
    if (!confirm("Tem certeza que deseja remover este administrador permanentemente?")) return;
    const token = localStorage.getItem('token');
    try {
      await axios.delete(`http://localhost:3000/admins/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchUsuarios();
    } catch {
      alert("Erro ao remover usuário.");
    }
  };

  // Rota para redefinir senha do usuário
  const handleResetPassword = async (id, nome) => {
    if (!confirm(`Tem certeza que deseja redefinir a senha de "${nome}" para a senha padrão "Mudar@123"?`)) return;
    const token = localStorage.getItem('token');
    try {
      await axios.put(`http://localhost:3000/admins/${id}/reset-password`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      alert(`Senha de "${nome}" redefinida com sucesso para "Mudar@123"!`);
      fetchUsuarios();
    } catch (error) {
      alert(error.response?.data?.erro || "Erro ao redefinir senha do usuário.");
    }
  };

  const getInitials = (name) => {
    if (!name) return "?";
    const parts = name.split(' ').filter(Boolean);
    if (parts.length > 1) {
      return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    }
    return parts[0][0].toUpperCase();
  };

  if (loading) return <div className="p-20 text-center text-indigo-700 font-bold">Carregando usuários...</div>;

  return (
    <div className="bg-slate-50/50 min-h-screen py-10 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        
        {/* CABEÇALHO */}
        <div className="mb-8 space-y-3">
          <button 
            onClick={() => navigate('/PainelControle')} 
            className="group inline-flex items-center gap-2 text-teal-600 hover:text-teal-800 font-semibold text-sm transition-colors cursor-pointer"
          >
            <FaArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" /> 
            Voltar ao Painel
          </button>
          
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="space-y-1">
              <h1 className="text-3xl font-light text-slate-800 tracking-tight flex items-center gap-2">
                <FaUsers className="w-8 h-8 text-indigo-600" /> Administradores do Sistema
              </h1>
              <p className="text-slate-400 text-sm font-light">
                Gerencie permissões, usuários administrativos ativos e redefina credenciais de acesso de segurança.
              </p>
            </div>
            
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-indigo-50 border border-indigo-200 rounded-lg text-indigo-800 text-xs font-semibold shadow-sm">
              {usuarios.length} {usuarios.length === 1 ? 'Admin Cadastrado' : 'Admins Cadastrados'}
            </div>
          </div>
        </div>

        {/* Tabela de administradores */}
        <div className="bg-white border border-slate-200/80 rounded-3xl shadow-[0_12px_40px_rgba(0,0,0,0.02)] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left min-w-[600px]">
              <thead className="bg-slate-50 border-b border-slate-100 font-bold text-slate-500 uppercase tracking-wider text-xs">
                <tr>
                  <th className="p-4 pl-6">Nome</th>
                  <th className="p-4">E-mail Corporativo</th>
                  <th className="p-4">Nível de Acesso</th>
                  <th className="p-4 text-center">Ações de Segurança</th>
                </tr>
              </thead>
              <tbody className="text-slate-700 text-sm font-light divide-y divide-slate-100">
                {usuarios.map((user) => (
                  <tr key={user.id} className="hover:bg-slate-50/70 transition-colors">
                    <td className="p-4 pl-6 whitespace-nowrap">
                      <div className="flex items-center gap-3">
                        {/* Avatar com Iniciais */}
                        <div className="w-9 h-9 rounded-full bg-teal-50 text-teal-700 font-semibold text-xs border border-teal-200/50 flex items-center justify-center shrink-0 uppercase shadow-inner">
                          {getInitials(user.nome)}
                        </div>
                        <span className="font-semibold text-slate-800">{user.nome}</span>
                      </div>
                    </td>
                    <td className="p-4 font-light text-slate-500">{user.email}</td>
                    <td className="p-4 whitespace-nowrap">
                      {user.nivel === 'super_administrador' ? (
                        <span className="inline-flex items-center gap-1.5 text-[10px] font-bold bg-indigo-50 border border-indigo-200 text-indigo-700 px-3 py-1 rounded-full uppercase tracking-wider shadow-sm">
                          <FaShieldAlt className="w-3 h-3" /> Super Admin
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 text-[10px] font-bold bg-teal-50 border border-teal-200 text-teal-700 px-3 py-1 rounded-full uppercase tracking-wider">
                          <FaUser className="w-2.5 h-2.5" /> Admin
                        </span>
                      )}
                    </td>
                    <td className="p-4 text-center whitespace-nowrap space-x-4">
                      <button 
                        onClick={() => handleResetPassword(user.id, user.nome)} 
                        className="inline-flex items-center gap-1.5 text-teal-600 hover:text-teal-800 hover:underline font-semibold cursor-pointer text-xs"
                      >
                        <FaKey className="w-3.5 h-3.5" /> Redefinir Senha
                      </button>
                      <button 
                        onClick={() => handleDelete(user.id)} 
                        className="inline-flex items-center gap-1.5 text-rose-600 hover:text-rose-800 hover:underline font-semibold cursor-pointer text-xs"
                      >
                        <FaTrash className="w-3 h-3" /> Excluir
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          {usuarios.length === 0 && (
            <div className="p-16 text-center text-slate-400 bg-white">
              <div className="w-12 h-12 bg-slate-50 text-slate-400 rounded-full flex items-center justify-center mx-auto mb-4 border border-slate-100">
                <FaUsers className="w-5 h-5" />
              </div>
              <p className="text-sm italic font-light">Nenhum administrador encontrado.</p>
            </div>
          )}
        </div>

        <p className="text-[10px] text-slate-400 mt-3 text-center sm:hidden italic bg-slate-50/50 p-2 rounded-lg border">
          * Deslize para o lado para ver a tabela operacional completa
        </p>
      </div>
    </div>
  );
}

export default GerenciarUsuarios;
