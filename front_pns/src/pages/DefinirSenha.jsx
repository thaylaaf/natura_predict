import { useEffect, useMemo, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import {
  FaCheckCircle,
  FaEye,
  FaEyeSlash,
  FaInfoCircle,
  FaLock,
  FaShieldAlt,
} from 'react-icons/fa';

function AtualizarSenha() {
  const [novaSenha, setNovaSenha] = useState('');
  const [confirmarSenha, setConfirmarSenha] = useState('');
  const [showNovaSenha, setShowNovaSenha] = useState(false);
  const [showConfirmarSenha, setShowConfirmarSenha] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
    }
  }, [navigate]);

  const passwordRules = useMemo(() => [
    {
      label: 'Mínimo de 6 caracteres',
      isValid: novaSenha.length >= 6,
    },
    {
      label: 'Uma letra maiúscula',
      isValid: /[A-Z]/.test(novaSenha),
    },
    {
      label: 'Um número',
      isValid: /[0-9]/.test(novaSenha),
    },
    {
      label: 'Um caractere especial',
      isValid: /[!@#$%^&*()_+={}[\]:;<>|./?-]/.test(novaSenha),
    },
  ], [novaSenha]);

  const passwordsMatch = confirmarSenha.length > 0 && novaSenha === confirmarSenha;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (novaSenha !== confirmarSenha) {
      return setError('As senhas não coincidem.');
    }

    const senhaForteRegex = /^(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*()_+={}[\]:;<>|./?-]).{6,}$/;

    if (!senhaForteRegex.test(novaSenha)) {
      return setError('A senha deve ter no mínimo 6 caracteres, incluir uma letra maiúscula, um número e um caractere especial.');
    }

    try {
      const token = localStorage.getItem('token');

      await axios.put(
        'http://localhost:3000/auth/atualizar-senha',
        { novaSenha },
        { headers: { Authorization: `Bearer ${token}` } },
      );

      setSuccess(true);
      localStorage.setItem('mudar_senha', 'false');

      setTimeout(() => {
        navigate('/PainelControle');
      }, 2000);
    } catch (err) {
      const mensagemErro = err.response?.data?.erro || 'Erro ao atualizar senha.';
      setError(mensagemErro);
    }
  };

  return (
    <div className="relative min-h-[calc(100vh-180px)] flex items-center justify-center bg-slate-50/50 py-16 px-4 overflow-hidden">
      <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-teal-200/25 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-emerald-200/20 rounded-full blur-3xl" />

      <div className="relative max-w-md w-full bg-white/85 backdrop-blur-xl border border-slate-200/80 p-8 sm:p-10 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.05)]">
        <div className="flex flex-col items-center text-center mb-8">
          <div className="w-14 h-14 bg-teal-50 text-teal-600 rounded-2xl flex items-center justify-center mb-4 border border-teal-100 shadow-inner">
            <FaShieldAlt className="w-6 h-6" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-800 tracking-tight">
            Definir nova senha
          </h1>
          <p className="text-slate-400 text-xs font-light mt-1 uppercase tracking-wider">
            Atualização obrigatória de segurança
          </p>
        </div>

        {error && (
          <div className="w-full mb-6 p-4 bg-rose-50 border border-rose-200/80 text-rose-700 rounded-xl text-xs flex items-start gap-2 shadow-sm">
            <FaInfoCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {success && (
          <div className="w-full p-4 bg-emerald-50 border border-emerald-200/80 text-emerald-700 rounded-xl text-sm flex items-start gap-2 shadow-sm">
            <FaCheckCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>Senha atualizada com sucesso. Redirecionando para o painel...</span>
          </div>
        )}

        {!success && (
          <form className="w-full space-y-5" onSubmit={handleSubmit}>
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest px-1">
                Nova senha
              </label>
              <div className="relative">
                <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                <input
                  type={showNovaSenha ? 'text' : 'password'}
                  required
                  className="w-full pl-11 pr-12 py-3.5 bg-white border border-slate-200/80 rounded-2xl focus:border-teal-500 focus:ring-4 focus:ring-teal-100 outline-none text-slate-700 font-light text-sm transition-all duration-300 shadow-sm"
                  placeholder="Digite a nova senha"
                  value={novaSenha}
                  onChange={(e) => setNovaSenha(e.target.value)}
                />
                <button
                  type="button"
                  onClick={() => setShowNovaSenha(!showNovaSenha)}
                  className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 hover:text-teal-600 transition-colors focus:outline-none cursor-pointer"
                  title={showNovaSenha ? 'Ocultar senha' : 'Exibir senha'}
                >
                  {showNovaSenha ? <FaEyeSlash className="w-5 h-5" /> : <FaEye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 bg-slate-50/80 border border-slate-200/70 rounded-2xl p-4">
              {passwordRules.map((rule) => (
                <div
                  key={rule.label}
                  className={`flex items-center gap-2 text-[11px] font-medium ${
                    rule.isValid ? 'text-emerald-700' : 'text-slate-400'
                  }`}
                >
                  <FaCheckCircle className={`w-3.5 h-3.5 ${rule.isValid ? 'text-emerald-500' : 'text-slate-300'}`} />
                  <span>{rule.label}</span>
                </div>
              ))}
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest px-1">
                Confirmar senha
              </label>
              <div className="relative">
                <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                <input
                  type={showConfirmarSenha ? 'text' : 'password'}
                  required
                  className="w-full pl-11 pr-12 py-3.5 bg-white border border-slate-200/80 rounded-2xl focus:border-teal-500 focus:ring-4 focus:ring-teal-100 outline-none text-slate-700 font-light text-sm transition-all duration-300 shadow-sm"
                  placeholder="Repita a nova senha"
                  value={confirmarSenha}
                  onChange={(e) => setConfirmarSenha(e.target.value)}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmarSenha(!showConfirmarSenha)}
                  className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 hover:text-teal-600 transition-colors focus:outline-none cursor-pointer"
                  title={showConfirmarSenha ? 'Ocultar senha' : 'Exibir senha'}
                >
                  {showConfirmarSenha ? <FaEyeSlash className="w-5 h-5" /> : <FaEye className="w-5 h-5" />}
                </button>
              </div>
              {confirmarSenha.length > 0 && (
                <p className={`text-xs px-1 ${passwordsMatch ? 'text-emerald-600' : 'text-rose-600'}`}>
                  {passwordsMatch ? 'As senhas coincidem.' : 'As senhas ainda não coincidem.'}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="w-full mt-2 py-3.5 bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white rounded-2xl font-semibold shadow-md shadow-teal-900/10 hover:shadow-teal-900/20 active:scale-98 transition-all duration-300 tracking-wider flex items-center justify-center gap-2 cursor-pointer text-sm"
            >
              Atualizar senha
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export default AtualizarSenha;
