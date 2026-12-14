const sheets=[
 ['Statistica per l’econometria','Lezioni 2 e 3','Per misurare la variabilità dei punteggi dei distretti usa la deviazione standard. Per quantificare quanto varierebbe una media tra campioni indipendenti usa il suo errore standard.','Con n = 420, s = 19,05 e una media di 654,16, l’errore standard stimato è 0,93. Un intervallo al 95% con approssimazione normale va da 652,34 a 655,98. Non contiene il 95% dei punteggi individuali.','Che cosa accade alla precisione se intervisti altri studenti degli stessi distretti?','Le osservazioni dello stesso distretto possono condividere shock. Per l’inferenza sulle medie distrettuali conta soprattutto il numero di distretti indipendenti.',3],
 ['Valore-p e intervalli di confidenza','Lezioni 4 e 10','Prima di osservare la stima scegli la soglia e la direzione del test. Un errore di primo tipo consiste nel rifiutare una nulla vera. La potenza è la probabilità di rifiutare la nulla sotto una precisa alternativa.','Nell’esempio sul salario in logaritmi, la stima per un anno di istruzione è 0,05 con SE = 0,02. Per la nulla di coefficiente zero ottieni t = 2,5. Con riferimento normale il valore-p bilaterale è circa 0,0124 e l’intervallo al 95% è [0,0108; 0,0892].','Puoi affermare che la probabilità di un coefficiente nullo è 1,24%?','No. Il valore-p è calcolato assumendo vera la nulla. Indica la probabilità di osservare una statistica almeno altrettanto estrema sotto quella ipotesi e le altre assunzioni del test.',4],
 ['Varianza condizionata ed errori standard','Lezione 11','Nel confronto fra due gruppi, la precisione della differenza dipende dalle rispettive varianze e numerosità. Se le varianze differiscono, imporre una varianza comune può alterare gli errori standard.','Nel modello di consumo della dispensa il coefficiente del reddito è 0,62. Passando da SE = 0,05 a SE robusto = 0,09, l’intervallo al 95% si amplia da [0,522; 0,718] a [0,444; 0,796].','Un test di White che non rifiuta rende superflua la stima robusta?','No. Il test può avere potenza limitata. Esamina anche la forma della media condizionata e la struttura del campionamento. Con dipendenza entro gruppi può servire una correzione per cluster.',11]
];
const startDo=`* Avvia in una sessione di Stata 16 o successiva.
* Il file usa un frame temporaneo. I dati iniziali restano nel loro frame.
version 16
tempname lab
frame create \`lab'
frame change \`lab'
`;
const caschool=`* Esegui nella cartella che contiene caschool.csv del corso.
import delimited using "caschool.csv", delimiters(";") varnames(1) case(lower) stringcols(_all)
destring testscr str el_pct avginc meal_pct expn_stu, replace dpcomma
assert _N == 420
assert !missing(testscr, str, el_pct, avginc, meal_pct, expn_stu)
`;
const labs=[
 ['Statistiche descrittive e test','1–4','Usa il file caschool.csv del corso, con separatore punto e virgola e virgola decimale. Esegui il file dalla cartella dei dati.',caschool+`
summarize testscr str el_pct
correlate testscr str el_pct
generate byte alto = str >= 20
tabulate alto
tabstat testscr, by(alto) statistics(n mean sd)
ttest testscr, by(alto) unequal`,
 'Controlla quale gruppo compare per primo nel test. Cosa accade se inverti i codici?',
 'Il gruppo 0 ha 238 distretti e media 657,35. Il gruppo 1 ne ha 182 e media 649,98. Invertendo i codici, differenza e statistica t cambiano segno. Il valore-p bilaterale resta lo stesso.'],
 ['Regressione semplice e multipla','5–16','Usa caschool.csv. Confronta le stime sullo stesso campione e osserva il grafico dei residui.',caschool+`
twoway (scatter testscr str) (lfit testscr str)
regress testscr str
predict double residuo, residuals
scatter residuo str, yline(0)
regress testscr str, vce(robust)
regress testscr str el_pct, vce(robust)
regress testscr str el_pct expn_stu, vce(robust)
test str expn_stu`,
 'Perché il coefficiente di STR cambia quando inserisci el_pct ma resta uguale passando agli errori standard robusti?',
 'Cambiando solo la formula della varianza mantieni la stessa retta. Con il controllo per el_pct la stima di STR passa da −2,280 a −1,101. Il test finale riguarda insieme STR e spesa per studente, dato el_pct.'],
 ['Controlli e forme funzionali','12–18','Usa caschool.csv. In Stata c. indica una variabile continua e i. una categoriale. Il doppio cancelletto include i termini principali e la loro interazione.',caschool+`
generate byte histr = str >= 20
generate byte hiel = el_pct >= 10
regress testscr i.histr##i.hiel, vce(robust)
margins histr#hiel
margins, dydx(histr) at(hiel=(0 1))
regress testscr c.avginc##c.avginc, vce(robust)
margins, dydx(avginc) at(avginc=(10 20 30))
generate double lninc = ln(avginc)
regress testscr lninc, vce(robust)`,
 'Come cambia il divario tra distretti ad alto e basso STR quando la quota di alunni che imparano l’inglese raggiunge il 10%?',
 'Il divario passa da circa −1,91 a −5,40 punti. La differenza fra i divari è il coefficiente dell’interazione. Per la specificazione quadratica osserva come la derivata varia con il reddito.'],
 ['Panel ed effetti fissi','19–20','Esempio autonomo con dati simulati per 48 Stati e 7 anni. Il codice riproduce il tipo di confronto della lezione sulla mortalità stradale.',`set seed 2913
set obs 336
generate state = ceil(_n/7)
bysort state: generate year = 1981 + _n
bysort state (year): generate double a = rnormal() if _n == 1
by state: replace a = a[1]
generate double beertax = 2 + .35*a + .05*(year-1982) + .25*rnormal()
generate double vfrall = 4 - .6*beertax + a + .04*(year-1982) + .2*rnormal()
xtset state year
xtsum vfrall beertax
regress vfrall beertax, vce(cluster state)
xtreg vfrall beertax, fe vce(cluster state)
xtreg vfrall beertax i.year, fe vce(cluster state)
testparm i.year`,
 'Quale componente della simulazione spiega il problema del modello pooled?',
 'La caratteristica a è costante entro Stato e compare sia nell’accisa sia nella mortalità. Gli effetti fissi di Stato la assorbono. Gli effetti di anno assorbono la tendenza comune. Il valore usato per generare il coefficiente è −0,6.'],
 ['Probabilità e variabili strumentali','21–23','Due esercizi con dati simulati. Il primo confronta le probabilità di rifiuto. Nel secondo lo strumento z sposta x, mentre u genera endogeneità.',`set seed 4823
set obs 2000
generate double rapporto = .1 + .6*runiform()
generate byte rifiuto = (-2.26 + 2.74*rapporto + rnormal() > 0)
regress rifiuto rapporto, vce(robust)
margins, at(rapporto=(.3 .4))
logit rifiuto rapporto, vce(robust)
margins, at(rapporto=(.3 .4))
probit rifiuto rapporto, vce(robust)
margins, at(rapporto=(.3 .4))
generate double z = rnormal()
generate double u = rnormal()
generate double x = .8*z + .7*u + rnormal()
generate double y = 2 - 1.1*x + u
regress y x, vce(robust)
ivregress 2sls y (x = z), vce(robust)
estat firststage`,
 'Confronta le probabilità previste e poi le due stime della pendenza di x. Quale relazione giustifica lo strumento?',
 'Nel primo esercizio confronta differenze di probabilità, perché le scale dei coefficienti variano. Nel secondo z è indipendente da u e influenza x. La stima IV dovrebbe avvicinarsi a −1,1, mentre OLS risente della correlazione positiva fra x e u.']
];
function doFile(i){return startDo+'\n'+labs[i][3]+'\n'}
function switchLab(tab){return '<div class="actions switches">'+[['california','California'],['laboratorio','Simulatore OLS'],['stata','Laboratori Stata']].map(([k,l])=>link(k,l,'',k===tab?'btn':'btn outline')).join('')+'</div>'}
function stata(){
 page('Laboratori Stata','Cinque attività aggiuntive alle 48 ore di lezione. Per le prime tre occorre il file caschool.csv del corso. Le altre generano i dati in Stata.',switchLab('stata')+`<p class="note">Puoi leggere il codice e confrontare i risultati anche senza Stata. Per eseguire i file .do occorre Stata 16 o successivo. Avviali per intero in una sessione di lavoro separata.</p>`+labs.map(([title,range,intro,code,q,r],i)=>`<details class="paper guide" id="lab${i+1}"><summary><span>Laboratorio ${i+1} · Lezioni ${range}</span>${title}</summary><p>${intro}</p><pre><code>${esc(doFile(i))}</code></pre><div class="actions">${btn('do-'+i,'Scarica .do','file','btn outline')}${btn('cmd-'+i,'Copia codice','copy','btn outline')}</div><h3>${q}</h3><details><summary>Confronta la tua interpretazione</summary><p>${r}</p></details></details>`).join(''),true)
}
function supplements(){
 page('Dispense integrative','Tre guide per lo studio tratte dalle dispense del corso. Per ogni argomento trovi un’applicazione e una domanda di verifica.',sheets.map(([title,r,body,eg,q,a,n],i)=>`<section class="paper"><div class="kicker">Dispensa ${i+1} · ${r}</div><h2>${title}</h2><p>${body}</p><p>${eg}</p><details><summary>${q}</summary><p>${a}</p></details>${link('lezione/'+n,'Riprendi la lezione '+n,'book','plain')}</section>`).join(''),true)
}
