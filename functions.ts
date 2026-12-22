function getAnnualSalary(monthlySalary: number): number {
    return monthlySalary * 12;
}

function calculateBonus(monthlySalary: number, bonusPercent: number): number {
    return monthlySalary * 12 * bonusPercent / 100;
}

let annualSalary = getAnnualSalary(23200);
let bonus = calculateBonus(23200, 3);

console.log("Annual Salary:", annualSalary);
console.log("Bonus:", bonus);