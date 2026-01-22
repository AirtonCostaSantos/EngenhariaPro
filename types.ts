
export enum ModuleType {
  ELECTRICAL = 'ELÉTRICA',
  HYDRAULIC = 'HIDRÁULICA',
  FINISHING = 'REVESTIMENTOS',
  DRYWALL = 'DRYWALL',
  STEEL_FRAME = 'STEEL FRAME'
}

export interface MaterialItem {
  id: string;
  code: string; // SINAPI/SEINFRA
  description: string;
  unit: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  type: 'MATERIAL' | 'LABOR';
}

export interface BudgetModule {
  id: string;
  type: ModuleType;
  items: MaterialItem[];
  subtotal: number;
  metadata: any; // Module specific inputs (area, points, etc.)
}

export interface Budget {
  id: string;
  clientName: string;
  projectName: string;
  createdAt: Date;
  bdi: number; // Percentual
  modules: BudgetModule[];
  totalMaterial: number;
  totalLabor: number;
  totalWithBdi: number;
  status: 'DRAFT' | 'COMPLETED' | 'SENT';
}

export interface User {
  id: string;
  name: string;
  role: 'ADMIN' | 'ENGINEER' | 'TECH' | 'SALES';
  company: string;
  logoUrl?: string;
}
