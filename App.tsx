
import React, { useState } from 'react';
import { 
  Menu, 
  X, 
  LayoutDashboard, 
  FileSpreadsheet, 
  Database, 
  Settings, 
  Bell, 
  User as UserIcon,
  ChevronRight,
  Calculator,
  Save,
  Download,
  Share2
} from 'lucide-react';
import Dashboard from './components/Dashboard';
import ModuleEditor from './components/ModuleEditor';
import SettingsView from './components/SettingsView';
import BudgetsList from './components/BudgetsList';
import BudgetDetailView from './components/BudgetDetailView';
import { ModuleType, Budget, BudgetModule, MaterialItem, User as UserType } from './types';
import { MODULE_ICONS } from './constants';
import { formatCurrency } from './utils/calculations';

const App: React.FC = () => {
  const [view, setView] = useState<'DASHBOARD' | 'NEW_BUDGET' | 'SETTINGS' | 'BUDGETS_LIST' | 'VIEW_BUDGET'>('DASHBOARD');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [activeModule, setActiveModule] = useState<ModuleType | null>(null);
  const [selectedBudget, setSelectedBudget] = useState<Budget | null>(null);
  
  const [savedBudgets, setSavedBudgets] = useState<Budget[]>([]);

  const [user, setUser] = useState<UserType>({
    id: 'u1',
    name: 'João Diniz',
    role: 'ENGINEER' as any,
    company: 'Diniz Engenharia LTDA',
  });

  const [currentDraft, setCurrentDraft] = useState<Partial<Budget>>({
    clientName: '',
    projectName: '',
    bdi: 25,
    modules: [],
    status: 'DRAFT'
  });

  const handleAddModule = (type: ModuleType) => {
    setActiveModule(type);
  };

  const onModuleSave = (items: MaterialItem[], metadata: any) => {
    if (!activeModule) return;
    
    const newModule: BudgetModule = {
      id: Math.random().toString(36).substr(2, 9),
      type: activeModule,
      items: items,
      subtotal: items.reduce((acc, it) => acc + it.totalPrice, 0),
      metadata
    };

    setCurrentDraft(prev => ({
      ...prev,
      modules: [...(prev.modules || []), newModule]
    }));
    setActiveModule(null);
  };

  const calculateTotals = (budget: Partial<Budget>) => {
    const materialTotal = budget.modules?.reduce((acc, mod) => 
      acc + mod.items.filter(i => i.type === 'MATERIAL').reduce((s, it) => s + it.totalPrice, 0), 0) || 0;
    const laborTotal = budget.modules?.reduce((acc, mod) => 
      acc + mod.items.filter(i => i.type === 'LABOR').reduce((s, it) => s + it.totalPrice, 0), 0) || 0;
    
    const rawTotal = materialTotal + laborTotal;
    const bdiValue = rawTotal * ( (budget.bdi || 0) / 100 );
    
    return { materialTotal, laborTotal, rawTotal, bdiValue, total: rawTotal + bdiValue };
  };

  const currentTotals = calculateTotals(currentDraft);

  const handleSaveBudget = () => {
    if (!currentDraft.projectName || !currentDraft.clientName) {
      alert("Por favor, preencha o nome do projeto e o cliente antes de salvar.");
      return;
    }

    const newBudget: Budget = {
      id: Math.random().toString(36).substr(2, 6),
      projectName: currentDraft.projectName!,
      clientName: currentDraft.clientName!,
      createdAt: new Date(),
      bdi: currentDraft.bdi!,
      modules: currentDraft.modules!,
      totalMaterial: currentTotals.materialTotal,
      totalLabor: currentTotals.laborTotal,
      totalWithBdi: currentTotals.total,
      status: 'COMPLETED'
    };

    setSavedBudgets(prev => [newBudget, ...prev]);
    setCurrentDraft({ clientName: '', projectName: '', bdi: 25, modules: [], status: 'DRAFT' });
    setView('BUDGETS_LIST');
    alert("Orçamento salvo com sucesso!");
  };

  const handleDeleteBudget = (id: string) => {
    if (confirm("Tem certeza que deseja excluir este orçamento?")) {
      setSavedBudgets(prev => prev.filter(b => b.id !== id));
    }
  };

  const handleViewBudget = (budget: Budget) => {
    setSelectedBudget(budget);
    setView('VIEW_BUDGET');
  };

  const renderContent = () => {
    switch (view) {
      case 'DASHBOARD':
        return <Dashboard onNewBudget={() => setView('NEW_BUDGET')} />;
      case 'SETTINGS':
        return (
          <SettingsView 
            user={user} 
            onSave={setUser} 
            defaultBdi={currentDraft.bdi || 25} 
            onBdiChange={(bdi) => setCurrentDraft({...currentDraft, bdi})}
          />
        );
      case 'BUDGETS_LIST':
        return (
          <BudgetsList 
            budgets={savedBudgets} 
            onView={handleViewBudget} 
            onDelete={handleDeleteBudget}
          />
        );
      case 'VIEW_BUDGET':
        return selectedBudget ? (
          <BudgetDetailView 
            budget={selectedBudget} 
            onBack={() => setView('BUDGETS_LIST')} 
          />
        ) : null;
      case 'NEW_BUDGET':
        return (
          <div className="p-8 max-w-6xl mx-auto">
            <div className="flex items-center gap-2 text-slate-400 mb-4 text-sm">
              <button onClick={() => setView('DASHBOARD')} className="hover:text-blue-600">Painel</button>
              <ChevronRight className="w-4 h-4" />
              <span className="text-slate-900 font-medium">Novo Orçamento Profissional</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-6">
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                  <h2 className="text-lg font-bold mb-6 text-slate-800">Informações Básicas</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Nome do Projeto</label>
                      <input 
                        type="text" 
                        placeholder="Ex: Reforma Cozinha NBR"
                        className="w-full px-4 py-2 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                        value={currentDraft.projectName}
                        onChange={(e) => setCurrentDraft({...currentDraft, projectName: e.target.value})}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Cliente</label>
                      <input 
                        type="text" 
                        placeholder="Nome Completo ou Razão Social"
                        className="w-full px-4 py-2 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                        value={currentDraft.clientName}
                        onChange={(e) => setCurrentDraft({...currentDraft, clientName: e.target.value})}
                      />
                    </div>
                  </div>
                </div>

                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-lg font-bold text-slate-800">Módulos Técnicos</h2>
                    <div className="flex gap-2">
                      {Object.values(ModuleType).map((type) => (
                        <button 
                          key={type}
                          onClick={() => handleAddModule(type)}
                          className="p-2 bg-slate-50 hover:bg-blue-50 text-slate-600 hover:text-blue-600 rounded-lg transition-all border border-slate-100"
                          title={`Adicionar ${type}`}
                        >
                          {MODULE_ICONS[type]}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-4">
                    {currentDraft.modules?.map((mod) => (
                      <div key={mod.id} className="flex items-center justify-between p-4 bg-slate-50 border rounded-xl">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-white rounded-lg shadow-sm">
                            {MODULE_ICONS[mod.type]}
                          </div>
                          <div>
                            <h4 className="font-bold text-slate-800">{mod.type}</h4>
                            <p className="text-xs text-slate-500">{mod.items.length} itens calculados</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-6">
                          <span className="font-bold text-slate-900">{formatCurrency(mod.subtotal)}</span>
                        </div>
                      </div>
                    ))}
                    {currentDraft.modules?.length === 0 && (
                      <div className="text-center py-12 bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200">
                        <Calculator className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                        <p className="text-slate-500">Nenhum módulo adicionado ainda.</p>
                      </div>
                    )}
                  </div>
                </div>

                {activeModule && (
                  <ModuleEditor 
                    type={activeModule} 
                    onSave={onModuleSave} 
                    onCancel={() => setActiveModule(null)} 
                  />
                )}
              </div>

              <div className="space-y-6">
                <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-100 sticky top-8">
                  <h2 className="text-lg font-bold mb-6 text-slate-800">Resumo Financeiro</h2>
                  
                  <div className="space-y-4 mb-8">
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-500">Materiais</span>
                      <span className="font-medium">{formatCurrency(currentTotals.materialTotal)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-500">Mão de Obra</span>
                      <span className="font-medium">{formatCurrency(currentTotals.laborTotal)}</span>
                    </div>
                    <div className="flex justify-between text-sm pt-2 border-t border-dashed">
                      <span className="text-slate-500">BDI ({currentDraft.bdi}%)</span>
                      <span className="font-medium text-blue-600">+{formatCurrency(currentTotals.bdiValue)}</span>
                    </div>
                  </div>

                  <div className="p-4 bg-slate-900 rounded-xl text-white mb-8">
                    <p className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-1 text-center">Total Estimado</p>
                    <p className="text-3xl font-extrabold text-center">{formatCurrency(currentTotals.total)}</p>
                  </div>

                  <div className="space-y-3">
                    <button 
                      onClick={handleSaveBudget}
                      className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition-all shadow-lg active:scale-95"
                    >
                      <Save className="w-5 h-5" /> Salvar Orçamento
                    </button>
                    <button className="w-full border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition-all">
                      <Download className="w-5 h-5" /> Exportar PDF
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      default:
        return <Dashboard onNewBudget={() => setView('NEW_BUDGET')} />;
    }
  };

  return (
    <div className="flex h-screen bg-slate-50">
      {/* Sidebar */}
      <aside className={`bg-slate-900 text-slate-300 w-64 flex-shrink-0 transition-all duration-300 flex flex-col ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full absolute z-50 h-full'}`}>
        <div className="p-6 flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white">
            <Calculator className="w-6 h-6" />
          </div>
          <span className="text-xl font-bold text-white tracking-tight">EngenhariaPro</span>
        </div>
        
        <nav className="flex-1 px-4 py-6 space-y-2">
          <button 
            onClick={() => setView('DASHBOARD')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${view === 'DASHBOARD' ? 'bg-blue-600 text-white' : 'hover:bg-slate-800'}`}
          >
            <LayoutDashboard className="w-5 h-5" />
            Painel Geral
          </button>
          <button 
            onClick={() => setView('BUDGETS_LIST')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${view === 'BUDGETS_LIST' || view === 'VIEW_BUDGET' ? 'bg-blue-600 text-white' : 'hover:bg-slate-800'}`}
          >
            <FileSpreadsheet className="w-5 h-5" />
            Meus Orçamentos
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-slate-800 transition-colors opacity-50 cursor-not-allowed">
            <Database className="w-5 h-5" />
            Banco SINAPI
          </button>
          <div className="pt-6 pb-2 px-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Suporte</div>
          <button 
            onClick={() => setView('SETTINGS')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${view === 'SETTINGS' ? 'bg-blue-600 text-white' : 'hover:bg-slate-800'}`}
          >
            <Settings className="w-5 h-5" />
            Configurações
          </button>
        </nav>

        <div className="p-4 border-t border-slate-800">
          <div className="bg-slate-800 p-4 rounded-xl flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-slate-600 flex items-center justify-center text-xs font-bold">
              {user.name.charAt(0)}
            </div>
            <div className="flex-1 overflow-hidden">
              <p className="text-xs font-bold text-white truncate">{user.name}</p>
              <p className="text-[10px] text-slate-400 truncate tracking-tighter">Engenheiro Responsável</p>
            </div>
          </div>
        </div>
      </aside>

      <main className="flex-1 flex flex-col overflow-hidden relative">
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8">
          <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 hover:bg-slate-100 rounded-lg text-slate-500">
            {isSidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
          
          <div className="flex items-center gap-4">
            <button className="p-2 text-slate-400 hover:text-blue-600 relative">
              <Bell className="w-6 h-6" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <div className="h-8 w-px bg-slate-200"></div>
            <button 
              onClick={() => setView('SETTINGS')}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg hover:bg-slate-50 text-slate-700 transition-colors"
            >
              <UserIcon className="w-5 h-5" />
              <span className="text-sm font-medium">Perfil</span>
            </button>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto bg-slate-50/50">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default App;
