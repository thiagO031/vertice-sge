import React, { createContext, useContext, useState, useEffect } from 'react';

// --- Interfaces ---
export interface Aluno {
  id: string;
  nome: string;
  idade: number;
  turma: string;
  responsavel: string;
  contato: string;
  status: 'Ativo' | 'Inativo';
  turno: 'Matututino' | 'Vespertino' | 'Integral';
}

export interface Professor {
  id: string;
  nome: string;
  disciplina: string;
  turmas: string[];
  contato: string;
  turno: 'Matututino' | 'Vespertino' | 'Integral';
}

export interface Aviso {
  id: string;
  titulo: string;
  descricao: string;
  data: string;
  publico: 'Alunos' | 'Professores' | 'Ambos';
}

interface SchoolContextType {
  alunos: Aluno[];
  professores: Professor[];
  avisos: Aviso[];
  turmas: string[];
  addAluno: (aluno: Omit<Aluno, 'id'>) => void;
  updateAluno: (aluno: Aluno) => void;
  deleteAluno: (id: string) => void;
  addProfessor: (prof: Omit<Professor, 'id'>) => void;
  updateProfessor: (prof: Professor) => void;
  deleteProfessor: (id: string) => void;
  addAviso: (aviso: Omit<Aviso, 'id' | 'data'>) => void;
  deleteAviso: (id: string) => void;
}

const SchoolContext = createContext<SchoolContextType | undefined>(undefined);

// --- Dados Iniciais Mockados ---
const initialAlunos: Aluno[] = [
  { id: '1', nome: 'Carlos Eduardo', idade: 15, turma: '1º Ano A', responsavel: 'Maria Eduarda', contato: '(11) 99999-1111', status: 'Ativo', turno: 'Matututino' },
  { id: '2', nome: 'Ana Beatriz', idade: 16, turma: '2º Ano B', responsavel: 'João Pedro', contato: '(11) 99999-2222', status: 'Ativo', turno: 'Vespertino' },
];

const initialProfessores: Professor[] = [
  { id: '1', nome: 'Prof. Renato Silva', disciplina: 'Matemática', turmas: ['1º Ano A', '2º Ano B'], contato: 'renato@escola.com', turno: 'Integral' },
  { id: '2', nome: 'Profa. Elaine Souza', disciplina: 'História', turmas: ['1º Ano A'], contato: 'elaine@escola.com', turno: 'Vespertino' },
];

const initialAvisos: Aviso[] = [
  { id: '1', titulo: 'Reunião de Pais', descricao: 'A nossa reunião bimestral ocorrerá na próxima sexta-feira às 19h.', data: '2026-06-15', publico: 'Ambos' },
  { id: '2', titulo: 'Entrega de Notas', descricao: 'Prazo limite para lançamento de notas no sistema até dia 20/06.', data: '2026-06-18', publico: 'Professores' },
];

export const SchoolProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [alunos, setAlunos] = useState<Aluno[]>(() => JSON.parse(localStorage.getItem('portal_alunos') || JSON.stringify(initialAlunos)));
  const [professores, setProfessores] = useState<Professor[]>(() => JSON.parse(localStorage.getItem('portal_professores') || JSON.stringify(initialProfessores)));
  const [avisos, setAvisos] = useState<Aviso[]>(() => JSON.parse(localStorage.getItem('portal_avisos') || JSON.stringify(initialAvisos)));
  
  const turmas = ['1º Ano A', '1º Ano B', '2º Ano A', '2º Ano B', '3º Ano A'];

  useEffect(() => { localStorage.setItem('portal_alunos', JSON.stringify(alunos)); }, [alunos]);
  useEffect(() => { localStorage.setItem('portal_professores', JSON.stringify(professores)); }, [professores]);
  useEffect(() => { localStorage.setItem('portal_avisos', JSON.stringify(avisos)); }, [avisos]);

  // --- Actions Alunos ---
  const addAluno = (aluno: Omit<Aluno, 'id'>) => setAlunos([...alunos, { ...aluno, id: crypto.randomUUID() }]);
  const updateAluno = (alunoAtualizado: Aluno) => setAlunos(alunos.map(a => a.id === alunoAtualizado.id ? alunoAtualizado : a));
  const deleteAluno = (id: string) => setAlunos(alunos.filter(a => a.id !== id));

  // --- Actions Professores ---
  const addProfessor = (prof: Omit<Professor, 'id'>) => setProfessores([...professores, { ...prof, id: crypto.randomUUID() }]);
  const updateProfessor = (profAtualizado: Professor) => setProfessores(professores.map(p => p.id === profAtualizado.id ? profAtualizado : p));
  const deleteProfessor = (id: string) => setProfessores(professores.filter(p => p.id !== id));

  // --- Actions Avisos ---
  const addAviso = (aviso: Omit<Aviso, 'id' | 'data'>) => setAvisos([{ ...aviso, id: crypto.randomUUID(), data: new Date().toISOString().split('T')[0] }, ...avisos]);
  const deleteAviso = (id: string) => setAvisos(avisos.filter(a => a.id !== id));

  return (
    <SchoolContext.Provider value={{ alunos, professores, avisos, turmas, addAluno, updateAluno, deleteAluno, addProfessor, updateProfessor, deleteProfessor, addAviso, deleteAviso }}>
      {children}
    </SchoolContext.Provider>
  );
};

export const useSchool = () => {
  const context = useContext(SchoolContext);
  if (!context) throw new Error('useSchool deve ser usado dentro de um SchoolProvider');
  return context;
};