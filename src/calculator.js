function monthlyPayment(principal, annualRatePercent, years) {
  if (![principal, annualRatePercent, years].every(Number.isFinite)) {
    throw new Error('All inputs must be numbers');
  }
  if (principal <= 0 || years <= 0 || annualRatePercent < 0) {
    throw new Error('Invalid input');
  }
  const n = years * 12;                     // total monthly payments
  const r = annualRatePercent / 100 / 12;   // monthly interest rate
  const payment = r === 0
    ? principal / n
    : (principal * r) / (1 - Math.pow(1 + r, -n));
  return Math.round(payment * 100) / 100;
}

if (typeof module !== 'undefined') module.exports = { monthlyPayment };