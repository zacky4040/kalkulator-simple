
import { CalculationRequest, CalculationResponse, Operator } from '../types';
import { dbService } from './dbService';

/**
 * This service simulates the Backend logic (Node.js/Express).
 * It performs server-side validation and calculation.
 */
class ApiService {
  async processCalculation(req: CalculationRequest): Promise<CalculationResponse> {
    // Simulate network latency
    await new Promise(resolve => setTimeout(resolve, 300));

    const { num1, num2, operator } = req;

    // Backend Validation
    if (isNaN(num1) || isNaN(num2)) {
      return { success: false, error: 'Invalid input: Both inputs must be numbers.' };
    }

    let result: number;

    try {
      switch (operator) {
        case Operator.ADD:
          result = num1 + num2;
          break;
        case Operator.SUBTRACT:
          result = num1 - num2;
          break;
        case Operator.MULTIPLY:
          result = num1 * num2;
          break;
        case Operator.DIVIDE:
          if (num2 === 0) {
            return { success: false, error: 'Error: Division by zero is not allowed.' };
          }
          result = num1 / num2;
          break;
        default:
          return { success: false, error: 'Invalid operator.' };
      }

      // Format result (prevent excessive decimals)
      const finalResult = parseFloat(result.toFixed(8));

      // Save to "Database"
      const record = await dbService.saveRecord({
        id: crypto.randomUUID(),
        num1,
        num2,
        operator,
        result: finalResult,
        timestamp: Date.now()
      });

      return {
        success: true,
        result: finalResult,
        data: record
      };
    } catch (err) {
      return { success: false, error: 'An internal server error occurred.' };
    }
  }

  async getHistory() {
    return await dbService.getAllRecords();
  }

  async clearHistory() {
    return await dbService.clearAll();
  }
}

export const apiService = new ApiService();
