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

/* SIP calculator uses the same shared finance-tool script and stylesheet. */
(() => {
  'use strict';
  const form=document.getElementById('sipForm');
  if(!form)return;
  const amountInput=document.getElementById('sipAmount');
  const rateInput=document.getElementById('sipRate');
  const yearsInput=document.getElementById('sipYears');
  const errorBox=document.getElementById('sipError');
  const output=document.getElementById('sipOutput');
  const placeholder=document.getElementById('sipPlaceholder');
  const money=new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:2});
  function showError(message){errorBox.textContent=message;errorBox.hidden=false;output.hidden=true;placeholder.hidden=true;}
  function calculate(event){
    if(event)event.preventDefault();
    errorBox.hidden=true;
    const rawAmount=amountInput.value.trim(),rawRate=rateInput.value.trim(),rawYears=yearsInput.value.trim();
    if(!rawAmount||!rawRate||!rawYears){showError('Please fill in all three fields.');return;}
    const contribution=Number(rawAmount),annualRate=Number(rawRate),years=Number(rawYears);
    if(![contribution,annualRate,years].every(Number.isFinite)){showError('Enter valid numeric values in all fields.');return;}
    if(contribution<=0){showError('Monthly SIP amount must be greater than zero.');return;}
    if(annualRate<0||annualRate>100){showError('Expected annual return must be between 0% and 100%.');return;}
    if(!Number.isInteger(years)||years<1||years>50){showError('Investment period must be a whole number from 1 to 50 years.');return;}
    const months=years*12,monthlyRate=annualRate/1200,invested=contribution*months;
    const futureValue=monthlyRate===0?invested:contribution*((Math.pow(1+monthlyRate,months)-1)/monthlyRate)*(1+monthlyRate);
    const returns=Math.max(0,futureValue-invested);
    document.getElementById('sipFutureValue').textContent=money.format(futureValue);
    document.getElementById('sipInvested').textContent=money.format(invested);
    document.getElementById('sipReturns').textContent=money.format(returns);
    document.getElementById('sipMonths').textContent=months.toLocaleString('en-IN');
    placeholder.hidden=true;output.hidden=false;
  }
  function reset(){form.reset();errorBox.hidden=true;output.hidden=true;placeholder.hidden=false;}
  form.addEventListener('submit',calculate);
  document.getElementById('sipReset').addEventListener('click',reset);
})();

/* Fixed-deposit calculator: cumulative quarterly compounding. */
(() => {
  'use strict';
  const form=document.getElementById('fdForm');
  if(!form)return;
  const principalInput=document.getElementById('fdPrincipal');
  const rateInput=document.getElementById('fdRate');
  const yearsInput=document.getElementById('fdYears');
  const errorBox=document.getElementById('fdError');
  const output=document.getElementById('fdOutput');
  const placeholder=document.getElementById('fdPlaceholder');
  const money=new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:2});
  function showError(message){errorBox.textContent=message;errorBox.hidden=false;output.hidden=true;placeholder.hidden=true;}
  function calculate(event){
    if(event)event.preventDefault();
    errorBox.hidden=true;
    const rawPrincipal=principalInput.value.trim(),rawRate=rateInput.value.trim(),rawYears=yearsInput.value.trim();
    if(!rawPrincipal||!rawRate||!rawYears){showError('Please fill in all three fields.');return;}
    const principal=Number(rawPrincipal),annualRate=Number(rawRate),years=Number(rawYears);
    if(![principal,annualRate,years].every(Number.isFinite)){showError('Enter valid numeric values in all fields.');return;}
    if(principal<=0){showError('Deposit amount must be greater than zero.');return;}
    if(annualRate<0||annualRate>100){showError('Annual interest rate must be between 0% and 100%.');return;}
    if(!Number.isInteger(years)||years<1||years>50){showError('Tenure must be a whole number from 1 to 50 years.');return;}
    const maturity=principal*Math.pow(1+(annualRate/100)/4,4*years);
    const interest=Math.max(0,maturity-principal);
    document.getElementById('fdMaturity').textContent=money.format(maturity);
    document.getElementById('fdPrincipalResult').textContent=money.format(principal);
    document.getElementById('fdInterest').textContent=money.format(interest);
    placeholder.hidden=true;output.hidden=false;
  }
  function reset(){form.reset();errorBox.hidden=true;output.hidden=true;placeholder.hidden=false;}
  form.addEventListener('submit',calculate);
  document.getElementById('fdReset').addEventListener('click',reset);
})();

/* Recurring-deposit calculator using quarterly compounding approximation. */
(() => {
  'use strict';
  const form=document.getElementById('rdForm');
  if(!form)return;
  const installmentInput=document.getElementById('rdInstallment');
  const rateInput=document.getElementById('rdRate');
  const monthsInput=document.getElementById('rdMonths');
  const errorBox=document.getElementById('rdError');
  const output=document.getElementById('rdOutput');
  const placeholder=document.getElementById('rdPlaceholder');
  const money=new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:2});
  function showError(message){errorBox.textContent=message;errorBox.hidden=false;output.hidden=true;placeholder.hidden=true;}
  function calculate(event){
    if(event)event.preventDefault();
    errorBox.hidden=true;
    const rawInstallment=installmentInput.value.trim(),rawRate=rateInput.value.trim(),rawMonths=monthsInput.value.trim();
    if(!rawInstallment||!rawRate||!rawMonths){showError('Please fill in all three fields.');return;}
    const installment=Number(rawInstallment),annualRate=Number(rawRate),months=Number(rawMonths);
    if(![installment,annualRate,months].every(Number.isFinite)){showError('Enter valid numeric values in all fields.');return;}
    if(installment<=0){showError('Monthly instalment must be greater than zero.');return;}
    if(annualRate<0||annualRate>100){showError('Annual interest rate must be between 0% and 100%.');return;}
    if(!Number.isInteger(months)||months<1||months>600){showError('Tenure must be a whole number from 1 to 600 months.');return;}
    const quarterlyRate=annualRate/400;
    let maturity=0;
    for(let j=1;j<=months;j++){
      const remainingMonths=months-j+1;
      maturity+=installment*Math.pow(1+quarterlyRate,remainingMonths/3);
    }
    const deposits=installment*months,interest=Math.max(0,maturity-deposits);
    document.getElementById('rdMaturity').textContent=money.format(maturity);
    document.getElementById('rdDeposits').textContent=money.format(deposits);
    document.getElementById('rdInterest').textContent=money.format(interest);
    document.getElementById('rdCount').textContent=months.toLocaleString('en-IN');
    placeholder.hidden=true;output.hidden=false;
  }
  function reset(){form.reset();errorBox.hidden=true;output.hidden=true;placeholder.hidden=false;}
  form.addEventListener('submit',calculate);
  document.getElementById('rdReset').addEventListener('click',reset);
})();

/* In-hand salary calculator: gross pay less user-entered combined deductions. */
(() => {
  'use strict';
  const form=document.getElementById('salaryForm');
  if(!form)return;
  const grossInput=document.getElementById('salaryGross');
  const deductionsInput=document.getElementById('salaryDeductions');
  const errorBox=document.getElementById('salaryError');
  const output=document.getElementById('salaryOutput');
  const placeholder=document.getElementById('salaryPlaceholder');
  const money=new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:2});
  function fail(message){errorBox.textContent=message;errorBox.hidden=false;output.hidden=true;placeholder.hidden=true;}
  form.addEventListener('submit',event=>{
    event.preventDefault();errorBox.hidden=true;
    const rawGross=grossInput.value.trim(),rawDeductions=deductionsInput.value.trim();
    if(!rawGross||!rawDeductions){fail('Please fill in both fields.');return;}
    const gross=Number(rawGross),deductions=Number(rawDeductions);
    if(!Number.isFinite(gross)||!Number.isFinite(deductions)){fail('Enter valid numeric values.');return;}
    if(gross<=0){fail('Monthly gross salary must be greater than zero.');return;}
    if(deductions<0){fail('Deductions cannot be negative.');return;}
    const takeHome=Math.max(0,gross-deductions);
    document.getElementById('salaryTakeHome').textContent=money.format(takeHome);
    document.getElementById('salaryAnnualGross').textContent=money.format(gross*12);
    document.getElementById('salaryAnnualTakeHome').textContent=money.format(takeHome*12);
    document.getElementById('salaryMonthlyDeductions').textContent=money.format(deductions);
    placeholder.hidden=true;output.hidden=false;
  });
  document.getElementById('salaryReset').addEventListener('click',()=>{
    form.reset();errorBox.hidden=true;output.hidden=true;placeholder.hidden=false;
  });
})();

/* Profit, loss and discount calculator. */
(() => {
  'use strict';
  const form=document.getElementById('profitForm');
  if(!form)return;
  const costInput=document.getElementById('profitCost');
  const markedInput=document.getElementById('profitMarked');
  const discountInput=document.getElementById('profitDiscount');
  const errorBox=document.getElementById('profitError');
  const output=document.getElementById('profitOutput');
  const placeholder=document.getElementById('profitPlaceholder');
  const money=new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:2});
  const percent=value=>value.toFixed(2)+'%';
  function fail(message){errorBox.textContent=message;errorBox.hidden=false;output.hidden=true;placeholder.hidden=true;}
  form.addEventListener('submit',event=>{
    event.preventDefault();errorBox.hidden=true;
    const raw=[costInput.value.trim(),markedInput.value.trim(),discountInput.value.trim()];
    if(raw.some(value=>value==='')){fail('Please fill in all three fields.');return;}
    const [cost,marked,discount]=raw.map(Number);
    if(![cost,marked,discount].every(Number.isFinite)){fail('Enter valid numeric values.');return;}
    if(cost<0||marked<0){fail('Prices cannot be negative.');return;}
    if(discount<0||discount>100){fail('Discount must be between 0 and 100%.');return;}
    const discountAmount=marked*discount/100;
    const finalPrice=marked-discountAmount;
    const difference=finalPrice-cost;
    const margin=finalPrice===0?0:(difference/finalPrice)*100;
    const markup=cost===0?0:(difference/cost)*100;
    document.getElementById('profitDiscountAmount').textContent=money.format(discountAmount);
    document.getElementById('profitFinalPrice').textContent=money.format(finalPrice);
    document.getElementById('profitMargin').textContent=percent(margin);
    document.getElementById('profitMarkup').textContent=percent(markup);
    document.getElementById('profitOutcomeLabel').textContent=difference>0?'Net profit':difference<0?'Net loss':'Break-even';
    document.getElementById('profitOutcome').textContent=money.format(Math.abs(difference));
    placeholder.hidden=true;output.hidden=false;
  });
  document.getElementById('profitReset').addEventListener('click',()=>{
    form.reset();errorBox.hidden=true;output.hidden=true;placeholder.hidden=false;
  });
})();

/* Percentage calculator: part as a percentage of whole. */
(() => {
  'use strict';
  const form=document.getElementById('percentageForm');
  if(!form)return;
  const partInput=document.getElementById('percentagePart');
  const wholeInput=document.getElementById('percentageWhole');
  const errorBox=document.getElementById('percentageError');
  const output=document.getElementById('percentageOutput');
  const placeholder=document.getElementById('percentagePlaceholder');
  function fail(message){errorBox.textContent=message;errorBox.hidden=false;output.hidden=true;placeholder.hidden=true;}
  form.addEventListener('submit',event=>{
    event.preventDefault();errorBox.hidden=true;
    const rawPart=partInput.value.trim(),rawWhole=wholeInput.value.trim();
    if(!rawPart||!rawWhole){fail('Please enter both values.');return;}
    const part=Number(rawPart),whole=Number(rawWhole);
    if(!Number.isFinite(part)||!Number.isFinite(whole)){fail('Enter valid numeric values.');return;}
    if(whole===0){fail('Total / whole cannot be zero.');return;}
    const percentage=part/whole*100;
    document.getElementById('percentageValue').textContent=percentage.toFixed(2)+'%';
    document.getElementById('percentageRatio').textContent=part.toLocaleString('en-IN',{maximumFractionDigits:8})+' ÷ '+whole.toLocaleString('en-IN',{maximumFractionDigits:8});
    placeholder.hidden=true;output.hidden=false;
  });
  document.getElementById('percentageReset').addEventListener('click',()=>{
    form.reset();errorBox.hidden=true;output.hidden=true;placeholder.hidden=false;
  });
})();

/* Age calculator: calendar interval and elapsed UTC days. */
(() => {
  'use strict';
  const form=document.getElementById('ageForm');
  if(!form)return;
  const dobInput=document.getElementById('ageDob');
  const refInput=document.getElementById('ageReference');
  const errorBox=document.getElementById('ageError');
  const output=document.getElementById('ageOutput');
  const placeholder=document.getElementById('agePlaceholder');
  const pad=n=>String(n).padStart(2,'0');
  const toIso=date=>date.getFullYear()+'-'+pad(date.getMonth()+1)+'-'+pad(date.getDate());
  const parse=value=>{
    const m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
    if(!m)return null;
    const y=Number(m[1]),mo=Number(m[2]),d=Number(m[3]);
    const date=new Date(Date.UTC(y,mo-1,d));
    return date.getUTCFullYear()===y&&date.getUTCMonth()===mo-1&&date.getUTCDate()===d?{y,m:mo,d,utc:date}:null;
  };
  refInput.value=toIso(new Date());
  function fail(message){errorBox.textContent=message;errorBox.hidden=false;output.hidden=true;placeholder.hidden=true;}
  form.addEventListener('submit',event=>{
    event.preventDefault();errorBox.hidden=true;
    const birth=parse(dobInput.value),reference=parse(refInput.value);
    if(!birth||!reference){fail('Please select two valid dates.');return;}
    if(reference.utc<birth.utc){fail('Reference date cannot be earlier than date of birth.');return;}
    let years=reference.y-birth.y,months=reference.m-birth.m,days=reference.d-birth.d;
    if(days<0){
      months--;
      const previousMonth=reference.m===1?12:reference.m-1;
      const previousYear=reference.m===1?reference.y-1:reference.y;
      days+=new Date(Date.UTC(previousYear,previousMonth,0)).getUTCDate();
    }
    if(months<0){years--;months+=12;}
    const totalDays=Math.round((reference.utc-birth.utc)/86400000);
    document.getElementById('ageYmd').textContent=years+' years, '+months+' months, '+days+' days';
    document.getElementById('ageTotalDays').textContent=totalDays.toLocaleString('en-IN');
    document.getElementById('ageShownReference').textContent=reference.d+'/'+pad(reference.m)+'/'+reference.y;
    placeholder.hidden=true;output.hidden=false;
  });
  document.getElementById('ageReset').addEventListener('click',()=>{
    form.reset();refInput.value=toIso(new Date());errorBox.hidden=true;output.hidden=true;placeholder.hidden=false;
  });
})();

/* Attendance percentage and target attendance estimator. */
(() => {
  'use strict';
  const form=document.getElementById('attendanceForm');
  if(!form)return;
  const heldInput=document.getElementById('attendanceHeld');
  const attendedInput=document.getElementById('attendanceAttended');
  const targetInput=document.getElementById('attendanceTarget');
  const errorBox=document.getElementById('attendanceError');
  const output=document.getElementById('attendanceOutput');
  const placeholder=document.getElementById('attendancePlaceholder');
  function fail(message){errorBox.textContent=message;errorBox.hidden=false;output.hidden=true;placeholder.hidden=true;}
  form.addEventListener('submit',event=>{
    event.preventDefault();errorBox.hidden=true;
    const raw=[heldInput.value.trim(),attendedInput.value.trim(),targetInput.value.trim()];
    if(raw.some(value=>value==='')){fail('Please fill in all three fields.');return;}
    const [held,attended,target]=raw.map(Number);
    if(![held,attended,target].every(Number.isFinite)){fail('Enter valid numeric values.');return;}
    if(!Number.isInteger(held)||held<1){fail('Total classes held must be a whole number greater than zero.');return;}
    if(!Number.isInteger(attended)||attended<0||attended>held){fail('Classes attended must be a whole number from zero up to total classes held.');return;}
    if(target<=0||target>100){fail('Target attendance must be greater than 0% and no more than 100%.');return;}
    const current=attended/held*100;
    let guidance;
    if(current+1e-10<target){
      if(target===100)guidance='A 100% target cannot be reached after a missed class.';
      else{
        const needed=Math.max(0,Math.ceil((target*held-100*attended)/(100-target)-1e-10));
        guidance='Attend the next '+needed+' classes consecutively to reach the target.';
      }
    }else{
      const mayMiss=Math.max(0,Math.floor((100*attended/target)-held+1e-10));
      guidance=mayMiss+' future classes could be missed while staying at or above the target.';
    }
    document.getElementById('attendancePercent').textContent=current.toFixed(2)+'%';
    document.getElementById('attendanceShownHeld').textContent=held.toLocaleString('en-IN');
    document.getElementById('attendanceShownAttended').textContent=attended.toLocaleString('en-IN');
    document.getElementById('attendanceShownTarget').textContent=target.toFixed(2)+'%';
    document.getElementById('attendanceGuidance').textContent=guidance;
    placeholder.hidden=true;output.hidden=false;
  });
  document.getElementById('attendanceReset').addEventListener('click',()=>{
    form.reset();targetInput.value='75';errorBox.hidden=true;output.hidden=true;placeholder.hidden=false;
  });
})();

/* Batch standalone utility handlers */
(() => {const f=document.getElementById('b64Form');if(!f)return;f.addEventListener('submit',e=>{e.preventDefault();const v=document.getElementById('b64Input').value;try{const out=document.getElementById('b64Mode').value==='encode'?btoa(unescape(encodeURIComponent(v))):decodeURIComponent(escape(atob(v.trim())));document.getElementById('b64Output').textContent=out;document.getElementById('b64Result').hidden=false;}catch(_){alert('Invalid input or Base64 string.');}});document.getElementById('b64Copy').onclick=()=>navigator.clipboard?.writeText(document.getElementById('b64Output').textContent);})();
(() => {const f=document.getElementById('jsonForm');if(!f)return;function run(min){try{const obj=JSON.parse(document.getElementById('jsonInput').value);document.getElementById('jsonOutput').value=JSON.stringify(obj,null,min?0:2);document.getElementById('jsonResult').hidden=false;}catch(e){alert('Invalid JSON: '+e.message);}}f.addEventListener('submit',e=>{e.preventDefault();run(false)});document.getElementById('jsonMinify').onclick=()=>run(true);document.getElementById('jsonCopy').onclick=()=>navigator.clipboard?.writeText(document.getElementById('jsonOutput').value);})();
(() => {const input=document.getElementById('urlInput');if(!input)return;const run=fn=>{try{document.getElementById('urlOutput').value=fn(input.value);document.getElementById('urlResult').hidden=false;}catch(_){alert('Unable to decode this input. Please check the text.');}};document.getElementById('urlEncode').onclick=()=>run(encodeURIComponent);document.getElementById('urlDecode').onclick=()=>run(decodeURIComponent);document.getElementById('urlCopy').onclick=()=>navigator.clipboard?.writeText(document.getElementById('urlOutput').value);})();
(() => {const input=document.getElementById('wordInput');if(!input)return;const update=()=>{const t=input.value.trim();document.getElementById('wordCount').textContent=t?t.split(/\s+/u).length:0;document.getElementById('charCount').textContent=input.value.length;document.getElementById('charNoSpace').textContent=input.value.replace(/\s/g,'').length;document.getElementById('sentenceCount').textContent=(t.match(/[.!?]+(?=\s|$)/g)||[]).length;document.getElementById('paragraphCount').textContent=t?t.split(/\n\s*\n/).filter(x=>x.trim()).length:0;};input.addEventListener('input',update);update();})();
(() => {const btn=document.getElementById('waGenerate');if(!btn)return;btn.onclick=()=>{const phone=document.getElementById('waPhone').value.replace(/\D/g,'');if(phone.length<8||phone.length>15){alert('Enter a valid phone number with country code (8–15 digits).');return;}const msg=document.getElementById('waMessage').value;const link='https://wa.me/'+phone+(msg?'?text='+encodeURIComponent(msg):'');document.getElementById('waOutput').value=link;document.getElementById('waOpen').href=link;document.getElementById('waResult').hidden=false;};document.getElementById('waCopy').onclick=()=>navigator.clipboard?.writeText(document.getElementById('waOutput').value);})();
/* Batch student, color, unit and image handlers */
(() => {const f=document.getElementById('cgpaForm');if(!f)return;f.addEventListener('submit',e=>{e.preventDefault();const c=Number(document.getElementById('cgpaValue').value),m=Number(document.getElementById('cgpaFactor').value);if(!Number.isFinite(c)||!Number.isFinite(m)||c<0||c>10||m<=0){alert('Enter CGPA from 0 to 10 and a positive multiplier.');return;}document.getElementById('cgpaOutput').textContent=(c*m).toFixed(2)+'%';document.getElementById('cgpaResult').hidden=false;});})();
(() => {const input=document.getElementById('colorValue');if(!input)return;const hex=document.getElementById('colorHex'),swatch=document.getElementById('colorSwatch');const update=()=>{hex.value=input.value.toUpperCase();swatch.style.background=input.value;};input.addEventListener('input',update);update();document.getElementById('colorCopy').onclick=()=>navigator.clipboard?.writeText(hex.value);})();
(() => {const f=document.getElementById('wordsnumForm');if(!f)return;const ones=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen'],tens=['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'];function under100(n){return n<20?ones[n]:tens[Math.floor(n/10)]+(n%10?' '+ones[n%10]:'');}function words(n){if(n<100)return under100(n);if(n<1000)return ones[Math.floor(n/100)]+' hundred'+(n%100?' '+words(n%100):'');for(const [v,label] of [[10000000,'crore'],[100000,'lakh'],[1000,'thousand']])if(n>=v){const q=Math.floor(n/v),r=n%v;return words(q)+' '+label+(r?' '+words(r):'');}return '';}f.addEventListener('submit',e=>{e.preventDefault();const v=Number(document.getElementById('wordsAmount').value);if(!Number.isFinite(v)||Math.abs(v)>9999999999){alert('Enter a valid amount up to 999 crore.');return;}const paise=Math.round(Math.abs(v)*100),rupees=Math.floor(paise/100),p=paise%100;let out=(v<0?'minus ':'')+(rupees?words(rupees)+' rupees':'zero rupees')+(p?' and '+words(p)+' paise':' only');document.getElementById('wordsOutput').textContent=out.charAt(0).toUpperCase()+out.slice(1);document.getElementById('wordsResult').hidden=false;});document.getElementById('wordsCopy').onclick=()=>navigator.clipboard?.writeText(document.getElementById('wordsOutput').textContent);})();
(() => {const btn=document.getElementById('unitConvert');if(!btn)return;btn.onclick=()=>{const v=Number(document.getElementById('unitValue').value),t=document.getElementById('unitType').value;if(!Number.isFinite(v)){alert('Enter a valid number.');return;}const f={'kg-g':x=>x*1000,'g-kg':x=>x/1000,'km-m':x=>x*1000,'m-cm':x=>x*100,'cm-mm':x=>x*10,'ton-kg':x=>x*1000,'c-f':x=>x*9/5+32,'f-c':x=>(x-32)*5/9}[t];document.getElementById('unitOutput').textContent=f(v).toLocaleString('en-IN',{maximumFractionDigits:8});};})();
(() => {const fileInput=document.getElementById('imgFile');if(!fileInput)return;let image=null;fileInput.addEventListener('change',()=>{const file=fileInput.files?.[0];if(!file)return;if(!file.type.startsWith('image/')){alert('Choose a supported image file.');return;}const url=URL.createObjectURL(file);const img=new Image();img.onload=()=>{image=img;document.getElementById('imgPreview').textContent=img.naturalWidth+' × '+img.naturalHeight+' pixels ready to convert.';URL.revokeObjectURL(url);};img.onerror=()=>{URL.revokeObjectURL(url);alert('Unable to read this image.');};img.src=url;});document.getElementById('imgConvert').onclick=()=>{if(!image){alert('Choose an image first.');return;}const canvas=document.createElement('canvas');canvas.width=image.naturalWidth;canvas.height=image.naturalHeight;const ctx=canvas.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(image,0,0);const type=document.getElementById('imgFormat').value;canvas.toBlob(blob=>{if(!blob){alert('Conversion failed.');return;}const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='converted-image.'+(type==='image/png'?'png':'jpg');a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);},type,type==='image/jpeg'?0.92:undefined);};})();
/* Batch image and password tools */
(() => {const file=document.getElementById('resizeFile');if(!file)return;let img=null;file.onchange=()=>{const f=file.files?.[0];if(!f)return;const u=URL.createObjectURL(f),i=new Image();i.onload=()=>{img=i;document.getElementById('resizeWidth').value=i.naturalWidth;document.getElementById('resizeHeight').value=i.naturalHeight;document.getElementById('resizeInfo').textContent=i.naturalWidth+' × '+i.naturalHeight+' px loaded';URL.revokeObjectURL(u)};i.onerror=()=>{URL.revokeObjectURL(u);alert('Could not read image.')};i.src=u;};document.getElementById('resizeGo').onclick=()=>{if(!img){alert('Choose an image first.');return;}let w=Number(document.getElementById('resizeWidth').value),h=Number(document.getElementById('resizeHeight').value);if(!Number.isInteger(w)||!Number.isInteger(h)||w<1||h<1||w>12000||h>12000){alert('Enter dimensions between 1 and 12000 pixels.');return;}if(document.getElementById('resizeKeep').checked){const ratio=img.naturalWidth/img.naturalHeight;if(w/h>ratio)w=Math.round(h*ratio);else h=Math.round(w/ratio);}const c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(img,0,0,w,h);c.toBlob(b=>{if(!b){alert('Resize failed.');return;}const u=URL.createObjectURL(b),a=document.createElement('a');a.href=u;a.download='resized-image.png';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);document.getElementById('resizeInfo').textContent=w+' × '+h+' px · '+(b.size/1024).toFixed(1)+' KB';},'image/png');};})();
(() => {const file=document.getElementById('sigFile');if(!file)return;let img=null;file.onchange=()=>{const f=file.files?.[0];if(!f)return;const u=URL.createObjectURL(f),i=new Image();i.onload=()=>{img=i;document.getElementById('sigInfo').textContent=i.naturalWidth+' × '+i.naturalHeight+' px loaded';URL.revokeObjectURL(u)};i.onerror=()=>{URL.revokeObjectURL(u);alert('Could not read image.')};i.src=u;};document.getElementById('sigGo').onclick=()=>{if(!img){alert('Choose an image first.');return;}const w=Number(document.getElementById('sigWidth').value),h=Number(document.getElementById('sigHeight').value),q=Number(document.getElementById('sigQuality').value)/100;if(!Number.isInteger(w)||!Number.isInteger(h)||w<1||h<1||w>5000||h>5000){alert('Enter valid dimensions up to 5000 px.');return;}const c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(img,0,0,w,h);c.toBlob(b=>{if(!b){alert('Resize failed.');return;}const u=URL.createObjectURL(b),a=document.createElement('a');a.href=u;a.download='resized-signature.jpg';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);document.getElementById('sigInfo').textContent=w+' × '+h+' px · '+(b.size/1024).toFixed(1)+' KB';},'image/jpeg',q);};})();
(() => {const btn=document.getElementById('passGenerate');if(!btn)return;btn.onclick=()=>{const n=Number(document.getElementById('passLength').value);if(!Number.isInteger(n)||n<8||n>128){alert('Choose a length from 8 to 128.');return;}const sets=[];if(document.getElementById('passUpper').checked)sets.push('ABCDEFGHIJKLMNOPQRSTUVWXYZ');if(document.getElementById('passLower').checked)sets.push('abcdefghijklmnopqrstuvwxyz');if(document.getElementById('passNumbers').checked)sets.push('0123456789');if(document.getElementById('passSymbols').checked)sets.push('!@#$%^&*()-_=+[]{};:,.?');if(!sets.length){alert('Select at least one character type.');return;}const pool=sets.join('');const random=max=>{const a=new Uint32Array(1);crypto.getRandomValues(a);return a[0]%max;};let out=sets.map(s=>s[random(s.length)]).join('');while(out.length<n)out+=pool[random(pool.length)];out=out.split('');for(let i=out.length-1;i>0;i--){const k=random(i+1);[out[i],out[k]]=[out[k],out[i]];}document.getElementById('passOutput').value=out.join('');};document.getElementById('passCopy').onclick=()=>navigator.clipboard?.writeText(document.getElementById('passOutput').value);})();

/* Lazy-load browser PDF libraries only when a PDF tool is used. */
function loadScriptOnce(src,ready){return new Promise((resolve,reject)=>{if(ready()){resolve();return;}let s=document.querySelector('script[data-tool-src="'+src+'"]');if(!s){s=document.createElement('script');s.src=src;s.async=true;s.dataset.toolSrc=src;document.head.appendChild(s);}s.addEventListener('load',()=>ready()?resolve():reject(new Error('Library unavailable')),{once:true});s.addEventListener('error',()=>reject(new Error('Library download failed')),{once:true});});}
function loadPdfLib(){return loadScriptOnce('https://cdnjs.cloudflare.com/ajax/libs/pdf-lib/1.17.1/pdf-lib.min.js',()=>!!window.PDFLib);}
function loadPdfJs(){return loadScriptOnce('https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js',()=>!!window.pdfjsLib).then(()=>{pdfjsLib.GlobalWorkerOptions.workerSrc='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';});}
function downloadBlob(blob,name){const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1500);}
function downloadPdf(bytes,name){downloadBlob(new Blob([bytes],{type:'application/pdf'}),name);}

/* Safe PDF loading: encrypted documents are rendered by pdf.js only after explicit consent. */
const pdfText=(en,hi)=>localStorage.getItem('tmt-lang')==='hi'?hi:en;
async function loadPdfForStandalone(file){
 if(file.size>100*1024*1024)throw new Error(pdfText('This PDF is very large (over 100 MB). Please use a smaller file.','यह PDF बहुत बड़ी है (100 MB से अधिक)। छोटी फ़ाइल इस्तेमाल करें।'));
 const bytes=await file.arrayBuffer();try{return await PDFLib.PDFDocument.load(bytes.slice(0));}catch(err){
  if(!/encrypt|password/i.test(String(err?.message||'')))throw new Error(pdfText('This PDF is damaged or unsupported.','यह PDF खराब या असमर्थित है।'));
  if(!confirm(pdfText('This PDF is password-protected. Converting pages to images means text will no longer be selectable and the file may become larger. Only copy files you are authorised to use. Continue?','यह PDF पासवर्ड से सुरक्षित है। पेज इमेज में बदलने पर टेक्स्ट selectable नहीं रहेगा और फ़ाइल बड़ी हो सकती है। केवल वही फ़ाइल कॉपी करें जिसकी अनुमति है। आगे बढ़ें?')))throw new Error(pdfText('Password-protected PDF was skipped.','पासवर्ड-सुरक्षित PDF छोड़ दी गई।'));
  await loadPdfJs();let pdf=null,password='';for(let attempt=0;attempt<3&&!pdf;attempt++){try{pdf=await pdfjsLib.getDocument({data:bytes.slice(0),...(password?{password}:{})}).promise;}catch(e){if(e?.name!=='PasswordException'&&!/password/i.test(String(e?.message||'')))throw new Error(pdfText('The PDF could not be read.','PDF पढ़ी नहीं जा सकी।'));password=prompt(pdfText('Enter the PDF password (Cancel to stop):','PDF पासवर्ड दर्ज करें (रोकने के लिए Cancel दबाएं):'));if(password===null)throw new Error(pdfText('Password was not entered.','पासवर्ड दर्ज नहीं किया गया।'));}}
  if(!pdf)throw new Error(pdfText('The password was incorrect or the PDF could not be opened.','पासवर्ड गलत है या PDF नहीं खुली।'));
  const out=await PDFLib.PDFDocument.create();for(let i=1;i<=pdf.numPages;i++){const page=await pdf.getPage(i),base=page.getViewport({scale:1}),scale=Math.min(1.5,2400/Math.max(base.width,base.height)),vp=page.getViewport({scale}),canvas=document.createElement('canvas');canvas.width=Math.ceil(vp.width);canvas.height=Math.ceil(vp.height);await page.render({canvasContext:canvas.getContext('2d'),viewport:vp}).promise;const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/jpeg',.84));if(!blob)throw new Error('A PDF page could not be rendered.');const img=await out.embedJpg(await blob.arrayBuffer()),p=out.addPage([img.width,img.height]);p.drawImage(img,{x:0,y:0,width:img.width,height:img.height});canvas.width=canvas.height=1;}return out;
 }
}
async function inspectStandalonePdf(file){try{await loadPdfLib();await PDFLib.PDFDocument.load(await file.arrayBuffer());return 'Ready';}catch(e){return /encrypt|password/i.test(String(e?.message||''))?pdfText('Encrypted — can be processed as page images','पासवर्ड-सुरक्षित — इमेज पेज के रूप में प्रोसेस हो सकती है'):pdfText('Invalid or unsupported PDF','खराब या असमर्थित PDF');}}
['splitFile','rotateFile'].forEach(id=>{const input=document.getElementById(id);if(!input)return;input.addEventListener('change',async()=>{const file=input.files?.[0],target=document.getElementById(id==='splitFile'?'splitInfo':'rotateInfo');if(!file){target.textContent='Choose a PDF file.';return;}target.textContent=file.name+' — Checking…';const status=await inspectStandalonePdf(file);target.textContent=file.name+' — '+status+'. '+(status.startsWith('Encrypted')?'You can continue; image conversion requires your approval.':'');});});

async function previewPdfFirstPage(file,host){
 await loadPdfLib();await loadPdfJs();const safeDoc=await loadPdfForStandalone(file),bytes=await safeDoc.save(),pdf=await pdfjsLib.getDocument({data:bytes}).promise,page=await pdf.getPage(1),vp=page.getViewport({scale:.32}),canvas=document.createElement('canvas');canvas.width=Math.ceil(vp.width);canvas.height=Math.ceil(vp.height);await page.render({canvasContext:canvas.getContext('2d'),viewport:vp}).promise;canvas.style.cssText='width:100%;height:125px;object-fit:contain;background:#f8fafc';host.appendChild(canvas);return safeDoc.getPageCount();
}
function imagePreviewCard(file,index,files,host,refresh){
 const card=document.createElement('div');card.style.cssText='border:1px solid #dbe2ef;border-radius:10px;padding:8px;min-width:0';
 const img=document.createElement('img'),url=URL.createObjectURL(file);img.src=url;img.alt=file.name;img.style.cssText='width:100%;height:125px;object-fit:contain;background:#f8fafc;transform:rotate('+(file.__rotation||0)+'deg)';img.onload=()=>URL.revokeObjectURL(url);card.appendChild(img);
 const name=document.createElement('div');name.textContent=file.name;name.style.cssText='font-size:12px;overflow-wrap:anywhere;margin-top:5px';card.appendChild(name);
 const bar=document.createElement('div');bar.style.cssText='display:flex;gap:4px;flex-wrap:wrap;margin-top:6px';
 const add=(label,fn)=>{const b=document.createElement('button');b.type='button';b.textContent=label;b.style.cssText='padding:5px 8px;border:1px solid #cbd5e1;border-radius:7px;background:white';b.onclick=fn;bar.appendChild(b)};
 add('↑',()=>{if(index>0){[files[index-1],files[index]]=[files[index],files[index-1]];refresh()}});add('↓',()=>{if(index<files.length-1){[files[index+1],files[index]]=[files[index],files[index+1]];refresh()}});add('↻',()=>{file.__rotation=((file.__rotation||0)+90)%360;refresh()});add('Remove',()=>{files.splice(index,1);refresh()});card.appendChild(bar);host.appendChild(card);
}
async function rotatedImageBlob(file){
 const angle=((file.__rotation||0)%360+360)%360;if(!angle)return file;
 const url=URL.createObjectURL(file);
 try{return await new Promise((resolve,reject)=>{const image=new Image();image.onload=()=>{const swap=angle===90||angle===270,c=document.createElement('canvas');c.width=swap?image.naturalHeight:image.naturalWidth;c.height=swap?image.naturalWidth:image.naturalHeight;const ctx=c.getContext('2d');ctx.translate(c.width/2,c.height/2);ctx.rotate(angle*Math.PI/180);ctx.drawImage(image,-image.naturalWidth/2,-image.naturalHeight/2);c.toBlob(blob=>blob?resolve(blob):reject(new Error('Could not rotate image')),(file.type==='image/png'?'image/png':'image/jpeg'),.94)};image.onerror=()=>reject(new Error('Could not read image'));image.src=url})}finally{URL.revokeObjectURL(url)}
}

async function loadPreviewPdf(file){await loadPdfLib();await loadPdfJs();const doc=await loadPdfForStandalone(file),pdf=await pdfjsLib.getDocument({data:await doc.save()}).promise;return {doc,pdf};}
async function renderPdfThumb(page,scale=.34){const vp=page.getViewport({scale}),c=document.createElement('canvas');c.width=Math.ceil(vp.width);c.height=Math.ceil(vp.height);await page.render({canvasContext:c.getContext('2d'),viewport:vp}).promise;c.style.cssText='width:100%;height:145px;object-fit:contain;background:#f8fafc;border-radius:6px';return c;}
function liveBadge(host){const b=document.createElement('div');b.textContent='LIVE PREVIEW';b.style.cssText='font-weight:800;color:#4f46e5;margin:4px 0 10px';host.appendChild(b);return b;}
/* Batch PDF and image-to-PDF handlers */
(() => {
 const input=document.getElementById('mergeFiles'),button=document.getElementById('mergeGo'),info=document.getElementById('mergeInfo');if(!button||!input||!info)return;
 let chosen=[],renderToken=0;
 async function draw(){const token=++renderToken;info.replaceChildren();const badge=document.createElement('div');badge.textContent='LIVE PREVIEW';badge.style.cssText='font-weight:800;color:#4f46e5;margin:4px 0 10px';info.appendChild(badge);let hasPreview=false;const grid=document.createElement('div');grid.style.cssText='display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:10px';info.appendChild(grid);
  for(let i=0;i<chosen.length;i++){const file=chosen[i],card=document.createElement('div');card.style.cssText='border:1px solid #dbe2ef;border-radius:10px;padding:8px;min-width:0';grid.appendChild(card);const status=document.createElement('div');status.textContent='Loading preview…';status.style.cssText='font-size:12px;color:#64748b';card.appendChild(status);const name=document.createElement('div');name.textContent=file.name;name.style.cssText='font-size:12px;overflow-wrap:anywhere;margin-top:5px';card.appendChild(name);try{const count=await previewPdfFirstPage(file,card);status.textContent=count+' page(s)';hasPreview=true;}catch(err){status.textContent='Preview unavailable: '+(err.message||'Could not render PDF')}if(token!==renderToken)return;
   const bar=document.createElement('div');bar.style.cssText='display:flex;gap:4px;flex-wrap:wrap;margin-top:6px';const add=(label,fn)=>{const b=document.createElement('button');b.type='button';b.textContent=label;b.style.cssText='padding:5px 8px;border:1px solid #cbd5e1;border-radius:7px;background:white';b.onclick=fn;bar.appendChild(b)};add('↑',()=>{if(i>0){[chosen[i-1],chosen[i]]=[chosen[i],chosen[i-1]];draw()}});add('↓',()=>{if(i<chosen.length-1){[chosen[i+1],chosen[i]]=[chosen[i],chosen[i+1]];draw()}});add('Remove',()=>{chosen.splice(i,1);draw()});card.appendChild(bar);
  }
  if(!hasPreview)badge.remove();if(!chosen.length)info.textContent='No PDF files selected.';
 }
 input.addEventListener('change',()=>{chosen=[...(input.files||[])];draw()});
 button.onclick=async()=>{if(chosen.length<2){info.textContent='Choose at least two PDF files.';return;}try{await loadPdfLib();const out=await PDFLib.PDFDocument.create();for(const file of chosen){const src=await loadPdfForStandalone(file),pages=await out.copyPages(src,src.getPageIndices());pages.forEach(p=>out.addPage(p));}downloadPdf(await out.save(),'merged.pdf');info.textContent=chosen.length+' PDF(s) merged. Encrypted PDFs were included as page images when approved.';}catch(err){info.textContent=err.message||'Could not merge the selected PDFs.';}};
})();;
(() => {const b=document.getElementById('splitGo'),input=document.getElementById('splitFile'),range=document.getElementById('splitPages'),info=document.getElementById('splitInfo');if(!b||!input||!range||!info)return;let pdf=null,selected=new Set(),token=0;function sync(){range.value=[...selected].sort((a,b)=>a-b).join(',');info.querySelectorAll('[data-page]').forEach(el=>{const n=Number(el.dataset.page);el.style.outline=selected.has(n)?'3px solid #4f46e5':'none';el.style.background=selected.has(n)?'#eef2ff':'white'});}async function draw(){const t=++token;info.replaceChildren();const badge=liveBadge(info),grid=document.createElement('div');grid.style.cssText='display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:10px';info.appendChild(grid);if(!pdf){badge.remove();return;}for(let n=1;n<=pdf.numPages;n++){if(t!==token)return;const card=document.createElement('button');card.type='button';card.dataset.page=n;card.style.cssText='border:1px solid #dbe2ef;border-radius:10px;padding:7px;text-align:left';const label=document.createElement('div');label.textContent='Loading page '+n+'…';label.style.cssText='font-size:12px;color:#64748b';card.appendChild(label);grid.appendChild(card);card.onclick=()=>{selected.has(n)?selected.delete(n):selected.add(n);sync()};try{const page=await pdf.getPage(n),canvas=await renderPdfThumb(page);card.insertBefore(canvas,label);label.textContent='Page '+n;}catch(e){label.textContent='Preview unavailable';}}sync();}input.addEventListener('change',async()=>{selected.clear();range.value='';info.textContent='Loading page previews…';if(!input.files?.[0])return;try{const loaded=await loadPreviewPdf(input.files[0]);pdf=loaded.pdf;selected.add(1);await draw();}catch(e){pdf=null;info.textContent=e.message||'Could not preview PDF.';}});range.addEventListener('input',()=>{selected.clear();for(const part of range.value.split(',')){const m=/^\s*(\d+)\s*(?:-\s*(\d+)\s*)?$/.exec(part);if(m){const a=Number(m[1]),z=Number(m[2]||m[1]);for(let n=a;n<=z;n++)selected.add(n)}}sync()});b.onclick=async()=>{const file=input.files?.[0],spec=range.value.trim();if(!file||!spec){info.textContent='Choose a PDF and select pages.';return;}try{await loadPdfLib();const src=await loadPdfForStandalone(file),ids=[],seen=new Set();for(const part of spec.split(',')){const m=/^\s*(\d+)\s*(?:-\s*(\d+)\s*)?$/.exec(part);if(!m)throw new Error('Invalid page range: '+part);const a=Number(m[1]),z=Number(m[2]||m[1]);if(a<1||z<a||z>src.getPageCount())throw new Error('Page range outside PDF.');for(let n=a;n<=z;n++){if(!seen.has(n)){seen.add(n);ids.push(n-1)}}}const out=await PDFLib.PDFDocument.create(),pages=await out.copyPages(src,ids);pages.forEach(p=>out.addPage(p));downloadPdf(await out.save(),'split-pages.pdf');}catch(e){info.textContent=e.message||'Could not split PDF.';}};})();
(() => {const b=document.getElementById('rotateGo'),input=document.getElementById('rotateFile'),angle=document.getElementById('rotateAngle'),info=document.getElementById('rotateInfo');if(!b||!input||!angle||!info)return;let pages=[],basePdf=null,token=0;async function draw(){const t=++token;info.replaceChildren();liveBadge(info);const grid=document.createElement('div');grid.style.cssText='display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:10px';info.appendChild(grid);for(let i=0;i<pages.length;i++){if(t!==token)return;const card=document.createElement('div');card.style.cssText='border:1px solid #dbe2ef;border-radius:10px;padding:7px';const label=document.createElement('div');label.textContent='Loading page '+(i+1)+'…';label.style.cssText='font-size:12px;color:#64748b';card.appendChild(label);grid.appendChild(card);try{const canvas=await renderPdfThumb(pages[i],.34);canvas.style.transform='rotate('+Number(angle.value)+'deg)';card.insertBefore(canvas,label);label.textContent='Page '+(i+1);}catch(e){label.textContent='Preview unavailable';}}}input.addEventListener('change',async()=>{pages=[];if(!input.files?.[0]){info.textContent='Choose a PDF.';return;}info.textContent='Loading previews…';try{const loaded=await loadPreviewPdf(input.files[0]);for(let n=1;n<=loaded.pdf.numPages;n++)pages.push(await loaded.pdf.getPage(n));await draw();}catch(e){info.textContent=e.message||'Could not preview PDF.';}});angle.addEventListener('change',()=>{info.querySelectorAll('canvas').forEach(c=>c.style.transform='rotate('+Number(angle.value)+'deg)')});b.onclick=async()=>{if(!input.files?.[0]){info.textContent='Choose a PDF first.';return;}try{await loadPdfLib();const doc=await loadPdfForStandalone(input.files[0]),deg=Number(angle.value);doc.getPages().forEach(p=>p.setRotation(PDFLib.degrees((p.getRotation().angle+deg)%360)));downloadPdf(await doc.save(),'rotated.pdf');}catch(e){info.textContent=e.message||'Could not rotate PDF.';}};})();
(() => {const input=document.getElementById('imgPdfFiles'),button=document.getElementById('imgPdfGo'),info=document.getElementById('imgPdfInfo');if(!button||!input||!info)return;let files=[];function draw(){info.replaceChildren();const badge=document.createElement('div');badge.textContent='LIVE PREVIEW';badge.style.cssText='font-weight:800;color:#4f46e5;margin:4px 0 10px';info.appendChild(badge);const grid=document.createElement('div');grid.style.cssText='display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:10px';info.appendChild(grid);files.forEach((file,index)=>imagePreviewCard(file,index,files,grid,draw));if(!files.length)info.textContent='No images selected.';}input.addEventListener('change',()=>{files=[...(input.files||[])];draw()});button.onclick=async()=>{if(!files.length){info.textContent='Choose at least one JPG or PNG image.';return;}try{await loadPdfLib();const doc=await PDFLib.PDFDocument.create();for(const file of files){const source=await rotatedImageBlob(file),bytes=await source.arrayBuffer(),img=file.type==='image/png'?await doc.embedPng(bytes):await doc.embedJpg(bytes),page=doc.addPage([img.width,img.height]);page.drawImage(img,{x:0,y:0,width:img.width,height:img.height});}downloadPdf(await doc.save(),'images.pdf');info.textContent=files.length+' image(s) added to PDF.';}catch(err){info.textContent=err.message||'Could not create PDF. Use valid JPG or PNG files.';}};})();
(() => {const b=document.getElementById('toJpgGo'),input=document.getElementById('toJpgFile'),scaleInput=document.getElementById('toJpgScale'),info=document.getElementById('toJpgInfo');if(!b||!input||!info)return;let pdf=null,token=0;async function draw(){const t=++token;info.replaceChildren();liveBadge(info);const grid=document.createElement('div');grid.style.cssText='display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:10px';info.appendChild(grid);for(let n=1;n<=pdf.numPages;n++){if(t!==token)return;const card=document.createElement('div');card.style.cssText='border:1px solid #dbe2ef;border-radius:10px;padding:8px';const label=document.createElement('div');label.textContent='Loading page '+n+'…';label.style.cssText='font-size:12px;color:#64748b;margin:5px 0';card.appendChild(label);grid.appendChild(card);try{const page=await pdf.getPage(n),canvas=await renderPdfThumb(page);card.insertBefore(canvas,label);label.textContent='Page '+n;const dl=document.createElement('button');dl.type='button';dl.textContent='Download JPG';dl.style.cssText='margin-top:6px;padding:7px 10px;border:1px solid #cbd5e1;border-radius:7px;background:white';dl.onclick=async()=>{const factor=Math.min(3,Math.max(.5,Number(scaleInput.value)||1.5)),vp=page.getViewport({scale:factor}),out=document.createElement('canvas');out.width=Math.ceil(vp.width);out.height=Math.ceil(vp.height);await page.render({canvasContext:out.getContext('2d'),viewport:vp}).promise;out.toBlob(blob=>blob&&downloadBlob(blob,'page-'+n+'.jpg'),'image/jpeg',.92)};card.appendChild(dl);}catch(e){label.textContent='Preview unavailable';}}}input.addEventListener('change',async()=>{pdf=null;if(!input.files?.[0]){info.textContent='Choose a PDF.';return;}info.textContent='Loading page previews…';try{const loaded=await loadPreviewPdf(input.files[0]);pdf=loaded.pdf;await draw();}catch(e){info.textContent=e.message||'Could not preview PDF.';}});b.onclick=async()=>{if(!pdf){info.textContent='Choose a PDF and wait for its previews.';return;}info.textContent='Use the Download JPG button under each page preview.';};})();
/* QR generator using a browser-side QRCode library. */
(() => {
  const form=document.getElementById('qrForm');
  if(!form)return;
  let generated=null;
  form.addEventListener('submit',async event=>{
    event.preventDefault();
    const value=document.getElementById('qrText').value.trim(),size=Number(document.getElementById('qrSize').value);
    if(!value){alert('Enter text or a URL.');return;}
    if(!Number.isInteger(size)||size<128||size>1024){alert('Choose a size from 128 to 1024 pixels.');return;}
    try{
      await loadScriptOnce('https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js',()=>!!window.QRCode);
      const host=document.getElementById('qrCanvas');host.innerHTML='';
      const node=document.createElement('div');host.appendChild(node);
      new QRCode(node,{text:value,width:size,height:size,colorDark:'#111827',colorLight:'#ffffff',correctLevel:QRCode.CorrectLevel.H});
      await new Promise(resolve=>setTimeout(resolve,120));
      generated=node.querySelector('canvas')||node.querySelector('img');
      if(!generated){alert('QR generation did not return an image.');return;}
      document.getElementById('qrPlaceholder').hidden=true;
      document.getElementById('qrDownload').hidden=false;
    }catch(e){alert('QR library could not load. Check your internet connection and try again.');}
  });
  document.getElementById('qrDownload').onclick=()=>{
    if(!generated)return;
    const save=canvas=>{
      canvas.toBlob(blob=>{if(!blob)return;downloadBlob(blob,'themaxtool-qr.png');},'image/png');
    };
    if(generated.tagName==='CANVAS')save(generated);
    else{const img=new Image();img.onload=()=>{const c=document.createElement('canvas');c.width=img.naturalWidth;c.height=img.naturalHeight;c.getContext('2d').drawImage(img,0,0);save(c);};img.src=generated.src;}
  };
})();
