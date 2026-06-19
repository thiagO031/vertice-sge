import React, { useState } from 'react';
import { useSchool, type Aluno } from '../context/SchoolContext';
import { Plus, Edit2, Trash2, Eye, AlertTriangle, Clock } from 'lucide-react';

interface AlunosPageProps {
  searchTerm: string;
}

export const AlunosPage: React.FC<AlunosPageProps> = ({ searchTerm }) => {
  const { alunos, addAluno, updateAluno, deleteAluno } = useSchool();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  
  const [selectedAluno, setSelectedAluno] = useState<Aluno | null>(null);

  // Estados do formulário
  const [nome, setNome] = useState('');
  const [idade, setIdade] = useState('');
  const [turma, setTurma] = useState('');
  const [responsavel, setResponsavel] = useState('');
  const [contato, setContato] = useState('');
  const [status, setStatus] = useState<'Ativo' | 'Inativo'>('Ativo');
  const [turno, setTurno] = useState<'Matutino' | 'Vespertino'>('Matutino'); // <-- Novo Estado

  const alunosFiltrados = alunos.filter(aluno =>
    aluno.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
    aluno.turma.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const openFormModal = (aluno?: Aluno) => {
    if (aluno) {
      setSelectedAluno(aluno);
      setNome(aluno.nome);
      setIdade(aluno.idade.toString());
      setTurma(aluno.turma);
      setResponsavel(aluno.responsavel);
      setContato(aluno.contato);
      setStatus(aluno.status);
      setTurno((aluno as any).turno || 'Matutino');
    } else {
      setSelectedAluno(null);
      setNome('');
      setIdade('');
      setTurma('');
      setResponsavel('');
      setContato('');
      setStatus('Ativo');
      setTurno('Matutino');
    }
    setIsModalOpen(true);
  };

  const openViewModal = (aluno: Aluno) => {
    setSelectedAluno(aluno);
    setIsViewModalOpen(true);
  };

  const openDeleteModal = (aluno: Aluno) => {
    setSelectedAluno(aluno);
    setIsDeleteModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      nome,
      idade: Number(idade),
      turma,
      responsavel,
      contato,
      status,
      turno
    };

    if (selectedAluno) {
      updateAluno({ ...payload, id: selectedAluno.id } as any);
    } else {
      addAluno(payload as any);
    }
    setIsModalOpen(false);
  };

  const handleConfirmDelete = () => {
    if (selectedAluno) {
      deleteAluno(selectedAluno.id);
      setIsDeleteModalOpen(false);
      setSelectedAluno(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Gestão de Alunos</h1>
          <p className="text-slate-500 text-sm">Visualize, adicione, edite ou remova registros de estudantes.</p>
        </div>
        <button onClick={() => openFormModal()} className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors shadow-sm self-start sm:self-auto">
          <Plus size={18} /> Novo Aluno
        </button>
      </div>

      {/* Tabela */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
  <thead>
    <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-500 uppercase tracking-wider">
      <th className="px-6 py-4">Nome</th>
      <th className="px-6 py-4">Turma</th>
      <th className="px-6 py-4">Turno</th> {/* <-- Coluna Nova */}
      <th className="px-6 py-4">Responsável</th>
      <th className="px-6 py-4">Status</th>
      <th className="px-6 py-4 text-right">Ações</th>
    </tr>
  </thead>
  <tbody className="divide-y divide-slate-200 text-sm text-slate-700">
    {alunosFiltrados.length === 0 ? (
      <tr>
        <td colSpan={6} className="text-center py-8 text-slate-400">Nenhum aluno encontrado.</td> {/* ColSpan mudou para 6 */}
      </tr>
    ) : (
      alunosFiltrados.map((aluno) => (
        <tr key={aluno.id} className="hover:bg-slate-50 transition-colors">
          <td className="px-6 py-4 font-medium text-slate-900">{aluno.nome}</td>
          <td className="px-6 py-4 font-medium text-slate-900">{aluno.turma}</td>
          
          {/* Célula Nova para o Turno */}
          <td className="px-6 py-4">
            <span className="flex items-center gap-1.5 text-slate-600 bg-slate-100 px-2 py-1 rounded-md text-xs font-medium w-fit">
              <Clock size={12} className="text-slate-400" />
              {aluno.turno || 'Não definido'}
            </span>
          </td>

          <td className="px-6 py-4">{aluno.responsavel}</td>
          <td className="px-6 py-4">
            <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold ${aluno.status === 'Ativo' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-slate-100 text-slate-600 border border-slate-200'}`}>
              {aluno.status}
            </span>
          </td>
          <td className="px-6 py-4 text-right space-x-2 whitespace-nowrap">
            <button onClick={() => openViewModal(aluno)} title="Visualizar" className="text-slate-400 hover:text-emerald-600 p-1 transition-colors"><Eye size={16} /></button>
            <button onClick={() => openFormModal(aluno)} title="Editar" className="text-slate-400 hover:text-blue-600 p-1 transition-colors"><Edit2 size={16} /></button>
            <button onClick={() => openDeleteModal(aluno)} title="Excluir" className="text-slate-400 hover:text-rose-600 p-1 transition-colors"><Trash2 size={16} /></button>
          </td>
        </tr>
      ))
    )}
  </tbody>
</table>
        </div>
      </div>

      {/* MODAL DE CADASTRO / EDIÇÃO */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-md w-full p-6 shadow-xl space-y-4">
            <h3 className="text-lg font-bold text-slate-900">{selectedAluno ? 'Editar Aluno' : 'Adicionar Novo Aluno'}</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Nome Completo</label>
                <input required type="text" value={nome} onChange={e => setNome(e.target.value)} className="w-full border border-slate-200 rounded-lg p-2 text-sm focus:outline-none focus:border-blue-500" />
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div className="col-span-1">
                  <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Idade</label>
                  <input required type="number" value={idade} onChange={e => setIdade(e.target.value)} className="w-full border border-slate-200 rounded-lg p-2 text-sm focus:outline-none focus:border-blue-500" />
                </div>
                <div className="col-span-1">
                  <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Turma</label>
                  <input required type="text" value={turma} onChange={e => setTurma(e.target.value)} className="w-full border border-slate-200 rounded-lg p-2 text-sm focus:outline-none focus:border-blue-500" />
                </div>
                <div className="col-span-1">
                  <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Turno</label>
                  <select value={turno} onChange={e => setTurno(e.target.value as 'Matutino' | 'Vespertino')} className="w-full border border-slate-200 rounded-lg p-2 text-sm focus:outline-none focus:border-blue-500 bg-white">
                    <option value="Matutino">Matutino</option>
                    <option value="Vespertino">Vespertino</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Responsável Legal</label>
                <input required type="text" value={responsavel} onChange={e => setResponsavel(e.target.value)} className="w-full border border-slate-200 rounded-lg p-2 text-sm focus:outline-none focus:border-blue-500" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Contato</label>
                  <input required type="text" value={contato} onChange={e => setContato(e.target.value)} className="w-full border border-slate-200 rounded-lg p-2 text-sm focus:outline-none focus:border-blue-500" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Status Matrícula</label>
                  <select value={status} onChange={e => setStatus(e.target.value as 'Ativo' | 'Inativo')} className="w-full border border-slate-200 rounded-lg p-2 text-sm focus:outline-none focus:border-blue-500 bg-white">
                    <option value="Ativo">Ativo</option>
                    <option value="Inativo">Inativo</option>
                  </select>
                </div>
              </div>
              <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-sm text-slate-500 hover:bg-slate-100 rounded-lg">Cancelar</button>
                <button type="submit" className="px-4 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700">Salvar</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL DE APENAS VISUALIZAR (OLHO) */}
      {isViewModalOpen && selectedAluno && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-md w-full p-6 shadow-xl space-y-4">
            <h3 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-2">Ficha do Aluno</h3>
            <div className="space-y-3 text-sm">
              <p><strong className="text-slate-500 uppercase text-xs block">Nome:</strong> <span className="text-slate-900 font-medium text-base">{selectedAluno.nome}</span></p>
              <div className="grid grid-cols-3 gap-4">
                <p><strong className="text-slate-500 uppercase text-xs block">Idade:</strong> <span className="text-slate-900 font-medium">{selectedAluno.idade} anos</span></p>
                <p><strong className="text-slate-500 uppercase text-xs block">Turma:</strong> <span className="text-slate-900 font-medium">{selectedAluno.turma}</span></p>
                <p><strong className="text-slate-500 uppercase text-xs block">Turno:</strong> <span className="text-slate-900 font-medium text-blue-600">{selectedAluno.turno}</span></p>
              </div>
              <p><strong className="text-slate-500 uppercase text-xs block">Responsável Legal:</strong> <span className="text-slate-900 font-medium">{selectedAluno.responsavel}</span></p>
              <div className="grid grid-cols-2 gap-4">
                <p><strong className="text-slate-500 uppercase text-xs block">Contato:</strong> <span className="text-slate-900 font-medium">{selectedAluno.contato}</span></p>
                <p><strong className="text-slate-500 uppercase text-xs block">Status:</strong> <span className="text-slate-900 font-medium">{selectedAluno.status}</span></p>
              </div>
            </div>
            <div className="flex justify-end pt-4 border-t border-slate-100">
              <button onClick={() => setIsViewModalOpen(false)} className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg font-medium text-sm transition-colors">Fechar Ficha</button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL DE CONFIRMAÇÃO DE EXCLUSÃO */}
      {isDeleteModalOpen && selectedAluno && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-sm w-full p-6 shadow-xl space-y-4 text-center">
            <div className="mx-auto w-12 h-12 bg-rose-50 text-rose-600 rounded-full flex items-center justify-center border border-rose-100">
              <AlertTriangle size={24} />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900">Confirmar Exclusão</h3>
              <p className="text-sm text-slate-500 mt-1">
                Tem certeza que deseja excluir o perfil de <strong className="text-slate-800">{selectedAluno.nome}</strong>? Essa ação não poderá ser desfeita.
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