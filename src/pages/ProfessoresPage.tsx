import React, { useState } from 'react';
import { useSchool, type Professor } from '../context/SchoolContext';
import { Plus, Edit2, Trash2, Eye, Mail, AlertTriangle, Clock } from 'lucide-react';

export const ProfessoresPage: React.FC = () => {
  const { professores, turmas, addProfessor, updateProfessor, deleteProfessor } = useSchool();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  
  const [selectedProf, setSelectedProf] = useState<Professor | null>(null);

  // Estados do formulário
  const [nome, setNome] = useState('');
  const [disciplina, setDisciplina] = useState('');
  const [contato, setContato] = useState('');
  const [selectedTurmas, setSelectedTurmas] = useState<string[]>([]);
  const [turno, setTurno] = useState<'Matutino' | 'Vespertino'>('Matutino'); // <-- Novo Estado

  const openFormModal = (prof?: Professor) => {
    if (prof) {
      setSelectedProf(prof);
      setNome(prof.nome);
      setDisciplina(prof.disciplina);
      setContato(prof.contato);
      setSelectedTurmas(prof.turmas);
      setTurno((prof as any).turno || 'Matutino');
    } else {
      setSelectedProf(null);
      setNome('');
      setDisciplina('');
      setContato('');
      setSelectedTurmas([]);
      setTurno('Matutino');
    }
    setIsModalOpen(true);
  };

  const openViewModal = (prof: Professor) => {
    setSelectedProf(prof);
    setIsViewModalOpen(true);
  };

  const openDeleteModal = (prof: Professor) => {
    setSelectedProf(prof);
    setIsDeleteModalOpen(true);
  };

  const handleCheckboxChange = (turmaNome: string) => {
    if (selectedTurmas.includes(turmaNome)) {
      setSelectedTurmas(selectedTurmas.filter(t => t !== turmaNome));
    } else {
      setSelectedTurmas([...selectedTurmas, turmaNome]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const payload = { nome, disciplina, contato, turmas: selectedTurmas, turno };
    
    if (selectedProf) {
      updateProfessor({ ...payload, id: selectedProf.id } as any);
    } else {
      addProfessor(payload as any);
    }
    setIsModalOpen(false);
  };

  const handleConfirmDelete = () => {
    if (selectedProf) {
      deleteProfessor(selectedProf.id);
      setIsDeleteModalOpen(false);
      setSelectedProf(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Gestão de Professores</h1>
          <p className="text-slate-500 text-sm">Gerencie o corpo docente, disciplinas e atribuição de turmas.</p>
        </div>
        <button onClick={() => openFormModal()} className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors shadow-sm self-start sm:self-auto">
          <Plus size={18} /> Novo Professor
        </button>
      </div>

      {/* Tabela de Professores */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
  <thead>
    <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-500 uppercase tracking-wider">
      <th className="px-6 py-4">Nome do Professor</th>
      <th className="px-6 py-4">Disciplina</th>
      <th className="px-6 py-4">Turno</th> {/* <-- Coluna Nova */}
      <th className="px-6 py-4">Turmas Atribuídas</th>
      <th className="px-6 py-4">Contato</th>
      <th className="px-6 py-4 text-right">Ações</th>
    </tr>
  </thead>
  <tbody className="divide-y divide-slate-200 text-sm text-slate-700">
    {professores.length === 0 ? (
      <tr>
        <td colSpan={6} className="text-center py-8 text-slate-400">Nenhum professor cadastrado.</td> {/* ColSpan mudou para 6 */}
      </tr>
    ) : (
      professores.map((prof) => (
        <tr key={prof.id} className="hover:bg-slate-50 transition-colors">
          <td className="px-6 py-4 font-medium text-slate-900">{prof.nome}</td>
          <td className="px-6 py-4">
            <span className="bg-blue-50 text-blue-700 px-2.5 py-1 rounded-md text-xs font-semibold">
              {prof.disciplina}
            </span>
          </td>
          
          {/* Célula Nova para o Turno */}
          <td className="px-6 py-4">
            <span className="flex items-center gap-1.5 text-slate-600 bg-slate-100 px-2 py-1 rounded-md text-xs font-medium w-fit">
              <Clock size={12} className="text-slate-400" />
              {prof.turno || 'Não definido'}
            </span>
          </td>

          <td className="px-6 py-4">
            <div className="flex flex-wrap gap-1 max-w-xs">
              {prof.turmas.map(t => (
                <span key={t} className="bg-slate-100 text-slate-600 px-2 py-0.5 rounded text-xs">
                  {t}
                </span>
              ))}
            </div>
          </td>
          <td className="px-6 py-4 flex items-center gap-1.5 text-slate-500">
            <Mail size={14} />
            <span>{prof.contato}</span>
          </td>
          <td className="px-6 py-4 text-right space-x-2 whitespace-nowrap">
            <button onClick={() => openViewModal(prof)} title="Visualizar" className="text-slate-400 hover:text-emerald-600 p-1 transition-colors"><Eye size={16} /></button>
            <button onClick={() => openFormModal(prof)} title="Editar" className="text-slate-400 hover:text-blue-600 p-1 transition-colors"><Edit2 size={16} /></button>
            <button onClick={() => openDeleteModal(prof)} title="Excluir" className="text-slate-400 hover:text-rose-600 p-1 transition-colors"><Trash2 size={16} /></button>
          </td>
        </tr>
      ))
    )}
  </tbody>
</table>
        </div>
      </div>

      {/* FORM MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-md w-full p-6 shadow-xl space-y-4">
            <h3 className="text-lg font-bold text-slate-900">{selectedProf ? 'Editar Professor' : 'Adicionar Novo Professor'}</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Nome Completo</label>
                <input required type="text" value={nome} onChange={e => setNome(e.target.value)} className="w-full border border-slate-200 rounded-lg p-2 text-sm focus:outline-none focus:border-blue-500" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Disciplina Principal</label>
                  <input required type="text" value={disciplina} onChange={e => setDisciplina(e.target.value)} placeholder="Ex: Física..." className="w-full border border-slate-200 rounded-lg p-2 text-sm focus:outline-none focus:border-blue-500" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Turno de Trabalho</label>
                  <select value={turno} onChange={e => setTurno(e.target.value as 'Matutino' | 'Vespertino')} className="w-full border border-slate-200 rounded-lg p-2 text-sm focus:outline-none focus:border-blue-500 bg-white">
                    <option value="Matutino">Matutino</option>
                    <option value="Vespertino">Vespertino</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">E-mail de Contato</label>
                <input required type="email" value={contato} onChange={e => setContato(e.target.value)} className="w-full border border-slate-200 rounded-lg p-2 text-sm focus:outline-none focus:border-blue-500" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Atribuir Turmas</label>
                <div className="grid grid-cols-2 gap-2 mt-1 max-h-32 overflow-y-auto border border-slate-100 p-2 rounded-lg bg-slate-50">
                  {turmas.map(t => (
                    <label key={t} className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
                      <input type="checkbox" checked={selectedTurmas.includes(t)} onChange={() => handleCheckboxChange(t)} className="rounded text-blue-600" />
                      {t}
                    </label>
                  ))}
                </div>
              </div>
              <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-sm text-slate-500 hover:bg-slate-100 rounded-lg">Cancelar</button>
                <button type="submit" className="px-4 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700">Salvar Dados</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* VIEW MODAL (OLHO) */}
      {isViewModalOpen && selectedProf && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-md w-full p-6 shadow-xl space-y-4">
            <h3 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-2">Ficha do Professor</h3>
            <div className="space-y-3 text-sm">
              <p><strong className="text-slate-500 uppercase text-xs block">Nome do Docente:</strong> <span className="text-slate-900 font-medium text-base">{selectedProf.nome}</span></p>
              <div className="grid grid-cols-2 gap-4">
                <p>
                  <strong className="text-slate-500 uppercase text-xs block">Disciplina:</strong> 
                  <span className="text-blue-700 bg-blue-50 px-2.5 py-1 rounded md font-semibold text-xs inline-block mt-0.5">{selectedProf.disciplina}</span>
                </p>
                <p>
                  <strong className="text-slate-500 uppercase text-xs block">Turno:</strong> 
                  <span className="text-slate-700 font-medium">{selectedProf.turno}</span>
                </p>
              </div>
              <p><strong className="text-slate-500 uppercase text-xs block">E-mail de Contato:</strong> <span className="text-slate-900 font-medium">{selectedProf.contato}</span></p>
              <div>
                <strong className="text-slate-500 uppercase text-xs block mb-1">Turmas sob Responsabilidade:</strong>
                <div className="flex flex-wrap gap-1.5">
                  {selectedProf.turmas.length === 0 ? (
                    <span className="text-slate-400 italic">Nenhuma turma atribuída</span>
                  ) : (
                    selectedProf.turmas.map(t => (
                      <span key={t} className="bg-slate-100 text-slate-700 border border-slate-200 px-2 py-0.5 rounded text-xs font-medium">{t}</span>
                    ))
                  )}
                </div>
              </div>
            </div>
            <div className="flex justify-end pt-4 border-t border-slate-100">
              <button onClick={() => setIsViewModalOpen(false)} className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg font-medium text-sm transition-colors">Fechar Ficha</button>
            </div>
          </div>
        </div>
      )}

      {/* DELETE CONFIRMATION MODAL */}
      {isDeleteModalOpen && selectedProf && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-sm w-full p-6 shadow-xl space-y-4 text-center">
            <div className="mx-auto w-12 h-12 bg-rose-50 text-rose-600 rounded-full flex items-center justify-center border border-rose-100">
              <AlertTriangle size={24} />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900">Confirmar Exclusão</h3>
              <p className="text-sm text-slate-500 mt-1">
                Tem certeza que deseja excluir o perfil docente de <strong className="text-slate-800">{selectedProf.nome}</strong>? Ele perderá o vínculo com as turmas.
              </p>
            </div>
            <div className="flex justify-center gap-3 pt-2">
              <button onClick={() => setIsDeleteModalOpen(false)} className="px-4 py-2 text-sm text-slate-500 hover:bg-slate-100 rounded-lg font-medium">Cancelar</button>
              <button onClick={handleConfirmDelete} className="px-4 py-2 text-sm bg-rose-600 hover:bg-rose-700 text-white rounded-lg font-medium shadow-sm">Sim, Excluir</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};