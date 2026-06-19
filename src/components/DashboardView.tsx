import React from 'react';
import { useSchool } from '../context/SchoolContext';
import { Users, GraduationCap, Megaphone, School } from 'lucide-react';

export const DashboardView: React.FC = () => {
  const { alunos, professores, avisos, turmas } = useSchool();

  const cards = [
    { title: 'Total Alunos', count: alunos.length, icon: GraduationCap, color: 'bg-blue-50 text-blue-600' },
    { title: 'Professores', count: professores.length, icon: Users, color: 'bg-emerald-50 text-emerald-600' },
    { title: 'Turmas Ativas', count: turmas.length, icon: School, color: 'bg-purple-50 text-purple-600' },
    { title: 'Avisos Recentes', count: avisos.length, icon: Megaphone, color: 'bg-amber-50 text-amber-600' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
        <p className="text-slate-500 text-sm">Bem-vindo ao painel central do Portal Escolar.</p>
      </div>

      {/* Grid de Cards Estatísticos */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((card, i) => {
          const Icon = card.icon;
          return (
            <div key={i} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
              <div>
                <p className="text-slate-500 text-sm font-medium">{card.title}</p>
                <h3 className="text-3xl font-bold text-slate-900 mt-1">{card.count}</h3>
              </div>
              <div className={`p-3 rounded-xl ${card.color}`}>
                <Icon size={24} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Feed Rápido de Últimos Comunicados */}
      <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-6">
        <h3 className="text-lg font-bold text-slate-900 mb-4">Feed de Comunicados Recentes</h3>
        <div className="space-y-4">
          {avisos.slice(0, 3).map((aviso) => (
            <div key={aviso.id} className="border-l-4 border-blue-500 bg-slate-50 p-4 rounded-r-lg">
              <div className="flex justify-between items-start mb-1">
                <h4 className="font-semibold text-slate-900">{aviso.titulo}</h4>
                <span className="text-xs bg-blue-100 text-blue-800 font-medium px-2 py-0.5 rounded">Para: {aviso.publico}</span>
              </div>
              <p className="text-sm text-slate-600">{aviso.descricao}</p>
              <span className="text-xs text-slate-400 block mt-2">{aviso.data}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};