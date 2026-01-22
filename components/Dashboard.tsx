
import React from 'react';
import { Plus, FileText, TrendingUp, Users, Clock } from 'lucide-react';
import { formatCurrency } from '../utils/calculations';

const Dashboard: React.FC<{ onNewBudget: () => void }> = ({ onNewBudget }) => {
  const stats = [
    { label: 'Orçamentos Ativos', value: '12', icon: <FileText className="text-blue-600" />, trend: '+20%' },
    { label: 'Valor em Aberto', value: formatCurrency(245000), icon: <TrendingUp className="text-emerald-600" />, trend: '+8%' },
    { label: 'Clientes Atendidos', value: '48', icon: <Users className="text-purple-600" />, trend: '+12%' },
  ];

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-10">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">EngenhariaPro</h1>
          <p className="text-slate-500 mt-1">Gestão inteligente de orçamentos e engenharia.</p>
        </div>
        <button 
          onClick={onNewBudget}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold shadow-lg shadow-blue-200 flex items-center gap-2 transition-all transform hover:scale-105 active:scale-95"
        >
          <Plus className="w-5 h-5" />
          Novo Orçamento
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        {stats.map((s, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 bg-slate-50 rounded-xl">{s.icon}</div>
              <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">{s.trend}</span>
            </div>
            <h3 className="text-slate-500 text-sm font-medium">{s.label}</h3>
            <p className="text-2xl font-bold text-slate-900 mt-1">{s.value}</p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center">
          <h2 className="text-lg font-bold text-slate-800">Orçamentos Recentes</h2>
          <button className="text-blue-600 text-sm font-semibold hover:underline">Ver todos</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 text-slate-500 text-xs uppercase font-bold tracking-wider">
              <tr>
                <th className="px-6 py-4">Projeto</th>
                <th className="px-6 py-4">Cliente</th>
                <th className="px-6 py-4">Data</th>
                <th className="px-6 py-4">Total</th>
                <th className="px-6 py-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {[
                { name: 'Residencial Alphaville', client: 'Marcio Silva', date: '10 Out 2023', total: 45600, status: 'Finalizado' },
                { name: 'Loja Shopping', client: 'Fast Fashion LTDA', date: '08 Out 2023', total: 12400, status: 'Em Rascunho' },
                { name: 'Reforma Comercial', client: 'Consultório Dr. Pedro', date: '05 Out 2023', total: 8900, status: 'Enviado' },
              ].map((row, i) => (
                <tr key={i} className="hover:bg-slate-50 transition-colors cursor-pointer">
                  <td className="px-6 py-4 font-semibold text-slate-700">{row.name}</td>
                  <td className="px-6 py-4 text-slate-600">{row.client}</td>
                  <td className="px-6 py-4 text-slate-500 flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {row.date}
                  </td>
                  <td className="px-6 py-4 font-bold text-slate-900">{formatCurrency(row.total)}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase ${
                      row.status === 'Finalizado' ? 'bg-emerald-100 text-emerald-700' :
                      row.status === 'Enviado' ? 'bg-blue-100 text-blue-700' : 'bg-amber-100 text-amber-700'
                    }`}>
                      {row.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
