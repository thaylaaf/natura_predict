import { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import { FaEnvelope, FaLock, FaEye, FaEyeSlash, FaArrowLeft, FaShieldAlt, FaInfoCircle } from 'react-icons/fa';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState(''); 
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState(''); 
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(''); 
    setLoading(true);

    try {
      const response = await axios.post('http://localhost:3000/login', {
        email: email,
        senha: password 
      });

      const { token, nome, nivel, mudar_senha } = response.data;

      localStorage.setItem('token', token);
      localStorage.setItem('usuarioNome', nome);
      localStorage.setItem('nivel', nivel);

      if (mudar_senha === true) {
        navigate('/DefinirSenha'); 
      } else {
        navigate('/PainelControle');
      }
      
    } catch (err) {
      const mensagemErro = err.response?.data?.erro || 'Erro ao conectar ao servidor';
      setError(mensagemErro);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-[calc(100vh-180px)] flex items-center justify-center bg-slate-50/50 py-16 px-4 overflow-hidden">
      
      {/* Círculos de luz desfocados ao fundo (Glowing Mesh) */}
      <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-teal-200/25 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-emerald-200/20 rounded-full blur-3xl" />

      {/* CARD GLASSMORPHIC DE LOGIN */}
      <div className="relative max-w-md w-full bg-white/85 backdrop-blur-xl border border-slate-200/80 p-8 sm:p-10 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.05)] flex flex-col items-center">
        
        {/* Ícone de Escudo Seguro no topo */}
        <div className="w-14 h-14 bg-teal-50 text-teal-600 rounded-2xl flex items-center justify-center mb-4 border border-teal-100 shadow-inner">
          <FaShieldAlt className="w-6 h-6" />
        </div>

        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-slate-800 tracking-tight">
            Acesse a Plataforma
          </h2>
          <p className="text-slate-400 text-xs font-light mt-1 uppercase tracking-wider">
            Painel Administrativo NaturaPREDICT
          </p>
        </div>

        {/* Mensagem de Erro Acolhedora */}
        {error && (
          <div className="w-full mb-6 p-4 bg-rose-50 border border-rose-200/80 text-rose-700 rounded-xl text-xs flex items-start gap-2 shadow-sm animate-[fadeIn_0.2s_ease-out]">
            <FaInfoCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}
        
        <form className="w-full space-y-5" onSubmit={handleSubmit}>
          
          {/* Campo: E-mail */}
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest px-1">
              E-mail corporativo
            </label>
            <div className="relative">
              <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
              <input
                type="email"
                required
                className="w-full pl-11 pr-4 py-3.5 bg-white border border-slate-200/80 rounded-2xl focus:border-teal-500 focus:ring-4 focus:ring-teal-100 outline-none text-slate-700 font-light text-sm transition-all duration-300 shadow-sm"
                placeholder="seu@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={loading}
              />
            </div>
          </div>

          {/* Campo: Senha */}
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest px-1">
              Senha de acesso
            </label>
            <div className="relative">
              <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
              <input
                type={showPassword ? 'text' : 'password'}
                required
                className="w-full pl-11 pr-12 py-3.5 bg-white border border-slate-200/80 rounded-2xl focus:border-teal-500 focus:ring-4 focus:ring-teal-100 outline-none text-slate-700 font-light text-sm transition-all duration-300 shadow-sm"
                placeholder="********"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={loading}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 hover:text-teal-600 transition-colors focus:outline-none cursor-pointer"
                title={showPassword ? "Ocultar senha" : "Exibir senha"}
              >
                {showPassword ? (
                  <FaEyeSlash className="w-5 h-5" />
                ) : (
                  <FaEye className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>

          {/* Botão de Submeter */}
          <button
            type="submit"
            disabled={loading}
            className="w-full mt-2 py-3.5 bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white rounded-2xl font-semibold shadow-md shadow-teal-900/10 hover:shadow-teal-900/20 active:scale-98 transition-all duration-300 tracking-wider flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 text-sm"
          >
            {loading ? "Autenticando..." : "Entrar no Painel"}
          </button>
        </form>

        {/* Link de retorno no rodapé do card */}
        <div className="mt-8 pt-4 border-t border-slate-100 w-full text-center">
          <Link 
            to="/" 
            className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-teal-600 transition-colors font-medium"
          >
            <FaArrowLeft className="w-3 h-3" /> Voltar para o início
          </Link>
        </div>

      </div>
    </div>
  );
}

export default Login;