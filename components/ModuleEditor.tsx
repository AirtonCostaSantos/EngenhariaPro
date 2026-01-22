
import React, { useState, useEffect } from 'react';
import { ModuleType, MaterialItem } from '../types';
import { 
  calculateElectrical, 
  calculateFinishing, 
  calculateHydraulic, 
  calculateDrywall, 
  calculateSteelFrame,
  formatCurrency 
} from '../utils/calculations';
import { Info, Calculator } from 'lucide-react';

interface ModuleEditorProps {
  type: ModuleType;
  onSave: (items: MaterialItem[], metadata: any) => void;
  onCancel: () => void;
}

const ModuleEditor: React.FC<ModuleEditorProps> = ({ type, onSave, onCancel }) => {
  const [formData, setFormData] = useState<any>({
    area: 0,
    perimeter: 0,
    points: 0,
    length: 0,
    height: 2.7,
    waste: 5
  });

  const [previewItems, setPreviewItems] = useState<MaterialItem[]>([]);

  const handleCalculate = () => {
    let result: MaterialItem[] = [];
    switch (type) {
      case ModuleType.ELECTRICAL:
        result = calculateElectrical(formData.area, formData.perimeter);
        break;
      case ModuleType.HYDRAULIC:
        result = calculateHydraulic(formData.points);
        break;
      case ModuleType.FINISHING:
        result = calculateFinishing(formData.area, formData.waste);
        break;
      case ModuleType.DRYWALL:
        result = calculateDrywall(formData.length, formData.height);
        break;
      case ModuleType.STEEL_FRAME:
        result = calculateSteelFrame(formData.length, formData.height);
        break;
    }
    setPreviewItems(result);
  };

  const total = previewItems.reduce((acc, item) => acc + item.totalPrice, 0);

  return (
    <div className="bg-white rounded-xl shadow-xl p-6 border border-blue-100 animate-in fade-in slide-in-from-top-4 duration-300">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
          <Calculator className="w-5 h-5 text-blue-600" />
          Parametrizar {type}
        </h3>
        <button onClick={onCancel} className="text-slate-400 hover:text-slate-600">✕</button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="space-y-4">
          {/* Campos Dinâmicos conforme o Módulo */}
          {(type === ModuleType.ELECTRICAL || type === ModuleType.FINISHING) && (
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Área (m²)</label>
              <input 
                type="number" 
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                value={formData.area}
                onChange={(e) => setFormData({...formData, area: Number(e.target.value)})}
              />
            </div>
          )}

          {type === ModuleType.ELECTRICAL && (
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Perímetro (m)</label>
              <input 
                type="number" 
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                value={formData.perimeter}
                onChange={(e) => setFormData({...formData, perimeter: Number(e.target.value)})}
              />
            </div>
          )}

          {type === ModuleType.HYDRAULIC && (
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Nº de Pontos Hidráulicos</label>
              <input 
                type="number" 
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                value={formData.points}
                onChange={(e) => setFormData({...formData, points: Number(e.target.value)})}
              />
              <p className="text-[10px] text-slate-400 mt-1">Soma de pias, vasos, chuveiros, tanques, etc.</p>
            </div>
          )}

          {(type === ModuleType.DRYWALL || type === ModuleType.STEEL_FRAME) && (
            <>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Comprimento (m)</label>
                <input 
                  type="number" 
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  value={formData.length}
                  onChange={(e) => setFormData({...formData, length: Number(e.target.value)})}
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Altura / Pé-direito (m)</label>
                <input 
                  type="number" 
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  value={formData.height}
                  onChange={(e) => setFormData({...formData, height: Number(e.target.value)})}
                />
              </div>
            </>
          )}

          {type === ModuleType.FINISHING && (
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Desperdício (%)</label>
              <input 
                type="number" 
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                value={formData.waste}
                onChange={(e) => setFormData({...formData, waste: Number(e.target.value)})}
              />
            </div>
          )}

          <button 
            onClick={handleCalculate}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition-all shadow-md active:scale-95"
          >
            Processar Dimensionamento
          </button>
        </div>

        <div className="bg-slate-50 rounded-lg p-4 border border-dashed border-slate-300 flex flex-col">
          <div className="flex items-start gap-2 text-[11px] text-blue-700 mb-4 font-medium leading-tight">
            <Info className="w-3 h-3 mt-0.5 flex-shrink-0" />
            <p>Memória de cálculo baseada em composições auxiliares SINAPI e prescrições das normas brasileiras aplicáveis.</p>
          </div>
          
          <div className="flex-1 space-y-2 max-h-48 overflow-y-auto pr-2 custom-scrollbar">
            {previewItems.map((item, idx) => (
              <div key={idx} className="flex justify-between items-center text-[10px] bg-white p-2 rounded border border-slate-100">
                <div className="flex flex-col">
                  <span className="font-bold text-slate-700 truncate w-32">{item.description}</span>
                  <span className="text-slate-400">Cod: {item.code} | {item.quantity} {item.unit}</span>
                </div>
                <span className="font-bold text-slate-900">{formatCurrency(item.totalPrice)}</span>
              </div>
            ))}
            {previewItems.length === 0 && (
              <div className="h-full flex items-center justify-center flex-col opacity-30 italic">
                <Calculator className="w-8 h-8 mb-2" />
                <p className="text-xs">Aguardando parâmetros...</p>
              </div>
            )}
          </div>
          
          {previewItems.length > 0 && (
            <div className="mt-4 pt-4 border-t border-slate-200 flex justify-between items-center">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Subtotal:</span>
              <span className="text-xl font-black text-blue-600">{formatCurrency(total)}</span>
            </div>
          )}
        </div>
      </div>

      <div className="flex justify-end gap-3 pt-4 border-t">
        <button 
          onClick={onCancel}
          className="px-6 py-2 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-600 font-bold transition-colors"
        >
          Descartar
        </button>
        <button 
          onClick={() => onSave(previewItems, formData)}
          disabled={previewItems.length === 0}
          className="px-8 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all"
        >
          Confirmar e Adicionar
        </button>
      </div>
    </div>
  );
};

export default ModuleEditor;
