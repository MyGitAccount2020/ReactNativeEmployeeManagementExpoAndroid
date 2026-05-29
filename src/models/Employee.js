export default class Employee {
  constructor(id, name, position, department, salary, email, phone, joinDate) {
    this.id = id;
    this.name = name;
    this.position = position;
    this.department = department;
    this.salary = salary;
    this.email = email;
    this.phone = phone;
    this.joinDate = joinDate || new Date().toISOString();
  }
  
  getAnnualSalary() {
    return this.salary * 12;
  }
  
  getFormattedJoinDate() {
    return new Date(this.joinDate).toLocaleDateString();
  }
  
  static fromJSON(json) {
    return new Employee(
      json.id,
      json.name,
      json.position,
      json.department,
      json.salary,
      json.email,
      json.phone,
      json.joinDate
    );
  }
}