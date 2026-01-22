
import { ELECTRICAL_COEFFICIENTS, PRICE_DATABASE } from '../constants';
import { MaterialItem } from '../types';

export const calculateElectrical = (area: number, perimeter: number): MaterialItem[] => {
  const items: MaterialItem[] = [];
  const wire = PRICE_DATABASE.find(p => p.code === '91926')!;
  const conduit = PRICE_DATABASE.find(p => p.code === '91834')!;
  const labor = PRICE_DATABASE.find(p => p.code === '88264')!;

  const cableQty = Math.ceil(perimeter * 4 * ELECTRICAL_COEFFICIENTS.WIRE_LOSS_FACTOR);
  const conduitQty = Math.ceil(perimeter * 2 * ELECTRICAL_COEFFICIENTS.WIRE_LOSS_FACTOR);
  const laborHrs = Math.ceil(cableQty / 15 + 4);

  items.push({ id: 'e1', code: wire.code, description: wire.desc, unit: wire.unit, quantity: cableQty, unitPrice: wire.price, totalPrice: cableQty * wire.price, type: 'MATERIAL' });
  items.push({ id: 'e2', code: conduit.code, description: conduit.desc, unit: conduit.unit, quantity: conduitQty, unitPrice: conduit.price, totalPrice: conduitQty * conduit.price, type: 'MATERIAL' });
  items.push({ id: 'e3', code: labor.code, description: labor.desc, unit: labor.unit, quantity: laborHrs, unitPrice: labor.price, totalPrice: laborHrs * labor.price, type: 'LABOR' });

  return items;
};

export const calculateHydraulic = (points: number): MaterialItem[] => {
  const items: MaterialItem[] = [];
  const pipe = PRICE_DATABASE.find(p => p.code === '92412')!;
  const fitting = PRICE_DATABASE.find(p => p.code === '98681')!;
  const labor = PRICE_DATABASE.find(p => p.code === '88267')!;

  const pipeQty = points * 3; // Média de 3m por ponto
  const fittingQty = points * 4; // Média de 4 conexões por ponto
  const laborHrs = points * 6; // 6h por ponto hidráulico

  items.push({ id: 'h1', code: pipe.code, description: pipe.desc, unit: pipe.unit, quantity: pipeQty, unitPrice: pipe.price, totalPrice: pipeQty * pipe.price, type: 'MATERIAL' });
  items.push({ id: 'h2', code: fitting.code, description: fitting.desc, unit: fitting.unit, quantity: fittingQty, unitPrice: fitting.price, totalPrice: fittingQty * fitting.price, type: 'MATERIAL' });
  items.push({ id: 'h3', code: labor.code, description: labor.desc, unit: labor.unit, quantity: laborHrs, unitPrice: labor.price, totalPrice: laborHrs * labor.price, type: 'LABOR' });

  return items;
};

export const calculateFinishing = (area: number, wastePct: number): MaterialItem[] => {
  const items: MaterialItem[] = [];
  const totalArea = area * (1 + (wastePct / 100));
  const tile = PRICE_DATABASE.find(p => p.code === '83446')!;
  const labor = PRICE_DATABASE.find(p => p.code === '88256')!;

  const laborHrs = Math.ceil(area * 1.2);

  items.push({ id: 'f1', code: tile.code, description: tile.desc, unit: tile.unit, quantity: Number(totalArea.toFixed(2)), unitPrice: tile.price, totalPrice: totalArea * tile.price, type: 'MATERIAL' });
  items.push({ id: 'f2', code: labor.code, description: labor.desc, unit: labor.unit, quantity: laborHrs, unitPrice: labor.price, totalPrice: laborHrs * labor.price, type: 'LABOR' });

  return items;
};

export const calculateDrywall = (length: number, height: number): MaterialItem[] => {
  const items: MaterialItem[] = [];
  const area = length * height;
  const plate = PRICE_DATABASE.find(p => p.code === '101616')!;
  const guide = PRICE_DATABASE.find(p => p.code === '39430')!;
  const labor = PRICE_DATABASE.find(p => p.code === '88278')!;

  const plateQty = Math.ceil(area / 2.88 * 1.05); // Chapa 1.2x2.4 + 5% perda
  const guideQty = Math.ceil(length * 2 / 3); // Guia superior e inferior
  const laborHrs = Math.ceil(area * 0.8);

  items.push({ id: 'd1', code: plate.code, description: plate.desc, unit: plate.unit, quantity: plateQty, unitPrice: plate.price, totalPrice: plateQty * plate.price, type: 'MATERIAL' });
  items.push({ id: 'd2', code: guide.code, description: guide.desc, unit: guide.unit, quantity: guideQty, unitPrice: guide.price, totalPrice: guideQty * guide.price, type: 'MATERIAL' });
  items.push({ id: 'd3', code: labor.code, description: labor.desc, unit: labor.unit, quantity: laborHrs, unitPrice: labor.price, totalPrice: laborHrs * labor.price, type: 'LABOR' });

  return items;
};

export const calculateSteelFrame = (length: number, height: number): MaterialItem[] => {
  const items: MaterialItem[] = [];
  const area = length * height;
  const profile = PRICE_DATABASE.find(p => p.code === 'SF001')!;
  const plate = PRICE_DATABASE.find(p => p.code === 'SF002')!;
  const labor = PRICE_DATABASE.find(p => p.code === '88309')!;

  const profileQty = Math.ceil(area * 3.5); // 3.5m de perfil por m2 de parede
  const plateQty = Math.ceil(area * 2.1); // Duas faces + perdas
  const laborHrs = Math.ceil(area * 2.5);

  items.push({ id: 's1', code: profile.code, description: profile.desc, unit: profile.unit, quantity: profileQty, unitPrice: profile.price, totalPrice: profileQty * profile.price, type: 'MATERIAL' });
  items.push({ id: 's2', code: plate.code, description: plate.desc, unit: plate.unit, quantity: plateQty, unitPrice: plate.price, totalPrice: plateQty * plate.price, type: 'MATERIAL' });
  items.push({ id: 's3', code: labor.code, description: labor.desc, unit: labor.unit, quantity: laborHrs, unitPrice: labor.price, totalPrice: laborHrs * labor.price, type: 'LABOR' });

  return items;
};

export const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
};
