(function(){
const $app=document.getElementById('app');
const PASS=80, SIM_N=30, SIM_SEC=15*60;
let st=null, timer=null;

const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const esc=s=>String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
const load=()=>{try{return JSON.parse(localStorage.getItem('sim-quiz-hist')||'[]')}catch(e){return[]}};
const save=h=>{try{localStorage.setItem('sim-quiz-hist',JSON.stringify(h.slice(0,10)))}catch(e){}};

function home(){
  clearInterval(timer);st=null;
  const h=load();
  $app.innerHTML=`
  <h1>🚗 Latihan Teori SIM A</h1>
  <p class="sub">Soal Benar / Salah untuk persiapan ujian teori SIM mobil. ${QUESTIONS.length} soal, lengkap dengan pembahasan.</p>
  <div class="grid">
    <button class="mode" data-m="latihan"><b>Latihan Cepat</b><span>20 soal acak, jawaban langsung dibahas</span></button>
    <button class="mode" data-m="simulasi"><b>Simulasi Ujian</b><span>${SIM_N} soal acak, timer ${SIM_SEC/60} menit, pembahasan di akhir</span></button>
    <button class="mode" data-m="semua"><b>Semua Soal</b><span>${QUESTIONS.length} soal berurutan acak</span></button>
    <button class="mode" data-m="rambu"><b>Khusus Rambu bergambar</b><span>${QUESTIONS.filter(q=>q.s).length} soal dengan gambar rambu</span></button>
  </div>
  <div class="card" style="margin-top:14px"><h2>Latihan per kategori</h2>
    <div class="chips">${CATEGORIES.map((c,i)=>`<button class="chip" data-cat="${i}">${c} (${QUESTIONS.filter(q=>q.c===i).length})</button>`).join('')}</div>
  </div>
  ${h.length?`<div class="card"><h2>Riwayat terakhir</h2><ul class="hist">${h.slice(0,5).map(x=>`<li>${esc(x.d)} — ${esc(x.m)}: <b>${x.p}%</b> (${x.b}/${x.n})</li>`).join('')}</ul></div>`:''}
  <p class="note">Target lulus latihan: ${PASS}%. Soal ini adalah materi belajar berdasarkan UU No. 22/2009 tentang LLAJ dan peraturan turunannya; bentuk dan isi ujian resmi di Satpas bisa berbeda. Selalu cek aturan terbaru dari Korlantas/Polri.</p>`;
  $app.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>start(b.dataset.m));
  $app.querySelectorAll('[data-cat]').forEach(b=>b.onclick=()=>start('cat',+b.dataset.cat));
}

function start(mode,cat){
  let list,name,sim=false;
  if(mode==='latihan'){list=shuffle(QUESTIONS).slice(0,20);name='Latihan Cepat'}
  else if(mode==='simulasi'){list=shuffle(QUESTIONS).slice(0,SIM_N);name='Simulasi Ujian';sim=true}
  else if(mode==='rambu'){list=shuffle(QUESTIONS.filter(q=>q.s));name='Rambu'}
  else if(mode==='cat'){list=shuffle(QUESTIONS.filter(q=>q.c===cat));name=CATEGORIES[cat]}
  else {list=shuffle(QUESTIONS);name='Semua Soal'}
  st={list,name,sim,i:0,ans:[],locked:false,left:SIM_SEC};
  if(sim){clearInterval(timer);timer=setInterval(()=>{st.left--;tick();if(st.left<=0)finish()},1000)}
  render();
}
const fmt=s=>`${s/60|0}:${String(s%60).padStart(2,'0')}`;
function tick(){const t=document.getElementById('tm');if(t){t.textContent='⏱ '+fmt(Math.max(st.left,0));t.classList.toggle('low',st.left<=60)}}

function render(){
  const q=st.list[st.i],n=st.list.length;
  $app.innerHTML=`
  <div class="top"><button class="chip" id="quit">← Keluar</button><span>${esc(st.name)} · ${st.i+1}/${n}</span>${st.sim?`<span class="timer" id="tm"></span>`:'<span></span>'}</div>
  <div class="bar"><i style="width:${st.i/n*100}%"></i></div>
  <div class="card">
    <span class="tag">${CATEGORIES[q.c]}</span>
    ${q.s?`<div class="sign" role="img" aria-label="Gambar rambu">${SIGNS[q.s]}</div>`:''}
    <p class="q">${esc(q.q)}</p>
    <div class="ans">
      <button class="btn b" id="bB">✔ BENAR<span class="kbd">tekan B</span></button>
      <button class="btn s" id="bS">✘ SALAH<span class="kbd">tekan S</span></button>
    </div>
    <div class="fb" id="fb"></div>
    <div class="row" id="nx" style="display:none"><button class="primary" id="next">${st.i+1<n?'Soal berikutnya →':'Lihat hasil'}</button></div>
  </div>`;
  document.getElementById('quit').onclick=()=>{if(!st.sim||confirmQuit())home()};
  document.getElementById('bB').onclick=()=>answer(true);
  document.getElementById('bS').onclick=()=>answer(false);
  if(st.sim)tick();
}
const confirmQuit=()=>true;

function answer(v){
  if(st.locked)return;
  const q=st.list[st.i];st.ans[st.i]=v;
  if(st.sim){advance();return}
  st.locked=true;
  const ok=v===q.a,bB=document.getElementById('bB'),bS=document.getElementById('bS');
  bB.disabled=bS.disabled=true;
  (q.a?bB:bS).classList.add('right');
  if(!ok)(v?bB:bS).classList.add('wrong');
  const fb=document.getElementById('fb');
  fb.className='fb '+(ok?'ok':'no');
  fb.innerHTML=`<b>${ok?'✔ Tepat!':'✘ Kurang tepat.'} Jawaban yang benar: ${q.a?'BENAR':'SALAH'}.</b><br>${esc(q.e)}`;
  document.getElementById('nx').style.display='flex';
  const nb=document.getElementById('next');nb.onclick=advance;nb.focus();
}
function advance(){
  st.locked=false;st.i++;
  if(st.i>=st.list.length)finish();else render();
}

function finish(){
  if(!st)return;clearInterval(timer);
  const n=st.list.length;
  let right=0;const wrong=[];
  st.list.forEach((q,i)=>{if(st.ans[i]===q.a)right++;else wrong.push({q,a:st.ans[i]})});
  const p=Math.round(right/n*100),pass=p>=PASS;
  const h=load();h.unshift({d:new Date().toLocaleDateString('id-ID',{day:'numeric',month:'short'}),m:st.name,p,b:right,n});save(h);
  $app.innerHTML=`
  <div class="card score">
    <div class="big ${pass?'pass':'fail'}">${p}%</div>
    <p><b>${right}</b> benar dari <b>${n}</b> soal · ${pass?'🎉 Lulus target latihan ('+PASS+'%)':'Belum mencapai target '+PASS+'%, ayo coba lagi'}</p>
    <div class="row" style="justify-content:center">
      <button class="primary" id="again">Ulangi mode ini</button>
      <button class="ghost" id="hm">Menu utama</button>
    </div>
  </div>
  ${wrong.length?`<div class="card"><h2>Pembahasan soal yang salah/terlewat (${wrong.length})</h2>${wrong.map(w=>`<div class="rev"><b>${esc(w.q.q)}</b><br><small>Kamu menjawab: ${w.a===undefined?'— (tidak dijawab)':w.a?'Benar':'Salah'} · Kunci: ${w.q.a?'Benar':'Salah'}</small><br>${esc(w.q.e)}</div>`).join('')}</div>`:'<div class="card"><h2>Sempurna! 🎯 Semua jawaban benar.</h2></div>'}`;
  const nm=st.name,sim=st.sim;
  document.getElementById('hm').onclick=home;
  document.getElementById('again').onclick=()=>{
    const ci=CATEGORIES.indexOf(nm);
    if(ci>=0)start('cat',ci);else if(nm==='Rambu')start('rambu');else if(nm==='Simulasi Ujian')start('simulasi');else if(nm==='Semua Soal')start('semua');else start('latihan')};
  st=null;
}

document.addEventListener('keydown',e=>{
  if(!st||e.ctrlKey||e.metaKey||e.altKey)return;
  const k=e.key.toLowerCase();
  if(k==='b')answer(true);else if(k==='s')answer(false);
  else if((k==='enter'||k==='arrowright')&&st.locked){advance();e.preventDefault()}
});
home();
})();
