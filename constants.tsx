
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
  TUG_KITCHEN_POINTS_FIRST_3: 600, // VA each
  TUG_KITCHEN_POINTS_REMAINING: 100, // VA each
  TUG_GENERAL_POINTS: 100, // VA each
  WIRE_LOSS_FACTOR: 1.15,
};

// NBR 5626 / 8160 - Hidráulica
export const HYDRAULIC_WEIGHTS = {
  BASIN: 0.3,
  SHOWER: 0.4,
  KITCHEN_SINK: 0.7,
  TOILET: 0.3,
};

export const MODULE_ICONS: Record<ModuleType, React.ReactNode> = {
  [ModuleType.ELECTRICAL]: <Zap className="w-5 h-5" />,
  [ModuleType.HYDRAULIC]: <Droplets className="w-5 h-5" />,
  [ModuleType.FINISHING]: <LayoutGrid className="w-5 h-5" />,
  [ModuleType.DRYWALL]: <Layers className="w-5 h-5" />,
  [ModuleType.STEEL_FRAME]: <Construction className="w-5 h-5" />,
};

// Mock SINAPI Price Database (Sample)
export const PRICE_DATABASE = [
  { code: '91834', desc: 'Eletroduto flexível corrugado, PVC, DN 25 mm (3/4")', unit: 'M', price: 2.45 },
  { code: '91926', desc: 'Cabo de cobre flexível isolado, 2,5 mm², 450/750V', unit: 'M', price: 4.80 },
  { code: '91928', desc: 'Cabo de cobre flexível isolado, 4,0 mm², 450/750V', unit: 'M', price: 7.20 },
  { code: '91930', desc: 'Cabo de cobre flexível isolado, 6,0 mm², 450/750V', unit: 'M', price: 10.50 },
  { code: '83446', desc: 'Piso cerâmico 60x60 PEI 4', unit: 'M2', price: 38.90 },
  { code: '88247', desc: 'Pintor imobiliário com encargos complementares', unit: 'H', price: 28.50 },
  { code: '88264', desc: 'Eletricista com encargos complementares', unit: 'H', price: 32.10 },
  { code: '88267', desc: 'Encanador com encargos complementares', unit: 'H', price: 30.50 },
  { code: '92412', desc: 'Tubo PVC soldável, 25mm, água fria', unit: 'M', price: 6.80 },
  { code: '101616', desc: 'Placa de gesso acartonado ST 12,5mm 1,20x2,40m', unit: 'M2', price: 42.00 },
];
