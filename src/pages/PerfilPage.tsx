import React, { useState } from 'react';
import { User, School, Shield, Save, CheckCircle } from 'lucide-react';

export const PerfilPage: React.FC = () => {
  const [nome, setNome] = useState('Admin Escola');
  const [email, setEmail] = useState('diretoria@escolamoderna.com.br');
  const [telefone, setTelefone] = useState('(11) 4002-8922');
  const [instituicao, setInstituicao] = useState('Colégio Âncora do Saber');
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000); // Esconde o aviso de sucesso após 3 segundos
  };

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Meu Perfil</h1>
        <p className="text-slate-500 text-sm">Gerencie suas informações cadastrais e dados institucionais.</p>
      </div>

      {showSuccess && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-4 rounded-xl flex items-center gap-3 animate-fade-in">
          <CheckCircle className="text-emerald-600" size={20} />
          <span className="text-sm font-medium">Alterações salvas com sucesso no banco de dados local!</span>
        </div>
      )}

      <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
        {/* Banner de cabeçalho do Perfil */}
        <div className="h-28 bg-gradient-to-r stream-to-l from-blue-500 to-indigo-600 p-6 flex items-end">
          <div className="flex items-center gap-4 translate-y-10">
            <div className="bg-slate-200 text-slate-600 h-20 w-20 rounded-2xl border-4 border-white flex items-center justify-center shadow-md">
              <User size={40} />
            </div>
            <div className="mb-2">
              <h2 className="text-lg font-bold text-slate-900 bg-white px-2 py-0.5 rounded shadow-sm">{nome}</h2>
              <p className="text-xs text-white drop-shadow font-medium">Nível de Acesso: Administrador Master</p>
            </div>
          </div>
        </div>

        {/* Formulário de Edição */}
        <form onSubmit={handleSave} className="p-6 pt-16 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Nome Completo do Usuário</label>
              <div className="relative">
                <User className="absolute left-3 top-3 text-slate-400" size={16} />
                <input required type="text" value={nome} onChange={e => setNome(e.target.value)} className="w-full border border-slate-200 rounded-lg pl-10 pr-3 py-2 text-sm focus:outline-none focus:border-blue-500" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">E-mail Institucional</label>
              <input required type="email" value={email} onChange={e => setEmail(e.target.value)} className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500" />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Telefone / Ramal</label>
              <input required type="text" value={telefone} onChange={e => setTelefone(e.target.value)} className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500" />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Nome da Escola / Instituição</label>
              <div className="relative">
                <School className="absolute left-3 top-3 text-slate-400" size={16} />
                <input required type="text" value={instituicao} onChange={e => setInstituicao(e.target.value)} className="w-full border border-slate-200 rounded-lg pl-10 pr-3 py-2 text-sm focus:outline-none focus:border-blue-500" />
              </div>
            </div>
          </div>

          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex items-start gap-3">
            <Shield className="text-blue-500 mt-0.5" size={18} />
            <div>
              <h4 className="text-sm font-semibold text-slate-900">Segurança do Sistema</h4>
              <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                Sua conta está vinculada à segurança geral da escola. Para redefinir chaves de segurança ou tokens de acesso à API, entre em contato com o suporte de T.I.
              </p>
            </div>
          </div>

          <div className="flex justify-end border-t border-slate-100 pt-4">
            <button type="submit" className="flex items-center gap-2 bg-blue-600 text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors shadow-sm">
              <Save size={16} /> Salvar Configurações
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};