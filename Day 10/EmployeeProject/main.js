
import { employee } from './employee.js';

const { name, role, salary } = employee;
const updatedEmployee = { ...employee };
updatedEmployee.salary = 50000;
const getEmployeeDetails = (updatedEmployee) => {
    return `Employee: ${name}
Role: ${role}
Old Salary: ${salary}
Updated Salary: ${updatedEmployee.salary}`;
};
console.log(getEmployeeDetails(updatedEmployee));

