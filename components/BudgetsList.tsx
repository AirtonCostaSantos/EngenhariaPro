
import React, { useState } from 'react';
import { 
  Search, 
  Filter, 
  MoreVertical, 
  Eye, 
  Trash2, 
  Share2, 
  Download,
  Calendar,
  User as UserIcon,
  FileText
} from 'lucide-react';
import { Budget } from '../types';
import { formatCurrency } from '../utils/calculations';

interface BudgetsListProps {
  budgets: Budget[];
  onView: (budget: Budget) => void;
  onDelete: (id: string) => void;
}

const BudgetsList: React.FC<BudgetsListProps> = ({ budgets, onView, onDelete }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredBudgets = budgets.filter(b => 
    b.projectName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    b.clientName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-8 animate-in fade-in duration-500">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Meus Orçamentos</h1>
          <p className="text-slate-500 mt-1">Gerencie seu histórico de propostas e projetos técnicos.</p>
        </div>
        
        <div className="flex gap-3">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input 
              type="text" 
              placeholder="Buscar projeto ou cliente..."
              className="pl-10 pr-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none w-64 text-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button className="p-2 border border-slate-200 rounded-xl hover:bg-slate-50 text-slate-600 transition-colors">
            <Filter className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        {filteredBudgets.length > 0 ? (
          <table className="w-full text-left">
            <thead className="bg-slate-50 text-slate-500 text-[10px] uppercase font-bold tracking-widest border-b border-slate-100">
              <tr>
                <th className="px-6 py-4">Projeto / Identificação</th>
                <th className="px-6 py-4">Cliente</th>
                <th className="px-6 py-4">Data de Criação</th>
                <th className="px-6 py-4">Valor Total</th>
                <th className="px-6 py-4 text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filteredBudgets.map((budget) => (
                <tr key={budget.id} className="hover:bg-slate-50 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center">
                        <FileText className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="font-bold text-slate-800">{budget.projectName}</p>
                        <p className="text-xs text-slate-400">ID: {budget.id.toUpperCase()}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-slate-600">
                      <UserIcon className="w-4 h-4 text-slate-400" />
                      <span className="text-sm">{budget.clientName}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-slate-500">
                      <Calendar className="w-4 h-4 text-slate-400" />
                      <span className="text-sm">
                        {new Date(budget.createdAt).toLocaleDateString('pt-BR')}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="font-bold text-slate-900">{formatCurrency(budget.totalWithBdi)}</span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button 
                        onClick={() => onView(budget)}
                        className="p-2 hover:bg-blue-50 text-blue-600 rounded-lg" title="Ver Detalhes"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="p-2 hover:bg-slate-100 text-slate-500 rounded-lg" title="Compartilhar">
                        <Share2 className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => onDelete(budget.id)}
                        className="p-2 hover:bg-red-50 text-red-600 rounded-lg" title="Excluir"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="py-20 text-center">
            <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
              <FileText className="w-10 h-10 text-slate-300" />
            </div>
            <h3 className="text-lg font-bold text-slate-800">Nenhum orçamento encontrado</h3>
            <p className="text-slate-500 max-w-xs mx-auto mt-2">Você ainda não finalizou nenhum orçamento ou a busca não retornou resultados.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default BudgetsList;
