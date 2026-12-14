const $=s=>document.querySelector(s),main=$('main'),modal=$('#modal');
const icons={
 book:'M12 6C8 3 4 4 2 4v15c4-1 7-1 10 1 3-2 6-2 10-1V4c-4-1-7 0-10 2v14',
 pen:'M4 16 16 4q2-2 4 0t0 4L8 20l-5 1z M14 6l4 4M4 16l4 4',
 save:'M6 4q0-1 1-1h10q1 0 1 1v17l-6-4-6 4z',
 search:'M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0 M16 16l6 6',
 menu:'M3 6H21M3 12H21M3 18H21',close:'M5 5l14 14M19 5L5 19',
 reload:'M20 5v5h-5M4 19v-5h5M20 10A8.2 8.2 0 0 0 5 7M4 14a8.2 8.2 0 0 0 15 3',
 chat:'M20.5 12q0 8-9 8a11 11 0 0 1-4-1L2 21l1.5-5A9 9 0 0 1 12 3M18 2q0 5-5 5 5 0 5 5 0-5 5-5-5 0-5-5zM8 13h5',
 check:'M4 12l5 5L20 6',copy:'M9 8h12v13H9zM15 5V3H3v13h3',plot:'M3 3v18h18M6 15l4-5 4 3 7-9',
 reset:'M4 7h16M9 7V3h6v4M6 7l1 14h10l1-14M10 11v6M14 11v6',file:'M5 2h10l5 5v15H5zM15 2v6h5M9 12h7M9 16h7'}
const icon=(key,s=19)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${icons[key]}"/></svg>`;
const nav=[['home','Home'],['lezioni','Lezioni'],['esercizi','Esercizi'],['california','Laboratori'],['esame','Simula l’esame']];
const link=(href,name,key='',cls='btn')=>`<a class="${cls}" href="#${href}">${key?icon(key):''}${name}</a>`;
const btn=(action,name,key='',cls='btn')=>`<button class="${cls}" data-act="${action}">${key?icon(key):''}${name}</button>`;
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
let state={saved:[],done:{},exam:null},canSave=true;
try{Object.assign(state,JSON.parse(localStorage.getItem('eco-unibg-26')||'{}'))}catch{canSave=false}
function save(){try{localStorage.setItem('eco-unibg-26',JSON.stringify(state))}catch{canSave=false;notify('Salvataggio locale non disponibile.')}}
let timeout;
function notify(msg){$('#toast').textContent=msg;clearTimeout(timeout);timeout=setTimeout(()=>$('#toast').textContent='',2900)}
function show(title,html){modal.innerHTML=`<div class="row"><h2 id="modalName">${title}</h2><button class="square" aria-label="Chiudi" data-act="close">${icon('close')}</button></div>${html}`;if(!modal.open)modal.showModal()}
$('#menu').innerHTML=icon('menu');
$('#menu').onclick=()=>$('#menu').setAttribute('aria-expanded',String($('#nav').classList.toggle('open')));
$('#info').onclick=()=>show('Dati e privacy',`<p>Le schede rielaborano i materiali del corso. Il caso California usa statistiche calcolate sui dati di 420 distretti. Il simulatore OLS usa dati artificiali. I risultati degli esercizi, le risposte alla prova e i segnalibri restano in questo browser. Se usi un dispositivo condiviso, cancellali al termine della sessione.</p><p>Il sito non invia le risposte al docente né a ChatGPT. Se apri ChatGPT, scegli tu quale testo incollare. Sui browser compatibili, la funzione di lettura per ChatGPT restituisce solo il contenuto didattico della lezione o del quesito aperto. Evita dati personali o riservati.</p>${btn('erase','Cancella i dati locali','reset','btn outline')}`);
function header(tab){
 $('#nav').innerHTML=nav.map(([route,name])=>`<a href="#${route}" ${tab===route?'aria-current="page"':''}>${name}</a>`).join('');
 $('#savedLink').innerHTML=icon('save',21)+(state.saved.length?`<span>${state.saved.length}</span>`:'');
 $('#savedLink').className=tab==='salvati'?'active':'';
 if(!$('#tutor'))$('#menu').insertAdjacentHTML('beforebegin','<button id="tutor" class="btn outline" data-act="tutor">'+icon('chat')+'Tutor</button>');
 $('#nav').classList.remove('open');$('#menu').setAttribute('aria-expanded','false')
}
const mark=i=>`<button class="mark square" data-act="mark-${i}" aria-pressed="${state.saved.includes(i)}" aria-label="Salva argomento ${topics[i].title}">${icon('save',18)}</button>`;
const nDone=i=>topics[i].quiz.filter((_,k)=>state.done[i+'-'+k]).length;
const grid=(ids,quiz=false)=>ids.length?ids.map(i=>{let t=topics[i];return `<article class="card">${mark(i)}<a href="#${quiz?'quiz':'scheda'}/${i}">${art(i)}<div class="cap"><h3>${t.title}</h3><p>${t.desc}</p><div class="meta">${quiz?`<progress value="${nDone(i)}" max="3"></progress> ${nDone(i)} di 3 completati`:icon('book',16)+' Scheda di ripasso <span>·</span> '+icon('pen',15)+' '+(nDone(i)?nDone(i)+'/3 completati':'3 esercizi')}</div></div></a></article>`}).join(''):'<p class="empty">Nessun argomento trovato. Prova con un altro termine.</p>';
const ids=topics.map((_,i)=>i);
function home(){
 main.innerHTML=`<div class="hero"><div class="wrap split">
 <div class="head"><div class="eyebrow">Università degli Studi di Bergamo</div><h1>Econometria<br><em>applicata</em></h1>
 <p>Prof. Paolo Buonanno</p><div class="infoCourse">Laurea triennale in Economia · 48 ore</div>
 <div class="actions">${link('lezioni','Lezioni e dispense','book','btn cream')}${link('esercizi','Esercitati','pen','btn ghost')}</div></div>
 <div class="featured"><div id="heroChart">${californiaGraph()}</div>
 <div class="legend"><span>Retta OLS</span><span>Medie per fascia</span>${link('california','Esplora i dati','plot','smallBtn')}</div></div>
 </div></div>
 <section class="wrap catalog" id="argomenti"><div class="row"><h2>Moduli del corso</h2><label class="search">${icon('search',18)}<input type="search" id="search" aria-label="Cerca un argomento" placeholder="Cerca un argomento"></label></div><div class="cards" id="topicGrid">${moduleCards()}</div>${resources()}</section>`;
 $('#search').oninput=e=>{const q=e.target.value.trim();$('#topicGrid').className=q?'entries':'cards';$('#topicGrid').innerHTML=q?listLectures(1,24,'lezione',q)||'<p>Nessun risultato. Prova con un altro termine.</p>':moduleCards()}
}
function page(title,intro,html,small=false){
 main.innerHTML=`<div class="wrap inner ${small?'narrow':''}"><div class="crumb">${link('home','Home','','plain')} / ${title}</div><h1>${title}</h1>${intro?'<p class="intro">'+intro+'</p>':''}${html}</div>`
}
function lesson(i){
 const t=topics[i];page(t.title,t.intro,`<div class="actions">${link('quiz/'+i,'Esercitati','pen')}${btn('tutor','Chiedi al tutor','chat','btn outline')}${mark(i)}</div>
 <article class="paper lesson"><div class="equation">${t.formula}</div><p>${t.text}</p><h2>Un esempio</h2><p>${t.example}</p><aside>${t.caution}</aside>
 <div class="actions">${link('argomenti','Tutti gli argomenti','book','btn outline')}${link('quiz/'+i,'Vai agli esercizi','pen')}</div></article>`,true)
}
function quiz(i,k){
 const t=topics[i],q=t.quiz[k];
 page(t.title,'',`<div class="row steps"><span>Esercizio ${k+1} di 3</span><div class="actions">${t.quiz.map((_,j)=>link('quiz/'+i+'/'+j,j+1,'','step '+(k===j?'current':state.done[i+'-'+j]?'done':''))).join('')}</div></div>
 <div class="paper"><h2 class="question">${q[0]}</h2><form id="choices">${q[1].map((o,j)=>`<label class="opt"><input type="radio" name="ans" value="${j}" required> ${o}</label>`).join('')}
 <div class="actions"><button type="submit" class="btn">Verifica</button>${btn('hint','Suggerimento','','btn outline').replace('<button','<button type="button"')}</div>
 <div id="feedback" aria-live="polite"></div></form></div>
 <div class="row bottom">${link('scheda/'+i,'Ripassa la scheda','book','plain')}${btn('tutor','Chiedi un indizio','chat','plain')}</div>`,true);
 $('#choices').onsubmit=e=>{e.preventDefault();let ok=Number(new FormData(e.target).get('ans'))===q[2];
 if(ok){state.done[i+'-'+k]=true;save()}
 $('#feedback').innerHTML=`<aside class="${ok?'':'warn'}"><b>${ok?'Risposta corretta.':'Riprova.'}</b> ${ok?q[4]:q[3]}</aside><div class="actions">${ok?(k===2?link('esercizi','Tutti gli esercizi'):link('quiz/'+i+'/'+(k+1),'Prossimo esercizio')):btn('solution','Mostra lo svolgimento','','plain').replace('<button','<button type="button"')}</div>`};
 $('#choices').onchange=()=>$('#feedback').innerHTML=''
}
let seed=218,spread=1,hetero=0,resid=false;
function lab(){
 page('Laboratorio OLS','Quanto cambia la retta stimata se i prezzi delle case diventano più dispersi? Confronta più campioni di 76 abitazioni.',switchLab('laboratorio')+`<section class="paper lab"><div><div id="labChart"></div><div class="legend"><span>Retta OLS</span><span>Dati simulati</span></div></div>
 <div class="controls"><label>Dispersione degli errori <output id="vol"></output><input type="range" min="0" max="1.5" step=".05" value="${spread}" aria-label="Dispersione degli errori" id="spread"></label>
 <label><input id="hetero" type="checkbox" ${hetero?'checked':''}> Eteroschedasticità</label>
 <label><input id="resid" type="checkbox" ${resid?'checked':''}> Mostra i residui</label>
 ${btn('newlab','Nuovo campione','reload')}${btn('defaultlab','Ripristina i dati iniziali','','plain')}</div></section>
 <div class="paper explanation"><h2>Come leggere il grafico</h2><p id="interpret" aria-live="polite"></p><p>Nei dati simulati il prezzo in migliaia di euro è 27 + 1,93 × superficie + errore. Il cursore moltiplica gli stessi errori per un fattore comune. Con l’eteroschedasticità la loro dispersione tende ad aumentare con la superficie. Confronta la stima con 1,93 scegliendo più volte “Nuovo campione”.</p>${link('scheda/1','Ripassa i minimi quadrati','book','plain')}</div>`);
 $('#spread').oninput=e=>{spread=+e.target.value;updateLab()};$('#hetero').onchange=e=>{hetero=+e.target.checked;updateLab()};$('#resid').onchange=e=>{resid=e.target.checked;updateLab()};updateLab()
}
function updateLab(){
 let data=sample(seed,spread,hetero),{b,r}=fit(data);
 $('#labChart').innerHTML=chartSVG(data,false,resid);$('#vol').value=fmt(spread)+'×';
 $('#interpret').textContent='Per un metro quadrato in più, il prezzo previsto aumenta di '+fmt(b*1000,0)+' euro. La superficie spiega il '+fmt(r*100,1)+'% della variabilità dei prezzi in questo campione.'+(resid?' I segmenti verticali misurano la distanza tra ciascun prezzo osservato e quello previsto.':'')
}
function exam(){
 const ex=state.exam;
 if(!ex)return selectExam();
 if(ex.paper){const p=papers.find(p=>p.id===ex.paper);if(p)return showPaper(p);return page('Prova non disponibile','Riapri la versione con cui hai iniziato la simulazione per ritrovare le domande.',btn('restart','Cambia prova'),true)}
 page(ex.finished?'Correzione della prova':'Simula l’esame',ex.finished?'Confronta ipotesi, calcoli e interpretazione economica con le tracce di soluzione.':'Le risposte sono salvate in questo browser. Puoi interrompere e riprendere la prova.',`
 ${ex.items.map(([i,j],k)=>`<section class="paper exam"><h2>Domanda ${k+1}</h2><p>${getExamText([i,j])[0]}</p>${ex.finished?`<b>La tua risposta</b><p class="answer">${esc(ex.answers[k])||'Risposta non inserita.'}</p><aside><b>Traccia di soluzione</b><br>${getExamText([i,j])[1]}</aside><div class="row bottom">${link('lezione/'+j,lectures[j-1][0],'book','plain')}${btn('tutor-'+k,'Discuti con il tutor','chat','plain')}</div>`:`<textarea aria-label="Risposta ${k+1}" data-k="${k}" placeholder="Scrivi la tua risposta…" rows="5">${esc(ex.answers[k])}</textarea>`}</section>`).join('')}
 <div class="actions">${ex.finished?btn('download','Scarica la prova','file'):btn('finish','Concludi e correggi','check')}${btn('restart','Nuova prova','reload','btn outline')}</div>`,true);
 main.querySelectorAll('textarea').forEach(t=>t.oninput=()=>{ex.answers[t.dataset.k]=t.value;save()})
}
function download(){
 const ex=state.exam,txt=ex.paper?correctedText(papers.find(p=>p.id===ex.paper),ex):ex.items.map(([i,j],k)=>['Domanda '+(k+1),getExamText([i,j])[0],'La tua risposta',ex.answers[k]||'Senza risposta','Traccia di soluzione',getExamText([i,j])[1]].join('\n\n')).join('\n\n––––––––\n\n');
 let el=document.createElement('a');el.href=URL.createObjectURL(new Blob([txt],{type:'text/plain;charset=utf-8'}));el.download='Simulazione_Econometria.txt';el.click();setTimeout(()=>URL.revokeObjectURL(el.href),5000)
}
let route='',index=0,part=0,no=1;
function render(){
 clearInterval(examInterval);
 modal.close();
 let [raw,a,b]=location.hash.slice(1).split('/');route=raw||'home';index=topics[a]&&Number.isInteger(+a)?+a:0;part=[0,1,2].includes(+b)?+b:0;
 no=Number.isInteger(+a)&&+a>0&&+a<=24?+a:1;
 if(route==='modulo')no=Number.isInteger(+a)&&+a>=0&&+a<8?+a:0;
 const tab=['prova','quiz'].includes(route)?'esercizi':['modulo','lezione','scheda','dispense'].includes(route)?'lezioni':['stata','laboratorio'].includes(route)?'california':route==='argomenti'?'home':route;
 header(tab);
 switch(route){
 case 'scheda':lesson(index);break;
 case 'quiz':quiz(index,part);break;
 case 'esercizi':exercises();break;
 case 'salvati':savedLectures();break;
 case 'modulo':modulePage(no);break;
 case 'prova':testLesson(no);break;
 case 'lezione':reading(no);break;
 case 'lezioni':page('Lezioni e dispense','Il programma di 48 ore è articolato in otto moduli. Segui le lezioni in ordine oppure scegli un argomento.',resources()+modules.map(([title,desc,lo,hi],i)=>`<h2 class="more">${i+1}. ${title}</h2><div class="entries">${listLectures(lo,hi)}</div>`).join(''),true);break;
 case 'dispense':supplements();break;
 case 'california':california();break;
 case 'stata':stata();break;
 case 'laboratorio':lab();break;
 case 'esame':exam();break;
 default:home()
 }
 if(route==='argomenti')$('#argomenti').scrollIntoView();else window.scrollTo(0,0);
 main.focus({preventScroll:true});document.title=(main.querySelector('h1')?.innerText||'Econometria applicata').replace('\n',' ')+' · UniBg';
 if(!canSave)notify('Salvataggio locale non disponibile.')
}
document.addEventListener('click',async e=>{
 const el=e.target.closest('[data-act]');if(!el){if(e.target.closest('a')?.hash==='#argomenti'&&route==='argomenti')$('#argomenti').scrollIntoView();return}
 const [act,num]=el.dataset.act.split('-');
 switch(act){
 case 'mark':{let i=+num,add=!state.saved.includes(i);state.saved=add?[...state.saved,i]:state.saved.filter(j=>j!==i);save();
 if(route==='salvati')render();else{el.setAttribute('aria-pressed',String(add));header(route==='quiz'||route==='esercizi'?'esercizi':'lezioni')}
 notify(add?'Argomento salvato':'Segnalibro rimosso');break}
 case 'keep':{const k='L'+num,add=!state.saved.includes(k);state.saved=add?[...state.saved,k]:state.saved.filter(j=>j!==k);save();
 if(route==='salvati')render();else{el.setAttribute('aria-pressed',String(add));$('#savedLink').innerHTML=icon('save',21)+(state.saved.length?'<span>'+state.saved.length+'</span>':'')}
 notify(add?'Lezione salvata':'Segnalibro rimosso');break}
 case 'resetca':california();break;
 case 'do':saveDo(+num);break;
 case 'cmd':try{await navigator.clipboard.writeText(doFile(+num));notify('Codice copiato')}catch{let r=document.createRange();r.selectNodeContents(el.closest('details').querySelector('code'));let sel=window.getSelection();sel.removeAllRanges();sel.addRange(r);notify('Copia il testo selezionato')}break;
 case 'hint':$('#feedback').innerHTML='<aside>'+topics[index].quiz[part][3]+'</aside>';break;
 case 'solution':$('#feedback').innerHTML='<aside>'+topics[index].quiz[part][4]+'</aside>';break;
 case 'newlab':seed=Math.floor(Math.random()*1e7);updateLab();break;
 case 'defaultlab':seed=218;spread=1;hetero=0;resid=false;lab();break;
 case 'start':modal.close();createExam();window.scrollTo(0,0);break;
 case 'paper':startPaper(+num);break;
 case 'choose':state.exam=null;save();render();break;
 case 'restart':show('Cambia prova','<p>Le risposte attuali saranno cancellate. Vuoi tornare alla scelta della prova?</p><div class="actions">'+btn('choose','Torna alla scelta')+btn('close','Annulla','','btn outline')+'</div>');break;
 case 'finish':{let n=state.exam.answers.filter(s=>!s.trim()).length;show('Concludi la simulazione','<p>'+(n?'Risposte mancanti: '+n+'. ':'')+'Una volta aperte le soluzioni non potrai più modificare la prova.</p><div class="actions">'+btn('correct','Apri le soluzioni')+btn('close','Torna alla prova','','btn outline')+'</div>');break}
 case 'correct':state.exam.finished=true;save();render();break;
 case 'download':download();break;
 case 'tutor':tutor(num);break;
 case 'coursefile':downloadGuide();break;
 case 'copy':{const t=$(num==='rules'?'#rules':'#request');t.focus();t.select();try{await navigator.clipboard.writeText(t.value);el.textContent=num==='rules'?'Istruzioni copiate':'Richiesta copiata'}catch{el.textContent='Copia il testo selezionato'}break}
 case 'close':modal.close();break;
 case 'erase':show('Cancella i dati locali','<p>Vuoi eliminare segnalibri, progressi e risposte alla prova da questo browser?</p><div class="actions">'+btn('confirm','Elimina')+btn('close','Annulla','','btn outline')+'</div>');break;
 case 'confirm':state={saved:[],done:{},exam:null};save();render();break
 }
});
document.querySelector('.skip').onclick=e=>{e.preventDefault();main.focus();main.scrollIntoView()};
window.addEventListener('hashchange',render);render()

enableReader();
