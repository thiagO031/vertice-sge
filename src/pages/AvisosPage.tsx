import React, { useState } from 'react';
import { useSchool } from '../context/SchoolContext'; // Ou de onde você importa seus avisos
import { Plus, Trash2, AlertTriangle, Megaphone, Calendar } from 'lucide-react';

export const AvisosPage: React.FC = () => {
  // Ajuste os métodos de acordo com o seu contexto real de avisos
  const { avisos, addAviso, deleteAviso } = useSchool() as any; 
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedAviso, setSelectedAviso] = useState<any>(null);

  // Estados do formulário de novo aviso
  const [titulo, setTitulo] = useState('');
  const [conteudo, setConteudo] = useState('');
  const [categoria, setCategoria] = useState('Geral');

  const openDeleteModal = (aviso: any) => {
    setSelectedAviso(aviso);
    setIsDeleteModalOpen(true);
  };

  const handleConfirmDelete = () => {
    if (selectedAviso) {
      deleteAviso(selectedAviso.id);
      setIsDeleteModalOpen(false);
      setSelectedAviso(null);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addAviso({
      titulo,
      conteudo,
      categoria,
      data: new Date().toLocaleDateString('pt-BR')
    });
    setIsModalOpen(false);
    setTitulo('');
    setConteudo('');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-100 pb-5">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900">Mural de Avisos</h1>
          <p className="text-slate-500 text-xs sm:text-sm mt-0.5">
            Publique comunicados, eventos e alertas para a comunidade escolar.
          </p>
        </div>
        
        <button 
          onClick={() => setIsModalOpen(true)} 
          className="flex items-center justify-center gap-2 bg-blue-600 text-white p-2.5 sm:px-4 sm:py-2.5 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors shadow-sm w-full sm:w-auto"
        >
          <Plus size={18} /> 
          <span className="hidden sm:inline">Novo Aviso</span>
        </button>
      </div>

      {/* Grid de Cards de Avisos */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {avisos?.length === 0 ? (
          <p className="text-slate-400 col-span-full py-4">Nenhum aviso publicado no momento.</p>
        ) : (
          avisos?.map((aviso: any) => (
            <div key={aviso.id} className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow relative group">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                    aviso.categoria === 'Urgente' ? 'bg-rose-50 text-rose-700 border border-rose-100' :
                    aviso.categoria === 'Evento' ? 'bg-amber-50 text-amber-700 border border-amber-100' :
                    'bg-blue-50 text-blue-700 border border-blue-100'
                  }`}>
                    {aviso.categoria}
                  </span>
                  
                  {/* Botão de Excluir que abre o Modal de Confirmação */}
                  <button 
                    onClick={() => openDeleteModal(aviso)}
                    className="text-slate-400 hover:text-rose-600 p-1 rounded-lg transition-colors"
                    title="Excluir Aviso"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>

                <div>
                  <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
                    <Megaphone size={16} className="text-slate-400" />
                    {aviso.titulo}
                  </h3>
                  <p className="text-slate-600 text-sm mt-2 line-clamp-4">{aviso.conteudo}</p>
                </div>
              </div>

              <div className="flex items-center gap-1.5 text-xs text-slate-400 mt-4 pt-3 border-t border-slate-100">
                <Calendar size={12} />
                <span>Postado em {aviso.data}</span>
              </div>
            </div>
          ))
        )}
      </div>

      {/* MODAL DE CONFIRMAÇÃO DE EXCLUSÃO DO AVISO */}
      {isDeleteModalOpen && selectedAviso && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-sm w-full p-6 shadow-xl space-y-4 text-center">
            <div className="mx-auto w-12 h-12 bg-rose-50 text-rose-600 rounded-full flex items-center justify-center border border-rose-100">
              <AlertTriangle size={24} />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900">Remover Comunicado?</h3>
              <p className="text-sm text-slate-500 mt-1">
                Tem certeza que deseja apagar o aviso <strong className="text-slate-800">"{selectedAviso.titulo}"</strong>? Ele sumirá imediatamente do mural de todos os usuários.
              </p>
            </div>
            <div className="flex justify-center gap-3 pt-2">
              <button onClick={() => setIsDeleteModalOpen(false)} className="px-4 py-2 text-sm text-slate-500 hover:bg-slate-100 rounded-lg font-medium">
                Cancelar
              </button>
              <button onClick={handleConfirmDelete} className="px-4 py-2 text-sm bg-rose-600 hover:bg-rose-700 text-white rounded-lg font-medium shadow-sm">
                Sim, Remover
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL DE CRIAR NOVO AVISO (OPCIONAL/SIMPLIFICADO) */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-md w-full p-6 shadow-xl space-y-4">
            <h3 className="text-lg font-bold text-slate-900">Publicar Novo Aviso</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Título do Aviso</label>
                <input required type="text" value={titulo} onChange={e => setTitulo(e.target.value)} className="w-full border border-slate-200 rounded-lg p-2 text-sm focus:outline-none focus:border-blue-500" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Categoria</label>
                <select value={categoria} onChange={e => setCategoria(e.target.value)} className="w-full border border-slate-200 rounded-lg p-2 text-sm focus:outline-none focus:border-blue-500 bg-white">
                  <option value="Geral">Geral 📢</option>
                  <option value="Urgente">Urgente 🚨</option>
                  <option value="Evento">Evento 📅</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Conteúdo do Comunicado</label>
                <textarea required rows={4} value={conteudo} onChange={e => setConteudo(e.target.value)} className="w-full border border-slate-200 rounded-lg p-2 text-sm focus:outline-none focus:border-blue-500 resize-none"></textarea>
              </div>
              <div className="flex justify-end gap-3 pt-2">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-sm text-slate-500 hover:bg-slate-100 rounded-lg">Cancelar</button>
                <button type="submit" className="px-4 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700">Publicar</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};