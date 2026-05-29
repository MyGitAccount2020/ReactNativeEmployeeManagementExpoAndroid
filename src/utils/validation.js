export const validateEmployee = (employee) => {
  const errors = {};
  
  if (!employee.name || employee.name.trim() === '') {
    errors.name = 'Name is required';
  } else if (employee.name.length < 2) {
    errors.name = 'Name must be at least 2 characters';
  }
  
  if (!employee.position || employee.position.trim() === '') {
    errors.position = 'Position is required';
  }
  
  if (!employee.department || employee.department.trim() === '') {
    errors.department = 'Department is required';
  }
  
  if (employee.email && !isValidEmail(employee.email)) {
    errors.email = 'Invalid email format';
  }
  
  if (employee.salary && isNaN(employee.salary)) {
    errors.salary = 'Salary must be a number';
  }
  
  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};

export const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};