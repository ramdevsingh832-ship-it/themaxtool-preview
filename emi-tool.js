/* Shared standalone calculator logic — Phase 2 EMI sample */
(() => {
  'use strict';
  const form = document.getElementById('emiForm');
  if (!form) return;
  const amountInput = document.getElementById('emiAmount');
  const rateInput = document.getElementById('emiRate');
  const tenureInput = document.getElementById('emiTenure');
  const unitInput = document.getElementById('emiUnit');
  const errorBox = document.getElementById('emiError');
  const output = document.getElementById('emiOutput');
  const placeholder = document.getElementById('emiPlaceholder');
  const money = new Intl.NumberFormat('en-IN', {style:'currency',currency:'INR',maximumFractionDigits:2});
  function showError(message) {
    errorBox.textContent=message; errorBox.hidden=false; output.hidden=true; placeholder.hidden=true;
  }
  function calculate(event) {
    if(event) event.preventDefault();
    errorBox.hidden=true;
    const rawAmount=amountInput.value.trim(),rawRate=rateInput.value.trim(),rawTenure=tenureInput.value.trim();
    if(!rawAmount||!rawRate||!rawTenure){showError('Please fill in all three fields.');return;}
    const principal=Number(rawAmount),annualRate=Number(rawRate),tenure=Number(rawTenure);
    if(![principal,annualRate,tenure].every(Number.isFinite)){showError('Enter valid numeric values in all fields.');return;}
    if(principal<=0){showError('Loan amount must be greater than zero.');return;}
    if(annualRate<0||annualRate>100){showError('Annual interest rate must be between 0% and 100%.');return;}
    if(!Number.isInteger(tenure)||tenure<=0){showError('Tenure must be a whole number greater than zero.');return;}
    const months=unitInput.value==='years'?tenure*12:tenure;
    if(months>600){showError('Maximum supported tenure is 600 months (50 years).');return;}
    const monthlyRate=annualRate/1200;
    const emi=monthlyRate===0?principal/months:principal*monthlyRate*Math.pow(1+monthlyRate,months)/(Math.pow(1+monthlyRate,months)-1);
    const totalPayable=emi*months,totalInterest=Math.max(0,totalPayable-principal);
    document.getElementById('emiMonthly').textContent=money.format(emi);
    document.getElementById('emiPrincipalResult').textContent=money.format(principal);
    document.getElementById('emiInterestResult').textContent=money.format(totalInterest);
    document.getElementById('emiTotalResult').textContent=money.format(totalPayable);
    document.getElementById('emiMonthsResult').textContent=months.toLocaleString('en-IN')+(months===1?' month':' months');
    placeholder.hidden=true;output.hidden=false;
  }
  function reset(){form.reset();errorBox.hidden=true;output.hidden=true;placeholder.hidden=false;}
  form.addEventListener('submit',calculate);
  document.getElementById('emiReset').addEventListener('click',reset);
})();
