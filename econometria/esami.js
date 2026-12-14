const practice={id:'nuova',title:'Prova di allenamento',cases:[
 {title:'Investimenti e consumi di energia',lesson:12,
 intro:'Nel 2025 alcune imprese sostituiscono i forni industriali. Un ricercatore vuole stimare l’effetto dell’intervento sul consumo di energia per unità di prodotto a fine anno. Conosce consumi, età degli impianti e settore nel 2024, volumi prodotti e ore di fermo nel 2025. Nuovo vale 1 per le imprese che hanno sostituito i forni.',
 model:'log(Consumo unitarioᵢ) = β₀ + β₁ Nuovoᵢ + Xᵢ′γ + uᵢ',
 parts:[
 ['Come specificheresti X per valutare l’effetto complessivo della sostituzione? Motiva le scelte.',
 'Consumi iniziali, età degli impianti e settore possono spiegare sia i consumi futuri sia la decisione di sostituzione. Userei il consumo unitario iniziale se disponibile. Per i consumi totali occorre considerare la scala produttiva. Volumi e fermi nel 2025 possono dipendere dalla sostituzione. Condizionare su di essi può escludere parte dell’effetto o indurre selezione.'],
 ['Come cambierebbe la tua lettura della stima se investissero soprattutto le imprese meglio gestite? E se investissero quelle che si aspettano un peggioramento dell’efficienza?',
 'Una gestione migliore che riduce i consumi anche senza investimento può rendere la stima troppo negativa. Un peggioramento atteso che aumenterebbe i consumi anche senza sostituzione spinge nel senso opposto. Contano le differenze che restano a parità di X.'],
 ['Un collega propone di spiegare la variazione del logaritmo del consumo unitario tra 2024 e 2025. Valuta la proposta.',
 'La differenza elimina gli effetti fissi additivi nei logaritmi. Potrebbero però cambiare il mix di prodotti, la manutenzione e i prezzi relativi degli input. Per confrontare le variazioni occorre difendere l’ipotesi di andamenti paralleli in assenza della sostituzione. Un picco temporaneo dei consumi nel 2024 può indurre a investire e generare un calo successivo anche senza intervento.'],
 ['Un sorteggio assegna una consulenza che incoraggia la sostituzione. Alcune imprese rifiutano. La consulenza comprende anche consigli sulla manutenzione. Quale effetto potresti stimare?',
 'Il confronto per assegnazione identifica l’effetto dell’offerta se il sorteggio è valido, gli esiti sono osservati e non vi sono interferenze. Per isolare la sostituzione tramite il rapporto di Wald servono anche un primo stadio, esclusione e monotonicità. La manutenzione può modificare i consumi a forni invariati e violare l’esclusione.']
 ]},
 {title:'Certificazione e fatturato',lesson:17,
 intro:'La tabella riporta stime OLS sullo stesso campione di 960 imprese. La dipendente è il logaritmo del fatturato nel 2025. Certificazione indica il conseguimento di una certificazione nel 2023. Estero indica la presenza sui mercati esteri nel 2022. Età è in anni e Qualità è un punteggio. Entrambe sono misurate nel 2022. Errori standard robusti tra parentesi.',
 table:[['Variabile','(1)','(2)','(3)','(4)'],['Certificazione','0,240 (0,030)','0,215 (0,028)','0,150 (0,025)','0,082 (0,022)'],['Estero','0,090 (0,025)','0,083 (0,024)','0,075 (0,021)','0,054 (0,019)'],['Età','—','0,012 (0,003)','0,010 (0,003)','0,009 (0,003)'],['Qualità','—','—','0,020 (0,004)','0,017 (0,004)'],['Canale di vendita 2025','No','No','No','Sì'],['R²','0,14','0,22','0,35','0,46']],
 parts:[
 ['Interpreta l’evoluzione del coefficiente di Certificazione. Che cosa puoi dedurre dal passaggio dalla seconda alla terza colonna?',
 'Il divario si riduce da 0,240 a 0,082 punti log. Le quattro stime distano più di tre errori standard da zero. Fra (2) e (3) si aggiunge solo Qualità. Poiché 0,215 − 0,150 è positivo e il coefficiente di Qualità è positivo, a parità di età ed Estero le imprese certificate avevano una qualità iniziale media maggiore. Con i coefficienti riportati il divario è 0,065 / 0,020 = 3,25 punti.'],
 ['Nella (3) confronta un’impresa certificata di 12 anni che non esportava con una di 8 anni non certificata che esportava. Il punteggio iniziale è identico.',
 'Prima meno seconda. Il divario nel log previsto è 0,150 − 0,075 + 4 × 0,010 = 0,115. La media geometrica prevista è maggiore del 12,2% circa, ossia 100 × [exp(0,115) − 1]. L’approssimazione lineare è 11,5%. Il divario riflette tutte le differenze fra i profili.'],
 ['Quale colonna useresti per valutare il rendimento complessivo della certificazione? Motiva in base alla sequenza temporale.',
 'La (3) confronta unità simili rispetto ai fattori iniziali osservati. La certificazione potrebbe aprire nuovi canali di vendita. In quel caso la (4) tiene fisso un meccanismo attraverso il quale cambia il fatturato. Per leggere causalmente la (3) occorre ancora escludere selezione residua, per esempio per capacità imprenditoriale.'],
 ['Il direttore commerciale preferisce la (4) per il suo R². Per quali scopi può essere utile? Come valuteresti la scelta?',
 'Può descrivere meglio i fatturati entro il campione. Per una previsione occorre prima sapere se il canale è già noto quando si formula la previsione, poi confrontare gli errori su dati nuovi. Nei modelli annidati l’aumento di R² non risolve il problema dell’identificazione.']
 ]},
 {title:'Rinnovo di un abbonamento',lesson:21,
 intro:'Rinnovo vale 1 se il cliente rinnova il contratto. Mesi misura la durata del rapporto, Assistenza indica se il cliente ha ricevuto una chiamata e Ritardi conta i ritardi nelle consegne.',
 model:'Rinnovo previsto = 0,20 + 0,015 Mesi + 0,12 Assistenza − 0,04 Ritardi',
 parts:[
 ['Confronta A (24 mesi, chiamata, tre ritardi) e B (12 mesi, nessuna chiamata, un ritardo). Spiega la differenza.',
 'Per A si ottiene 0,20 + 0,36 + 0,12 − 0,12 = 0,56. Per B si ottiene 0,20 + 0,18 − 0,04 = 0,34. I 22 punti percentuali di differenza derivano dai mesi (+18), dalla chiamata (+12) e dai due ritardi in più (−8).'],
 ['Un cliente ha 50 mesi di anzianità, ha ricevuto la chiamata e non ha subito ritardi. Quale previsione comunicheresti?',
 'Si ottiene 1,07. Non lo comunicherei come probabilità. Verificherei la presenza di clienti comparabili nel campione e valuterei specificazioni non lineari e la loro calibrazione nei profili di interesse.'],
 ['Il responsabile propone di chiamare tutti per aumentare i rinnovi di 12 punti percentuali. Valuta la previsione.',
 'Se si contattano i clienti che hanno segnalato di voler lasciare il servizio, le due categorie hanno propensioni di partenza diverse. Il coefficiente è condizionale e può sottostimare un beneficio. La direzione dipende dal criterio di selezione. Si potrebbe sorteggiare la chiamata fra clienti eleggibili.'],
 ['Che cosa cambierebbe stimando un logit? Come valuteresti la precisione della stima nel modello lineare?',
 'Con il logit la differenza di probabilità dovuta al passaggio da zero a uno dipende dal profilo e le previsioni restano tra zero e uno. La selezione delle chiamate rimane. Con esito binario e media correttamente specificata, la varianza condizionata è p(1 − p). Userei errori standard robusti con clienti indipendenti. Senza errori standard non posso valutare la precisione.']
 ]},
 {title:'Formazione e reddito',lesson:22,
 intro:'Un centro per l’impiego sorteggia gli aventi diritto a un posto riservato in un corso. Fra gli assegnatari il 62% frequenta, fra gli altri il 42%. Il reddito annuo medio successivo è rispettivamente di 21.400 e 20.200 euro. La differenza stimata con OLS fra partecipanti e non partecipanti, a parità di caratteristiche osservate, è di 3.800 euro.',
 parts:[
 ['Come sfrutteresti il sorteggio per valutare l’effetto della frequenza? Confronta la stima con OLS.',
 'La disponibilità del posto aumenta la frequenza di 0,20 e il reddito medio di 1.200 euro annui. Il rapporto è 1.200 / 0,20 = 6.000 euro annui. Supera OLS di 2.200 euro. Il confronto non basta a quantificare la distorsione di OLS.'],
 ['Per chi vale il risultato? Precisa le condizioni necessarie.',
 'Con sorteggio indipendente dagli esiti e dalle decisioni potenziali, primo stadio non nullo, esclusione, monotonicità e assenza di interferenze, la stima riguarda chi frequenta grazie al posto riservato. OLS può riflettere selezione e gli effetti possono variare tra persone.'],
 ['Il centro invia anche i nominativi dei vincitori alle imprese del territorio. Che cosa comporta per la stima?',
 'Se la segnalazione fa aumentare il reddito a parità di frequenza, viene meno l’esclusione. Con effetto additivo medio positivo e primo stadio positivo il rapporto sovrastima il beneficio della sola frequenza. Il confronto fra sorteggiati e altri resta informativo sull’offerta nel suo insieme.'],
 ['Si osserva il reddito del 90% degli assegnatari e del 98% degli altri. Quali verifiche faresti?',
 'Confronterei i profili iniziali di chi rimane e di chi manca per gruppo, la partecipazione e i motivi della mancata risposta. Cercherei dati amministrativi. La selezione può alterare la comparabilità, ma i tassi non danno da soli il verso della distorsione. Calcolerei quanto cambiano le conclusioni sotto diverse ipotesi sui redditi mancanti.']
 ]}
]};
const papers=typeof examExamples==='function'?[...examExamples(),practice]:[practice];
function caseText(c){return [c.intro,c.model,c.table?.map(r=>r.join(' | ')).join('\n')].filter(Boolean).join('\n')}
function practiceText(){return ['Simulazione originale · Dati di esercitazione · 60 minuti','Motiva ogni risposta. Mostra i passaggi e interpreta i risultati.',...practice.cases.map((c,i)=>['Domanda '+(i+1),caseText(c),...c.parts.map(([q],j)=>(j+1)+'. '+q)].join('\n'))].join('\n\n')}
function flatCases(p){return p.cases.flatMap((c,i)=>c.parts.map(([q,a],j)=>({c,i,j,q,a})))}
function partContext(k){
 const {c,i,j,q}=flatCases(papers.find(p=>p.id===state.exam.paper))[k];
 return {title:'Domanda '+(i+1)+' · Punto '+(j+1),ask:q,hint:'Quali dati del caso servono per rispondere? Distingui quello che puoi calcolare dalle ipotesi necessarie per interpretarlo.',example:'',background:caseText(c)+'\nSimulazione conclusa. Chiedimi di riportare il mio tentativo prima di commentarlo. Non attribuire voti ufficiali.'}
}
function selectExam(){
 const cards=papers.map((p,i)=>`<section class="paper choice"><div class="kicker">${p.id==='nuova'?'Dati di esercitazione':'Esempio del docente · Testo adattato'} · ${flatCases(p).length} punti</div><h2>${p.title}</h2><p>${p.cases.map(c=>c.title).join(' · ')}</p><div class="actions">${btn('paper-'+i,'Inizia la prova','pen')}${p.pdf?'<a class="plain" download="'+p.id+'.pdf" href="data:application/pdf;base64,'+p.pdf+'">Scarica il PDF originale</a>':''}</div></section>`).join('');
 page('Simula l’esame','Quattro domande aperte. Motiva sempre le risposte e interpreta ogni risultato numerico.',`<label class="clockChoice"><input type="checkbox" id="timed" checked> Mostra il conto alla rovescia di 60 minuti</label><p class="note">Il tempo continua a scorrere se lasci la pagina. Alla scadenza puoi completare la prova. Le tracce di correzione compaiono solo quando la concludi.</p>${cards}<details class="paper"><summary>Ripasso breve con quattro quesiti casuali</summary><p>Un quesito per blocco di lezioni, senza limite di tempo.</p>${btn('start','Inizia il ripasso','book','btn outline')}</details>`,true)
}
function startPaper(i){
 const p=papers[i];state.exam={paper:p.id,answers:flatCases(p).map(()=>''),deadline:$('#timed').checked?Date.now()+3600000:0,finished:false};save();render()
}
let examInterval;
function clockValue(t){const s=Math.ceil((t-Date.now())/1000);return s<=0?'Tempo scaduto · Puoi proseguire':[Math.floor(s/60),s%60].map(x=>String(x).padStart(2,'0')).join(':')}
function examTable(rows){
 return '<div class="examTable" tabindex="0"><table><caption>Stime OLS ed errori standard robusti</caption>'+rows.map((r,i)=>'<tr>'+r.map((v,j)=>i&&j?'<td>'+esc(v).replace(' (','<br>(')+'</td>':'<th scope="'+(i?'row':'col')+'">'+esc(v)+'</th>').join('')+'</tr>').join('')+'</table></div>'
}
function showPaper(p){
 const ex=state.exam;let k=0;
 const cards=p.cases.map((c,i)=>`<section class="paper exam long"><div class="kicker">Domanda ${i+1} di 4</div><h2>${c.title}</h2><p>${esc(c.intro)}</p>${c.model?'<div class="equation">'+esc(c.model)+'</div>':''}${c.table?examTable(c.table):''}
 ${c.parts.map(([q,a],j)=>{const ix=k++;return `<div class="casePart"><p id="item${ix}"><b>${i+1}.${j+1}</b> ${esc(q)}</p>${ex.finished?`<b>La tua risposta</b><p class="answer">${esc(ex.answers[ix])||'Risposta non inserita.'}</p><aside><b>Traccia di ragionamento</b><br>${esc(a)}</aside>${btn('tutor-'+ix,'Discuti questo punto','chat','plain')}`:`<textarea rows="4" data-k="${ix}" aria-labelledby="item${ix}" placeholder="Motiva la risposta…">${esc(ex.answers[ix])}</textarea>`}</div>`}).join('')}${ex.finished?link('lezione/'+c.lesson,'Ripassa la lezione '+c.lesson,'book','plain'):''}</section>`).join('');
 page(ex.finished?'Correzione della prova':p.title,ex.finished?'Le soluzioni sono proposte di ragionamento per l’autovalutazione. Non costituiscono una griglia ufficiale di valutazione.':'Motiva ogni risposta. Spiega il significato economico dei calcoli e le ipotesi che usi.',`<div class="examBar"><span id="counter"></span>${ex.deadline&&!ex.finished?'<b id="timer" role="timer"></b>':''}</div>${cards}<div class="actions">${ex.finished?btn('download','Scarica la prova','file'):btn('finish','Concludi e correggi','check')}${btn('restart','Cambia prova','reload','btn outline')}</div>`,true);
 const update=()=>$('#counter').textContent=ex.answers.filter(s=>s.trim()).length+' risposte su '+ex.answers.length;
 update();main.querySelectorAll('textarea').forEach(t=>t.oninput=()=>{ex.answers[t.dataset.k]=t.value;save();update()});
 if(ex.deadline&&!ex.finished){const tick=()=>{$('#timer').textContent=clockValue(ex.deadline);if(Date.now()>=ex.deadline)clearInterval(examInterval)};examInterval=setInterval(tick,1000);tick()}
}
function correctedText(p,ex){return p.cases.map((c,i)=>['Domanda '+(i+1)+' · '+c.title,caseText(c),...flatCases(p).map(({i:id,j,q,a},k)=>id===i?[(j+1)+'. '+q,'Risposta',ex.answers[k]||'Mancante','Traccia orientativa',a].join('\n'):'').filter(Boolean)].join('\n\n')).join('\n\n')}
