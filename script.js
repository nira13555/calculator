// Utility Functions
const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
};

const formatNumber = (num) => {
  return new Intl.NumberFormat('en-US').format(num);
};

// Theme Toggle
const initTheme = () => {
  const themeToggle = document.getElementById('theme-toggle');
  const currentTheme = localStorage.getItem('theme') || 'light';
  
  document.documentElement.setAttribute('data-theme', currentTheme);
  
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const theme = document.documentElement.getAttribute('data-theme');
      const newTheme = theme === 'light' ? 'dark' : 'light';
      document.documentElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('theme', newTheme);
    });
  }
};

// Calculator Logic
const initCalculators = () => {
  // 1. Mortgage Calculator
  const mortgageForm = document.getElementById('mortgage-form');
  if (mortgageForm) {
    mortgageForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const p = parseFloat(document.getElementById('home-price').value) - parseFloat(document.getElementById('down-payment').value);
      const r = parseFloat(document.getElementById('interest-rate').value) / 100 / 12;
      const n = parseFloat(document.getElementById('loan-term').value) * 12;
      
      const monthly = (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
      document.getElementById('monthly-payment').textContent = formatCurrency(monthly);
    });
  }

  // 2. Loan Calculator
  const loanForm = document.getElementById('loan-form');
  if (loanForm) {
    loanForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const p = parseFloat(document.getElementById('loan-amount').value);
      const r = parseFloat(document.getElementById('interest-rate').value) / 100 / 12;
      const n = parseFloat(document.getElementById('loan-term').value);
      
      const monthly = (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
      const totalPay = monthly * n;
      const totalInt = totalPay - p;
      
      document.getElementById('monthly-payment').textContent = formatCurrency(monthly);
      document.getElementById('total-interest').textContent = formatCurrency(totalInt);
    });
  }

  // 3. Retirement Calculator
  const retirementForm = document.getElementById('retirement-form');
  if (retirementForm) {
    retirementForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const currentAge = parseFloat(document.getElementById('current-age').value);
      const retireAge = parseFloat(document.getElementById('retire-age').value);
      const currentSavings = parseFloat(document.getElementById('current-savings').value);
      const monthlyContrib = parseFloat(document.getElementById('monthly-contribution').value);
      const returnRate = parseFloat(document.getElementById('return-rate').value) / 100 / 12;
      
      const months = (retireAge - currentAge) * 12;
      let balance = currentSavings;
      
      for (let i = 0; i < months; i++) {
        balance = (balance + monthlyContrib) * (1 + returnRate);
      }
      
      document.getElementById('retirement-total').textContent = formatCurrency(balance);
    });
  }

  // 4. BMI Calculator
  const bmiForm = document.getElementById('bmi-form');
  if (bmiForm) {
    bmiForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const weight = parseFloat(document.getElementById('weight').value); // lbs
      const heightFt = parseFloat(document.getElementById('height-ft').value);
      const heightIn = parseFloat(document.getElementById('height-in').value);
      
      const totalInches = (heightFt * 12) + heightIn;
      const bmi = (weight / (totalInches * totalInches)) * 703;
      
      let category = '';
      if (bmi < 18.5) category = 'Underweight';
      else if (bmi < 25) category = 'Normal weight';
      else if (bmi < 30) category = 'Overweight';
      else category = 'Obese';
      
      document.getElementById('bmi-result').textContent = bmi.toFixed(1);
      document.getElementById('bmi-category').textContent = category;
    });
  }

  // 5. Calorie Calculator (Mifflin-St Jeor)
  const calorieForm = document.getElementById('calorie-form');
  if (calorieForm) {
    calorieForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const age = parseFloat(document.getElementById('age').value);
      const gender = document.getElementById('gender').value;
      const weight = parseFloat(document.getElementById('weight').value) * 0.453592; // lbs to kg
      const height = ((parseFloat(document.getElementById('height-ft').value) * 12) + parseFloat(document.getElementById('height-in').value)) * 2.54; // in to cm
      const activity = parseFloat(document.getElementById('activity').value);
      
      let bmr = (10 * weight) + (6.25 * height) - (5 * age);
      bmr = gender === 'male' ? bmr + 5 : bmr - 161;
      
      const tdee = bmr * activity;
      document.getElementById('maintenance-calories').textContent = Math.round(tdee) + ' kcal';
    });
  }

  // 6. Tax Calculator (Simplified 2024 Federal Single)
  const taxForm = document.getElementById('tax-form');
  if (taxForm) {
    taxForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const income = parseFloat(document.getElementById('income').value);
      const standardDeduction = 14600;
      const taxableIncome = Math.max(0, income - standardDeduction);
      
      let tax = 0;
      const brackets = [
        { limit: 11600, rate: 0.10 },
        { limit: 47150, rate: 0.12 },
        { limit: 100525, rate: 0.22 },
        { limit: 191950, rate: 0.24 },
        { limit: 243725, rate: 0.32 },
        { limit: 609350, rate: 0.35 },
        { limit: Infinity, rate: 0.37 }
      ];
      
      let prevLimit = 0;
      for (const b of brackets) {
        if (taxableIncome > b.limit) {
          tax += (b.limit - prevLimit) * b.rate;
          prevLimit = b.limit;
        } else {
          tax += (taxableIncome - prevLimit) * b.rate;
          break;
        }
      }
      
      document.getElementById('federal-tax').textContent = formatCurrency(tax);
      document.getElementById('take-home').textContent = formatCurrency(income - tax);
    });
  }

  // 7. Rent vs Buy Calculator
  const rentBuyForm = document.getElementById('rent-buy-form');
  if (rentBuyForm) {
    rentBuyForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const rent = parseFloat(document.getElementById('monthly-rent').value);
      const price = parseFloat(document.getElementById('home-price').value);
      const years = parseFloat(document.getElementById('years').value);
      
      const totalRent = rent * 12 * years;
      // Simplified: price + 2% maintenance/tax per year
      const totalBuy = price + (price * 0.02 * years);
      
      document.getElementById('total-rent').textContent = formatCurrency(totalRent);
      document.getElementById('total-buy').textContent = formatCurrency(totalBuy);
      document.getElementById('recommendation').textContent = totalRent < totalBuy ? 'Renting is cheaper' : 'Buying is cheaper';
    });
  }

  // 8. Credit Card Payoff
  const ccForm = document.getElementById('cc-form');
  if (ccForm) {
    ccForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const balance = parseFloat(document.getElementById('balance').value);
      const rate = parseFloat(document.getElementById('interest-rate').value) / 100 / 12;
      const payment = parseFloat(document.getElementById('monthly-payment-input').value);
      
      if (payment <= balance * rate) {
        alert('Payment must be greater than monthly interest!');
        return;
      }
      
      const months = -Math.log(1 - (balance * rate) / payment) / Math.log(1 + rate);
      document.getElementById('months-to-payoff').textContent = Math.ceil(months) + ' months';
      document.getElementById('total-interest-paid').textContent = formatCurrency((payment * months) - balance);
    });
  }

  // 9. Auto Loan Calculator
  const autoForm = document.getElementById('auto-form');
  if (autoForm) {
    autoForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const price = parseFloat(document.getElementById('car-price').value);
      const down = parseFloat(document.getElementById('down-payment').value);
      const trade = parseFloat(document.getElementById('trade-in').value);
      const p = price - down - trade;
      const r = parseFloat(document.getElementById('interest-rate').value) / 100 / 12;
      const n = parseFloat(document.getElementById('loan-term').value);
      
      const monthly = (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
      document.getElementById('monthly-payment').textContent = formatCurrency(monthly);
    });
  }

  // 10. Investment / Compound Interest
  const investForm = document.getElementById('invest-form');
  if (investForm) {
    investForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const p = parseFloat(document.getElementById('initial-investment').value);
      const contrib = parseFloat(document.getElementById('monthly-contribution').value);
      const r = parseFloat(document.getElementById('return-rate').value) / 100 / 12;
      const years = parseFloat(document.getElementById('years').value);
      const n = years * 12;
      
      let balance = p;
      for (let i = 0; i < n; i++) {
        balance = (balance + contrib) * (1 + r);
      }
      
      document.getElementById('future-value').textContent = formatCurrency(balance);
    });
  }

  // 11. Paycheck Calculator (Simplified)
  const paycheckForm = document.getElementById('paycheck-form');
  if (paycheckForm) {
    paycheckForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const gross = parseFloat(document.getElementById('gross-pay').value);
      const freq = parseFloat(document.getElementById('frequency').value);
      
      // Rough estimate: 20% for taxes/deductions
      const net = gross * 0.8;
      document.getElementById('net-pay').textContent = formatCurrency(net);
    });
  }

  // 12. Student Loan Calculator
  const studentLoanForm = document.getElementById('student-loan-form');
  if (studentLoanForm) {
    studentLoanForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const p = parseFloat(document.getElementById('loan-balance').value);
      const r = parseFloat(document.getElementById('interest-rate').value) / 100 / 12;
      const n = parseFloat(document.getElementById('loan-term').value) * 12;
      
      const monthly = (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
      document.getElementById('monthly-payment').textContent = formatCurrency(monthly);
    });
  }

  // 13. Inflation Calculator (Historical Average 3%)
  const inflationForm = document.getElementById('inflation-form');
  if (inflationForm) {
    inflationForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const amount = parseFloat(document.getElementById('amount').value);
      const years = parseFloat(document.getElementById('years').value);
      const rate = parseFloat(document.getElementById('inflation-rate').value) / 100;
      
      const futureValue = amount * Math.pow(1 + rate, years);
      document.getElementById('future-purchasing-power').textContent = formatCurrency(futureValue);
    });
  }

  // 14. Tip Calculator
  const tipForm = document.getElementById('tip-form');
  if (tipForm) {
    tipForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const bill = parseFloat(document.getElementById('bill-amount').value);
      const tipPercent = parseFloat(document.getElementById('tip-percent').value) / 100;
      const people = parseFloat(document.getElementById('people').value);
      
      const totalTip = bill * tipPercent;
      const totalBill = bill + totalTip;
      const perPerson = totalBill / people;
      
      document.getElementById('tip-amount').textContent = formatCurrency(totalTip);
      document.getElementById('total-per-person').textContent = formatCurrency(perPerson);
    });
  }

  // 15. Savings Goal Calculator
  const savingsForm = document.getElementById('savings-form');
  if (savingsForm) {
    savingsForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const goal = parseFloat(document.getElementById('savings-goal').value);
      const current = parseFloat(document.getElementById('current-savings').value);
      const months = parseFloat(document.getElementById('time-frame').value);
      const rate = parseFloat(document.getElementById('interest-rate').value) / 100 / 12;
      
      const needed = goal - (current * Math.pow(1 + rate, months));
      const monthly = (needed * rate) / (Math.pow(1 + rate, months) - 1);
      
      document.getElementById('monthly-needed').textContent = formatCurrency(Math.max(0, monthly));
    });
  }
};

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initCalculators();
});
