
import React from 'react';
import { 
  ArrowLeft, 
  Printer, 
  Share2, 
  Download, 
  FileText, 
  User, 
  Calendar, 
  Tag,
  ChevronDown
} from 'lucide-react';
import { Budget } from '../types';
import { formatCurrency } from '../utils/calculations';
import { MODULE_ICONS } from '../constants';

interface BudgetDetailViewProps {
  budget: Budget;
  onBack: () => void;
}

const BudgetDetailView: React.FC<BudgetDetailViewProps> = ({ budget, onBack }) => {
  return (
    <div className="p-8 max-w-5xl mx-auto animate-in fade-in slide-in-from-right-4 duration-500">
      {/* Header Ações */}
      <div className="flex justify-between items-center mb-8">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-slate-500 hover:text-blue-600 transition-colors font-semibold"
        >
          <ArrowLeft className="w-5 h-5" />
          Voltar para a Lista
        </button>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-xl hover:bg-slate-50 text-slate-600 text-sm font-bold transition-all">
            <Printer className="w-4 h-4" /> Imprimir
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-bold shadow-lg shadow-blue-100 transition-all">
            <Download className="w-4 h-4" /> Exportar PDF
          </button>
        </div>
      </div>

      {/* Info Principal */}
      <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-8 mb-8">
        <div className="flex justify-between items-start mb-8">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-3 py-1 bg-emerald-100 text-emerald-700 text-[10px] font-black uppercase rounded-full tracking-wider">
                {budget.status === 'COMPLETED' ? 'Finalizado' : 'Rascunho'}
              </span>
              <span className="text-slate-400 text-xs font-medium">ID: #{budget.id.toUpperCase()}</span>
            </div>
            <h1 className="text-3xl font-black text-slate-900 leading-tight">{budget.projectName}</h1>
            <div className="flex items-center gap-6 mt-4">
              <div className="flex items-center gap-2 text-slate-500 text-sm">
                <User className="w-4 h-4" />
                <span className="font-medium">{budget.clientName}</span>
              </div>
              <div className="flex items-center gap-2 text-slate-500 text-sm">
                <Calendar className="w-4 h-4" />
                <span>{new Date(budget.createdAt).toLocaleDateString('pt-BR')}</span>
              </div>
            </div>
          </div>
          <div className="text-right">
            <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-1">Total do Projeto</p>
            <p className="text-4xl font-black text-slate-900">{formatCurrency(budget.totalWithBdi)}</p>
          </div>
        </div>

        {/* Resumo Financeiro Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Materiais</p>
            <p className="text-xl font-bold text-slate-800">{formatCurrency(budget.totalMaterial)}</p>
          </div>
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Mão de Obra</p>
            <p className="text-xl font-bold text-slate-800">{formatCurrency(budget.totalLabor)}</p>
          </div>
          <div className="p-4 bg-blue-50 rounded-2xl border border-blue-100">
            <p className="text-[10px] font-bold text-blue-400 uppercase tracking-widest mb-1">BDI Adicionado ({budget.bdi}%)</p>
            <p className="text-xl font-bold text-blue-600">+{formatCurrency(budget.totalWithBdi - (budget.totalMaterial + budget.totalLabor))}</p>
          </div>
        </div>
      </div>

      {/* Listagem de Módulos */}
      <div className="space-y-6">
        <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2 px-2">
          <Tag className="w-5 h-5 text-blue-600" />
          Composição Técnica por Módulo
        </h2>
        
        {budget.modules.map((module) => (
          <div key={module.id} className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
            <div className="p-5 bg-slate-50 border-b border-slate-100 flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white rounded-lg shadow-sm text-blue-600">
                  {MODULE_ICONS[module.type]}
                </div>
                <div>
                  <h3 className="font-bold text-slate-800">{module.type}</h3>
                  <p className="text-[10px] text-slate-400 font-medium">SUBTOTAL DO MÓDULO</p>
                </div>
              </div>
              <div className="text-right">
                <span className="text-lg font-black text-slate-900">{formatCurrency(module.subtotal)}</span>
              </div>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="text-[10px] text-slate-400 uppercase font-bold tracking-tighter border-b border-slate-50">
                  <tr>
                    <th className="px-6 py-3">Cód. SINAPI</th>
                    <th className="px-6 py-3">Insumo / Composição</th>
                    <th className="px-6 py-3">Unid.</th>
                    <th className="px-6 py-3 text-right">Quant.</th>
                    <th className="px-6 py-3 text-right">Unit.</th>
                    <th className="px-6 py-3 text-right">Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {module.items.map((item) => (
                    <tr key={item.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="px-6 py-3 font-mono text-[11px] text-slate-400">{item.code}</td>
                      <td className="px-6 py-3">
                        <span className="font-medium text-slate-700">{item.description}</span>
                        <span className={`ml-2 px-1.5 py-0.5 rounded text-[9px] font-bold ${item.type === 'MATERIAL' ? 'bg-amber-50 text-amber-600' : 'bg-purple-50 text-purple-600'}`}>
                          {item.type === 'MATERIAL' ? 'MAT' : 'M.O'}
                        </span>
                      </td>
                      <td className="px-6 py-3 text-slate-500">{item.unit}</td>
                      <td className="px-6 py-3 text-right text-slate-600">{item.quantity}</td>
                      <td className="px-6 py-3 text-right text-slate-600">{formatCurrency(item.unitPrice)}</td>
                      <td className="px-6 py-3 text-right font-bold text-slate-800">{formatCurrency(item.totalPrice)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BudgetDetailView;
