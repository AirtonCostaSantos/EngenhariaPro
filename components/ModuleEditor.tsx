
import React, { useState } from 'react';
import { ModuleType, MaterialItem } from '../types';
import { calculateElectrical, calculateFinishing, formatCurrency } from '../utils/calculations';
import { Trash2, Plus, Info } from 'lucide-react';

interface ModuleEditorProps {
  type: ModuleType;
  onSave: (items: MaterialItem[], metadata: any) => void;
  onCancel: () => void;
}

const ModuleEditor: React.FC<ModuleEditorProps> = ({ type, onSave, onCancel }) => {
  const [formData, setFormData] = useState<any>({
    area: 0,
    perimeter: 0,
    waste: 5,
    roomType: 'SOCIAL'
  });

  const [previewItems, setPreviewItems] = useState<MaterialItem[]>([]);

  const handleCalculate = () => {
    let result: MaterialItem[] = [];
    if (type === ModuleType.ELECTRICAL) {
      result = calculateElectrical(formData.area, formData.perimeter, formData.roomType);
    } else if (type === ModuleType.FINISHING) {
      result = calculateFinishing(formData.area, formData.waste);
    }
    setPreviewItems(result);
  };

  const total = previewItems.reduce((acc, item) => acc + item.totalPrice, 0);

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 border border-slate-200">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
          Parametrização: {type}
        </h3>
        <button onClick={onCancel} className="text-slate-400 hover:text-slate-600">✕</button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Área do Ambiente (m²)</label>
            <input 
              type="number" 
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              value={formData.area}
              onChange={(e) => setFormData({...formData, area: Number(e.target.value)})}
            />
          </div>
          {type === ModuleType.ELECTRICAL && (
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Perímetro (m)</label>
              <input 
                type="number" 
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                value={formData.perimeter}
                onChange={(e) => setFormData({...formData, perimeter: Number(e.target.value)})}
              />
            </div>
          )}
          {type === ModuleType.FINISHING && (
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Margem de Perda (%)</label>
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
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg transition-colors flex items-center justify-center gap-2"
          >
            Gerar Composições Técnicas
          </button>
        </div>

        <div className="bg-slate-50 rounded-lg p-4 border border-dashed border-slate-300">
          <div className="flex items-start gap-2 text-sm text-blue-700 mb-4">
            <Info className="w-4 h-4 mt-0.5 flex-shrink-0" />
            <p>Os cálculos utilizam coeficientes da NBR correspondente e base de preços SINAPI atualizada.</p>
          </div>
          
          <div className="space-y-2 max-h-48 overflow-y-auto pr-2">
            {previewItems.map((item, idx) => (
              <div key={idx} className="flex justify-between text-xs border-b pb-1">
                <span className="truncate flex-1">{item.description}</span>
                <span className="font-semibold ml-2">{formatCurrency(item.totalPrice)}</span>
              </div>
            ))}
            {previewItems.length === 0 && (
              <p className="text-slate-400 text-center py-8">Preencha os dados para visualizar a lista.</p>
            )}
          </div>
          
          {previewItems.length > 0 && (
            <div className="mt-4 pt-4 border-t border-slate-200 flex justify-between items-center">
              <span className="font-bold text-slate-800">Subtotal Módulo:</span>
              <span className="text-lg font-bold text-blue-600">{formatCurrency(total)}</span>
            </div>
          )}
        </div>
      </div>

      <div className="flex justify-end gap-3 pt-4 border-t">
        <button 
          onClick={onCancel}
          className="px-6 py-2 rounded-lg border border-slate-200 hover:bg-slate-50 font-medium"
        >
          Descartar
        </button>
        <button 
          onClick={() => onSave(previewItems, formData)}
          disabled={previewItems.length === 0}
          className="px-6 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-medium disabled:opacity-50"
        >
          Confirmar Módulo
        </button>
      </div>
    </div>
  );
};

export default ModuleEditor;
