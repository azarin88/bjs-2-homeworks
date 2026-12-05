"use strict";
function solveEquation(a, b, c) {
  let arr = [];
  let discriminant = b * b - 4 * a * c;
  if (discriminant > 0) {
    let x1 = (-b + Math.sqrt(discriminant)) / (2 * a);
    let x2 = (-b - Math.sqrt(discriminant)) / (2 * a);
    arr.push(x1, x2);
  } else if (discriminant === 0) {
    let x = -b / (2 * a);
    arr.push(x);
  }
  return arr;
}

function calculateTotalMortgage(percent, contribution, amount, countMonths) {
  let monthlyInterest = percent / 100 / 12;
  let loanAmount = amount - contribution;
  let monthlyPayment =
    loanAmount *
    (monthlyInterest +
      monthlyInterest / (Math.pow(1 + monthlyInterest, countMonths) - 1));
  return Number((monthlyPayment * countMonths).toFixed(2));
}
