// Le domande guidano il primo tentativo. Si riferiscono alla domanda iniziale di ogni lezione.
const firstSteps=[
 'Immagina che il distretto assuma dieci docenti. Con quale punteggio dovresti confrontare quello che osserverai dopo le assunzioni?',
 'Due distretti hanno 100 e 900 alunni. Quale peso assegni al primo se estrai un distretto a sorte? E se estrai un alunno?',
 'A parità di dispersione dei voti, che cosa succede all’errore standard della media se quadruplichi il numero di osservazioni indipendenti?',
 'Sotto l’ipotesi di medie uguali, quale divario ti aspetti? Per giudicare se 7,37 è molto o poco, di quale altra informazione hai bisogno?',
 'Considera tre distretti con rapporti pari a 15, 19 e 20. Quali tratteresti come simili usando la soglia? Quali sono più vicini tra loro?',
 'Calcola il punteggio previsto per STR pari a 19 e poi a 20. In quali unità esprimi la differenza?',
 'Se esprimessi ogni punteggio in centinaia di punti, come cambierebbero i residui? Che cosa accadrebbe al SER?',
 'Nella regressione con costante la somma dei residui è zero. Che relazione ne segue fra la media dei valori osservati e quella dei valori previsti?',
 'Se le famiglie si selezionano nei distretti in base a caratteristiche che non osservi, cosa cambia quando aumenti il campione?',
 'Scrivi prima il valore della pendenza sotto l’ipotesi nulla. Di quanti errori standard se ne discosta la stima?',
 'Immagina di tracciare una fascia che contiene i consumi delle famiglie a ogni livello di reddito. Dove ti aspetti che sia più larga?',
 'Sottrai la pendenza con PctEL da quella senza PctEL. Sapendo che il coefficiente di PctEL è negativo, quale segno deve avere la sua covarianza con STR?',
 'Scrivi le previsioni per due distretti con lo stesso PctEL e valori diversi di STR. Quali termini si cancellano nella differenza?',
 'Aggiungi alla regressione una variabile quasi identica a una già presente. Quanto è facile distinguere il contributo di ciascuna?',
 'Calcola separatamente il centro dell’intervallo e il suo margine di errore. Quale dei due dipende dall’errore standard?',
 'Quante restrizioni impone l’ipotesi nulla? Pensa a due regressori molto correlati. Che cosa trascureresti guardando i due test t separatamente?',
 'Sostituisci X + 1 e poi X nella funzione quadratica. Nella differenza rimane un termine che dipende dal reddito iniziale?',
 'Scrivi la previsione per D = 0 e quella per D = 1. In ognuna confronta H = 1 con H = 0.',
 'Immagina uno Stato che mantiene invariata l’accisa per dieci anni. Quanto vale lo scarto dalla propria media in ciascun anno?',
 'Se tutti gli Stati aumentassero l’accisa dello stesso importo nello stesso anno, quale effetto fisso assorbirebbe questa variazione?',
 'Se il rapporto tra rata e reddito aumenta da 0,30 a 0,40, di quanto varia la probabilità prevista? Converti il risultato in punti percentuali.',
 'Disegna il percorso dallo strumento alle ore di studio e da queste al voto. Lo strumento potrebbe influenzare il voto anche per un’altra via?',
 'L’imposta potrebbe aumentare proprio negli Stati in cui cambiano le preferenze dei fumatori. Quale condizione dello strumento sarebbe in dubbio?',
 'Scegli un distretto finanziato e scrivi i suoi due esiti potenziali per lo stesso anno. Quale dei due puoi osservare?'
];
const pluginFile='Tutor_Econometria_studenti.zip';
const studyRules='Aiutami a studiare Econometria applicata al secondo anno di Economia. Rispondi in italiano. Usa i materiali del corso che ti fornisco. Cita il numero della lezione solo se compare nei materiali. Se mancano dati o ipotesi, chiedimeli. Distingui gli esempi inventati dai risultati del corso. Parti da una domanda breve e attendi il mio tentativo. Poi discutiamo il primo passaggio incerto, controllando unità di misura e ipotesi. Prima di attribuire un effetto causale a una stima chiedimi quale confronto lo identifica. Se chiedo una simulazione, proponi quattro casi originali in 60 minuti. Prepara quattro punti per caso, includendo una tabella OLS con errori standard, e correggi solo alla fine. Non svolgere prove valutate al posto mio.';
function guideFile(){
 return ['Econometria applicata | Università degli studi di Bergamo | Paolo Buonanno',
  'Schede di ripasso del sito. La lezione 24 sviluppa il programma. Per i riferimenti ai capitoli si veda Stock e Watson, Introduzione all’econometria, 5ª edizione italiana.',
  ...lectures.map((l,i)=>['Lezione '+(i+1)+' · '+l[0],l[1].startsWith('App')?l[1]:'Cap. '+l[1],l[2],l[3],l[4],l[5],'Per esercitarti',firstSteps[i]].join('\n')),
  practiceText(),
  'Dispense integrative · Sintesi',...sheets.map(s=>s.slice(0,5).join('\n')),
  'Laboratori Stata · I primi tre richiedono il file caschool.csv del corso.',...labs.map((l,i)=>[l[0]+' · Lezioni '+l[1],l[2],doFile(i)].join('\n'))
 ].join('\n\n');
}
function downloadGuide(){
 const a=document.createElement('a');
 a.href=URL.createObjectURL(new Blob([guideFile()],{type:'text/plain;charset=utf-8'}));
 a.download='Econometria_schede.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000);
}
function getLessonMaterial(n,exercise=false){
 const l=lectures[n-1];
 const data={lezione:n,titolo:l[0],domanda:l[2],concetto:l[3],formula:l[4]};
 if(exercise)return {lezione:n,titolo:l[0],esercizio:l[6],opzioni:l[7].slice(),indizio:l[9]};
 return {...data,esempio:l[5],primoPasso:firstSteps[n-1]};
}
// Solo sul sito HTTPS e solo per la lezione o il quesito aperto. Nessun accesso alle risposte.
let siteReader=false;
async function enableReader(){
 if(typeof privateRefs!=='undefined'||location.protocol!=='https:'||typeof document.modelContext?.registerTool!=='function')return;
 try {
  await document.modelContext.registerTool({
   name:'leggi_lezione_econometria',
   description:'Consulta la scheda di Econometria applicata o il quesito a scelta multipla aperto. Disponibile soltanto nelle pagine Lezione ed Esercizio.',
   inputSchema:{type:'object',properties:{},additionalProperties:false},
   annotations:{readOnlyHint:true},
   execute:async()=>['lezione','prova'].includes(route)?getLessonMaterial(no,route==='prova'):{disponibile:false}
  });
  siteReader=true;
 }catch{siteReader=false}
}
function studyContext(n,origin,question){
 const l=lectures[n-1];
 let title='Lezione '+n+' · '+l[0],ask=l[2],hint=firstSteps[n-1],example=l[5],background=l[3]+'\n'+l[4];
 if(origin==='prova'){
  ask=l[6];hint=l[9];example='';background='Opzioni: '+l[7].join(' / ');
 }else if(origin==='esame'&&question!==undefined){
  if(state.exam.paper)return partContext(question);
  ask=getExamText(state.exam.items[question])[0];hint='Prova a ricostruire il passaggio che ti ha dato più difficoltà. Quale ipotesi hai usato?';example='';background='Simulazione conclusa. Chiedimi di riportare il mio tentativo prima di commentarlo.';
 }else if(origin==='quiz'||origin==='scheda'){
  const t=topics[index],q=t.quiz[part];title=t.title;
  if(origin==='quiz'){ask=q[0];hint=q[3];example='';background='Opzioni: '+q[1].join(' / ')}
  else{ask=t.intro;hint=t.caution;example=t.example;background=t.formula}
 }else if(origin==='laboratorio'){
  title='Laboratorio OLS';ask='Come interpreti la pendenza della retta?';hint='Controlla se il prezzo è espresso in euro o in migliaia di euro.';background=$('#interpret').textContent;example=background;
 }else if(origin==='california'){
  title='Laboratorio California';background='La pendenza di STR passa da −2,28 a −1,10 quando includo PctEL. '+$('#comment').textContent;
 }
 return {title,ask,hint,example,background};
}
function studyPanel(n,origin,question){
 const c=studyContext(n,origin,question);
 const prompt=studyRules+'\n\n'+c.title+'\n'+c.background+'\n\n'+c.ask;
 const compatible=siteReader&&['lezione','prova'].includes(origin);
 return `<div class="coachQ"><strong>${esc(c.ask)}</strong>
 <details ${['prova','quiz'].includes(origin)?'open':''}><summary>Mostra un indizio</summary>${esc(c.hint)}</details>
 ${c.example?'<details><summary>Confronta con l’esempio</summary>'+esc(c.example)+'</details>':''}</div>
 ${compatible?'<aside>Nel browser di ChatGPT puoi chiedere «Leggi la scheda aperta e guidami con una domanda alla volta». Se hai il plugin del corso, selezionalo nella chat. Lo strumento legge solo il testo didattico della pagina.</aside>':''}
 <details class="coachOption"><summary>Continua in ChatGPT</summary>
 <p>Copia il testo e incollalo nella tua chat. Se hai già il plugin del corso, selezionalo prima di inviare la richiesta. Puoi procedere anche senza plugin.</p>
 <label for="request">Richiesta modificabile</label><textarea rows="6" id="request">${esc(prompt)}</textarea>
 <div class="actions">${btn('copy','Copia richiesta','copy')}<a class="btn outline" href="https://chatgpt.com/" target="_blank" rel="noopener noreferrer">Apri ChatGPT</a></div>
 <p class="note">Il pulsante apre una nuova scheda. Nessun testo viene inviato automaticamente.</p></details>
 <details class="coachOption"><summary>Installa il tutor del corso in ChatGPT</summary>
 <p>La copia per gli studenti contiene le schede del corso e una simulazione. La disponibilità dell’importazione dipende dall’account.</p>
 <a class="btn" download="Tutor_Econometria_studenti.zip" href="${pluginFile}">${icon('file')}Scarica il plugin ZIP</a>
 <ol><li>Conserva lo ZIP senza estrarlo. Apri <a class="coachLink" href="https://chatgpt.com/plugins" target="_blank" rel="noopener noreferrer">Plugin in ChatGPT</a> sul web.</li>
 <li>Se compare «Aggiungi file ZIP» (Add ZIP file), seleziona il file scaricato e segui le indicazioni. Se manca questa voce, usa il progetto personale descritto sotto.</li>
 <li>Apri una nuova chat, seleziona il tutor di Econometria applicata e chiedi «Qual è il titolo della lezione 12? Aiutami a ragionare sul suo esempio senza anticiparmi la soluzione».</li></ol>
 <p class="note">La copia va aggiornata manualmente. Il sito non installa nulla sul tuo account.</p></details>
 <details class="coachOption"><summary>Usa tutte le lezioni in un progetto personale</summary>
 <ol><li>Scarica le sintesi delle 24 lezioni e delle tre dispense, una simulazione e il codice dei cinque laboratori Stata.</li>
 <li>In <a class="coachLink" href="https://chatgpt.com/" target="_blank" rel="noopener noreferrer">ChatGPT</a> crea un progetto privato e aggiungi il file come fonte.</li>
 <li>Incolla il testo qui sotto nelle istruzioni del progetto. Avvia una chat nel progetto indicando la lezione che vuoi ripassare.</li></ol>
 <p class="note">Il file contiene materiale di studio, senza risposte personali. È una copia. Se il corso cambia, sostituiscila con la versione aggiornata.</p>
 <div class="actions">${btn('coursefile','Scarica le schede','file')}</div>
 <label for="rules">Istruzioni del progetto</label><textarea readonly id="rules" rows="4">${esc(studyRules)}</textarea>${btn('copy-rules','Copia istruzioni','copy','btn outline')}</details>`;
}
function tutor(question){
 if(route==='esame'&&state.exam&&!state.exam.finished){
  show('Simulazione in corso','<p>Al termine della prova potrai discutere ciascuna domanda con il tutor.</p>'+btn('close','Torna alla prova'));return
 }
 const fixed=['quiz','scheda','laboratorio','california','prova','lezione'].includes(route)||question!==undefined;
 const n=question!==undefined&&!state.exam.paper&&state.exam.items[question][0]==='L'?state.exam.items[question][1]:
  route==='california'?12:route==='modulo'?modules[no][2]:['prova','lezione'].includes(route)?no:1;
 const selector=fixed?'<div class="kicker">'+esc(studyContext(n,route,question).title)+'</div>':
  '<label for="coachLesson">Scegli la lezione</label><select id="coachLesson">'+lectures.map((l,i)=>'<option value="'+(i+1)+'" '+(n===i+1?'selected':'')+'>'+(i+1)+' · '+esc(l[0])+'</option>').join('')+'</select>';
 show('Tutor di econometria',`<div class="coach">${selector}<div id="coachBody">${studyPanel(n,route,question)}</div>
 <p class="note">Gli indizi sul sito sono già scritti e funzionano senza account. Il dialogo con il tutor si svolge in ChatGPT.</p></div>`);
 modal.scrollTop=0;
 if(!fixed)$('#coachLesson').onchange=e=>$('#coachBody').innerHTML=studyPanel(+e.target.value,'lezioneScelta');
}
