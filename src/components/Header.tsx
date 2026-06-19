import React from 'react';
import { Menu, Bell, Search, UserCircle } from 'lucide-react';
import { useSchool } from '../context/SchoolContext';

interface HeaderProps {
  setIsOpen: (isOpen: boolean) => void;
  globalSearch: string;
  setGlobalSearch: (search: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ setIsOpen, globalSearch, setGlobalSearch }) => {
  const { avisos } = useSchool();

  return (
    <header className="bg-white border-b border-slate-200 h-16 flex items-center justify-between px-4 lg:px-8 sticky top-0 z-30">
      <div className="flex items-center gap-4 flex-1">
        <button className="lg:hidden text-slate-600 p-1 hover:bg-slate-100 rounded-md" onClick={() => setIsOpen(true)}>
          <Menu size={24} />
        </button>
        
        <div className="relative max-w-md w-full hidden md:block">
          <Search className="absolute left-3 top-2.5 text-slate-400" size={18} />
          <input
            type="text"
            placeholder="Busca global (Alunos, Professores...)"
            value={globalSearch}
            onChange={(e) => setGlobalSearch(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-blue-500 transition-colors"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative cursor-pointer p-2 hover:bg-slate-100 rounded-full transition-colors group">
          <Bell size={20} className="text-slate-600" />
          <span className="absolute top-1.5 right-1.5 bg-red-500 h-2 w-2 rounded-full" />
          
          {/* Dropdown rápido de notificações mockadas dos últimos avisos */}
          <div className="absolute right-0 mt-3 w-64 bg-white border border-slate-200 rounded-xl shadow-lg p-2 hidden group-hover:block z-50">
            <h4 className="font-semibold text-xs text-slate-500 px-3 py-1 uppercase tracking-wider">Últimos Avisos</h4>
            {avisos.slice(0, 2).map(aviso => (
              <div key={aviso.id} className="p-2 hover:bg-slate-50 rounded-lg text-xs text-slate-700">
                <p className="font-medium text-slate-900 truncate">{aviso.titulo}</p>
                <p className="text-slate-500 truncate">{aviso.descricao}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2 border-l border-slate-200 pl-4">
          <UserCircle size={28} className="text-slate-400" />
          <span className="text-sm font-medium text-slate-700 hidden sm:inline">Admin Escola</span>
        </div>
      </div>
    </header>
  );
};