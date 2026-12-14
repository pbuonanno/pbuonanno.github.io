const grouped = [[14.0, 14.101, 646.05, 0.0, 2], [14.5, 14.624, 681.075, 3.133, 2], [15.0, 15.289, 665.407, 4.111, 7], [15.5, 15.648, 672.163, 3.968, 4], [16.0, 16.376, 660.423, 9.221, 11], [16.5, 16.79, 649.939, 27.545, 9], [17.0, 17.263, 661.977, 14.382, 13], [17.5, 17.747, 664.181, 6.658, 27], [18.0, 18.228, 654.388, 13.893, 29], [18.5, 18.773, 660.433, 13.743, 35], [19.0, 19.239, 654.501, 13.361, 55], [19.5, 19.766, 652.414, 13.578, 44], [20.0, 20.204, 653.381, 18.985, 51], [20.5, 20.771, 652.033, 16.64, 39], [21.0, 21.223, 645.581, 23.613, 35], [21.5, 21.683, 646.347, 27.548, 18], [22.0, 22.259, 654.889, 13.466, 14], [22.5, 22.742, 638.091, 26.694, 11], [23.0, 23.199, 647.01, 23.504, 5], [23.5, 23.689, 658.975, 6.012, 2], [24.0, 24.207, 664.025, 11.924, 2], [24.5, 24.919, 652.55, 4.737, 2], [25.0, 25.053, 622.05, 39.076, 1], [25.5, 25.793, 659.575, 7.908, 2]];
const models=[
 [698.933,-2.279808,0,0,.51949,.05124,18.581],
 [686.032,-1.101296,-.649777,0,.43285,.42643,14.464],
 [700.150,-.998309,-.121573,-.547346,.27008,.77452,9.080]
];
function californiaGraph(){
 const X=x=>50+(x-14)*38.75,Y=y=>248-(y-610)*2.6;
 const line=(x,y,v,w,attr='')=>`<line x1="${x}" y1="${y}" x2="${v}" y2="${w}" ${attr}/>`;
 let [a,b]=models[0];
 return `<svg viewBox="0 0 544 299" class="chart" role="img" aria-label="Punteggio medio per intervalli di mezzo studente per docente. Stima sui 420 distretti della California. Pendenza meno 2,28.">
 <text x="50" y="16">Punteggio medio nei test</text>
 <g class="grid">${seq(7,i=>line(X(14+i*2),Y(610),X(14+i*2),Y(690)))}${seq(5,i=>line(X(14),Y(610+i*20),X(26),Y(610+i*20)))}</g>
 ${seq(7,i=>`<text x="${X(14+i*2)}" y="268" text-anchor="middle">${14+i*2}</text>`)}
 ${seq(5,i=>`<text x="38" y="${Y(610+i*20)+5}" text-anchor="end">${610+i*20}</text>`)}
 <text x="515" y="293" text-anchor="end">Studenti per docente (STR)</text>
 ${grouped.map(([lo,x,y,z,n])=>`<circle class="point" cx="${X(x)}" cy="${Y(y)}" r="${3+Math.sqrt(n)*1.12}" opacity=".79"><title>STR da ${fmt(lo,1)} a meno di ${fmt(lo+.5,1)} · ${n} distretti · ${fmt(y)} punti</title></circle>`).join('')}
 ${line(X(14),Y(a+b*14),X(26),Y(a+b*26),'class="ols"')}
 <text x="497" y="67" text-anchor="end" class="eq">ŷ = 698,93 − 2,28x</text>
 <text x="497" y="91" text-anchor="end" class="rs">R² = 0,051</text></svg>`
}
function california(){
 page('I distretti della California','Su 420 distretti, quanto cambia il coefficiente di STR quando confronti distretti con caratteristiche simili?',switchLab('california')+`<section class="paper lab"><div><div class="caFigure">${californiaGraph()}</div><p class="caption">Ciascun punto rappresenta la media dei distretti in un intervallo di ampiezza 0,5 di STR. La dimensione cresce con il numero di distretti. La retta semplice è stimata sui 420 dati individuali.</p></div>
 <div class="controls"><h2>Fai una previsione</h2><label>Studenti per docente <output id="outstr"></output><input type="range" min="14" max="25.5" step=".5" value="20" aria-label="Studenti per docente" id="str"></label><label>Studenti che imparano l’inglese <output id="outel"></output><input type="range" min="0" max="80" step="1" value="10" aria-label="Percentuale di studenti che imparano l’inglese" id="el"></label><label>Idonei ai pasti agevolati <output id="outmeal"></output><input type="range" min="0" max="100" step="1" value="45" aria-label="Percentuale di idonei ai pasti agevolati" id="meal"></label>${btn('resetca','Valori iniziali','reload','btn outline')}</div></section>
 <div class="paper"><h2>Confronta le stime</h2><p>La prima specificazione usa solo STR. La seconda aggiunge la percentuale di studenti che stanno imparando l’inglese (PctEL). La terza controlla anche per la percentuale di studenti che hanno diritto ai pasti agevolati (Meal).</p><div class="scroll"><table><thead><tr><th>Regressori</th><th>Stima STR</th><th>SE robusto</th><th>R²</th><th>SER</th><th>Previsione</th></tr></thead><tbody id="values"></tbody></table></div><p id="comment" aria-live="polite"></p><aside>Prova a cambiare PctEL lasciando fissi STR e Meal. Perché la prima previsione resta identica? I coefficienti sono stimati una volta sul campione. I cursori modificano le caratteristiche del distretto per cui calcoli la previsione. Alcune combinazioni possono essere lontane dai dati osservati.</aside>
 <details><summary>Equazioni e fonte dei dati</summary><p>Con le stime arrotondate, i tre punteggi previsti sono</p><ol>${models.map(([a,b,c,d])=>`<li>${fmt(a,3)} − ${fmt(-b,3)} STR ${c?'− '+fmt(-c,3)+' PctEL':''} ${d?'− '+fmt(-d,3)+' Meal':''}</li>`).join('')}</ol><p>Elaborazioni sul file caschool.csv del corso, dati del California Department of Education presentati in Stock e Watson. Punteggio medio di lettura e matematica, osservazioni a livello di distretto, costante inclusa ed errori standard robusti HC1. I valori mostrati sono arrotondati.</p></details>
 </div><div class="actions">${link('lezione/12','Variabili omesse','book')}${btn('tutor','Discuti i risultati','chat','btn outline')}</div>`);
 const update=()=>{let [x,z,m]=['str','el','meal'].map(k=>+$('#'+k).value);
 $('#outstr').value=fmt(x,1);$('#outel').value=z+'%';$('#outmeal').value=m+'%';
 let pred=models.map(([a,b,c,d])=>a+b*x+c*z+d*m);
 $('#values').innerHTML=models.map(([a,b,c,d,se,r,ser],i)=>`<tr><th>${['STR','STR, PctEL','STR, PctEL, Meal'][i]}</th><td>${fmt(b,3)}</td><td>${fmt(se,3)}</td><td>${fmt(r,3)}</td><td>${fmt(ser)}</td><td><strong>${fmt(pred[i])}</strong></td></tr>`).join('');
 $('#comment').textContent='Per STR = '+fmt(x,1)+', PctEL = '+z+'% e Meal = '+m+'%, il terzo modello prevede '+fmt(pred[2])+' punti. La previsione del primo modello è '+(pred[0]>pred[2]?'più alta':'più bassa')+' di '+fmt(Math.abs(pred[0]-pred[2]))+' punti.'};
 main.querySelectorAll('input').forEach(el=>el.oninput=update);update()
}
