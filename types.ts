
export type UnitType = string;

export interface CalculationParam {
  id: string;
  label: string;
  unit: string;
  type: 'number';
}

export interface ServiceItem {
  id: string;
  category: string;
  segment: string;
  description: string;
  value: number; 
  unit: string;
  unitLabel?: string;
  info?: string;
  locations?: string[]; 
  variableValue?: number; // Mapeado do dailyIncrease
  params?: CalculationParam[];
}

export interface SimulationItem {
  service: ServiceItem;
  quantity: number;
  paramValues: Record<string, number>;
  selectedLocation?: string;
  daysOfStay?: number; // Específico para guarda/liberação
}

export interface CategoryConfig {
  id: string;
  title: string;
  desc: string;
  color: string;
  icon: string;
}
