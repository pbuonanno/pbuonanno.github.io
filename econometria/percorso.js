const overview=i=>modules[i].slice(2,4).join('–').replace('21–21','21');
const modOf=n=>modules.findIndex(m=>n>=m[2]&&n<=m[3]);
function progress(i){
 let count=0;for(let n=modules[i][2];n<=modules[i][3];n++)if(state.done['L'+n])count++;
 return count
}
function moduleCards(){
 return modules.map(([title,desc,lo,hi,artId],i)=>`<article class="card"><a href="#modulo/${i}">${art(artId)}<div class="cap"><div class="kicker">Modulo ${i+1} · ${lo===hi?'Lezione':'Lezioni'} ${overview(i)}</div><h3>${title}</h3><p>${desc}</p><div class="meta">${icon('book',16)} ${hi-lo+1} ${hi===lo?'lezione':'lezioni'} <span>·</span> ${icon('pen',15)} ${progress(i)} di ${hi-lo+1} ${hi===lo?"esercizio":"esercizi"}</div></div></a></article>`).join('')
}
function listLectures(lo=1,hi=24,mode='lezione',term='',saved=false){
 const key=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
 return lectures.map((l,i)=>{
 const n=i+1;if(n<lo||n>hi||saved&&!state.saved.includes('L'+n)||!key(l.slice(0,7).join(' ')+' '+modules[modOf(n)][0]).includes(key(term.trim())))return '';
 return `<div class="entry"><a href="#${mode}/${n}"><span class="num">${String(n).padStart(2,'0')}</span><span>${l[0]}<small>${mode==='prova'?l[6]:l[2]}</small></span>${state.done['L'+n]?'<span class="tick" aria-label="Completato">'+icon('check')+'</span>':''}</a>${lectureSave(n)}</div>`
 }).join('')
}
const lectureSave=n=>`<button class="mark square" data-act="keep-${n}" aria-pressed="${state.saved.includes('L'+n)}" aria-label="Salva lezione ${n}">${icon('save',18)}</button>`;
function modulePage(i){
 const [title,desc,lo,hi]=modules[i];
 page(title,desc,`<div class="kicker">Modulo ${i+1} · ${lo===hi?'Lezione':'Lezioni'} ${overview(i)}</div><div class="entries">${listLectures(lo,hi)}</div><div class="actions">${link('prova/'+lo,'Esercitati','pen')}${link('argomenti','Tutti i moduli','book','btn outline')}${link('stata','Laboratori Stata','plot','btn outline')}</div>`,true)
}
const extra=[-1,0,0,3,1,1,1,1,1,3,5,2,2,2,3,3,4,4,-1,-1,-1,-1,-1,-1];
function reading(n){
 const [title,chap,intro,body,formula,eg]=lectures[n-1],m=modOf(n);
 page(title,intro,`<div class="row"><div class="kicker">Lezione ${n} · Modulo ${m+1}</div>${lectureSave(n)}</div>
 <article class="paper lesson"><p>${body}</p><div class="equation">${formula}</div><h2>Applicazione</h2><p>${eg}</p>
 <div class="actions">${link('prova/'+n,'Verifica la comprensione','pen')}${btn('tutor','Chiedi al tutor','chat','btn outline')}</div>
 <div class="reading"><strong>Per approfondire</strong><p>Stock e Watson, <em>Introduzione all’econometria</em>, 5ª edizione italiana, Pearson. ${chap.startsWith('App')?chap:'Cap. '+chap}.</p>
 ${n===24?'<p>Questa scheda sviluppa i temi della lezione conclusiva indicati nel programma.</p>':''}
 <div class="actions">${n<=4||n==10||n==11?link('dispense','Dispense integrative','book','plain'):''}${n<=18?link('california','Dati della California','plot','plain'):''}${n<=23?link('stata','Laboratori Stata','file','plain'):''}${extra[n-1]>=0?link('scheda/'+extra[n-1],'Ripasso supplementare','book','plain'):''}</div></div>
 </article><div class="row bottom">${link('modulo/'+m,'Indice del modulo','book','plain')}${n<24?link('lezione/'+(n+1),'Lezione '+(n+1),'','plain'):link('esame','Simula l’esame','file','plain')}</div>`,true)
}
function testLesson(n){
 const l=lectures[n-1];
 page(l[0],'',`<div class="kicker">Lezione ${n} · Esercizio</div><article class="paper"><h2 class="question">${l[6]}</h2><form id="testForm">${l[7].map((o,j)=>`<label class="opt"><input type="radio" name="ans" value="${j}" required> ${o}</label>`).join('')}<div class="actions"><button class="btn" type="submit">Verifica</button><button type="button" class="btn outline" id="clue">Suggerimento</button></div></form><div id="feedback" aria-live="polite"></div></article>
 <div class="row bottom">${link('lezione/'+n,'Rileggi la lezione','book','plain')}${btn('tutor','Chiedi un indizio','chat','plain')}</div>
 <article class="paper"><h2>Domanda aperta</h2><p>${l[11]}</p><details><summary>Confronta il tuo ragionamento</summary><p>${l[12]}</p></details></article>`,true);
 const form=$('#testForm'),fb=$('#feedback');
 $('#clue').onclick=()=>fb.innerHTML='<aside>'+l[9]+'</aside>';
 form.onchange=()=>fb.innerHTML='';
 form.onsubmit=e=>{e.preventDefault();const ok=Number(new FormData(form).get('ans'))===l[8];if(ok){state.done['L'+n]=true;save()}
 fb.innerHTML=ok?`<aside><strong>Risposta corretta.</strong> ${l[10]}</aside>${n<24?link('prova/'+(n+1),'Esercizio successivo','pen','plain'):link('esercizi','Tutti gli esercizi','pen','plain')}`:`<aside class="warn"><strong>Riprova.</strong> ${l[9]}</aside><details><summary>Mostra lo svolgimento</summary><p>${l[10]}</p></details>`}
}
function exercises(){
 const completed=lectures.filter((l,i)=>state.done['L'+(i+1)]).length;
 page('Esercizi','Per ciascuna lezione trovi un quesito a scelta multipla con suggerimenti e una domanda aperta con traccia di soluzione.',`<div class="row"><b>${completed} di 24 quesiti risolti</b>${link('esame','Simula l’esame','file','btn outline')}</div>`+modules.map(([title,desc,lo,hi],i)=>`<details class="paper guide"><summary><span>Modulo ${i+1} · ${progress(i)} di ${hi-lo+1} ${hi===lo?"completato":"completati"}</span>${title}</summary><div class="entries">${listLectures(lo,hi,'prova')}</div></details>`).join('')+`<h2 class="more">Esercizi supplementari</h2><div class="cards">${grid(ids,true)}</div>`)
}
function savedLectures(){
 page('Salvati','I segnalibri restano disponibili in questo browser.',state.saved.length?`<div class="entries">${listLectures(1,24,'lezione','',true)}</div><div class="cards">${state.saved.some(Number.isInteger)?grid(state.saved.filter(Number.isInteger)):''}</div>`:`<div class="paper"><p>Seleziona il segnalibro di una lezione per ritrovarla qui.</p>${link('argomenti','Esplora i moduli','book')}</div>`,true)
}
function resources(){
 return `<div class="resource"><div><div class="kicker">Materiali di studio</div><h2>Dispense e laboratori</h2><p>Tre guide di ripasso e cinque esercitazioni in Stata, con il codice da scaricare.</p></div><div class="actions">${link('dispense','Dispense','book','btn outline')}${link('stata','Laboratori Stata','plot')}</div></div>`
}
function getExamText(pair){return pair[0]==='L'?lectures[pair[1]-1].slice(11):topics[pair[0]].exam[pair[1]]}
function createExam(){
 const pick=list=>list[Math.floor(Math.random()*list.length)];
 const ranges=[[1,4],[5,11],[12,18],[19,24]];
 const items=ranges.map(([lo,hi])=>['L',pick(lectures.map((_,i)=>i+1).filter(n=>n>=lo&&n<=hi))]);
 state.exam={items,answers:['','','',''],finished:false};save();exam()
}
function saveDo(i){
 const el=document.createElement('a');el.href=URL.createObjectURL(new Blob([doFile(i)],{type:'text/plain;charset=utf-8'}));el.download='econometria_lab_'+(i+1)+'.do';el.click();setTimeout(()=>URL.revokeObjectURL(el.href),5000)
}
