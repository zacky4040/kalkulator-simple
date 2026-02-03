
export enum Operator {
  ADD = '+',
  SUBTRACT = '-',
  MULTIPLY = '×',
  DIVIDE = '÷'
}

export interface CalculationRecord {
  id: string;
  num1: number;
  operator: Operator | string;
  num2: number;
  result: number | string;
  timestamp: number;
}

export interface CalculationRequest {
  num1: number;
  num2: number;
  operator: Operator;
}

export interface CalculationResponse {
  success: boolean;
  result?: number;
  error?: string;
  data?: CalculationRecord;
}
