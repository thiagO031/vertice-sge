import { useState } from 'react';
import { SchoolProvider } from './context/SchoolContext';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { DashboardView } from './components/DashboardView';
import { AlunosPage } from './pages/AlunosPage';
import { AvisosPage } from './pages/AvisosPage';
import { ProfessoresPage } from './pages/ProfessoresPage';
import { PerfilPage } from './pages/PerfilPage';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [globalSearch, setGlobalSearch] = useState('');
  
  // Estados para abrir/fechar a Sidebar que o seu componente exige
  const [isOpen, setIsOpen] = useState(true);

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardView />;
      case 'alunos':
        return <AlunosPage searchTerm={globalSearch} />;
      case 'professores':
        return <ProfessoresPage />;
      case 'avisos':
        return <AvisosPage />;
      case 'perfil':
        return <PerfilPage />;
      default:
        return <DashboardView />;
    }
  };

  return (
    <SchoolProvider>
      <div className="flex h-screen w-full m-0 p-0 overflow-hidden bg-slate-100 text-slate-800">
        {/* Passando os estados que a Sidebar exige conforme o erro do print */}
        <Sidebar isOpen={isOpen} setIsOpen={setIsOpen} activeTab={activeTab} setActiveTab={setActiveTab} />

        {/* Painel do Conteúdo que estica na tela inteira */}
        <div className="flex-1 flex flex-col min-w-0 h-full bg-slate-50">
          {/* Header limpo */}
          <Header 
            setIsOpen={setIsOpen} 
            globalSearch={globalSearch} 
            setGlobalSearch={setGlobalSearch}
          />
          
          <main className="flex-1 p-6 overflow-y-auto">
            {renderContent()}
          </main>
        </div>
      </div>
    </SchoolProvider>
  );
}