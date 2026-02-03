
import { CalculationRecord } from '../types';

/**
 * DATABASE SCHEMA REFERENCE (SQL):
 * 
 * CREATE TABLE calculations (
 *   id VARCHAR(36) PRIMARY KEY,
 *   num1 DOUBLE NOT NULL,
 *   operator VARCHAR(10) NOT NULL,
 *   num2 DOUBLE NOT NULL,
 *   result DOUBLE NOT NULL,
 *   timestamp BIGINT NOT NULL
 * );
 */

class DbService {
  private STORAGE_KEY = 'calculator_history';

  async saveRecord(record: CalculationRecord): Promise<CalculationRecord> {
    const history = await this.getAllRecords();
    const updatedHistory = [record, ...history].slice(0, 50); // Keep last 50
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(updatedHistory));
    return record;
  }

  async getAllRecords(): Promise<CalculationRecord[]> {
    const data = localStorage.getItem(this.STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  }

  async clearAll(): Promise<void> {
    localStorage.removeItem(this.STORAGE_KEY);
  }
}

export const dbService = new DbService();
