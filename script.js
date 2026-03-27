/* ============================================================
   CYBERSHIELD — SCRIPT.JS
   All features: Auth, Scanner, Links, Profile, Score,
   Instagram AI Analyzer, Evidence Vault, Map, Chatbot, Complaint
============================================================ */

/* ── LANGUAGE ── */
let lang = 'en';
const langBtn = document.getElementById('langBtn');
if (langBtn) {
  langBtn.addEventListener('click', () => {
    lang = lang === 'en' ? 'ta' : 'en';
    langBtn.textContent = lang === 'en' ? 'EN' : 'தமிழ்';
    applyLang();
  });
}
function applyLang() {
  document.querySelectorAll('[data-en]').forEach(el => {
    el.textContent = lang === 'ta' ? (el.getAttribute('data-ta') || el.getAttribute('data-en')) : el.getAttribute('data-en');
  });
}

/* ── THEME ── */
const themeBtn = document.getElementById('themeBtn');
if (themeBtn) {
  themeBtn.addEventListener('click', () => {
    const light = document.documentElement.getAttribute('data-theme') === 'light';
    document.documentElement.setAttribute('data-theme', light ? '' : 'light');
    themeBtn.textContent = light ? '☀️' : '🌙';
  });
}

/* ── MOBILE NAV ── */
const menuBtn = document.getElementById('menuBtn');
const mobileNav = document.getElementById('mobileNav');
if (menuBtn) menuBtn.addEventListener('click', () => mobileNav.classList.toggle('open'));
function closeMobile() { if (mobileNav) mobileNav.classList.remove('open'); }

/* ── SCROLL HELPER ── */
function scrollTo(id) {
  const el = document.querySelector(id);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}

/* ── TOAST ── */
function showToast(msg) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg; t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2600);
}

/* ── ALERT STACK ── */
function showAlert(title, msg, type = 'info', dur = 4000) {
  const stack = document.getElementById('alertStack');
  if (!stack) return;
  const el = document.createElement('div');
  el.className = 'alert-item ' + type;
  el.innerHTML = `<div class="alert-title">${title}</div><div class="alert-msg">${msg}</div>`;
  stack.appendChild(el);
  setTimeout(() => { el.style.opacity = '0'; el.style.transform = 'translateX(20px)'; el.style.transition = 'all .3s'; setTimeout(() => el.remove(), 300); }, dur);
}

/* ── CLEAR FIELD ── */
function clearField(inputId, resultId) {
  const inp = document.getElementById(inputId);
  if (inp) inp.value = '';
  const res = document.getElementById(resultId);
  if (res) { res.style.display = 'none'; res.innerHTML = ''; }
}

/* ── TICKER ── */
const tips = [
  '🔴 Never share OTP with anyone — banks NEVER ask for it',
  '🛡️ Set your Instagram & Facebook profile to Private',
  '⚠️ Receiving threats or harassment? Call 1930 immediately',
  '🔍 Always verify links before clicking — check for HTTPS',
  '📱 Enable 2FA on all your important accounts',
  '🚨 Blackmail victim? Do NOT pay — report to cybercrime.gov.in',
  '💡 Tip: Screenshot & save evidence before blocking a harasser',
  '🔐 Use a unique password for every account — no reuse',
  '⚡ Suspect a fake profile? Use CyberShield\'s Profile Analyzer',
  '📞 Women Safety Helpline: 181 | Police: 100 | Cyber Crime: 1930',
];
(function initTicker() {
  const track = document.getElementById('tickerTrack');
  if (!track) return;
  const doubled = [...tips, ...tips];
  track.innerHTML = doubled.map(t => `<span style="margin-right:64px">${t}</span>`).join('');
})();

/* ── PARTICLES ── */
(function initParticles() {
  const canvas = document.getElementById('particles');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H, particles = [];
  function resize() { W = canvas.width = canvas.offsetWidth; H = canvas.height = canvas.offsetHeight; }
  resize(); window.addEventListener('resize', resize);
  class P {
    constructor() { this.reset(); }
    reset() {
      this.x = Math.random() * W; this.y = Math.random() * H;
      this.r = Math.random() * 1.8 + 0.4;
      this.vx = (Math.random() - .5) * .4; this.vy = (Math.random() - .5) * .4;
      this.a = Math.random() * .5 + .1;
      const c = ['rgba(0,203,169,','rgba(26,107,255,','rgba(100,180,255,'];
      this.c = c[Math.floor(Math.random() * c.length)];
    }
    update() { this.x += this.vx; this.y += this.vy; if (this.x < 0 || this.x > W || this.y < 0 || this.y > H) this.reset(); }
    draw() { ctx.beginPath(); ctx.arc(this.x, this.y, this.r, 0, Math.PI*2); ctx.fillStyle = this.c + this.a + ')'; ctx.fill(); }
  }
  for (let i = 0; i < 80; i++) particles.push(new P());
  function draw() {
    ctx.clearRect(0, 0, W, H);
    for (let i = 0; i < particles.length; i++) {
      for (let j = i+1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x, dy = particles[i].y - particles[j].y;
        const d = Math.sqrt(dx*dx+dy*dy);
        if (d < 80) { ctx.beginPath(); ctx.moveTo(particles[i].x,particles[i].y); ctx.lineTo(particles[j].x,particles[j].y); ctx.strokeStyle = 'rgba(0,203,169,'+(0.1*(1-d/80))+')'; ctx.lineWidth=.5; ctx.stroke(); }
      }
    }
    particles.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(draw);
  }
  draw();
})();

/* ── KEYWORD ENGINE ── */
const scamKw   = ['lottery','win money','won','prize','claim','urgent','congratulations','free gift','bank account','transfer','otp','verify account','kyc','limited time','click here','bit.ly','tinyurl'];
const harassKw = ['threat','kill you','harm','share your photo','send photo','nude','blackmail','expose you','leak','revenge','i know where you live','follow you','private video','intimate','personal photo'];
const phishKw  = ['http://','login','verify','account suspended','unusual activity','password reset','click the link below','dear customer','confirm your','update your information','access blocked'];
const scamTa   = ['பரிசு','வென்றீர்கள்','உடனடி','லட்டரி','ஓடிபி','கணக்கு'];
const harassTa = ['அச்சுறுத்தல்','படம்','வெளியிடுவேன்','தெரியும்','மிரட்டுகிறேன்'];

function classify(text) {
  const t = text.toLowerCase();
  let sS=0,hS=0,pS=0; const fS=[],fH=[],fP=[];
  scamKw.forEach(k=>{if(t.includes(k)){sS++;fS.push(k)}}); harassKw.forEach(k=>{if(t.includes(k)){hS++;fH.push(k)}}); phishKw.forEach(k=>{if(t.includes(k)){pS++;fP.push(k)}});
  scamTa.forEach(k=>{if(t.includes(k))sS++}); harassTa.forEach(k=>{if(t.includes(k))hS++});
  const max = Math.max(sS,hS,pS);
  if (max===0) return {level:'safe',type:'No Threat Detected',explanation:'No suspicious patterns found in this message.',action:'You can continue, but always stay cautious online.',keywords:[]};
  let type,keywords;
  if (hS>=max){type='Harassment / Threat';keywords=fH}
  else if (sS>=max){type='Scam / Fraud';keywords=fS}
  else{type='Phishing Attempt';keywords=fP}
  const level = max>=3?'danger':max>=1?'warn':'safe';
  const exp = {
    'Harassment / Threat':'This message contains threatening or harassing language. This may be cyberbullying or criminal harassment.',
    'Scam / Fraud':'This message uses common scam tactics — offers of prizes, money, or urgent requests for your personal details.',
    'Phishing Attempt':'This message appears to be a phishing attempt designed to steal your credentials or personal data.'
  };
  const act = {
    'Harassment / Threat':'Do not respond. Block the sender, screenshot everything, and report to cybercrime.gov.in or call 1930.',
    'Scam / Fraud':'Do NOT click any links or share OTPs. Block the sender and report to 1930.',
    'Phishing Attempt':'Do NOT click any links or enter credentials. Report the URL to cybercrime.gov.in immediately.'
  };
  return {level,type,explanation:exp[type],action:act[type],keywords};
}

function buildResult(r) {
  const icons={safe:'✅',warn:'⚠️',danger:'🚨'};
  const labels={safe:'SAFE',warn:'SUSPICIOUS',danger:'DANGEROUS'};
  const kw = r.keywords.length ? `<div style="margin-top:8px;font-size:.8rem;color:var(--fg2)">Keywords: <strong>${r.keywords.slice(0,5).join(', ')}</strong></div>` : '';
  return `<span class="result-badge">${icons[r.level]} ${labels[r.level]}</span>
    <div class="result-type">${r.type}</div>
    <div class="result-explanation">${r.explanation}${kw}</div>
    <div class="result-action">💡 ${r.action}</div>`;
}

function showResult(el, r) {
  el.className = 'result-box ' + r.level;
  el.innerHTML = buildResult(r);
  el.style.display = 'block';
  el.scrollIntoView({behavior:'smooth',block:'nearest'});
}

/* ── QUICK HERO SCAN ── */
function quickScan() {
  const text = document.getElementById('heroInput').value.trim();
  if (!text) { showToast('Please enter a message or link to scan.'); return; }
  const r = classify(text);
  const el = document.getElementById('heroResult');
  showResult(el, r);
}

/* ── MESSAGE SCANNER ── */
function scanMessage() {
  const text = document.getElementById('scanInput').value.trim();
  if (!text) { showToast('Please enter a message to scan.'); return; }
  const r = classify(text);
  const el = document.getElementById('scanResult');
  showResult(el, r);
  if (r.level==='danger') showAlert('🚨 Threat Detected', 'This message looks dangerous.', 'danger');
  else if (r.level==='warn') showAlert('⚠️ Be Careful', 'Suspicious content found.', 'warn');
  else showAlert('✅ Looks Safe', 'No major threats detected.', 'safe');
}

/* ── LINK CHECKER ── */
function checkLink() {
  const url = document.getElementById('linkInput').value.trim();
  if (!url) { showToast('Please enter a URL to check.'); return; }
  let level='safe', reason='';
  const u = url.toLowerCase();
  const dangerous   = ['bit.ly','tinyurl','shorturl','ow.ly','goo.gl','is.gd','adf.ly'];
  const patterns    = ['login','verify','secure-','update-account','reset-password','confirm-','free-prize','claim-now','otp-verify','account-blocked'];
  const trusted     = ['google.com','facebook.com','instagram.com','amazon.in','amazon.com','flipkart.com','gov.in','nic.in','paytm.com','hdfc','sbi','icici'];
  const isLegit     = trusted.some(d=>u.includes(d));
  const isShort     = dangerous.some(d=>u.includes(d));
  const isDanger    = patterns.some(p=>u.includes(p));
  const isHttp      = u.startsWith('http://')&&!u.startsWith('https://');
  const isLongRand  = /[a-z0-9]{22,}/i.test(url.replace(/https?:\/\//,''));
  if (isLegit&&!isDanger&&!isShort) { level='safe'; reason='This appears to be a trusted, well-known website with a valid HTTPS connection.'; }
  else if (isDanger) { level='danger'; reason='This URL contains patterns commonly used in phishing attacks — fake login pages or account-verification traps.'; }
  else if (isShort)  { level='warn';   reason='This is a shortened/masked URL. The actual destination is hidden. Never click shortened links from unknown senders.'; }
  else if (isHttp)   { level='warn';   reason='This link uses HTTP (not HTTPS). Data is unencrypted — avoid entering personal details.'; }
  else if (isLongRand){level='warn';   reason='The URL contains a long random string, which may indicate a phishing or tracking link.'; }
  else               { level='warn';   reason='This link could not be fully verified. Exercise caution before clicking.'; }
  const acts = { safe:'This link appears safe to open, but always verify the page content.', warn:'Do NOT enter passwords or personal information. Only proceed if you trust the sender.', danger:'Do NOT click this link. Report it to cybercrime.gov.in immediately.' };
  const r = { level, type:`URL: ${url.length>55?url.slice(0,55)+'…':url}`, explanation: reason, action: acts[level], keywords:[] };
  const el = document.getElementById('linkResult');
  showResult(el, r);
  if (level==='danger') showAlert('🚨 Dangerous Link!', 'Do NOT open this URL.', 'danger');
  else if (level==='warn') showAlert('⚠️ Suspicious URL', 'Proceed with extreme caution.', 'warn');
  else showAlert('✅ Link Appears Safe', 'The URL looks legitimate.', 'safe');
}

/* ── FAKE PROFILE ── */
function detectFakeProfile() {
  const username  = document.getElementById('profileUsername').value.trim();
  const followers = parseInt(document.getElementById('profileFollowers').value)||0;
  const posts     = parseInt(document.getElementById('profilePosts').value)||0;
  const noPic     = document.getElementById('chkNoPic').checked;
  const newAcc    = document.getElementById('chkNewAcc').checked;
  const suspBio   = document.getElementById('chkSuspBio').checked;
  const privMsg   = document.getElementById('chkPrivMsg').checked;
  const noHist    = document.getElementById('chkNoHistory').checked;
  let score=0; const ind=[];
  if (noPic)    {score+=25;ind.push('No profile picture')}
  if (newAcc)   {score+=20;ind.push('Account created recently')}
  if (suspBio)  {score+=15;ind.push('Suspicious or empty bio')}
  if (privMsg)  {score+=15;ind.push('Sent unsolicited private message')}
  if (noHist)   {score+=15;ind.push('No real post history')}
  if (followers<10){score+=10;ind.push(`Very few followers (${followers})`)}
  if (posts<5)  {score+=10;ind.push(`Very few posts (${posts})`)}
  if (username) {
    if (/\d{4,}/.test(username)){score+=5;ind.push('Username contains long number sequence')}
    if (username.length>20){score+=5;ind.push('Unusually long username')}
    if (['hot','love','sexy','real','official','girl','friend','beautiful'].some(n=>username.toLowerCase().includes(n))){score+=5;ind.push('Username contains suspicious terms')}
  }
  score = Math.min(score,100);
  const level = score>=60?'danger':score>=30?'warn':'safe';
  const verdict = score>=60?'Highly Suspicious / Likely Fake':score>=30?'Moderately Suspicious':'Likely Genuine';
  const ico = score>=60?'🚨':score>=30?'⚠️':'✅';
  const indHtml = ind.length ? '<ul style="margin:8px 0 0 16px;display:flex;flex-direction:column;gap:4px">' + ind.map(i=>`<li style="font-size:.82rem;color:var(--fg2)">${i}</li>`).join('')+'</ul>' : '<p style="font-size:.82rem;color:var(--fg2);margin-top:6px">No significant red flags detected.</p>';
  const action = score>=60?'Do NOT accept this request. Block and report immediately.':score>=30?'Be cautious — do not share personal info.':'This profile appears genuine based on the info provided.';
  const el = document.getElementById('profileResult');
  el.className = 'result-box ' + level;
  el.innerHTML = `<span class="result-badge">${ico} ${verdict}</span>
    <div class="prob-bar-wrap" style="margin:12px 0">
      <div class="prob-label">Fake Probability: <strong>${score}%</strong></div>
      <div class="prob-bar"><div class="prob-fill ${level}" style="width:${score}%"></div></div>
    </div>
    <div class="result-type">Detected Indicators:</div>
    ${indHtml}
    <div class="result-action" style="margin-top:12px">💡 ${action}</div>`;
  el.style.display = 'block';
}
function resetProfile() {
  ['profileUsername','profileFollowers','profilePosts'].forEach(id=>{const e=document.getElementById(id);if(e)e.value=''});
  ['chkNoPic','chkNewAcc','chkSuspBio','chkPrivMsg','chkNoHistory'].forEach(id=>{const e=document.getElementById(id);if(e)e.checked=false});
  const el=document.getElementById('profileResult');if(el){el.style.display='none';el.innerHTML=''}
}

/* ── SAFETY SCORE ── */
function calcScore() {
  const qs=document.querySelectorAll('.quiz-q');
  let total=0,max=0; const sugg=[];
  const safe={q1:'yes',q2:'yes',q3:'yes',q4:'yes',q5:'no',q6:'no',q7:'yes'};
  const labels={q1:'Use strong, unique passwords for every account.',q2:'Set social media profiles to private.',q3:'Always verify links before clicking.',q4:'Enable two-factor authentication on all accounts.',q5:'Never share address or phone number publicly.',q6:'Avoid accepting requests from strangers.',q7:'Know how to report cybercrime (cybercrime.gov.in or 1930).'};
  qs.forEach((q,i)=>{
    const name='q'+(i+1),weight=parseInt(q.getAttribute('data-weight'))||10;
    const sel=q.querySelector(`input[name="${name}"]:checked`);
    max+=weight; if(!sel)return;
    if(sel.value===safe[name]) total+=weight;
    else if(sel.value==='sometimes'){total+=Math.round(weight*.5);sugg.push(labels[name])}
    else sugg.push(labels[name]);
  });
  const pct=Math.round((total/max)*100);
  const level=pct<40?'danger':pct<70?'warn':'safe';
  const label=pct<40?'🔴 Needs Urgent Improvement':pct<70?'🟡 Fair — Some Risks Remain':'🟢 Excellent — Great Habits!';
  const sugHtml=sugg.length?`<div class="score-suggestions" style="margin-top:16px"><h4 style="margin-bottom:8px;font-size:.88rem">📌 Improve on:</h4><ul>${sugg.map(s=>`<li>${s}</li>`).join('')}</ul></div>`:'<p style="color:var(--safe);font-size:.88rem;font-weight:600;margin-top:12px">🎉 Excellent! Keep up these great habits.</p>';
  const el=document.getElementById('scoreResult');
  el.innerHTML=`<div class="score-circle-wrap"><div class="score-circle ${level}">${pct}<small>/100</small></div><div><div class="score-label">${label}</div></div></div>${sugHtml}`;
  el.style.display='block';
}
function resetQuiz() {
  document.querySelectorAll('.quiz-opts input').forEach(r=>r.checked=false);
  const el=document.getElementById('scoreResult');if(el)el.style.display='none';
}

/* ── EMERGENCY ── */
const emergData = {
  harass:{title:'😰 You\'re Being Harassed — Here\'s What To Do',steps:['Do NOT respond or engage with the harasser — it can escalate things.','Take screenshots and save all evidence (messages, posts, usernames, timestamps).','Block the person on all platforms immediately.','Report the account to the platform (Instagram, WhatsApp, Facebook, etc).','File a complaint at <strong>cybercrime.gov.in</strong> or call <strong>1930</strong>.','Tell a trusted person — parent, friend, or colleague.','If you feel physically unsafe, call Police: <strong>100</strong> or Women Helpline: <strong>181</strong>.']},
  link:{title:'🔗 You Clicked a Suspicious Link — Act Fast',steps:['Do NOT enter any personal info, passwords, or OTPs on the page that opened.','Close the browser tab or window immediately.','Clear your browser cache and cookies right away.','Change passwords for important accounts (email, banking, social media).','Run an antivirus scan on your device.','Check your bank account for unauthorized transactions.','Report the phishing link to <strong>cybercrime.gov.in</strong>.']},
  blackmail:{title:'🚨 You\'re Being Blackmailed — Take These Steps NOW',steps:['Do NOT pay the blackmailer — it will not stop them and often makes things worse.','Do NOT delete the evidence — save all chats, emails, screenshots.','Block the person on all platforms, but save their profile info first.','Report immediately to <strong>cybercrime.gov.in</strong>.','Call the Cyber Crime Helpline: <strong>1930</strong> (24/7).','Contact a cybercrime lawyer or seek legal advice confidentially.','Remember: You are the victim. The law is on your side.']}
};
function showEmerg(type) {
  const d=emergData[type];
  const el=document.getElementById('emergResult');
  el.innerHTML=`<h3>${d.title}</h3><ul class="step-list">${d.steps.map((s,i)=>`<li><span class="step-num">${i+1}</span><span>${s}</span></li>`).join('')}</ul>`;
  el.style.display='block';
  el.scrollIntoView({behavior:'smooth',block:'nearest'});
}

/* ── COMPLAINT ── */
function generateComplaint() {
  const name=document.getElementById('cName').value.trim()||'Anonymous';
  const date=document.getElementById('cDate').value;
  const type=document.getElementById('cType').value;
  const plat=document.getElementById('cPlatform').value.trim();
  const desc=document.getElementById('cDesc').value.trim();
  if(!type||!desc){showToast('Please fill in the crime type and description.');return}
  const fd=date?new Date(date).toLocaleDateString('en-IN',{day:'2-digit',month:'long',year:'numeric'}):new Date().toLocaleDateString('en-IN',{day:'2-digit',month:'long',year:'numeric'});
  const text=`TO,\nThe Station House Officer / Cyber Crime Cell\n[Your Local Police Station / Cyber Crime Unit]\n[City], India\n\nSUBJECT: Complaint Regarding ${type}\n\nRespected Sir/Madam,\n\nI, ${name}, am writing to formally lodge a complaint regarding an incident of ${type} that I have been subjected to online.\n\nDATE OF INCIDENT: ${fd}\nPLATFORM / WEBSITE: ${plat||'Not specified'}\nTYPE OF CYBERCRIME: ${type}\n\nDETAILS OF THE INCIDENT:\n${desc}\n\nI respectfully request your office to:\n1. Register an FIR / Complaint in this regard.\n2. Investigate the incident and identify the perpetrator(s).\n3. Take immediate action to prevent further harm.\n4. Preserve and secure all digital evidence related to this complaint.\n\nI have retained screenshots and other evidence which I am ready to submit as required.\nI am prepared to cooperate fully with the investigation.\n\nThanking you,\n\nName: ${name}\nDate: ${fd}\nContact: [Your Phone Number]\nEmail: [Your Email]\n\nEnclosures: Screenshots / Evidence (as applicable)\n\n---\nGenerated using CyberShield Scanner.\nOnline Complaint: https://cybercrime.gov.in | Helpline: 1930`;
  document.getElementById('complaintText').textContent=text;
  const out=document.getElementById('complaintOutput');out.style.display='block';
  out.scrollIntoView({behavior:'smooth',block:'nearest'});
}
function resetComplaint() {
  ['cName','cDate','cPlatform','cDesc'].forEach(id=>{const e=document.getElementById(id);if(e)e.value=''});
  const t=document.getElementById('cType');if(t)t.value='';
  const o=document.getElementById('complaintOutput');if(o)o.style.display='none';
}
function copyComplaint() {
  const text=document.getElementById('complaintText').textContent;
  navigator.clipboard?navigator.clipboard.writeText(text).then(()=>showToast('✅ Copied to clipboard!')):showToast('Please manually copy the text.');
}
// Set today's date
const cDateEl=document.getElementById('cDate');
if(cDateEl) cDateEl.value=new Date().toISOString().split('T')[0];

/* ── VOICE INPUT ── */
const voiceBtn=document.getElementById('voiceBtn');
if(voiceBtn&&('webkitSpeechRecognition' in window||'SpeechRecognition' in window)){
  const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  const rec=new SR();
  rec.continuous=false;rec.interimResults=false;rec.lang='en-IN';
  rec.onresult=e=>{document.getElementById('heroInput').value=e.results[0][0].transcript;voiceBtn.classList.remove('listening');voiceBtn.textContent='🎙️';showToast('🎙️ Voice captured! Click Scan Now.')};
  rec.onerror=rec.onend=()=>{voiceBtn.classList.remove('listening');voiceBtn.textContent='🎙️'};
  voiceBtn.addEventListener('click',()=>{
    if(voiceBtn.classList.contains('listening')){rec.stop()}
    else{rec.lang=lang==='ta'?'ta-IN':'en-IN';rec.start();voiceBtn.classList.add('listening');voiceBtn.textContent='⏹️';showToast('🎙️ Listening… speak now')}
  });
}else if(voiceBtn){voiceBtn.style.opacity='.4'}

/* ── SCROLL ANIMATIONS ── */
const obs=new IntersectionObserver(entries=>{
  entries.forEach(e=>{if(e.isIntersecting){e.target.style.opacity='1';e.target.style.transform='translateY(0)';obs.unobserve(e.target)}})
},{threshold:.1});
document.querySelectorAll('.card,.emerg-btn,.quiz-q,.helpline-item').forEach(el=>{
  el.style.opacity='0';el.style.transform='translateY(20px)';el.style.transition='opacity .5s ease,transform .5s ease';obs.observe(el);
});

/* ── INDIA MAP ── */
(function initMap() {
  const states=[
    {name:'Uttar Pradesh',abbr:'UP',x:290,y:195,w:100,h:80,risk:'very-high',color:'#ff4d6d',cases:'31,286',rank:1,tip:'Report any cyber fraud immediately to cybercrime.gov.in or call 1930.'},
    {name:'Maharashtra',abbr:'MH',x:185,y:295,w:110,h:80,risk:'very-high',color:'#ff4d6d',cases:'21,739',rank:2,tip:'Avoid sharing financial details on unknown websites.'},
    {name:'Delhi',abbr:'DL',x:257,y:168,w:40,h:34,risk:'very-high',color:'#ff4d6d',cases:'18,547',rank:3,tip:'Delhi Cyber Cell: 011-23490560. Report immediately.'},
    {name:'Telangana',abbr:'TS',x:242,y:358,w:80,h:58,risk:'very-high',color:'#ff4d6d',cases:'15,297',rank:4,tip:'Be cautious of investment fraud and romance scams online.'},
    {name:'Karnataka',abbr:'KA',x:198,y:415,w:92,h:70,risk:'high',color:'#ffb347',cases:'13,694',rank:5,tip:'Never respond to messages claiming you won a prize.'},
    {name:'Gujarat',abbr:'GJ',x:118,y:238,w:92,h:80,risk:'high',color:'#ffb347',cases:'10,231',rank:6,tip:'Use strong passwords and enable 2FA on all banking apps.'},
    {name:'Rajasthan',abbr:'RJ',x:158,y:165,w:112,h:92,risk:'high',color:'#ffb347',cases:'9,408',rank:7,tip:'Be careful of fake matrimonial profiles online.'},
    {name:'Tamil Nadu',abbr:'TN',x:238,y:458,w:76,h:78,risk:'high',color:'#ffb347',cases:'8,965',rank:8,tip:'Verify any link before clicking.'},
    {name:'West Bengal',abbr:'WB',x:388,y:238,w:80,h:78,risk:'high',color:'#ffb347',cases:'7,812',rank:9,tip:'Watch out for fake job offers targeting young women.'},
    {name:'Haryana',abbr:'HR',x:228,y:152,w:62,h:40,risk:'high',color:'#ffb347',cases:'7,543',rank:10,tip:'Never share Aadhaar or PAN details on unverified websites.'},
    {name:'Madhya Pradesh',abbr:'MP',x:228,y:242,w:112,h:80,risk:'moderate',color:'#f5e642',cases:'5,904',rank:11,tip:'Be cautious of fake government scheme messages on WhatsApp.'},
    {name:'Andhra Pradesh',abbr:'AP',x:263,y:398,w:82,h:62,risk:'moderate',color:'#f5e642',cases:'5,120',rank:12,tip:'AP Cyber Crimes Unit: 0866-2410978.'},
    {name:'Odisha',abbr:'OD',x:353,y:288,w:72,h:70,risk:'moderate',color:'#f5e642',cases:'4,210',rank:13,tip:'Keep your social media profiles private to avoid stalking.'},
    {name:'Kerala',abbr:'KL',x:213,y:488,w:46,h:78,risk:'moderate',color:'#f5e642',cases:'3,875',rank:14,tip:'Follow @cyberdost on Twitter for safety updates.'},
    {name:'Bihar',abbr:'BR',x:358,y:208,w:75,h:60,risk:'moderate',color:'#f5e642',cases:'3,560',rank:15,tip:'Educate family members about online scams and fraud.'},
    {name:'Punjab',abbr:'PB',x:198,y:122,w:62,h:40,risk:'moderate',color:'#f5e642',cases:'2,980',rank:16,tip:'Verify identity of unknown callers before sharing info.'},
    {name:'Assam',abbr:'AS',x:448,y:193,w:80,h:54,risk:'lower',color:'#00cba9',cases:'1,450',rank:17,tip:'Report any online abuse via National Commission for Women.'},
    {name:'Jharkhand',abbr:'JH',x:368,y:258,w:66,h:54,risk:'lower',color:'#00cba9',cases:'1,320',rank:18,tip:'Use official apps only — avoid third-party loan apps.'},
    {name:'Himachal',abbr:'HP',x:233,y:102,w:56,h:44,risk:'lower',color:'#00cba9',cases:'890',rank:19,tip:'Use VPN on public WiFi in tourist areas.'},
    {name:'Uttarakhand',abbr:'UK',x:278,y:142,w:52,h:44,risk:'lower',color:'#00cba9',cases:'740',rank:20,tip:'Enable parental controls if children use shared devices.'},
  ];
  const svg=document.getElementById('indiaSvg');
  if(!svg)return;
  states.forEach(s=>{
    const g=document.createElementNS('http://www.w3.org/2000/svg','g');
    const rect=document.createElementNS('http://www.w3.org/2000/svg','rect');
    rect.setAttribute('x',s.x);rect.setAttribute('y',s.y);rect.setAttribute('width',s.w);rect.setAttribute('height',s.h);
    rect.setAttribute('rx',7);rect.setAttribute('ry',7);rect.setAttribute('fill',s.color);rect.setAttribute('class','map-state');
    const lbl=document.createElementNS('http://www.w3.org/2000/svg','text');
    lbl.setAttribute('x',s.x+s.w/2);lbl.setAttribute('y',s.y+s.h/2+4);lbl.setAttribute('class','map-state-label');lbl.textContent=s.abbr;
    g.appendChild(rect);g.appendChild(lbl);svg.appendChild(g);
    rect.addEventListener('click',()=>showState(s,rect));
    rect.addEventListener('mouseenter',()=>rect.style.filter='brightness(1.2)');
    rect.addEventListener('mouseleave',()=>rect.style.filter='');
  });
  const top5=states.filter(s=>s.rank<=5).sort((a,b)=>a.rank-b.rank);
  const listEl=document.getElementById('topStateList');
  if(listEl){listEl.innerHTML=top5.map(s=>{const pct=Math.round((parseInt(s.cases.replace(/,/g,''))/35000)*100);return `<div class="top-state-item"><span class="top-state-rank">#${s.rank}</span><span class="top-state-name">${s.name}</span><div class="top-state-bar-wrap"><div class="top-state-bar" style="width:${pct}%"></div></div></div>`}).join('')}
  function showState(s,rectEl){
    document.querySelectorAll('.map-state').forEach(r=>r.classList.remove('selected'));
    rectEl.classList.add('selected');
    const rc={'very-high':'#ff4d6d','high':'#ffb347','moderate':'#f5e642','lower':'#00cba9'};
    const rl={'very-high':'🔴 Very High','high':'🟠 High','moderate':'🟡 Moderate','lower':'🟢 Lower'};
    const box=document.getElementById('mapInfoBox');
    const c=rc[s.risk],lb=rl[s.risk];
    box.innerHTML=`<div class="map-info-state"><h3>📍 ${s.name}</h3><span class="map-risk-badge" style="background:${c}22;color:${c};border:1px solid ${c}">${lb} Risk</span><div class="map-stat-row"><div class="map-stat"><strong>${s.cases}</strong><span>Reported Cases</span></div><div class="map-stat"><strong>#${s.rank}</strong><span>National Rank</span></div></div><div class="map-tip">💡 <strong>Safety Tip:</strong> ${s.tip}</div></div>`;
    const at=s.risk==='very-high'?'danger':s.risk==='high'?'warn':'info';
    showAlert('📍 '+s.name, lb+' risk — '+s.cases+' reported cases.', at, 4000);
  }
})();

/* ── CHATBOT ── */
function toggleChat() {
  const w=document.getElementById('chatWindow');
  if(!w)return;
  w.classList.toggle('open');
  const badge=document.getElementById('fabBadge');
  if(badge)badge.style.display='none';
}
const chatKB=[
  {keys:['phishing','phish'],answer:'🎣 <b>Phishing</b> is when criminals send fake messages or emails pretending to be banks, companies, or government agencies to steal your login credentials or money.\n\n🚩 Red flags:\n• Urgent language ("Your account will be blocked!")\n• Links asking you to log in\n• Poor grammar or spelling\n• Requests for OTP or CVV\n\n💡 Never click links in emails/SMS — go to the website directly.'},
  {keys:['otp','bank','fraud','scam'],answer:'🚨 <b>OTP / Banking Scam Alert:</b>\n\nNEVER share your OTP with anyone — not even bank employees.\n\n🚩 Common tactics:\n• "KYC update required — share OTP"\n• "You\'ve won ₹50,000 — verify with OTP"\n• "Your account will be blocked"\n\n💡 If scammed, call your bank immediately and file complaint at <b>cybercrime.gov.in</b> or call <b>1930</b>.'},
  {keys:['blackmail','sextortion','revenge','expose','leak'],answer:'🚨 <b>If you\'re being blackmailed:</b>\n\n1. <b>Do NOT pay</b> — it won\'t stop them\n2. <b>Do NOT delete</b> messages — save as evidence\n3. Block them on all platforms\n4. Report to <b>cybercrime.gov.in</b>\n5. Call <b>1930</b> (Cyber Crime Helpline)\n\nYou are the victim. There is no shame. The law is on your side. 💙'},
  {keys:['harass','harassment','threatening','threat','bully','cyberbully'],answer:'😰 <b>Dealing with harassment:</b>\n\n1. Do NOT respond — it can escalate\n2. Screenshot everything (evidence)\n3. Block on all platforms\n4. Report to the platform\n5. File complaint at <b>cybercrime.gov.in</b>\n6. Call <b>1930</b> or Women Helpline <b>181</b>\n\nYou don\'t have to face this alone. 💙'},
  {keys:['report','complaint','fir','police','cybercrime'],answer:'📋 <b>How to report cybercrime in India:</b>\n\n🌐 Online: <b>cybercrime.gov.in</b>\n📞 Helpline: <b>1930</b> (24/7, free)\n👩 Women Helpline: <b>181</b>\n🚔 Police: <b>100</b>\n\nYou can report anonymously. Save all evidence (screenshots, chat history) before filing. File as soon as possible — time matters.'},
  {keys:['fake','profile','catfish','imposter'],answer:'👤 Signs of a <b>fake profile:</b>\n\n🚩 No profile picture\n🚩 Account created very recently\n🚩 Very few followers or posts\n🚩 Sends unsolicited private messages\n🚩 Romantic or money-related messages\n🚩 Claims to be abroad (army, oil rig, doctor)\n\n💡 Use our <b>IG Analyzer</b> or <b>Fake Profile Detector</b> above!'},
  {keys:['instagram','social media','facebook','privacy','safe'],answer:'🛡️ <b>Social Media Safety:</b>\n\n✅ Set profile to <b>Private</b>\n✅ Never accept requests from strangers\n✅ Don\'t share phone number or address\n✅ Enable Login Alerts in Settings → Security\n✅ Use a strong password + 2FA\n✅ Review your followers list regularly'},
  {keys:['safe','tips','online','protect'],answer:'🛡️ <b>Top 5 Safety Tips:</b>\n\n1. 🔒 Use strong, unique passwords + 2FA\n2. 🔍 Verify links before clicking\n3. 🙅 Never share OTP or CVV with anyone\n4. 🔕 Set social media to private\n5. 📵 Don\'t accept requests from strangers'},
  {keys:['hi','hello','hey','namaste'],answer:'👋 Hello! I\'m your <b>CyberShield AI</b> Safety Assistant.\n\nI can help you with:\n• Understanding cyber threats\n• What to do if you\'re being harassed\n• How to stay safe online\n• Reporting cybercrime in India\n\nHow can I help you today? 😊'},
  {keys:['thank','thanks'],answer:'😊 You\'re welcome! Stay safe online. If anything feels suspicious, always verify before trusting. Your safety matters! 🛡️'},
];
function getBotReply(txt){
  const t=txt.toLowerCase();
  for(const e of chatKB){if(e.keys.some(k=>t.includes(k)))return e.answer}
  return '🤔 I\'m not sure about that, but I\'m here to help with cyber safety!\n\nTry asking about:\n• "What is phishing?"\n• "Someone is blackmailing me"\n• "How to stay safe online?"\n• "How to report cybercrime?"\n\nOr call <b>Cyber Crime Helpline: 1930</b>';
}
function addMsg(text,role){
  const msgs=document.getElementById('chatMsgs');
  const d=document.createElement('div');d.className='msg '+role;
  d.innerHTML=`<span class="bubble">${text.replace(/\n/g,'<br/>')}</span>`;
  msgs.appendChild(d);msgs.scrollTop=msgs.scrollHeight;
}
function sendChat(){
  const inp=document.getElementById('chatIn');
  const txt=inp.value.trim();if(!txt)return;inp.value='';
  const qb=document.getElementById('quickBtns');if(qb)qb.remove();
  addMsg(txt,'user');
  const msgs=document.getElementById('chatMsgs');
  const typing=document.createElement('div');typing.className='msg bot';typing.id='typing';
  typing.innerHTML='<span class="bubble"><div class="chat-typing"><span></span><span></span><span></span></div></span>';
  msgs.appendChild(typing);msgs.scrollTop=msgs.scrollHeight;
  setTimeout(()=>{const t=document.getElementById('typing');if(t)t.remove();addMsg(getBotReply(txt),'bot')},800+Math.random()*500);
}
function sendQ(txt){document.getElementById('chatIn').value=txt;sendChat()}

/* ── AUTH GUARD ── */
(function checkAuth(){
  const sess=sessionStorage.getItem('cs_session')||localStorage.getItem('cs_session');
  const sbarWrap=document.getElementById('sbarWrap');
  const igCard=document.getElementById('igCard');
  const igLock=document.getElementById('igLock');
  const vaultWrap=document.getElementById('vaultWrap');
  const evLock=document.getElementById('evLock');

  if(sess){
    const s=JSON.parse(sess);
    if(sbarWrap){
      sbarWrap.style.display='block';
      const av=document.getElementById('sbarAv');if(av)av.textContent=s.name?s.name.charAt(0).toUpperCase():'U';
      const nm=document.getElementById('sbarName');if(nm)nm.textContent=s.name+' (@'+s.username+')';
    }
    if(igCard)igCard.style.display='block';
    if(igLock)igLock.style.display='none';
    if(vaultWrap){vaultWrap.style.display='block';loadVault();}
    if(evLock)evLock.style.display='none';
  }else{
    if(sbarWrap)sbarWrap.style.display='none';
    if(igCard)igCard.style.display='none';
    if(igLock)igLock.style.display='block';
    if(vaultWrap)vaultWrap.style.display='none';
    if(evLock)evLock.style.display='block';
  }
})();

function csLogout(){
  sessionStorage.removeItem('cs_session');localStorage.removeItem('cs_session');
  window.location.href='login.html';
}

/* ── INSTAGRAM ANALYZER ── */
function openIG(){
  const u=document.getElementById('igUser').value.trim().replace('@','');
  if(!u){showToast('Enter an Instagram username first.');return}
  window.open('https://www.instagram.com/'+encodeURIComponent(u)+'/', '_blank');
}
function resetIG(){
  ['igUser','igF','igFg','igP'].forEach(id=>{const e=document.getElementById(id);if(e)e.value=''});
  const a=document.getElementById('igAge');if(a)a.value='';
  const m=document.getElementById('igMsg');if(m)m.value='';
  for(let i=1;i<=10;i++){const c=document.getElementById('igf'+i);if(c)c.checked=false}
  const r=document.getElementById('igResult');if(r){r.style.display='none';r.innerHTML=''}
}

async function analyzeIG(){
  const username=document.getElementById('igUser').value.trim().replace('@','');
  const followers=document.getElementById('igF').value;
  const following=document.getElementById('igFg').value;
  const posts=document.getElementById('igP').value;
  const age=document.getElementById('igAge').value;
  const message=document.getElementById('igMsg').value.trim();
  if(!username){showToast('Please enter an Instagram username.');return}

  const flagLabels=['No profile photo','Stock/model photo (fake-looking)','Asked for money or gift cards','Asked for personal photos','Love bombing / excessive flattery','Claims to be abroad (army/doctor/oil rig)','Sent unsolicited DM first','Bio links to external platform','Posts look reposted/not original','Username has many numbers'];
  const flags=[];
  for(let i=1;i<=10;i++){const c=document.getElementById('igf'+i);if(c&&c.checked)flags.push(flagLabels[i-1])}

  const res=document.getElementById('igResult');
  res.className='result-box warn';res.style.display='block';
  res.innerHTML=`<div class="ig-loading"><div class="spinner"></div><span>🤖 AI is analysing @${username}… please wait.</span></div>`;

  const prompt=`You are CyberShield AI, a cyber safety assistant helping women detect suspicious Instagram profiles.

Analyse this profile data and determine if it is SUSPICIOUS, FAKE, or GENUINE:

USERNAME: @${username}
FOLLOWERS: ${followers||'Unknown'}
FOLLOWING: ${following||'Unknown'}
POSTS: ${posts||'Unknown'}
ACCOUNT AGE: ${age||'Unknown'}
RED FLAGS SELECTED: ${flags.length>0?flags.join(', '):'None'}
MESSAGE FROM THIS PERSON: ${message||'None provided'}

Respond ONLY with valid JSON (no markdown, no extra text):
{"suspicionScore":<0-100>,"verdict":"<Likely Genuine|Moderately Suspicious|Highly Suspicious|Almost Certainly Fake>","level":"<safe|warn|danger>","summary":"<2-3 sentence assessment>","redFlags":[{"flag":"<text>","severity":"<high|medium|low>"}],"greenFlags":["<text>"],"recommendation":"<clear action>","crimeType":"<Romance Scam|Identity Theft|Blackmail Setup|Phishing|Harassment|None Detected>"}`;

  try{
    const resp=await fetch('https://api.anthropic.com/v1/messages',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({model:'claude-sonnet-4-20250514',max_tokens:1000,messages:[{role:'user',content:prompt}]})});
    const data=await resp.json();
    const text=data.content.map(c=>c.text||'').join('').replace(/```json|```/g,'').trim();
    let analysis;
    try{analysis=JSON.parse(text)}catch(e){const m=text.match(/\{[\s\S]*\}/);analysis=m?JSON.parse(m[0]):null}
    if(!analysis)throw new Error('parse fail');
    renderIG(analysis,username);
  }catch(err){
    renderIG(localIGAnalysis(username,followers,following,posts,age,flags,message),username);
  }
}

function renderIG(a,username){
  const score=Math.min(100,Math.max(0,parseInt(a.suspicionScore)||0));
  const level=a.level||(score>=60?'danger':score>=30?'warn':'safe');
  const barC=level==='danger'?'#ff4d6d':level==='warn'?'#ffb347':'#00cba9';
  const redHtml=(a.redFlags||[]).map(f=>`<span class="ig-tag ${f.severity==='high'?'red':f.severity==='medium'?'orange':'green'}">${f.severity==='high'?'🔴':f.severity==='medium'?'🟠':'🟡'} ${f.flag}</span>`).join('');
  const greenHtml=(a.greenFlags||[]).map(g=>`<span class="ig-tag green">✅ ${g}</span>`).join('');
  const res=document.getElementById('igResult');
  res.className='result-box '+level;res.style.display='block';
  res.innerHTML=`<div class="ig-score-header">
    <div class="ig-circle ${level}">${score}%</div>
    <div class="ig-score-info">
      <strong>${a.verdict||'Analysis Complete'}</strong>
      <div class="prob-bar"><div class="prob-fill ${level}" style="width:0%;background:${barC}" id="igBarFill"></div></div>
      <div style="font-size:.76rem;color:var(--fg2);margin-top:3px">Score: ${score}/100 · ${a.crimeType||'Unknown'}</div>
    </div>
  </div>
  <div class="result-explanation" style="margin-bottom:10px">${a.summary||''}</div>
  ${redHtml||greenHtml?`<div class="ig-tags">${redHtml}${greenHtml}</div>`:''}
  <div class="result-action">💡 ${a.recommendation||''}</div>
  <button class="ig-ev-btn" onclick="saveIGAsEv('${username}',${score},'${(a.verdict||'').replace(/'/g,'')}','${(a.crimeType||'').replace(/'/g,'')}')">💾 Save as Evidence</button>`;
  setTimeout(()=>{const f=document.getElementById('igBarFill');if(f)f.style.width=score+'%'},100);
  if(score>=60)showAlert('🚨 Suspicious Profile!','@'+username+' has a high suspicion score of '+score+'%.','danger');
  else if(score>=30)showAlert('⚠️ Proceed with Caution','@'+username+' shows some suspicious signals.','warn');
  else showAlert('✅ Appears Genuine','@'+username+' shows a low suspicion score.','safe');
}

function localIGAnalysis(username,followers,following,posts,age,flags,message){
  let score=0;const redFlags=[];const greenFlags=[];
  const fScores=[25,20,30,25,20,25,15,10,10,5];
  const fSev=['high','high','high','high','medium','high','medium','low','low','low'];
  flags.forEach((f,i)=>{const idx=Math.min(i,fScores.length-1);score+=fScores[idx];redFlags.push({flag:f,severity:fSev[idx]})});
  const f=parseInt(followers)||0,fg=parseInt(following)||0,p=parseInt(posts)||0;
  if(f<20&&f>0){score+=15;redFlags.push({flag:`Very few followers (${f})`,severity:'medium'})}
  else if(f>1000)greenFlags.push(`Good follower count (${f})`);
  if(p<5&&p>=0){score+=10;redFlags.push({flag:`Very few posts (${p})`,severity:'medium'})}
  else if(p>20)greenFlags.push('Active posting history');
  if(fg>0&&f>0&&(fg/f)>10){score+=10;redFlags.push({flag:'Following many more than followers (bot pattern)',severity:'medium'})}
  if(age==='new'){score+=20;redFlags.push({flag:'Very new account (under 1 month)',severity:'high'})}
  else if(age==='recent'){score+=8;redFlags.push({flag:'Relatively new account',severity:'low'})}
  else if(age==='established')greenFlags.push('Established account (2+ years)');
  if(/\d{4,}/.test(username)){score+=8;redFlags.push({flag:'Username contains many numbers',severity:'low'})}
  if(message){
    const ml=message.toLowerCase();
    const sw=['money','gift card','investment','bitcoin','army','general','oil rig','love you','send photo','nude','wire transfer','western union','urgent','lonely','beautiful'];
    const found=sw.filter(w=>ml.includes(w));
    if(found.length>0){score+=found.length*8;redFlags.push({flag:'Message contains scam/manipulation language: '+found.slice(0,3).join(', '),severity:'high'})}
  }
  score=Math.min(score,100);
  const level=score>=60?'danger':score>=30?'warn':'safe';
  const verdict=score>=75?'Almost Certainly Fake':score>=60?'Highly Suspicious':score>=30?'Moderately Suspicious':'Likely Genuine';
  return{suspicionScore:score,verdict,level,summary:score>=60?'Multiple strong red flags detected. This account is very likely fake or being used for scamming.':score>=30?'Some suspicious patterns found. This account could be fake or malicious — proceed with extreme caution.':'No major red flags detected. This profile appears relatively genuine, but always stay cautious.',redFlags,greenFlags,recommendation:score>=60?'Do NOT respond. Block and report the profile on Instagram immediately.':score>=30?'Be very cautious. Do not share personal details, photos, or financial info.':'Profile seems okay, but always stay cautious. Never share sensitive info with strangers.',crimeType:score>=60?'Romance Scam':'None Detected'};
}

function saveIGAsEv(username,score,verdict,crimeType){
  const content=`Instagram Profile Analysis\nUsername: @${username}\nSuspicion Score: ${score}%\nVerdict: ${verdict}\nCrime Type: ${crimeType}\nAnalysed: ${new Date().toLocaleString('en-IN')}`;
  const key='cs_ev_'+getUK();
  const all=JSON.parse(localStorage.getItem(key)||'[]');
  all.unshift({id:Date.now(),type:'Fake Profile',platform:'Instagram',content,savedAt:new Date().toISOString()});
  localStorage.setItem(key,JSON.stringify(all));
  loadVault();showToast('✅ Saved to Evidence Vault!');
  const vault=document.getElementById('vault');if(vault)vault.scrollIntoView({behavior:'smooth'});
}

/* ── EVIDENCE VAULT ── */
function getUK(){const s=sessionStorage.getItem('cs_session')||localStorage.getItem('cs_session');return s?JSON.parse(s).username||'guest':'guest'}

function saveEv(){
  const type=document.getElementById('evType').value;
  const plat=document.getElementById('evPlat').value.trim();
  const content=document.getElementById('evContent').value.trim();
  if(!type){showToast('Please select a crime type.');return}
  if(!content){showToast('Please describe the incident or paste evidence.');return}
  const ev={id:Date.now(),type,platform:plat||'Unknown',content,savedAt:new Date().toISOString()};
  const key='cs_ev_'+getUK();
  const all=JSON.parse(localStorage.getItem(key)||'[]');
  all.unshift(ev);localStorage.setItem(key,JSON.stringify(all));
  document.getElementById('evType').value='';
  document.getElementById('evPlat').value='';
  document.getElementById('evContent').value='';
  loadVault();showToast('✅ Evidence saved securely!');
  showAlert('💾 Evidence Saved','Stored privately in your vault.','safe');
}

function loadVault(){
  const key='cs_ev_'+getUK();
  const all=JSON.parse(localStorage.getItem(key)||'[]');
  const list=document.getElementById('evList');if(!list)return;
  if(all.length===0){list.innerHTML='<div class="ev-empty">🗃️ Your Evidence Vault is empty.<br/>Save any message, link, or incident above.</div>';return}
  const icons={'Scam / Fraud':'💰','Harassment':'😡','Phishing':'🎣','Blackmail':'⚠️','Fake Profile':'👤','Stalking':'👁️','Other':'📝'};
  list.innerHTML=all.map(ev=>{
    const dt=new Date(ev.savedAt).toLocaleString('en-IN',{day:'2-digit',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'});
    const cls=ev.type.split(' ')[0];
    return `<div class="ev-item ${cls}" id="ev_${ev.id}">
      <button class="ev-del" onclick="delEv(${ev.id})" title="Delete">🗑️</button>
      <div class="ev-item-head">
        <span class="ev-type">${icons[ev.type]||'📝'} ${ev.type}</span>
        <span class="ev-plat">· ${ev.platform}</span>
        <span class="ev-date">${dt}</span>
      </div>
      <div class="ev-content">${ev.content.replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\n/g,'<br/>')}</div>
    </div>`;
  }).join('');
}

function delEv(id){
  const key='cs_ev_'+getUK();
  const all=JSON.parse(localStorage.getItem(key)||'[]').filter(e=>e.id!==id);
  localStorage.setItem(key,JSON.stringify(all));loadVault();showToast('Evidence deleted.');
}

function clearAllEv(){
  if(!confirm('Delete ALL evidence? This cannot be undone.'))return;
  localStorage.removeItem('cs_ev_'+getUK());loadVault();showToast('All evidence cleared.');
}

function exportEv(){
  const key='cs_ev_'+getUK();
  const all=JSON.parse(localStorage.getItem(key)||'[]');
  if(all.length===0){showToast('No evidence to export.');return}
  const s=JSON.parse(sessionStorage.getItem('cs_session')||localStorage.getItem('cs_session')||'{}');
  let txt='=== CYBERSHIELD EVIDENCE REPORT ===\n';
  txt+=`User: ${s.name||''} (@${s.username||''})\n`;
  txt+=`Generated: ${new Date().toLocaleString('en-IN')}\n`;
  txt+=`Total Items: ${all.length}\n=====================================\n\n`;
  all.forEach((ev,i)=>{
    const dt=new Date(ev.savedAt).toLocaleString('en-IN');
    txt+=`ITEM ${i+1} — ${ev.type.toUpperCase()}\nPlatform: ${ev.platform}\nSaved: ${dt}\nDetails:\n${ev.content}\n---\n\n`;
  });
  txt+='File Complaint: https://cybercrime.gov.in | Helpline: 1930\n=== END ===';
  const blob=new Blob([txt],{type:'text/plain'});
  const url=URL.createObjectURL(blob);
  const a=document.createElement('a');a.href=url;a.download='CyberShield_Evidence_'+Date.now()+'.txt';
  document.body.appendChild(a);a.click();document.body.removeChild(a);URL.revokeObjectURL(url);
  showToast('📤 Evidence exported!');
}