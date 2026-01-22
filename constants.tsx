
import React from 'react';
import { 
  Zap, 
  Droplets, 
  LayoutGrid, 
  Layers, 
  Construction 
} from 'lucide-react';
import { ModuleType } from './types';

// NBR 5410 - Dimensionamento Elétrico Simplificado
export const ELECTRICAL_COEFFICIENTS = {
  MIN_LIGHT_VA_INITIAL_6M2: 100,
  MIN_LIGHT_VA_STEP_4M2: 60,
  WIRE_LOSS_FACTOR: 1.15,
};

export const MODULE_ICONS: Record<ModuleType, React.ReactNode> = {
  [ModuleType.ELECTRICAL]: <Zap className="w-5 h-5" />,
  [ModuleType.HYDRAULIC]: <Droplets className="w-5 h-5" />,
  [ModuleType.FINISHING]: <LayoutGrid className="w-5 h-5" />,
  [ModuleType.DRYWALL]: <Layers className="w-5 h-5" />,
  [ModuleType.STEEL_FRAME]: <Construction className="w-5 h-5" />,
};

// Mock SINAPI Price Database (Expandido para todos os módulos)
export const PRICE_DATABASE = [
  // Elétrica
  { code: '91834', desc: 'Eletroduto flexível corrugado, PVC, DN 25 mm (3/4")', unit: 'M', price: 2.45 },
  { code: '91926', desc: 'Cabo de cobre flexível isolado, 2,5 mm², 450/750V', unit: 'M', price: 4.80 },
  { code: '88264', desc: 'Eletricista com encargos complementares', unit: 'H', price: 32.10 },
  
  // Hidráulica
  { code: '92412', desc: 'Tubo PVC soldável, 25mm, água fria', unit: 'M', price: 6.80 },
  { code: '98681', desc: 'Adaptador PVC soldável curto com rosca, 25mm x 3/4"', unit: 'UN', price: 3.20 },
  { code: '88267', desc: 'Encanador com encargos complementares', unit: 'H', price: 30.50 },
  
  // Acabamento
  { code: '83446', desc: 'Piso cerâmico 60x60 PEI 4', unit: 'M2', price: 38.90 },
  { code: '88256', desc: 'Azulejista com encargos complementares', unit: 'H', price: 29.80 },
  
  // Drywall
  { code: '101616', desc: 'Placa de gesso acartonado ST 12,5mm 1,20x2,40m', unit: 'M2', price: 42.00 },
  { code: '39430', desc: 'Perfil guia para drywall, 48mm, 3m', unit: 'UN', price: 28.50 },
  { code: '39431', desc: 'Perfil montante para drywall, 48mm, 3m', unit: 'UN', price: 34.20 },
  { code: '88278', desc: 'Gesseiro com encargos complementares', unit: 'H', price: 27.90 },

  // Steel Frame
  { code: 'SF001', desc: 'Perfil estrutural UDC Galv. 90mm x 0.95mm', unit: 'M', price: 18.50 },
  { code: 'SF002', desc: 'Placa cimentícia 8mm p/ Steel Frame', unit: 'M2', price: 85.00 },
  { code: '88309', desc: 'Montador de estrutura metálica c/ encargos', unit: 'H', price: 35.40 },
];
