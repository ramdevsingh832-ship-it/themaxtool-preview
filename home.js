const $=id=>document.getElementById(id),fmt=n=>'₹'+Number(n||0).toLocaleString('en-IN',{maximumFractionDigits:2});
const tools=[
['PDF Editor','PDF','✍️','Edit existing text, sign, whiteout & highlight PDF','pdfedit','./pdf-editor.html'],
['Passport Photo Maker','Image','🪪','Single form photo + 4x6 & A4 print sheets (6–30)','passport','./passport-photo-maker.html'],
['Image Compressor','Image','🗜️','Compress images to 20KB, 50KB, 100KB or 200KB','compress','./image-compressor.html'],
['Signature Resizer','Image','🖋️','Resize exam signature with live preview','signature','./signature-resizer.html'],
['PDF Merge','PDF','📑','Combine multiple PDF files into one','pdfmerge','./pdf-merge.html'],
['PDF Split','PDF','✂️','Extract specific pages from a PDF','pdfsplit','./pdf-split.html'],
['PDF Rotate','PDF','🔄','Rotate PDF pages 90°, 180° or 270°','pdfrotate','./pdf-rotate.html'],
['PDF Page to JPG','PDF','🖼','Convert the first PDF page to a JPG image','pdftojpg','./pdf-to-jpg.html'],
['JPG / PNG to PDF','PDF','📄','Convert images into a single PDF','imgtopdf','./image-to-pdf.html'],
['GST Calculator','Finance','₹','CGST, SGST & IGST calculation','gst','./gst-calculator.html'],
['EMI Calculator','Finance','🏦','Monthly loan EMI & interest chart','emi','./emi-calculator.html'],
['SIP Calculator','Finance','📈','Mutual fund wealth & return estimate','sip','./sip-calculator.html'],
['FD Calculator','Finance','💰','Fixed deposit maturity & interest','fd','./fd-calculator.html'],
['RD Calculator','Finance','🗓️','Recurring deposit maturity estimate','rd','./rd-calculator.html'],
['In-hand Salary','Finance','💼','Estimate take-home after the monthly deductions you enter','salary','./in-hand-salary-calculator.html'],
['Profit, Loss & Discount','Finance','📊','Selling price, margin & discount','profit','./profit-loss-calculator.html'],
['Number to Words (INR)','Finance','🔢','Invoice-style Rupees in words','wordsnum','./number-to-words.html'],
['Image Resizer','Image','📐','Resize image by exact width & height','resize','./image-resizer.html'],
['JPG ↔ PNG Converter','Image','🔁','Convert image format with live preview','convert','./image-format-converter.html'],
['Attendance Calculator','Student','🎓','Check 75% attendance & bunk status','attendance','./attendance-calculator.html'],
['CGPA to Percentage','Student','📋','Convert university CGPA to % marks','cgpa','./cgpa-to-percentage.html'],
['Percentage Calculator','Student','％','Calculate one value as a percentage of another','percent','./percentage-calculator.html'],
['Age Calculator','Student','🎂','Exact age in years, months & days','age','./age-calculator.html'],
['WhatsApp Link Maker','Developer','💬','Create direct wa.me chat link + QR','whatsapp','./whatsapp-link-maker.html'],
['QR Code Generator','Developer','▦','Create QR codes from URL or text','qr','./qr-code-generator.html'],
['Unit Converter','Developer','↔','Convert kg, km, cm, °C/°F & tonnes','unit','./unit-converter.html'],
['JSON Formatter','Developer','{}','Format JSON and check its syntax','json','./json.html'],
['Base64 Encoder / Decoder','Developer','⇄','Encode and decode Base64 strings','base64','./base64-encoder-decoder.html'],
['URL Encoder / Decoder','Developer','🔗','Safely encode or decode web URLs','url','./url-encoder-decoder.html'],
['Color Picker','Developer','🎨','Pick color & copy HEX code live','color','./color-picker.html'],
['Password Generator','Developer','🔐','Generate strong random passwords','password','./password-generator.html'],
['Word Counter','Developer','T','Live words, characters & reading time','words','./word-counter.html']
];const cats=['All','PDF','Image','Finance','Student','Developer'];
const hiCats={All:'सभी',PDF:'PDF',Image:'इमेज',Finance:'फाइनेंस',Student:'स्टूडेंट',Developer:'डेवलपर'};
const hiTools={
pdfedit:['PDF एडिटर','PDF में टेक्स्ट जोड़ें या संपादित करें, साइन करें और हाइलाइट करें'],
passport:['पासपोर्ट फोटो मेकर','फॉर्म फोटो और 4x6 या A4 प्रिंट शीट बनाएं'],
compress:['इमेज कंप्रेसर','फोटो को 20KB, 50KB, 100KB या 200KB लक्ष्य तक छोटा करें'],
signature:['सिग्नेचर रिसाइज़र','परीक्षा फॉर्म के लिए सिग्नेचर का आकार बदलें'],
pdfmerge:['PDF मर्ज','कई PDF फाइलों को एक फाइल में जोड़ें'],
pdfsplit:['PDF स्प्लिट','PDF से चुने हुए पेज निकालें'],
pdfrotate:['PDF रोटेट','PDF पेज को 90°, 180° या 270° घुमाएं'],
pdftojpg:['PDF पेज से JPG','PDF के पहले पेज को JPG इमेज में बदलें'],
imgtopdf:['JPG / PNG से PDF','इमेज को एक PDF फाइल में बदलें'],
gst:['GST कैलकुलेटर','CGST, SGST और IGST की गणना'],
emi:['EMI कैलकुलेटर','लोन की मासिक किस्त और ब्याज का अनुमान'],
sip:['SIP कैलकुलेटर','निवेश की अनुमानित वैल्यू और रिटर्न'],
fd:['FD कैलकुलेटर','फिक्स्ड डिपॉजिट की मैच्योरिटी और ब्याज'],
rd:['RD कैलकुलेटर','रिकरिंग डिपॉजिट की मैच्योरिटी का अनुमान'],
salary:['इन-हैंड सैलरी','आपकी दर्ज की गई मासिक कटौतियों के बाद टेक-होम अनुमान'],
profit:['लाभ, हानि और छूट','सेलिंग प्राइस, मार्जिन और डिस्काउंट'],
wordsnum:['नंबर से शब्द (INR)','रुपये की राशि को शब्दों में बदलें'],
resize:['इमेज रिसाइज़र','इमेज की चौड़ाई और ऊंचाई बदलें'],
convert:['JPG ↔ PNG कन्वर्टर','इमेज फॉर्मेट बदलें'],
attendance:['अटेंडेंस कैलकुलेटर','75% अटेंडेंस और बाकी क्लास का हिसाब'],
cgpa:['CGPA से प्रतिशत','CGPA को प्रतिशत में बदलें'],
percent:['प्रतिशत कैलकुलेटर','एक मान का दूसरे मान के मुकाबले प्रतिशत निकालें'],
age:['उम्र कैलकुलेटर','साल, महीने और दिन में सटीक उम्र'],
whatsapp:['WhatsApp लिंक मेकर','सीधा wa.me चैट लिंक और QR बनाएं'],
qr:['QR कोड जनरेटर','URL या टेक्स्ट से QR कोड बनाएं'],
unit:['यूनिट कन्वर्टर','kg, km, cm, तापमान और टन बदलें'],
json:['JSON फॉर्मेटर','JSON को फॉर्मेट करें और सिंटैक्स जांचें'],
base64:['Base64 एनकोडर / डिकोडर','Base64 टेक्स्ट को एनकोड या डिकोड करें'],
url:['URL एनकोडर / डिकोडर','URL टेक्स्ट को एनकोड या डिकोड करें'],
color:['कलर पिकर','रंग चुनें और HEX कोड कॉपी करें'],
password:['पासवर्ड जनरेटर','मजबूत रैंडम पासवर्ड बनाएं'],
words:['वर्ड काउंटर','शब्द, अक्षर और पढ़ने का अनुमानित समय']
};
const hiLabels={'Amount (₹)':'राशि (₹)','GST %':'GST दर %','Mode':'तरीका','Loan Amount (₹)':'लोन राशि (₹)','Interest % / year':'वार्षिक ब्याज %','Tenure (Years)':'अवधि (साल)','Monthly SIP (₹)':'मासिक SIP (₹)','Expected Return % / year':'अनुमानित वार्षिक रिटर्न %','Years':'साल','Deposit Amount (₹)':'जमा राशि (₹)','Monthly Deposit (₹)':'मासिक जमा (₹)','Months':'महीने','Gross Monthly Salary (₹)':'मासिक ग्रॉस सैलरी (₹)','Monthly Deductions (₹)':'मासिक कटौती (₹)','Cost Price (₹)':'लागत मूल्य (₹)','Selling Price (₹)':'बिक्री मूल्य (₹)','Discount %':'छूट %','Total Classes':'कुल क्लास','Attended Classes':'अटेंड की गई क्लास','Required %':'जरूरी प्रतिशत','CGPA':'CGPA','Multiplier':'मल्टीप्लायर','Value':'मान','Convert':'कन्वर्जन','Invoice Amount (₹)':'इनवॉइस राशि (₹)','Choose File':'फाइल चुनें','Choose Multiple Files':'कई फाइलें चुनें','URL or Text for QR Code':'QR के लिए URL या टेक्स्ट','Phone with Country Code':'कंट्री कोड सहित फोन नंबर','Pre-filled Message':'पहले से लिखा संदेश','Length':'लंबाई','Include Symbols':'सिंबल शामिल करें','Pick Color':'रंग चुनें','Type or Paste Text':'टेक्स्ट लिखें या पेस्ट करें','Paste JSON':'JSON पेस्ट करें','Input Text':'इनपुट टेक्स्ट'};
const hiOptions={'Add GST':'GST जोड़ें','Remove GST':'GST हटाएं','Yes':'हाँ','No':'नहीं','Encode':'एनकोड','Decode':'डिकोड','kg to g':'kg से g','g to kg':'g से kg','km to m':'km से m','m to cm':'m से cm','cm to mm':'cm से mm','C to F':'°C से °F','F to C':'°F से °C','tonnes to kg':'टन से kg'};
const hiStat={'Total Amount':'कुल राशि','Base Amount':'मूल राशि','Total GST':'कुल GST','Monthly EMI':'मासिक EMI','Principal':'मूलधन','Total Interest':'कुल ब्याज','Total Payable':'कुल भुगतान','Estimated Value':'अनुमानित वैल्यू','Invested':'कुल निवेश','Est. Returns':'अनुमानित रिटर्न','Maturity Amount':'मैच्योरिटी राशि','Interest Earned':'अर्जित ब्याज','Maturity Value':'मैच्योरिटी वैल्यू','Total Deposit':'कुल जमा','Monthly In-Hand':'मासिक इन-हैंड','Annual Gross Salary':'वार्षिक ग्रॉस सैलरी','Annual Take-Home':'वार्षिक टेक-होम','Current Attendance':'मौजूदा अटेंडेंस','Status':'स्थिति','Percentage':'प्रतिशत','Exact Age':'सटीक उम्र','Total Days':'कुल दिन','Converted Value':'बदला हुआ मान','Amount in Words':'शब्दों में राशि','Formatted INR':'फॉर्मेट की गई राशि'};
function toolName(t){return currentLang==='hi'?(hiTools[t[4]]?.[0]||t[0]):t[0]}
function toolDesc(t){return currentLang==='hi'?(hiTools[t[4]]?.[1]||t[3]):t[3]}
function labelText(value){return currentLang==='hi'?(hiLabels[value]||value):value}
function optionText(value){return currentLang==='hi'?(hiOptions[value]||value):value}

let active='All',current='',favs=JSON.parse(localStorage.getItem('tmt-favs')||'[]'),recent=JSON.parse(localStorage.getItem('tmt-recent')||'[]'),selectedFiles=[],latestBlob=null,latestFilename='themaxtool-output',libsLoaded=false,currentLang=localStorage.getItem('tmt-lang')==='hi'?'hi':'en';

function loadScript(src){return new Promise((res,rej)=>{const s=document.createElement('script');s.src=src;s.onload=res;s.onerror=()=>rej(new Error('Could not load required library'));document.head.appendChild(s)})}
let qrLibraryPromise=null;
function renderLocalQr(value,box,size){
  if(!value){box.replaceChildren();return}
  if(!qrLibraryPromise)qrLibraryPromise=loadScript('https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js');
  qrLibraryPromise.then(()=>{
    box.replaceChildren();
    new QRCode(box,{text:value,width:size,height:size,colorDark:'#111827',colorLight:'#ffffff',correctLevel:QRCode.CorrectLevel.M});
  }).catch(()=>{box.textContent='QR library could not load. Please try again.'});
}
function secureRandomString(length,alphabet){
  if(!window.crypto||!crypto.getRandomValues)throw new Error('Secure random generation is not supported in this browser.');
  const limit=Math.floor(256/alphabet.length)*alphabet.length;
  let result='';
  while(result.length<length){
    const bytes=new Uint8Array(Math.max(16,length-result.length)*2);
    crypto.getRandomValues(bytes);
    for(const b of bytes){if(b<limit){result+=alphabet[b%alphabet.length];if(result.length===length)break}}
  }
  return result;
}
function wordsUnderThousand(value){
  const one=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen'];
  const ten=['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'];
  let n=Math.floor(value),parts=[];
  if(n>=100){parts.push(one[Math.floor(n/100)]+' hundred');n%=100}
  if(n>=20){parts.push(ten[Math.floor(n/10)]+(n%10?'-'+one[n%10]:''))}
  else if(n>0)parts.push(one[n]);
  return parts.join(' ');
}
function numberToIndianWords(value){
  if(!Number.isFinite(value))return 'Enter a valid amount';
  const negative=value<0,totalPaise=Math.round(Math.abs(value)*100),rupees=Math.floor(totalPaise/100),paise=totalPaise%100;
  if(rupees>9999999999)return 'Amount exceeds the supported range (up to 999 crore)';
  if(rupees===0&&!paise)return 'Zero rupees only';
  const groups=[[10000000,'crore'],[100000,'lakh'],[1000,'thousand'],[100,'hundred']];
  let remaining=rupees,parts=[];
  for(const [base,label] of groups){const part=Math.floor(remaining/base);if(part){parts.push(wordsUnderThousand(part)+' '+label);remaining%=base}}
  if(remaining)parts.push(wordsUnderThousand(remaining));
  let result=(negative?'minus ':'')+parts.join(' ');
  result+=' rupees';
  if(paise)result+=' and '+wordsUnderThousand(paise)+' paise';
  return result+' only';
}
function drawCoverImage(ctx,img,x,y,w,h){
  const scale=Math.max(w/img.width,h/img.height),sw=w/scale,sh=h/scale;
  const sx=(img.width-sw)/2,sy=(img.height-sh)/2;
  ctx.drawImage(img,sx,sy,sw,sh,x,y,w,h);
}
async function ensurePdfLibs(){if(libsLoaded)return;await Promise.all([loadScript('https://unpkg.com/pdf-lib@1.17.1/dist/pdf-lib.min.js'),loadScript('https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js'),loadScript('https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js')]);if(window.pdfjsLib)pdfjsLib.GlobalWorkerOptions.workerSrc='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';libsLoaded=true}

function renderRecent(){const wrap=$('recentWrap'),valid=recent.map(id=>tools.find(t=>t[4]===id)).filter(Boolean).slice(0,5);if(!valid.length){wrap.classList.add('hidden');return}wrap.classList.remove('hidden');wrap.innerHTML=`<span style="font-size:12px;color:var(--muted);align-self:center;font-weight:700">${currentLang==='hi'?'🕒 हाल ही में:':'🕒 Recent:'}</span>`+valid.map(t=>`<button class="recent-pill" data-open="${t[4]}">${t[2]} ${toolName(t)}</button>`).join('')}

function render(){
  $('cats').innerHTML=cats.map(c=>`<button class="cat ${active===c?'active':''}" data-cat="${c}">${currentLang==='hi'?(hiCats[c]||c):c}</button>`).join('')+`<button class="cat ${active==='Favorites'?'active':''}" data-cat="Favorites">${currentLang==='hi'?'★ पसंदीदा':'★ Favorites'} (${favs.length})</button>`;
  const q=$('search').value.toLowerCase().trim();
  const matches=t=>(t.join(' ')+' '+toolName(t)+' '+toolDesc(t)).toLowerCase().includes(q);
  const list=tools.filter(t=>(active==='All'||(active==='Favorites'?favs.includes(t[4]):t[1]===active))&&matches(t));
  const makeCard=t=>{const isFav=favs.includes(t[4]);return `<div class="card ${current===t[4]?'active-card':''}" data-id="${t[4]}"><a class="card-link" href="${t[5]}" aria-label="Open ${toolName(t)}"><div class="ico">${t[2]}</div><h3>${toolName(t)}</h3><p>${toolDesc(t)}</p><span class="tag">${currentLang==='hi'?'पूरा पेज खोलें →':'Open full page →'}</span></a><button class="star-btn ${isFav?'starred':''}" data-fav="${t[4]}" aria-label="Toggle favourite">${isFav?'★':'☆'}</button></div>`};
  const popularIds=['pdfedit','passport','compress','gst','emi'];
  const popularList=popularIds.map(id=>tools.find(t=>t[4]===id)).filter(Boolean);
  $('popularGrid').innerHTML=popularList.map(makeCard).join('');
  $('popularSection').classList.toggle('hidden',active!=='All'||q.length>0);
  if(active==='All'&&!q){
    const order=['PDF','Image','Finance','Student','Developer'];
    $('toolGroups').innerHTML=order.map(cat=>{const items=list.filter(t=>t[1]===cat);return items.length?`<div class="tool-group"><div class="head"><div><h2>${cat} Tools</h2></div></div><div class="grid">${items.map(makeCard).join('')}</div></div>`:''}).join('');
  }else{
    $('toolGroups').innerHTML=list.length?`<div class="grid">${list.map(makeCard).join('')}</div>`:'';
  }
  $('empty').classList.toggle('hidden',!(q.length>0&&list.length===0));
  renderRecent();
}
function handleFavouriteClick(e){
  const fb=e.target.closest('[data-fav]');
  if(fb){
    e.preventDefault();e.stopPropagation();
    const id=fb.dataset.fav;
    favs=favs.includes(id)?favs.filter(x=>x!==id):[...favs,id];
    localStorage.setItem('tmt-favs',JSON.stringify(favs));
    render();
    return;
  }
  const link=e.target.closest('.card-link');
  if(link){
    e.preventDefault();
    const card=link.closest('.card');
    const id=card?.dataset.id;
    if(id)openTool(id);
  }
}
$('popularGrid').onclick=handleFavouriteClick;
$('toolGroups').onclick=handleFavouriteClick;
$('cats').onclick=e=>{let b=e.target.closest('[data-cat]');if(b){active=b.dataset.cat;render()}};
$('recentWrap').onclick=e=>{let b=e.target.closest('[data-open]');if(b)openTool(b.dataset.open)};
/* Favourite clicks are handled by the delegated listeners on popularGrid and toolGroups. */
$('search').addEventListener('input',()=>{active='All';render()});$('searchbtn').addEventListener('click',()=>{active='All';render()});document.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>{$('search').value=b.dataset.q;active='All';render()});
$('close').onclick=()=>{$('toolarea').classList.remove('open');current='';history.replaceState(null,'',location.pathname);render()};
$('shareToolBtn').onclick=()=>{navigator.clipboard.writeText(new URL(`./?tool=${current}`,window.location.href).href).then(()=>{const o=$('shareToolBtn').textContent;$('shareToolBtn').textContent='✓ Copied!';setTimeout(()=>$('shareToolBtn').textContent=o,1500)})};

function fld(l,id,t='number',v='',ex=''){return `<label class="field" data-label="${l}">${labelText(l)}<input id="${id}" type="${t}" value="${v}" ${ex}></label>`}
function sel(l,id,o){return `<label class="field" data-label="${l}">${labelText(l)}<select id="${id}">${o.map(x=>`<option value="${x}" data-label="${x}">${optionText(x)}</option>`).join('')}</select></label>`}
function area(l,id,ph=''){return `<label class="field full" data-label="${l}">${labelText(l)}<textarea id="${id}" placeholder="${ph}"></textarea></label>`}
function n(id){return Number($(id)?.value||0)}
function fileinput(l,id,m=false,a='.pdf'){return `<label class="field full" data-label="${l}">${labelText(l)}<input id="${id}" type="file" accept="${a}" ${m?'multiple':''}></label>`}function openTool(id){
  if(id==='pdfedit'){location.href='./pdf-editor.html';return}
  let t=tools.find(x=>x[4]===id);if(!t)return;
  current=id;selectedFiles=[];latestBlob=null;
  recent=[id,...recent.filter(x=>x!==id)].slice(0,5);localStorage.setItem('tmt-recent',JSON.stringify(recent));
  render();$('tooltitle').textContent=toolName(t);$('tooldesc').textContent=toolDesc(t);
  const fp=$('fullPageBtn');if(t[5]){fp.href=new URL(t[5],location.href).href;fp.textContent=t[5].includes('-guide.html')?(currentLang==='hi'?'गाइड पढ़ें ↗':'Read Guide ↗'):(currentLang==='hi'?'पूरा पेज खोलें ↗':'Open Full Page ↗');fp.classList.remove('hidden')}else fp.classList.add('hidden');
  history.replaceState(null,'',`?tool=${id}`);$('toolarea').classList.add('open');if(window.gtag)gtag('event','tool_opened',{tool_name:id});

  if(['gst','emi','sip','fd','rd','salary','profit','attendance','cgpa','percent','age','unit','wordsnum'].includes(id)){
    const F={
      gst:`${fld('Amount (₹)','a','number','1000')}${sel('GST %','r',['18','5','12','28','3'])}${sel('Mode','m',['Add GST','Remove GST'])}${sel('Supply Type','supply',['Intra-state (CGST + SGST)','Inter-state (IGST)'])}`,
      emi:`${fld('Loan Amount (₹)','p','number','500000')}${fld('Interest % / year','r','number','9')}${fld('Tenure','y','number','5','min="1" step="1"')}${sel('Duration Unit','period',['Years','Months'])}`,
      sip:`${fld('Monthly SIP (₹)','m','number','5000')}${fld('Expected Return % / year','r','number','12')}${fld('Years','y','number','10')}`,
      fd:`${fld('Deposit Amount (₹)','p','number','100000')}${fld('Interest % / year','r','number','7')}${fld('Years','y','number','3')}`,
      rd:`${fld('Monthly Deposit (₹)','m','number','3000')}${fld('Interest % / year','r','number','6.8')}${fld('Months','n','number','24')}`,
      salary:`${fld('Monthly Gross Salary (₹)','g','number','50000')}${fld('Monthly PF + Deductions (₹)','d','number','3600')}`,
      profit:`${fld('Cost Price (₹)','c','number','500')}${fld('Selling / MRP (₹)','s','number','650')}${fld('Discount %','d','number','10')}`,
      attendance:`${fld('Classes Held','h','number','80')}${fld('Classes Attended','a','number','56')}${fld('Required %','req','number','75')}`,
      cgpa:`${fld('CGPA','c','number','8.4')}${fld('Scale Multiplier','m','number','9.5')}`,
      percent:`${fld('Value / Obtained Marks','a','number','420')}${fld('Total / Original Value','b','number','500')}`,
      age:`${fld('Date of Birth','dob','date','2000-01-01')}${fld('Age on Date','on','date',new Date().toISOString().slice(0,10))}`,
      unit:`${fld('Value','v','number','1')}${sel('Convert','u',['kg to g','g to kg','km to m','m to cm','cm to mm','C to F','F to C','tonnes to kg'])}`,
      wordsnum:`${fld('Invoice Amount (₹)','num','number','125450')}`
    };
    $('toolbody').innerHTML=`<div class="split-work"><div class="work-box"><div class="box-label">1. Input Values</div><div class="fields">${F[id]}</div></div><div class="work-box"><div class="box-label"><span>2. Live Breakdown</span><button id="copyBtn" style="padding:4px 10px;font-size:11px">Copy Result</button></div><div id="liveStats"></div></div></div>`;
    $('toolbody').oninput=()=>calcLive(id);$('toolbody').onchange=()=>calcLive(id);
    $('copyBtn').onclick=()=>navigator.clipboard.writeText($('liveStats').innerText);
    calcLive(id);
  }
    else if(['compress','passport','signature','resize','convert'].includes(id)){
    const presets=id==='compress'?`<div class="chips" style="justify-content:flex-start;margin:0 0 10px"><button type="button" class="chip" data-pre="kb:45,q:75">SSC / Exam Photo (45 KB)</button><button type="button" class="chip" data-pre="kb:20,q:60">Strict 20 KB</button><button type="button" class="chip" data-pre="kb:95,q:85">100 KB Form</button></div>`
      :id==='signature'?`<div class="chips" style="justify-content:flex-start;margin:0 0 10px"><button type="button" class="chip" data-pre="w:140,h:60">SSC Sign (140×60)</button><button type="button" class="chip" data-pre="w:300,h:100">UPSC / Bank (300×100)</button><button type="button" class="chip" data-pre="w:400,h:200">PAN Card Sign (400×200)</button></div>`
      :id==='resize'?`<div class="chips" style="justify-content:flex-start;margin:0 0 10px"><button type="button" class="chip" data-pre="w:213,h:213">PAN Photo (213×213)</button><button type="button" class="chip" data-pre="w:413,h:531">Passport (413×531)</button><button type="button" class="chip" data-pre="w:1080,h:1080">Square (1080×1080)</button></div>`:'';
    const extra=id==='compress'?`${fld('Target Max KB','kb','number','20')}<label class="field">Quality: <span id="qVal">75%</span><input id="qrange" type="range" min="10" max="95" value="75"></label>`
      :id==='passport'?`${sel('Mode / Paper','sheet',['Single Photo (Online Form)','4x6 Inch (Print Sheet)','A4 Paper (Print Sheet)'])}${sel('Photos on Sheet','copies',['1','6','8'])}${fld('Name & Date on Photo (Optional)','ptext','text','','placeholder="e.g. RAHUL • 13-11-2026"')}${sel('Cutting Border','border',['No','Yes'])}`
      :id==='signature'?`${fld('Width (px)','w','number','300')}${fld('Height (px)','h','number','100')}${sel('Background','bg',['White','Transparent'])}`
      :id==='resize'?`${fld('Width (px)','w','number','800')}${fld('Height (px)','h','number','800')}`
      :sel('Output Format','format',['image/jpeg','image/png']);
    $('toolbody').innerHTML=`<div class="split-work"><div class="work-box"><div class="box-label">1. Input &amp; Settings</div>${presets}<div class="fields">${fileinput('1. Choose Image (JPG, PNG, WebP)','file',false,'image/*')}${extra}</div><div class="tool-actions"><button class="success-btn hidden" id="dlImgBtn">⬇ Download Ready Image</button></div></div><div class="work-box"><div class="box-label">2. Live Preview</div><div class="compare-grid"><div class="img-slot"><div class="box-label">Before <span class="meta-badge" id="origMeta">—</span></div><img id="origPreview" class="hidden" alt="Original" decoding="async"><div id="origEmpty" class="muted" style="padding:36px 0;font-size:12px">Select an image</div></div><div class="img-slot"><div class="box-label">After (Live) <span class="meta-badge saved" id="outMeta">—</span></div><img id="outPreview" class="hidden" alt="Processed" decoding="async"><div id="outEmpty" class="muted" style="padding:36px 0;font-size:12px">Result appears here</div></div></div></div></div>`;
    const safeImgLive=()=>imgLive(id).catch(err=>{const msg=err?.message||'Image processing failed.';$('outMeta').textContent='Could not process image';$('outEmpty').textContent=msg;$('outEmpty').classList.remove('hidden');$('outPreview').classList.add('hidden');$('dlImgBtn').classList.add('hidden')});
    $('toolbody').querySelectorAll('[data-pre]').forEach(b=>b.onclick=()=>{b.dataset.pre.split(',').forEach(kv=>{const[k,v]=kv.split(':');if(k==='q'){$('qrange').value=v;$('qVal').textContent=v+'%'}else if($(k))$(k).value=v});if($('file').files[0])safeImgLive()});
    $('file').onchange=()=>safeImgLive();
    $('toolbody').oninput=e=>{if(e.target.id==='qrange')$('qVal').textContent=e.target.value+'%';if($('file').files[0])imgLive(id)};
    $('toolbody').onchange=e=>{if(id==='passport'&&e.target.id==='sheet'){const c=$('copies'),isA4=e.target.value.startsWith('A4'),opts=isA4?['1','6','8','12','15','20','30']:e.target.value.startsWith('4x6')?['1','6','8']:['1'];const prev=Number(c.value)||1;c.innerHTML=opts.map(v=>`<option value="${v}" data-label="${v}">${v}</option>`).join('');c.value=String(opts.includes(String(prev))?prev:opts[opts.length-1]);}if(e.target.id!=='file'&&$('file').files[0])safeImgLive()};
    $('dlImgBtn').onclick=()=>{if(latestBlob){dl(latestBlob,latestFilename);if(window.gtag)gtag('event','file_downloaded',{tool_name:id})}};
    }
      
  else if(['pdfmerge','pdfsplit','pdfrotate','pdftojpg','imgtopdf'].includes(id)){
    const multi=id==='pdfmerge'||id==='imgtopdf',acc=id==='imgtopdf'?'.jpg,.jpeg,.png, image/jpeg,image/png':'.pdf';
    const opt=id==='pdfsplit'?fld('Pages (e.g. 1,3-5)','pages','text','1'):id==='pdfrotate'?sel('Rotate Angle','deg',['90','180','270']):'';
    $('toolbody').innerHTML=`<div class="split-work"><div class="work-box"><div class="box-label">1. Select File(s)</div><div class="fields">${fileinput(multi?'Choose Multiple Files':'Choose File','file',multi,acc)}${opt}</div><div id="fileList" class="muted" style="font-size:12px;margin-top:6px">No file chosen yet.</div><div id="liveFilePreview"></div><div class="tool-actions"><button class="primary" id="runPdfBtn">Process &amp; Download</button></div></div><div class="work-box"><div class="box-label">2. Status</div><div class="result" id="out">Upload your file(s) and click Process &amp; Download.</div></div></div>`;
    $('file').onchange=async e=>{selectedFiles=[...e.target.files];const list=$('fileList'),preview=$('liveFilePreview');if(!selectedFiles.length){list.textContent='No file chosen.';preview.replaceChildren();return}const refresh=async files=>{selectedFiles=files;list.textContent=files.length+(id==='imgtopdf'?' image(s) selected':' PDF(s) selected');await renderHomePdfPreview(id==='imgtopdf'?'image':id,selectedFiles,preview,refresh)};if(['imgtopdf','pdfmerge','pdfsplit','pdfrotate','pdftojpg'].includes(id)){await refresh(selectedFiles);}else{await ensurePdfLibs();await inspectPdfFiles(selectedFiles,list);}};    if(id==='pdfrotate')$('deg').addEventListener('change',()=>preview.querySelectorAll('canvas').forEach(c=>c.style.transform='rotate('+Number($('deg').value)+'deg)'));$('runPdfBtn').onclick=()=>runPdf(id);
  }
  else{
    const T={
      whatsapp:`${fld('Phone with Country Code','ph','text','919876543210')}${fld('Pre-filled Message','msg','text','Hello! I visited TheMaxTool.')}`,
      qr:fld('URL or Text for QR Code','q','text','https://themaxtool.com'),
      json:area('Paste JSON','t','{"name":"TheMaxTool","free":true}'),
      base64:`${sel('Action','m',['Encode','Decode'])}${area('Input Text','t','Hello India')}`,
      url:`${sel('Action','m',['Encode','Decode'])}${area('URL / Text','t','https://themaxtool.com/?q=hello world')}`,
      color:fld('Pick Color','c','color','#4f46e5'),
      password:`${fld('Length','len','number','16')}${sel('Include Symbols','sym',['Yes','No'])}`,
      words:area('Type or Paste Text','t','Type or paste your paragraph here to see live word count...')
    };
    $('toolbody').innerHTML=`<div class="split-work"><div class="work-box"><div class="box-label">1. Input</div><div class="fields">${T[id]}</div>${id==='password'?'<button class="primary" id="regenBtn" style="margin-top:8px">↻ Generate New</button>':''}</div><div class="work-box"><div class="box-label"><span>2. Live Output</span><button id="copyTextBtn" style="padding:4px 10px;font-size:11px">Copy</button></div><div class="result" id="out"></div><div id="qrBox" style="margin-top:12px;text-align:center"></div></div></div>`;
    $('toolbody').oninput=()=>textLive(id);$('toolbody').onchange=()=>textLive(id);
    if($('regenBtn'))$('regenBtn').onclick=()=>textLive(id);
    $('copyTextBtn').onclick=()=>navigator.clipboard.writeText($('out').innerText);
    textLive(id);
  }
  $('toolarea').scrollIntoView({behavior:'smooth',block:'nearest'});
}function statBox(items){
  return `<div class="stat-grid">${items.map((x,i)=>`<div class="stat-card ${i===0?'highlight':''}"><div class="stat-lbl" data-label="${x[0]}">${currentLang==='hi'?(hiStat[x[0]]||x[0]):x[0]}</div><div class="stat-val">${x[1]}</div></div>`).join('')}</div>`;
}

function calcLive(id){
  const el=$('liveStats');
  const numericInputs=[...$('toolbody').querySelectorAll('input[type="number"]')];
  const invalid=numericInputs.find(input=>input.value.trim()===''||!Number.isFinite(Number(input.value))||Number(input.value)<0);
  if(invalid){el.innerHTML='<div class="result">Enter valid values. Numbers must be zero or greater; negative and blank values are not accepted.</div>';return}
  const values=Object.fromEntries(numericInputs.map(input=>[input.id,Number(input.value)]));
  const positiveFields={gst:['a'],emi:['p','y'],sip:['m','y'],fd:['p','y'],rd:['m','n'],salary:['g'],profit:['c','s'],attendance:['h'],percent:['b']};
  const needsPositive=positiveFields[id]||[];
  if(needsPositive.some(key=>!(values[key]>0))){el.innerHTML='<div class="result">Enter an amount or duration greater than zero in the required fields.</div>';return}
  const upperBounds={gst:{r:100},profit:{d:100},attendance:{req:100},cgpa:{c:10,m:10}};
  const bounds=upperBounds[id]||{};
  if(Object.entries(bounds).some(([key,max])=>values[key]>max)){el.innerHTML='<div class="result">One or more values are outside the allowed range. Check the percentage or CGPA limit.</div>';return}
  if(id==='gst'){
    let a=n('a'),r=n('r'),add=$('m').value==='Add GST',base=add?a:a/(1+r/100),gst=add?a*r/100:a-base,tot=base+gst,inter=$('supply')?.value==='Inter-state (IGST)';
    el.innerHTML=statBox([['Total Amount',fmt(tot)],['Base Amount',fmt(base)],['Total GST ('+r+'%)',fmt(gst)], [inter?'IGST':'CGST / SGST',inter?fmt(gst):`${fmt(gst/2)} each`]]);
  }else if(id==='emi'){
    let p=n('p'),r=n('r')/1200,m=n('y')*($('period')?.value==='Months'?1:12),emi=r?p*r*Math.pow(1+r,m)/(Math.pow(1+r,m)-1):p/(m||1),tot=emi*m,int=Math.max(0,tot-p);
    el.innerHTML=statBox([['Monthly EMI',fmt(emi)],['Principal',fmt(p)],['Total Interest',fmt(int)],['Total Payable',fmt(tot)]]);
  }else if(id==='sip'){
    let m=n('m'),r=n('r')/1200,k=n('y')*12,inv=m*k,val=r?m*((Math.pow(1+r,k)-1)/r)*(1+r):inv;
    el.innerHTML=statBox([['Estimated Value',fmt(val)],['Invested',fmt(inv)],['Est. Returns',fmt(Math.max(0,val-inv))]]);
  }else if(id==='fd'){
    let p=n('p'),r=n('r')/100,y=n('y'),mat=p*Math.pow(1+r/4,4*y);
    el.innerHTML=statBox([['Maturity Amount',fmt(mat)],['Principal',fmt(p)],['Interest Earned',fmt(mat-p)]]);
  }else if(id==='rd'){
    let m=n('m'),r=n('r')/400,k=n('n'),mat=0;for(let i=1;i<=k;i++)mat+=m*Math.pow(1+r,(k-i+1)/3);
    el.innerHTML=statBox([['Maturity Value',fmt(mat)],['Total Deposit',fmt(m*k)],['Interest',fmt(Math.max(0,mat-m*k))]]);
  }else if(id==='salary'){
    let g=n('g'),d=n('d'),net=Math.max(0,g-d);
    el.innerHTML=statBox([['Monthly In-Hand',fmt(net)],['Annual Gross Salary',fmt(g*12)],['Annual Take-Home',fmt(net*12)]]);
  }else if(id==='profit'){
    let c=n('c'),s=n('s'),d=n('d'),fin=s*(1-d/100),diff=fin-c;
    let margin=fin>0?(diff/fin)*100:0,markup=c>0?(diff/c)*100:0;
    el.innerHTML=statBox([[diff>=0?'Net Profit':'Net Loss',fmt(Math.abs(diff))],['Final Price',fmt(fin)],['Profit Margin %',`${margin.toFixed(2)}%`],['Markup on Cost %',`${markup.toFixed(2)}%`]]);
  }else if(id==='attendance'){
    let h=n('h'),a=n('a'),req=n('req'),cur=h>0?(a/h)*100:0;
    if(h<=0||a<0||a>h||req<=0||req>100){el.innerHTML=statBox([['Status','Enter valid values: held > 0, attended 0–held, required 0–100%.']]);}
    else{let info=cur>=req?`Safe! You can skip ${Math.max(0,Math.floor((a*100/req)-h))} classes`:req===100?'100% cannot be reached after any missed class.':`Attend ${Math.ceil((req*h-100*a)/(100-req))} more classes`;
    el.innerHTML=statBox([['Current Attendance',cur.toFixed(2)+'%'],['Status',info]]);}
  }else if(id==='cgpa'){
    el.innerHTML=statBox([['Percentage',(n('c')*(n('m')||9.5)).toFixed(2)+'%'],['CGPA',n('c')]]);
  }else if(id==='percent'){
    let a=n('a'),b=n('b');
    el.innerHTML=statBox([['Percentage',(b?(a/b)*100:0).toFixed(2)+'%'],['Ratio',`${a} / ${b}`]]);
  }else if(id==='age'){
    let d1=new Date($('dob').value),d2=new Date($('on').value);
    if(isNaN(d1)||isNaN(d2)||d2<d1){el.innerHTML='<div class="result">Select valid dates.</div>';return}
    let y=d2.getFullYear()-d1.getFullYear(),m=d2.getMonth()-d1.getMonth(),d=d2.getDate()-d1.getDate();
    if(d<0){m--;d+=new Date(d2.getFullYear(),d2.getMonth(),0).getDate()}if(m<0){y--;m+=12}
    el.innerHTML=statBox([['Exact Age',`${y} Yrs, ${m} Mos, ${d} Days`],['Total Days',Math.floor((d2-d1)/864e5).toLocaleString('en-IN')]]);
  }else if(id==='unit'){
    let v=n('v'),u=$('u').value,mp={'kg to g':v*1000,'g to kg':v/1000,'km to m':v*1000,'m to cm':v*100,'cm to mm':v*10,'C to F':v*9/5+32,'F to C':(v-32)*5/9,'tonnes to kg':v*1000};
    el.innerHTML=statBox([['Converted Value',Number(mp[u]||0).toLocaleString('en-IN',{maximumFractionDigits:4})]]);
  }else if(id==='wordsnum'){
    const amount=n('num');
    el.innerHTML=statBox([['Amount in Words',numberToIndianWords(amount)],['Formatted INR',fmt(amount)]]);
  }
}

async function imgLive(id){
  let f=$('file')?.files[0];if(!f)return;
  const maxFileBytes=20*1024*1024,maxPixels=20_000_000,maxSide=8000;
  if(f.size>maxFileBytes){$('outMeta').textContent='Image too large (max 20 MB).';$('outEmpty').textContent='Choose an image under 20 MB.';$('outEmpty').classList.remove('hidden');$('outPreview').classList.add('hidden');$('dlImgBtn').classList.add('hidden');return}
  let u=await new Promise((resolve,reject)=>{let fr=new FileReader();fr.onload=()=>resolve(fr.result);fr.onerror=()=>reject(new Error('Could not read this image.'));fr.readAsDataURL(f)});
  $('origPreview').src=u;$('origPreview').classList.remove('hidden');$('origEmpty').classList.add('hidden');$('origMeta').textContent=`${(f.size/1024).toFixed(1)} KB`;
  let im=await new Promise((resolve,reject)=>{let i=new Image();i.onload=()=>resolve(i);i.onerror=()=>reject(new Error('This image format could not be decoded.'));i.src=u}),w=im.width,h=im.height;
  if(!w||!h||w>maxSide||h>maxSide||w*h>maxPixels){$('outMeta').textContent='Image dimensions too large.';$('outEmpty').textContent='Use an image up to 8000 × 8000 pixels and 20 megapixels.';$('outEmpty').classList.remove('hidden');$('outPreview').classList.add('hidden');$('dlImgBtn').classList.add('hidden');return}
  let c=document.createElement('canvas'),ctx=c.getContext('2d'),blob=null;

  if(id==='passport'){
    const pw=413,ph=531,gap=24,sh=$('sheet').value,txt=($('ptext')?.value||'').trim(),hasB=$('border').value==='Yes';
    const tile=document.createElement('canvas');tile.width=pw;tile.height=ph;
    const tctx=tile.getContext('2d');tctx.fillStyle='#fff';tctx.fillRect(0,0,pw,ph);
    if(txt){
      const stripH=74;
      drawCoverImage(tctx,im,0,0,pw,ph-stripH);
      tctx.fillStyle='#ffffff';tctx.fillRect(0,ph-stripH,pw,stripH);
      tctx.strokeStyle='#cbd5e1';tctx.lineWidth=2;tctx.beginPath();tctx.moveTo(0,ph-stripH);tctx.lineTo(pw,ph-stripH);tctx.stroke();
      tctx.fillStyle='#111827';tctx.font='bold 24px Arial, sans-serif';tctx.textAlign='center';tctx.textBaseline='middle';
      tctx.fillText(txt,pw/2,ph-stripH/2,pw-20);
    }else{drawCoverImage(tctx,im,0,0,pw,ph)}
    if(hasB){tctx.strokeStyle='#475569';tctx.lineWidth=3;tctx.strokeRect(1.5,1.5,pw-3,ph-3)}

    if(sh.startsWith('Single')){c.width=pw;c.height=ph;ctx.drawImage(tile,0,0)}
    else{
      const sw=sh.startsWith('4x6')?1800:2480,shH=sh.startsWith('4x6')?1200:3508,cnt=Math.max(1,Number($('copies').value)||8);
      c.width=sw;c.height=shH;ctx.fillStyle='#fff';ctx.fillRect(0,0,sw,shH);
      const cols=Math.max(1,Math.floor((sw-gap)/(pw+gap))),rows=Math.max(1,Math.floor((shH-gap)/(ph+gap)));
      for(let i=0;i<Math.min(cnt,cols*rows);i++){
        const col=i%cols,row=Math.floor(i/cols);
        ctx.drawImage(tile,gap+col*(pw+gap),gap+row*(ph+gap));
      }
    }
    w=c.width;h=c.height;
  }else if(id==='compress'){
    const targetBytes=Math.max(1024,n('kb')*1024),initialQuality=Math.max(.08,Math.min(.95,n('qrange')/100));
    let longest=Math.min(2400,Math.max(w,h)),reached=false;
    while(longest>=96){
      const scale=longest/Math.max(im.width,im.height);
      w=Math.max(1,Math.round(im.width*scale));h=Math.max(1,Math.round(im.height*scale));
      c.width=w;c.height=h;ctx=c.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,w,h);ctx.drawImage(im,0,0,w,h);
      for(let quality=initialQuality;quality>=.079;quality-=.08){
        blob=await new Promise(resolve=>c.toBlob(resolve,'image/jpeg',Math.max(.08,quality)));
        if(!blob)throw new Error('The browser could not create the compressed image.');
        if(blob.size<=targetBytes){reached=true;break}
      }
      if(reached)break;
      longest=Math.floor(longest*.78);
    }
    if(!blob)throw new Error('The browser could not create the compressed image.');
    window.__compressTargetReached=reached;
  }else{
    if(['resize','signature'].includes(id)){w=Math.max(1,n('w'));h=Math.max(1,n('h'))}
    c.width=w;c.height=h;ctx=c.getContext('2d');
    if(id!=='signature'||$('bg').value==='White'){ctx.fillStyle='#fff';ctx.fillRect(0,0,w,h)}
    ctx.drawImage(im,0,0,w,h);
  }

  let tp=id==='convert'?$('format').value:(id==='signature'&&$('bg').value==='Transparent'?'image/png':'image/jpeg'),q=id==='compress'?(n('qrange')/100):.95;
  if(id!=='compress'){
    blob=await new Promise(resolve=>c.toBlob(resolve,tp,q));
    if(!blob)throw new Error('The browser could not create the output image.');
  }
  latestBlob=blob;latestFilename=id+'-themaxtool.'+(tp==='image/png'?'png':'jpg');
  $('outPreview').src=URL.createObjectURL(blob);$('outPreview').classList.remove('hidden');
  const actualKB=(blob.size/1024).toFixed(1);
  if(id==='compress'&&!window.__compressTargetReached){
    $('outMeta').textContent='Target not reached · '+actualKB+' KB';
    $('outEmpty').textContent='The selected target could not be reached at the smallest supported dimensions and quality. Try a larger KB target.';
    $('outEmpty').classList.remove('hidden');
  }else{
    $('outMeta').textContent=w+'×'+h+'px · '+actualKB+' KB';
    $('outEmpty').classList.add('hidden');
  }
  $('dlImgBtn').classList.remove('hidden');
}
async function renderHomePdfPreview(kind,files,host,onChange){
  const token=String(Date.now())+Math.random();host.dataset.previewToken=token;host.replaceChildren();
  const title=document.createElement('div');title.textContent='LIVE PREVIEW';title.style.cssText='font-weight:800;color:#4f46e5;margin:4px 0 10px';host.appendChild(title);
  const cards=document.createElement('div');cards.style.cssText='display:grid;grid-template-columns:repeat(auto-fit,minmax(132px,1fr));gap:10px';host.appendChild(cards);let hasPreview=false;if(kind==='pdfsplit'&&$('pages'))$('pages').oninput=()=>{cards.querySelectorAll('input[data-page]').forEach(check=>{const n=Number(check.dataset.page);check.checked=($('pages').value||'').split(',').some(part=>{const m=/^\\s*(\\d+)\\s*(?:-\\s*(\\d+)\\s*)?$/.exec(part);return m&&n>=Number(m[1])&&n<=Number(m[2]||m[1])})})};
  const drawControls=(card,index)=>{const bar=document.createElement('div');bar.style.cssText='display:flex;gap:4px;flex-wrap:wrap;margin-top:6px';[['↑',()=>{if(index>0){[files[index-1],files[index]]=[files[index],files[index-1]];onChange(files)}}],['↓',()=>{if(index<files.length-1){[files[index+1],files[index]]=[files[index],files[index+1]];onChange(files)}}],...(kind==='image'?[['↻',()=>{files[index].__rotation=((files[index].__rotation||0)+90)%360;onChange(files)}]]:[]),['Remove',()=>{files.splice(index,1);onChange(files)}]].forEach(([label,fn])=>{const b=document.createElement('button');b.type='button';b.textContent=label;b.style.cssText='padding:5px 8px;border:1px solid #cbd5e1;border-radius:7px;background:white';b.onclick=fn;bar.appendChild(b)});card.appendChild(bar)};
  for(let i=0;i<files.length;i++){
    if(host.dataset.previewToken!==token)return;
    const file=files[i],card=document.createElement('div');card.style.cssText='border:1px solid #dbe2ef;border-radius:10px;padding:8px;min-width:0';const status=document.createElement('div');status.textContent='Loading preview…';status.style.cssText='font-size:12px;color:#64748b';card.appendChild(status);cards.appendChild(card);
    const name=document.createElement('div');name.textContent=file.name;name.style.cssText='font-size:12px;overflow-wrap:anywhere;margin-top:5px';card.appendChild(name);
    try{
      if(kind==='image'){
        const url=URL.createObjectURL(file),im=document.createElement('img');im.src=url;im.alt=file.name;im.style.cssText='width:100%;height:125px;object-fit:contain;background:#f8fafc;transform:rotate('+(file.__rotation||0)+'deg)';im.onload=()=>URL.revokeObjectURL(url);card.insertBefore(im,name);status.textContent='Image '+(i+1);hasPreview=true;
      }else{
        await ensurePdfLibs();const doc=await loadPdfForEditing(file),bytes=await doc.save(),pdf=await pdfjsLib.getDocument({data:bytes}).promise;
        const pageCount=pdf.numPages,thumbPages=kind==='pdfmerge'?[1]:Array.from({length:pageCount},(_,j)=>j+1);
        status.textContent=pageCount+' page(s)';
        for(const pageNo of thumbPages){if(host.dataset.previewToken!==token)return;const page=await pdf.getPage(pageNo),vp=page.getViewport({scale:.32}),c=document.createElement('canvas');c.width=Math.ceil(vp.width);c.height=Math.ceil(vp.height);await page.render({canvasContext:c.getContext('2d'),viewport:vp}).promise;c.style.cssText='width:100%;height:120px;object-fit:contain;background:#f8fafc;margin-top:4px';if(kind==='pdfrotate')c.style.transform='rotate('+Number($('deg')?.value||90)+'deg)';card.insertBefore(c,name);if(kind==='pdftojpg'){const dl=document.createElement('button');dl.type='button';dl.textContent='Download Page '+pageNo+' JPG';dl.style.cssText='padding:5px 8px;margin-top:5px;border:1px solid #cbd5e1;border-radius:7px;background:white';dl.onclick=async()=>{const factor=2,view=page.getViewport({scale:factor}),out=document.createElement('canvas');out.width=Math.ceil(view.width);out.height=Math.ceil(view.height);await page.render({canvasContext:out.getContext('2d'),viewport:view}).promise;out.toBlob(blob=>blob&&dlBlob(blob,'page-'+pageNo+'.jpg'),'image/jpeg',.92)};card.appendChild(dl);} }
        if(kind==='pdfsplit'){const pick=document.createElement('label');pick.style.cssText='display:block;font-size:12px;margin-top:5px';const check=document.createElement('input');check.type='checkbox';check.dataset.page=pageNo;check.checked=($('pages').value||'1').split(',').some(part=>{const m=/^\s*(\d+)\s*(?:-\s*(\d+)\s*)?$/.exec(part);return m&&pageNo>=Number(m[1])&&pageNo<=Number(m[2]||m[1])});check.onchange=()=>{const selected=new Set();for(const part of ($('pages').value||'').split(',')){const m=/^\s*(\d+)\s*(?:-\s*(\d+)\s*)?$/.exec(part);if(m)for(let n=Number(m[1]);n<=Number(m[2]||m[1]);n++)selected.add(n)}if(check.checked)selected.add(pageNo);else selected.delete(pageNo);$('pages').value=[...selected].sort((a,b)=>a-b).join(',')};pick.append(check,document.createTextNode(' Select page '+pageNo));card.appendChild(pick)}
        hasPreview=true;
      }
    }catch(err){status.textContent='Preview unavailable: '+(err.message||'Could not render file');}
    drawControls(card,i);
  }
  if(!hasPreview)title.remove();
}
async function imageFileForPdf(file){
  const angle=((file.__rotation||0)%360+360)%360;if(!angle)return file;
  const url=URL.createObjectURL(file);
  try{return await new Promise((resolve,reject)=>{const image=new Image();image.onload=()=>{const swap=angle===90||angle===270,c=document.createElement('canvas');c.width=swap?image.naturalHeight:image.naturalWidth;c.height=swap?image.naturalWidth:image.naturalHeight;const ctx=c.getContext('2d');ctx.translate(c.width/2,c.height/2);ctx.rotate(angle*Math.PI/180);ctx.drawImage(image,-image.naturalWidth/2,-image.naturalHeight/2);c.toBlob(blob=>blob?resolve(blob):reject(new Error('Could not rotate image')),(file.type==='image/png'?'image/png':'image/jpeg'),.94)};image.onerror=()=>reject(new Error('Could not read image'));image.src=url})}finally{URL.revokeObjectURL(url)}
}
async function runPdf(id){
 const out=$('out');if(!selectedFiles.length){out.textContent='Please choose file(s) first.';return}out.textContent='⏳ Processing in your browser...';
 try{await ensurePdfLibs();const PDFDocument=PDFLib.PDFDocument,degrees=PDFLib.degrees;
 if(id==='pdfmerge'){const merged=await PDFDocument.create();let added=0;for(const f of selectedFiles){const src=await loadPdfForEditing(f),pages=await merged.copyPages(src,src.getPageIndices());pages.forEach(p=>merged.addPage(p));added++;}if(!added)throw new Error('No PDF files could be merged.');dl(new Blob([await merged.save()],{type:'application/pdf'}),'merged-themaxtool.pdf');out.textContent='✓ '+added+' PDF file(s) merged. Encrypted files were added as page images when approved.';
 }else if(id==='pdfsplit'){const src=await loadPdfForEditing(selectedFiles[0]),outDoc=await PDFDocument.create(),total=src.getPageCount(),idx=[],seen=new Set(),raw=($('pages').value||'').trim();if(!raw)throw new Error('Enter page numbers, for example 1,3-5.');for(const part of raw.split(',').map(x=>x.trim())){const m=part.match(/^(\d+)(?:\s*-\s*(\d+))?$/);if(!m)throw new Error('Invalid page range: '+part);const a=Number(m[1]),z=m[2]?Number(m[2]):a;if(a<1||z<a||z>total)throw new Error('Page range is outside this PDF (1–'+total+').');for(let p=a;p<=z;p++){if(seen.has(p))throw new Error('Duplicate page number: '+p);seen.add(p);idx.push(p-1);}}const pages=await outDoc.copyPages(src,idx);pages.forEach(p=>outDoc.addPage(p));dl(new Blob([await outDoc.save()],{type:'application/pdf'}),'split-themaxtool.pdf');out.textContent='✓ '+idx.length+' page(s) extracted.';
 }else if(id==='pdfrotate'){const doc=await loadPdfForEditing(selectedFiles[0]),deg=Number($('deg').value)||90;doc.getPages().forEach(p=>p.setRotation(degrees((p.getRotation().angle+deg)%360)));dl(new Blob([await doc.save()],{type:'application/pdf'}),'rotated-themaxtool.pdf');out.textContent='✓ All pages rotated by '+deg+'°!';
 }else if(id==='pdftojpg'){out.textContent='Use the Download Page JPG button under each page in the live preview.';
 }else if(id==='imgtopdf'){const doc=await PDFDocument.create();for(const f of selectedFiles){const source=await imageFileForPdf(f),bytes=await source.arrayBuffer(),img=f.type==='image/png'?await doc.embedPng(bytes):await doc.embedJpg(bytes),p=doc.addPage([img.width,img.height]);p.drawImage(img,{x:0,y:0,width:img.width,height:img.height});}dl(new Blob([await doc.save()],{type:'application/pdf'}),'images-themaxtool.pdf');out.textContent='✓ Created PDF from '+selectedFiles.length+' image(s)!';}
 }catch(e){out.textContent=e?.message||'The file could not be processed.';}
}
function textLive(id){
  const out=$('out'),qr=$('qrBox');qr.innerHTML='';
  if(id==='whatsapp'){
    const ph=($('ph').value||'').replace(/\D/g,''),msg=encodeURIComponent($('msg').value||'');
    const link=`https://wa.me/${ph}${msg?'?text='+msg:''}`;
    out.textContent=link;
    if(ph.length<8||ph.length>15){qr.textContent='Enter a valid phone number with country code.'}
    else renderLocalQr(link,qr,160);
  }else if(id==='qr'){
    const q=$('q').value||'https://themaxtool.com';
    out.textContent=q;
    renderLocalQr(q,qr,190);
  }else if(id==='json'){
    try{out.textContent=JSON.stringify(JSON.parse($('t').value||'{}'),null,2)}catch(e){out.textContent='Invalid JSON: '+e.message}
  }else if(id==='base64'){
    try{const v=$('t').value||'';out.textContent=$('m').value==='Encode'?btoa(unescape(encodeURIComponent(v))):decodeURIComponent(escape(atob(v)))}catch(e){out.textContent='Invalid Base64 input'}
  }else if(id==='url'){
    try{const v=$('t').value||'';out.textContent=$('m').value==='Encode'?encodeURIComponent(v):decodeURIComponent(v)}catch(e){out.textContent='Invalid URL input'}
  }else if(id==='color'){
    const c=$('c').value;out.textContent=`HEX: ${c.toUpperCase()}`;
    qr.innerHTML=`<div style="height:54px;border-radius:10px;background:${c};border:1px solid var(--line)"></div>`;
  }else if(id==='password'){
    const len=Math.min(64,Math.max(8,Math.floor(n('len')||16)));
    const chars='ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789'+($('sym').value==='Yes'?'!@#$%^&*_-+=':'');
    try{out.textContent=secureRandomString(len,chars)}
    catch(err){out.textContent=err.message}
  }else if(id==='words'){
    const t=($('t').value||'').trim(),w=t?t.split(/\s+/).length:0;
    out.textContent=`Words: ${w}\nCharacters: ${t.length}\nCharacters (no spaces): ${t.replace(/\s/g,'').length}\nReading Time: ~${Math.max(1,Math.ceil(w/200))} min`;
  }
}

async function loadPdfForEditing(file){
  if(file.size>100*1024*1024)throw new Error(currentLang==='hi'?'यह PDF बहुत बड़ी है (100 MB से अधिक)। छोटी फ़ाइल इस्तेमाल करें।':'This PDF is very large (over 100 MB). Please use a smaller file.');
  const bytes=await file.arrayBuffer();
  try{return await PDFLib.PDFDocument.load(bytes.slice(0));}catch(err){
    if(!/encrypt|password/i.test(String(err?.message||'')))throw new Error(currentLang==='hi'?'PDF खुल नहीं सकी। फ़ाइल खराब या असमर्थित हो सकती है।':'This PDF could not be opened. It may be damaged or unsupported.');
    const ok=confirm(currentLang==='hi'?'यह PDF पासवर्ड से सुरक्षित है। इमेज में बदलने पर टेक्स्ट selectable नहीं रहेगा और फ़ाइल बड़ी हो सकती है। केवल वही फ़ाइल कॉपी करें जिसकी अनुमति है। आगे बढ़ें?':'This PDF is password-protected. Converting pages to images means text will no longer be selectable and the file may become larger. Only copy files you are authorised to use. Continue?');
    if(!ok)throw new Error(currentLang==='hi'?'पासवर्ड-सुरक्षित PDF छोड़ दी गई।':'Password-protected PDF was skipped.');
    let pdf=null,password='';
    for(let attempt=0;attempt<3&&!pdf;attempt++){try{pdf=await pdfjsLib.getDocument({data:bytes.slice(0),...(password?{password}:{})}).promise;}catch(e){if(e?.name!=='PasswordException'&&!/password/i.test(String(e?.message||'')))throw new Error(currentLang==='hi'?'PDF पढ़ी नहीं जा सकी।':'The PDF could not be read.');password=prompt(currentLang==='hi'?'PDF पासवर्ड दर्ज करें:':'Enter the PDF password:');if(password===null)throw new Error(currentLang==='hi'?'पासवर्ड दर्ज नहीं किया गया।':'Password was not entered.');}}
    if(!pdf)throw new Error(currentLang==='hi'?'पासवर्ड गलत है या PDF नहीं खुली।':'The password was incorrect or the PDF could not be opened.');
    const imageDoc=await PDFLib.PDFDocument.create();
    for(let pageNo=1;pageNo<=pdf.numPages;pageNo++){const page=await pdf.getPage(pageNo),vp=page.getViewport({scale:1}),scale=Math.min(1.5,2400/Math.max(vp.width,vp.height)),view=page.getViewport({scale}),canvas=document.createElement('canvas');canvas.width=Math.ceil(view.width);canvas.height=Math.ceil(view.height);await page.render({canvasContext:canvas.getContext('2d'),viewport:view}).promise;const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/jpeg',.84));if(!blob)throw new Error('A PDF page could not be rendered.');const img=await imageDoc.embedJpg(await blob.arrayBuffer()),p=imageDoc.addPage([img.width,img.height]);p.drawImage(img,{x:0,y:0,width:img.width,height:img.height});canvas.width=canvas.height=1;}
    return imageDoc;
  }
}
async function inspectPdfFiles(files,list){list.replaceChildren();for(let i=0;i<files.length;i++){const file=files[i],row=document.createElement('div');row.style.cssText='display:flex;gap:8px;align-items:center;justify-content:space-between;flex-wrap:wrap;padding:5px 0;border-bottom:1px solid var(--line)';const label=document.createElement('span');label.textContent=(i+1)+'. '+file.name+' ('+(file.size/1024).toFixed(1)+' KB) — '+(currentLang==='hi'?'जाँच जारी…':'Checking…');const remove=document.createElement('button');remove.type='button';remove.textContent=currentLang==='hi'?'हटाएँ':'Remove';remove.onclick=()=>{selectedFiles.splice(i,1);$('file').value='';inspectPdfFiles(selectedFiles,list)};row.append(label,remove);list.appendChild(row);if(file.size>100*1024*1024){label.textContent=(i+1)+'. '+file.name+' — '+(currentLang==='hi'?'बहुत बड़ी फ़ाइल':'File too large');continue;}try{await PDFLib.PDFDocument.load(await file.arrayBuffer());label.textContent=(i+1)+'. '+file.name+' — '+(currentLang==='hi'?'ठीक':'Ready');}catch(err){label.textContent=(i+1)+'. '+file.name+' — '+(/encrypt|password/i.test(String(err?.message||''))?(currentLang==='hi'?'पासवर्ड-सुरक्षित':'Encrypted — remove or process as images'):(currentLang==='hi'?'खराब/असमर्थित PDF':'Invalid or unsupported PDF'));}}}
function dl(blob,name){
  const u=URL.createObjectURL(blob),a=document.createElement('a');
  a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),3000);
}

$('year').textContent=new Date().getFullYear();
$('theme').onclick=()=>{
  const d=document.documentElement.dataset.theme==='dark'?'':'dark';
  document.documentElement.dataset.theme=d;localStorage.setItem('tmt-theme',d);
};
if(localStorage.getItem('tmt-theme')==='dark')document.documentElement.dataset.theme='dark';

function applyLanguage(){
  const hi=currentLang==='hi';
  $('lang').value=currentLang;
  $('eyebrow').textContent=hi?'🇮🇳 भारत के लिए उपयोगी टूल्स। दुनिया भर में आसान इस्तेमाल।':'🇮🇳 Made for India. Ready for the world.';
  $('headline').innerHTML=hi?'रोज़मर्रा के टूल्स।<br><span class="grad">अब सबके लिए बेहद आसान।</span>':'Everyday tools.<br><span class="grad">Made simple for everyone.</span>';
  $('subhead').textContent=hi?'भारतीय परीक्षा फॉर्म के लिए फोटो और सिग्नेचर तैयार करें, सरकारी पोर्टल की फाइल सीमाओं के अनुसार इमेज बदलें और GST या लोन EMI का अनुमान लगाएं।':'Prepare photos and signatures for Indian exam forms, adjust images for government portal limits, and estimate GST or loan EMIs before you apply.';
  $('search').placeholder=hi?`${tools.length} टूल्स खोजें — PDF, फोटो, GST, इमेज, अटेंडेंस...`:`Search ${tools.length} tools — PDF, Photo, GST, Image, Attendance...`;
  $('searchbtn').textContent=hi?'खोजें':'Search';
  $('popular').textContent=hi?'सभी टूल्स देखें':'Explore all tools';
  const selectedTool=tools.find(t=>t[4]===current);
  $('fullPageBtn').textContent=selectedTool&&selectedTool[5]&&selectedTool[5].includes('-guide.html')?(hi?'गाइड पढ़ें ↗':'Read Guide ↗'):(hi?'पूरा पेज खोलें ↗':'Open Full Page ↗');
  $('empty').textContent=hi?'कोई मिलते-जुलते टूल नहीं मिले।':'No matching tools found.';
  const sectionHint=document.querySelector('#tools .head .muted');if(sectionHint)sectionHint.textContent=hi?'किसी कार्ड पर टैप करके टूल खोलें या ☆ दबाकर पसंदीदा में जोड़ें।':'Click any card to launch its live preview workspace, or tap ☆ to save favorites.';
  const trust=document.querySelector('.trust');if(trust)trust.innerHTML=hi?'<span><b>✓</b> PDF एडिटिंग टूल्स</span><span><b>✓</b> पासपोर्ट प्रिंट शीट</span><span><b>✓</b> मुफ्त टूल्स</span><span><b>✓</b> ब्राउज़र में फाइल प्रोसेसिंग</span>':'<span><b>✓</b> PDF editing tools</span><span><b>✓</b> Passport print sheets</span><span><b>✓</b> Free tools</span><span><b>✓</b> Browser-based file processing</span>';
  $('tooltitle').textContent=current&&tools.find(t=>t[4]===current)?toolName(tools.find(t=>t[4]===current)):'Tool';
  if(current){const t=tools.find(x=>x[4]===current);if(t)$('tooldesc').textContent=toolDesc(t)}
  $('shareToolBtn').textContent=hi?'लिंक शेयर करें':'🔗 Share Link';
  $('close').setAttribute('aria-label',hi?'टूल बंद करें':'Close tool');
  const live=document.querySelector('.live-pill');if(live)live.innerHTML='<span class="live-dot"></span>'+(hi?'लाइव प्रीव्यू':'LIVE PREVIEW');
  const note=document.querySelector('.tool-note');if(note)note.innerHTML=hi?'<span>🔒 <b>गोपनीयता:</b> फाइल और गणना आपके ब्राउज़र में प्रोसेस होती है।</span><span>⚖️ <b>उचित उपयोग:</b> केवल अधिकृत निजी और व्यावसायिक काम के लिए।</span>':'<span>🔒 <b>Privacy:</b> Files & calculations run locally in your browser.</span><span>⚖️ <b>Fair Use:</b> For authorized personal & business use only.</span>';
  document.querySelectorAll('#toolbody label[data-label]').forEach(el=>{const node=[...el.childNodes].find(n=>n.nodeType===3);if(node)node.nodeValue=labelText(el.dataset.label)});
  document.querySelectorAll('#toolbody option[data-label]').forEach(el=>el.textContent=optionText(el.dataset.label));
  document.querySelectorAll('#liveStats .stat-lbl[data-label]').forEach(el=>el.textContent=hi?(hiStat[el.dataset.label]||el.dataset.label):el.dataset.label);
  render();
}
$('lang').onchange=e=>{currentLang=e.target.value;localStorage.setItem('tmt-lang',currentLang);applyLanguage()};

applyLanguage();
const startTool=new URLSearchParams(location.search).get('tool');
if(startTool)openTool(startTool);
