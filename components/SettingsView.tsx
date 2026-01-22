
import React, { useState } from 'react';
import { User, Shield, Building, Percent, Save, Camera } from 'lucide-react';
import { User as UserType } from '../types';

interface SettingsViewProps {
  user: UserType;
  onSave: (updatedUser: UserType) => void;
  defaultBdi: number;
  onBdiChange: (newBdi: number) => void;
}

const SettingsView: React.FC<SettingsViewProps> = ({ user, onSave, defaultBdi, onBdiChange }) => {
  const [formData, setFormData] = useState<UserType>(user);
  const [bdi, setBdi] = useState(defaultBdi);

  const handleSave = () => {
    onSave(formData);
    onBdiChange(bdi);
    alert('Configurações salvas com sucesso!');
  };

  return (
    <div className="p-8 max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Configurações</h1>
        <p className="text-slate-500 mt-1">Gerencie sua identidade profissional e parâmetros globais do EngenhariaPro.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-6">
          {/* Perfil Profissional */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
            <h2 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
              <User className="w-5 h-5 text-blue-600" />
              Perfil Profissional
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Nome Completo</label>
                <input 
                  type="text" 
                  className="w-full px-4 py-2 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Cargo / Função</label>
                <input 
                  type="text" 
                  className="w-full px-4 py-2 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                  value={formData.role}
                  onChange={(e) => setFormData({...formData, role: e.target.value as any})}
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Empresa</label>
                <input 
                  type="text" 
                  className="w-full px-4 py-2 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                  value={formData.company}
                  onChange={(e) => setFormData({...formData, company: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Registro (CREA/CAU)</label>
                <input 
                  type="text" 
                  placeholder="Ex: CREA-SP 123456"
                  className="w-full px-4 py-2 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
            </div>
          </div>

          {/* Preferências de Orçamento */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
            <h2 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
              <Percent className="w-5 h-5 text-emerald-600" />
              Parâmetros de Orçamento
            </h2>
            
            <div className="flex items-center gap-4">
              <div className="flex-1">
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">BDI Padrão (%)</label>
                <input 
                  type="number" 
                  className="w-full px-4 py-2 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                  value={bdi}
                  onChange={(e) => setBdi(Number(e.target.value))}
                />
              </div>
              <div className="p-4 bg-slate-50 rounded-xl text-[10px] text-slate-500 max-w-[200px]">
                O BDI (Benefícios e Despesas Indiretas) será aplicado automaticamente a todos os novos orçamentos.
              </div>
            </div>
          </div>

          <div className="flex justify-end">
            <button 
              onClick={handleSave}
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-bold flex items-center gap-2 shadow-lg shadow-blue-200 transition-all active:scale-95"
            >
              <Save className="w-5 h-5" />
              Salvar Configurações
            </button>
          </div>
        </div>

        {/* Sidebar Info */}
        <div className="space-y-6">
          <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-6 text-white text-center shadow-xl">
            <div className="relative inline-block mb-4">
              <div className="w-24 h-24 rounded-full bg-slate-700 border-4 border-slate-600 flex items-center justify-center text-3xl font-bold overflow-hidden">
                {user.logoUrl ? <img src={user.logoUrl} className="w-full h-full object-cover" /> : user.name.charAt(0)}
              </div>
              <button className="absolute bottom-0 right-0 p-2 bg-blue-600 rounded-full hover:bg-blue-700 transition-colors">
                <Camera className="w-4 h-4" />
              </button>
            </div>
            <h3 className="font-bold text-lg">{user.name}</h3>
            <p className="text-slate-400 text-sm">{user.role}</p>
            <div className="mt-4 pt-4 border-t border-slate-700 flex justify-center gap-4">
              <div className="text-center">
                <p className="text-xs font-bold text-slate-500">PROJETOS</p>
                <p className="font-bold">12</p>
              </div>
              <div className="w-px h-8 bg-slate-700"></div>
              <div className="text-center">
                <p className="text-xs font-bold text-slate-500">PLANO</p>
                <p className="font-bold text-blue-400 uppercase text-xs mt-1 tracking-widest">Enterprise</p>
              </div>
            </div>
          </div>

          <div className="bg-blue-50 rounded-2xl p-6 border border-blue-100">
            <div className="flex items-center gap-2 text-blue-700 mb-2">
              <Shield className="w-5 h-5" />
              <span className="font-bold">Segurança</span>
            </div>
            <p className="text-xs text-blue-600 leading-relaxed">
              Seus dados de orçamentação e banco de preços pessoal são criptografados e não são compartilhados com outros usuários.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsView;
