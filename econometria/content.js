const topics=[
{
 title:"Dati e correlazione",desc:"Media, variabilità e relazioni tra variabili.", tags:"statistica covarianza campioni selezione distribuzione",
 intro:"Le famiglie che spendono di più per l’istruzione dei figli hanno anche redditi più alti? Per rispondere servono due misure riferite alla stessa famiglia e allo stesso periodo.",
 formula:"r = Cov(X, Y) / (sₓ · sᵧ)",
 text:"La covarianza è positiva se gli scarti di X e Y dalle rispettive medie tendono ad avere lo stesso segno. Per ottenere la correlazione, dividi la covarianza campionaria per il prodotto delle due deviazioni standard campionarie. Se entrambe sono positive, il risultato è compreso fra −1 e 1.",
 example:"Se esprimi il reddito in migliaia di euro, la covarianza con la spesa in euro si riduce di mille volte. Anche la deviazione standard del reddito si riduce nella stessa proporzione. La correlazione resta identica.",
 caution:"Una correlazione nulla può nascondere una relazione non lineare. Per X pari a −1, 0 e 1, con Y = X², i valori di Y sono determinati esattamente da X, eppure la correlazione è zero.",
 quiz:[
 ["La covarianza campionaria è 12 e le due deviazioni standard sono 4 e 6. Quanto vale r?",["0,5","2","0,25"],0,"Dividi la covarianza per il prodotto delle deviazioni standard.","Il denominatore vale 4 × 6 = 24. Si ottiene r = 12/24 = 0,5."],
 ["A ogni reddito mensile aggiungi 100 euro. Come cambia la deviazione standard?",["Aumenta di 100","Resta invariata","Diminuisce"],1,"Considera lo scarto dalla nuova media.","Anche la media aumenta di 100 euro. Gli scarti dalla media restano invariati."],
 ["Rilevi i consumi delle stesse 80 famiglie ogni anno per cinque anni. Di quali dati disponi?",["Una serie storica di cinque medie","Sezioni trasversali indipendenti","Un panel"],2,"Chiediti se osservi di nuovo le stesse unità.","Segui le stesse famiglie nel tempo. Senza dati mancanti hai un panel bilanciato con 400 osservazioni."]],
 exam:[
 ["I comuni con più biblioteche hanno redditi più alti. Spiega perché questa correlazione potrebbe dipendere dalla dimensione dei comuni. Come riformuleresti il confronto?","Distingui il reddito totale dal reddito pro capite. Un comune più popoloso può avere sia più biblioteche sia un reddito totale maggiore per ragioni di scala. Confronta comuni di dimensioni simili e considera reddito medio e biblioteche per abitante. Anche così, risorse fiscali e domanda di servizi possono influenzare entrambi."],
 ["Per stimare la retribuzione media dei laureati, intervisti solo chi partecipa a una fiera del lavoro. Quale quantità stai stimando? È prevedibile il segno dell’errore?","Stimi la media dei rispondenti alla fiera. Chi cerca lavoro può percepire un salario inferiore, mentre chi ha prospettive migliori potrebbe partecipare più spesso. Senza informazioni sulla selezione non puoi stabilire il segno. Definisci anche come tratti chi non lavora."]]
},
{
 title:"Regressione semplice",desc:"Retta OLS, residui e bontà di adattamento.", tags:"minimi quadrati r² r2 ser stima intercetta coefficiente",
 intro:"Quanto varia il salario orario previsto per un anno di istruzione in più? Con una regressione semplice descrivi la relazione tra le due variabili attraverso una retta.",
 formula:"ŷᵢ = b₀ + b₁xᵢ      eᵢ = yᵢ − ŷᵢ",
 text:"La pendenza b₁ è il rapporto tra la covarianza campionaria di X e Y e la varianza campionaria di X. Occorre che X vari nel campione. L’intercetta b₀ fa passare la retta per le medie di X e Y. Questi coefficienti minimizzano la somma dei quadrati dei residui, cioè delle distanze verticali con segno tra i punti e la retta.",
 example:"Con un salario previsto di 4 + 0,8 × anni di istruzione, per 13 anni ottieni 14,40 euro l’ora. Se osservi 16 euro, il residuo vale 1,60 euro. L’errore del modello di popolazione resta inosservato.",
 caution:"Con intercetta e variabilità positiva di Y, R² indica la quota di variabilità campionaria di Y spiegata dalla retta. Anche un valore elevato lascia aperta la questione della causalità.",
 quiz:[
 ["La retta stimata è ŷ = 3 + 2x. Per x = 4 osservi y = 9. Quanto vale il residuo?",["2","−2","11"],1,"Sottrai il valore previsto da quello osservato.","Il valore previsto è 3 + 2 × 4 = 11. Il residuo è 9 − 11 = −2."],
 ["La somma dei quadrati dei residui è 30 e la somma dei quadrati degli scarti di Y dalla media è 120. Quanto vale R² con intercetta?",["0,25","0,50","0,75"],2,"Calcola la quota non spiegata e sottraila da uno.","R² = 1 − 30/120 = 0,75. La regressione spiega il 75% della variabilità campionaria di Y."],
 ["Stimi con intercetta il salario in euro su anni di istruzione. Esprimi poi il salario in centesimi. Cosa accade alla pendenza?",["Si moltiplica per 100","Resta uguale","Si divide per 100"],0,"Considera in quali unità si misura il coefficiente.","A parità di X, ogni variazione in euro diventa cento volte maggiore in centesimi. Anche l’intercetta si moltiplica per 100."]],
 exam:[
 ["In un campione di lavoratori con 8–18 anni di istruzione, il salario orario stimato in euro è 5 + 0,9 × anni di istruzione. Interpreta i coefficienti e calcola il residuo per chi ha 12 anni di istruzione e guadagna 17 euro l’ora.","Un anno in più è associato a 0,90 euro orari in più. L’intercetta si riferisce a zero anni, fuori dal campione. La previsione è 15,80 euro e il residuo è +1,20 euro. Per un’interpretazione causale servono ipotesi ulteriori."],
 ["In una regressione con intercetta la media di X è 10, quella di Y è 24 e la pendenza stimata è 1,5. Ricava l’intercetta e spiega perché la media dei residui è nulla.","La retta passa per le medie campionarie. Quindi b₀ = 24 − 1,5 × 10 = 9. La condizione del primo ordine rispetto all’intercetta impone che la somma dei residui sia zero. È una proprietà del campione, non una verifica dell’esogeneità."]]
},
{
 title:"Regressione multipla",desc:"Effetti parziali, controlli e variabili omesse.",tags:"distorsione bias endogeneità causalità identificazione multicollinearità",
 intro:"Due lavoratori con la stessa esperienza ma con diversa istruzione possono avere salari diversi. Inserendo l’esperienza nella regressione cambi il confronto su cui si basa il coefficiente dell’istruzione.",
 formula:"Y = β₀ + β₁X + β₂Z + u",
 text:"Nel modello lineare additivo, β₁ misura la variazione della media condizionata di Y per un’unità in più di X a parità di Z, se E(u | X, Z) = 0. Per interpretarla come effetto causale occorre giustificare la scelta dei controlli e l’assenza di confondenti residui.",
 example:"Supponi che Z aumenti Y e sia negativamente correlata con X. Se ometti Z, la pendenza della regressione semplice è più bassa di β₁. Con un solo controllo omesso e regressori esogeni nel modello completo, la differenza tra le pendenze di popolazione è β₂ Cov(X,Z) / Var(X).",
 caution:"Se Z è una combinazione lineare esatta degli altri regressori, i dati non permettono di stimare separatamente tutti i coefficienti. Una correlazione elevata ma imperfetta può invece ridurre la precisione delle stime.",
 quiz:[
 ["Ometti Z, che ha coefficiente positivo nel modello completo. Z è negativamente correlata con X. Se i regressori del modello completo sono esogeni, in quale direzione cambia la pendenza di X nella regressione di popolazione?",["Positivo","Nullo","Negativo"],2,"Moltiplica il segno del coefficiente di Z per quello della covarianza con X.","Il prodotto è negativo. La regressione semplice attribuisce a X anche l’associazione negativa con un fattore che aumenta Y."],
 ["In una regressione del salario su istruzione ed esperienza, il coefficiente dell’istruzione è 0,7. Qual è il confronto pertinente?",["Esperienza uguale, un anno di istruzione in più","Istruzione uguale, un anno di esperienza in più","Un anno in più per entrambe"],0,"Individua quale regressore deve variare.","Nel modello additivo, 0,7 è la differenza di salario prevista per un anno di istruzione in più, tenendo fissa l’esperienza."],
 ["Oltre alla costante e all’età in anni, inserisci l’età in mesi calcolata come 12 volte gli anni. Che problema si crea?",["Eteroschedasticità","Multicollinearità perfetta","Distorsione da selezione"],1,"Prova a ricavare una colonna dei dati dall’altra.","I due regressori sono proporzionali. Si può identificare l’effetto congiunto, ma i singoli coefficienti non sono univoci."]],
 exam:[
 ["Una regressione del salario sull’istruzione dà una pendenza di 1,2. Aggiungendo l’esperienza sullo stesso campione scende a 0,9. Se il coefficiente dell’esperienza è positivo, quale segno ha la correlazione tra esperienza e istruzione? Spiega.","La differenza 1,2 − 0,9 = 0,3 è il prodotto tra il coefficiente dell’esperienza e la pendenza della regressione ausiliaria dell’esperienza sull’istruzione. Quindi tale pendenza e la correlazione sono positive. La scomposizione da sola non identifica un effetto causale."],
 ["Vuoi stimare il rendimento di un corso di formazione a cui i lavoratori si iscrivono volontariamente. Perché la motivazione individuale può distorcere il confronto salariale? Proponi un disegno alternativo.","Se la motivazione aumenta sia l’iscrizione sia il salario potenziale senza corso, il confronto tende a sovrastimare il rendimento in un modello additivo. Con posti limitati, un sorteggio tra candidati consente di confrontare gli assegnatari con gli esclusi. Con adesione imperfetta il confronto identifica l’effetto dell’offerta."]]
},
{
 title:"Inferenza statistica",desc:"Test t e F, p-value e intervalli di confidenza.",tags:"ipotesi significatività errore standard intervallo",
 intro:"Se ripetessi il campionamento, otterresti ogni volta una pendenza diversa. L’errore standard stima la deviazione standard della distribuzione campionaria dello stimatore.",
 formula:"t = (b₁ − β₁⁰) / SE(b₁)",
 text:"Il test confronta la distanza tra la stima e il valore ipotizzato con la sua incertezza. Nel test bilaterale, il p-value è la probabilità, sotto l’ipotesi nulla e le altre ipotesi del test, di osservare un valore assoluto della statistica almeno pari a quello ottenuto.",
 example:"Con b₁ = 0,6 e SE = 0,2, il test di β₁ = 0 dà t = 3. Con l’approssimazione normale, l’intervallo al 95% è 0,6 ± 1,96 × 0,2, ossia da 0,208 a 0,992.",
 caution:"Per verificare più restrizioni insieme occorre considerare anche la covarianza tra le stime. Un test F congiunto può dare un esito diverso dai singoli test t.",
 quiz:[
 ["Stimi b = 0,8 con SE = 0,2. Per H₀: β = 0,4 quanto vale t?",["4","2","0,4"],1,"Il valore sotto l’ipotesi nulla è diverso da zero.","La distanza è 0,8 − 0,4 = 0,4. Dividendo per 0,2 si ottiene 2."],
 ["Il p-value è 0,08. Con soglia del 5%, cosa concludi?",["Rifiuto H₀","H₀ è vera con probabilità 92%","Non rifiuto H₀"],2,"Confronta il p-value con 0,05.","0,08 supera 0,05. I dati non offrono evidenza sufficiente per rifiutare H₀ a questa soglia."],
 ["Vuoi verificare insieme β₂ = 0 e β₃ = 0. Quale procedura usi?",["Un test F con due restrizioni","Due test t al 5% e scelgo il minore p-value","Confronto i segni dei coefficienti"],0,"La domanda riguarda un’unica ipotesi congiunta.","Il test F valuta entrambe le restrizioni tenendo conto della covarianza tra le due stime."]],
 exam:[
 ["Una politica aumenta il tasso di occupazione stimato di 1,8 punti percentuali con errore standard 1,1. Costruisci un intervallo al 95% con l’approssimazione normale e discuti la rilevanza economica del risultato.","1,8 ± 1,96 × 1,1 dà circa [−0,36; 3,96] punti percentuali. L’intervallo include zero e anche effetti positivi potenzialmente rilevanti. Per valutarli servono un riferimento sul tasso iniziale e informazioni sui costi."],
 ["Due coefficienti hanno p-value individuali di 0,12 e 0,17. Puoi concludere che sono congiuntamente nulli? Indica il test appropriato e le informazioni mancanti.","Al 5% i due test individuali non rifiutano le rispettive ipotesi. Per il test congiunto servono le stime e la loro matrice di covarianza, oppure direttamente la statistica F con la distribuzione di riferimento. Non rifiutare non equivale a dimostrare la nullità."]]
},
{
 title:"Forme funzionali",desc:"Logaritmi, variabili dummy e interazioni.",tags:"elasticità percentuali log logaritmica indicatrici gruppi",
 intro:"Un aumento di 100 euro pesa diversamente per una famiglia con reddito mensile di 1.000 euro e per una che ne guadagna 5.000. Lavorare con i logaritmi permette di ragionare in termini relativi.",
 formula:"ln Y = β₀ + β₁ ln X + u",
 text:"Con X e Y positivi, β₁ è l’elasticità della media geometrica condizionata di Y rispetto a X se l’errore ha media condizionata nulla. Una variazione dell’1% di X corrisponde approssimativamente a una variazione di β₁% di questa media.",
 example:"Nel modello in livelli ŷ = 10 + 2x + 3D − xD, la dummy D distingue due gruppi. Ponendo D = 0 ottieni 10 + 2x. Per D = 1 ottieni 13 + x. La differenza fra i gruppi, 3 − x, si annulla a x = 3.",
 caution:"Con ln Y come dipendente e una dummy senza interazioni, la differenza percentuale esatta tra le medie geometriche stimate è 100 × (exp(b) − 1). Per risalire alle medie aritmetiche occorrono ulteriori ipotesi.",
 quiz:[
 ["In un modello log-log la pendenza è 0,4. Se X aumenta dell’1%, di quanto varia approssimativamente la media geometrica prevista di Y?",["0,4%","40%","0,4 unità"],0,"Ricorda l’unità di misura di un’elasticità.","L’elasticità mette in rapporto due variazioni percentuali. 0,4 × 1% = 0,4%."],
 ["Con ŷ = 5 + 3x + 2D − 2xD, qual è la pendenza per D = 1?",["3","1","5"],1,"Sostituisci D con 1 prima di raccogliere i termini in x.","Per D = 1 la retta diventa 7 + x. La pendenza è 3 − 2 = 1."],
 ["Con una costante e due gruppi esaustivi e disgiunti, quante dummy di gruppo inserisci per stimare due intercette?",["Nessuna","Due","Una"],2,"Le due indicatrici sommano sempre a uno.","Una sola indicatrice distingue i gruppi. Inserirle entrambe insieme alla costante creerebbe collinearità perfetta."]],
 exam:[
 ["Stimi ln(salario) = 2 + 0,08 × istruzione + 0,12 × D, dove D indica il lavoro in città. Interpreta 0,12 e calcola la differenza percentuale esatta a parità di istruzione.","Il gruppo di riferimento lavora fuori città. La differenza nei logaritmi previsti è 0,12. Per le medie geometriche il divario è 100 × (exp(0,12) − 1) ≈ 12,75%. La selezione nella sede di lavoro può impedire una lettura causale."],
 ["Nel modello ŷ = 4 + 2x − 3D + 0,5xD, ricava le due rette. Per quale valore di x il divario si annulla? Come testeresti l’uguaglianza delle pendenze?","Le rette sono 4 + 2x e 1 + 2,5x. La differenza è −3 + 0,5x e si annulla a x = 6. Per le pendenze testa che il coefficiente dell’interazione sia nullo usando il suo errore standard."]]
},
{
 title:"Eteroschedasticità",desc:"Varianza degli errori e inferenza robusta.",tags:"omoschedasticità cluster robusti varianza errori standard",
 intro:"Tra le famiglie con redditi elevati la spesa per le vacanze può variare molto più che tra quelle con redditi modesti. Per l’inferenza conta come varia la dispersione attorno alla media condizionata.",
 formula:"Var(u | X) = σ²(X)",
 text:"Se questa varianza cambia con X, gli errori sono eteroschedastici. Con regressori esogeni e le altre ipotesi usuali, OLS resta corretto. La formula degli errori standard che presuppone varianza costante può però dare una misura errata dell’incertezza.",
 example:"Se la stima è 1,2 e l’errore standard passa da 0,4 a 0,7, la statistica per testare un coefficiente nullo passa da 3 a circa 1,71. Con un test bilaterale al 5% e approssimazione normale la decisione cambia.",
 caution:"Gli errori standard robusti all’eteroschedasticità ammettono varianze diverse. Se le osservazioni sono correlate entro gruppi, considera una stima della varianza per cluster coerente con il disegno di campionamento o di assegnazione.",
 quiz:[
 ["Sullo stesso campione OLS passi dagli errori standard convenzionali a quelli robusti. Che cosa rimane invariato?",["Il p-value","L’ampiezza dell’intervallo","Il coefficiente stimato"],2,"Il criterio che determina la retta cambia?","La minimizzazione dei quadrati dei residui rimane identica. Cambia la stima della matrice di covarianza."],
 ["Gli errori standard robusti all’eteroschedasticità risolvono la distorsione da variabile omessa?",["No","Sì, sempre","Solo se R² è alto"],0,"Distingui stima del coefficiente e misura della sua precisione.","Se un confondente omesso rende endogeno X, cambiare la stima della varianza non elimina il problema."],
 ["Osservi molti studenti in ciascuna di 150 scuole indipendenti. Gli errori possono essere correlati fra studenti della stessa scuola. Quale correzione è pertinente?",["Nessuna","Cluster per scuola","Solo errori robusti all’eteroschedasticità"],1,"Individua le unità che condividono shock comuni.","Il raggruppamento per scuola ammette dipendenza tra gli studenti della stessa scuola e sfrutta l’indipendenza fra scuole."]],
 exam:[
 ["In un grafico dei residui la dispersione cresce con il reddito. Quali conseguenze può avere questa evidenza per le stime OLS e per i test?","Il grafico suggerisce eteroschedasticità. Verifica anche la specificazione della media condizionata. Con esogeneità, la sola eteroschedasticità non distorce i coefficienti. Con osservazioni indipendenti e un campione ampio puoi usare errori standard robusti per l’inferenza."],
 ["Una politica è assegnata casualmente a livello comunale. Osservi 100 famiglie in ciascuno di 120 comuni indipendenti. Spiega perché trattare le 12.000 osservazioni come indipendenti può essere fuorviante.","Le famiglie di un comune condividono l’assegnazione e possono subire shock comuni. La dipendenza interna influenza la precisione. Considera errori standard raggruppati per comune e discuti il numero di comuni trattati e di controllo."]]
}
];
