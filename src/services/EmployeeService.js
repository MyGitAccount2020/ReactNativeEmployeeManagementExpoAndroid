import { AsyncStorage } from 'react-native';
import { STORAGE_KEYS } from '../utils/constants';

class EmployeeService {
  async getAllEmployees() {
    try {
      const employees = await AsyncStorage.getItem(STORAGE_KEYS.EMPLOYEES);
      return employees ? JSON.parse(employees) : [];
    } catch (error) {
      console.error('Error fetching employees:', error);
      return [];
    }
  }
  
  async getEmployeeById(id) {
    try {
      const employees = await this.getAllEmployees();
      return employees.find(emp => emp.id === id);
    } catch (error) {
      console.error('Error fetching employee:', error);
      return null;
    }
  }
  
  async addEmployee(employee) {
    try {
      const employees = await this.getAllEmployees();
      const newEmployee = {
        ...employee,
        id: Date.now().toString(),
        createdAt: new Date().toISOString()
      };
      employees.push(newEmployee);
      await AsyncStorage.setItem(STORAGE_KEYS.EMPLOYEES, JSON.stringify(employees));
      return newEmployee;
    } catch (error) {
      console.error('Error adding employee:', error);
      throw error;
    }
  }
  
  async updateEmployee(id, updatedData) {
    try {
      const employees = await this.getAllEmployees();
      const index = employees.findIndex(emp => emp.id === id);
      if (index !== -1) {
        employees[index] = { ...employees[index], ...updatedData, updatedAt: new Date().toISOString() };
        await AsyncStorage.setItem(STORAGE_KEYS.EMPLOYEES, JSON.stringify(employees));
        return employees[index];
      }
      return null;
    } catch (error) {
      console.error('Error updating employee:', error);
      throw error;
    }
  }
  
  async deleteEmployee(id) {
    try {
      const employees = await this.getAllEmployees();
      const filteredEmployees = employees.filter(emp => emp.id !== id);
      await AsyncStorage.setItem(STORAGE_KEYS.EMPLOYEES, JSON.stringify(filteredEmployees));
      return true;
    } catch (error) {
      console.error('Error deleting employee:', error);
      throw error;
    }
  }
  
  async searchEmployees(searchTerm) {
    try {
      const employees = await this.getAllEmployees();
      return employees.filter(emp =>
        emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.position.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.department.toLowerCase().includes(searchTerm.toLowerCase())
      );
    } catch (error) {
      console.error('Error searching employees:', error);
      return [];
    }
  }
}

export default new EmployeeService();