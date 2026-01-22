
import { ELECTRICAL_COEFFICIENTS, PRICE_DATABASE } from '../constants';
import { MaterialItem } from '../types';

export const calculateElectrical = (area: number, perimeter: number, roomType: string): MaterialItem[] => {
  const items: MaterialItem[] = [];
  
  // Minimal Light Points (NBR 5410)
  let lightVA = ELECTRICAL_COEFFICIENTS.MIN_LIGHT_VA_INITIAL_6M2;
  if (area > 6) {
    lightVA += Math.floor((area - 6) / 4) * ELECTRICAL_COEFFICIENTS.MIN_LIGHT_VA_STEP_4M2;
  }
  const lightPoints = Math.ceil(area / 15); // Empirical common practice

  // Cables (Approximation based on area/perimeter)
  const cable25m = perimeter * 4 * ELECTRICAL_COEFFICIENTS.WIRE_LOSS_FACTOR;
  const conduit25mm = perimeter * 2 * ELECTRICAL_COEFFICIENTS.WIRE_LOSS_FACTOR;

  // Map to Price Database
  const wire = PRICE_DATABASE.find(p => p.code === '91926')!;
  const conduit = PRICE_DATABASE.find(p => p.code === '91834')!;
  const labor = PRICE_DATABASE.find(p => p.code === '88264')!;

  items.push({
    id: 'e1',
    code: wire.code,
    description: wire.desc,
    unit: wire.unit,
    quantity: Math.ceil(cable25m),
    unitPrice: wire.price,
    totalPrice: Math.ceil(cable25m) * wire.price,
    type: 'MATERIAL'
  });

  items.push({
    id: 'e2',
    code: conduit.code,
    description: conduit.desc,
    unit: conduit.unit,
    quantity: Math.ceil(conduit25mm),
    unitPrice: conduit.price,
    totalPrice: Math.ceil(conduit25mm) * conduit.price,
    type: 'MATERIAL'
  });

  const laborHours = (cable25m / 20) + (lightPoints * 1.5);
  items.push({
    id: 'e-labor',
    code: labor.code,
    description: labor.desc,
    unit: labor.unit,
    quantity: Math.ceil(laborHours),
    unitPrice: labor.price,
    totalPrice: Math.ceil(laborHours) * labor.price,
    type: 'LABOR'
  });

  return items;
};

export const calculateFinishing = (area: number, wastePct: number): MaterialItem[] => {
  const items: MaterialItem[] = [];
  const totalArea = area * (1 + (wastePct / 100));
  
  const tile = PRICE_DATABASE.find(p => p.code === '83446')!;
  
  items.push({
    id: 'f1',
    code: tile.code,
    description: tile.desc,
    unit: tile.unit,
    quantity: Number(totalArea.toFixed(2)),
    unitPrice: tile.price,
    totalPrice: totalArea * tile.price,
    type: 'MATERIAL'
  });

  return items;
};

export const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
};
