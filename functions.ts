// Concepts: Data types, type annotations, type inference, let, const.
// 1. Declare variables for employee name, age, salary and active status with appropriate types.
// 6. Declare variables using string, number, boolean, null and undefined.

let employeeName : string = "shrutika";
let employeeAge : number = 23;
let employeeSalary : number = 25000;
let employeeActive : boolean = true;
let department : null = null;
let MarriedStatus : undefined = undefined;

// 2. Create a variable that stores your name using type inference.
let myName = "Shrutika";

// 3. Declare a constant for your company name.
const CompName = "Balajee Infratech & Constrcutions pvt ltd.";

// 4. Create an array of five programming languages.
let ProLang :string[] = ["C#", "Python", "JavaScript", "Java", "TypeScript"];

// 5. Create an array of numbers and calculate their total.
let CountNum :number[] = [10, 25, 64, 93, 34];
let total :number = 0;
for(let i = 0; i< CountNum.length ; i++)
{
    total += CountNum[i];
}
console.log(total);

// Lesson 3 — Arrays, Objects & Interfaces
// Concepts: Arrays, objects, array methods, interfaces, optional properties, readonly.
// 1. Create an array of 10 employee names.
let empName : string[] = ["Shrutika", "Ragini", "Aakansha", "Shivam", "Omprakash", "Aalok", "Pratul", "Bhushan","Baleshwar", "Santosh"];
// 2. Add a new employee using push().
empName.push("Sadhana");
console.log(empName);
// 3. Remove the last employee using pop().
empName.pop();
console.log(empName);
// 4. Find the length of an array.
let lenArr = empName.length;
console.log(lenArr);
// 5. Check whether a particular employee exists using includes().
console.log(empName.includes("Shrutika"));
// 6. Create an object representing an employee with ID, name, department and salary.
let employee = {
    employeeID : 101,
    employeeName : "Shrutika",
    employeeDepartment : "IT",
    employeeSalary : 25000
}
// 7. Update an employee's salary.
employee.employeeSalary = 30000;
console.log(employee);
// 8. Create an array containing five employee objects.
let employees = [ 
{
    employeeID : 101,
    employeeName : "Shrutika",
    employeeDepartment : "IT",
    employeeSalary : 25000
},
{
    employeeID : 102,
    employeeName : "Ragini",
    employeeDepartment : "IT",
    employeeSalary : 25000
},
{
    employeeID : 103,
    employeeName : "Shivam",
    employeeDepartment : "IT",
    employeeSalary : 25000
},
{
    employeeID : 104,
    employeeName : "Aakansha",
    employeeDepartment : "IT",
    employeeSalary : 25000
},
{
    employeeID : 105,
    employeeName : "Aalok",
    employeeDepartment : "IT",
    employeeSalary : 25000
}
]
// 9. Create an Employee interface.
// 10. Add an optional email property to the interface.
// 11. Add a readonly employee ID.
interface employee {
    readonly employeeID : number,
    employeeName : string,
    employeeDepartment : string,
    employeeSalary : number,
    employeeEmail ?: string
}
// 12. Create two employee objects using the interface.
let employeesArr: employee[] = [
    {
        employeeID : 101,
        employeeName: "Shrutika",
        employeeDepartment: "IT",
        employeeSalary: 45000,
        employeeEmail: "shruti@gmail.com"
    },
    {
        employeeID: 102,
        employeeName: "Ragini",
        employeeDepartment: "IT",
        employeeSalary: 35000
    }]

// 13. Filter employees whose salary is greater than ₹40,000.
let highSalaryEmployees = employeesArr.filter(
    employee => employee.employeeSalary > 40000
);
console.log(highSalaryEmployees);

// 14. Find an employee using their ID.
let employeeFind = employees.find(
    employee => employee.employeeID === 102
);
console.log(employee);
// 15. Calculate the total salary of all employees.
let calcSalary = employeesArr.reduce((total, employee) => total + employee.employeeSalary, 0);
console.log(calcSalary);