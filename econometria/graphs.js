const fmt=(x,n=2)=>Number(x).toLocaleString('it-IT',{maximumFractionDigits:n,minimumFractionDigits:n});
const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
function rand(seed){return ()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)}
function fit(data){
 let n=data.length,mx=0,my=0,xx=0,xy=0,yy=0;
 for(const [x,y] of data){mx+=x/n;my+=y/n}
 for(const [x,y] of data){xx+=(x-mx)**2;xy+=(x-mx)*(y-my);yy+=(y-my)**2}
 const b=xy/xx; return {a:my-b*mx,b,r:xy*xy/(xx*yy)}
}
function sample(seed=218,spread=1,hetero=0){
 const r=rand(seed);
 return Array.from({length:76},()=>{let x=22+96*r(),u=44*Math.tanh((r()+r()+r()+r()-2)*1.48);return [x,27+1.93*x+spread*u*(1+hetero*(x-70)/50)]})
}

const chartSVG=(pts,hero=true,residuals=false)=>{
 const {a,b,r}=fit(pts);
 const X=x=>50+(x-20)*4.65,low=hero?0:Math.min(0,80*Math.floor(Math.min(...pts.map(p=>p[1]))/80)),step=hero?80:Math.max(80,20*Math.ceil((Math.max(...pts.map(p=>p[1]))-low)/80)),Y=y=>248-(y-low)*52/step;
 const line=(x,y,v,w,attr='')=>`<line x1="${x}" y1="${y}" x2="${v}" y2="${w}" ${attr}/>`;
 let markup=`<svg viewBox="0 0 544 299" class="chart ${hero?'':'light'}" aria-label="Prezzo in migliaia di euro in funzione della superficie in metri quadrati. Dati simulati. Intercetta ${fmt(a,1)}, pendenza ${fmt(b)}, R quadro ${fmt(r)}." role="img">
 <text x="50" y="16">Prezzo (migliaia di €)</text>
 <g class="grid">${seq(6,i=>line(X(20+i*20),Y(low),X(20+i*20),Y(low+4*step)))}${seq(5,i=>line(X(20),Y(low+i*step),X(120),Y(low+i*step)))}</g>
 ${seq(6,i=>`<text x="${X(20+i*20)}" y="268" text-anchor="middle">${20+i*20}</text>`)}
 ${seq(5,i=>`<text x="38" y="${Y(low+i*step)+5}" text-anchor="end">${low+i*step}</text>`)}
 <text x="515" y="293" text-anchor="end">Superficie (m²)</text>
 <defs><clipPath id="plot"><rect x="49" y="26" width="467" height="223"/></clipPath></defs>
 <g clip-path="url(#plot)">
 ${residuals?pts.map(([x,y])=>line(X(x),Y(y),X(x),Y(a+b*x),'stroke="#b57231" opacity=".65"')).join(''):''}
 ${pts.map(([x,y],i)=>`<circle class="point" cx="${X(x)}" cy="${Y(y)}" r="${3.2+(i%4)*.36}" opacity="${.56+(i%5)*.1}"><title>${fmt(x,1)} m² · ${fmt(1000*y,0)} €</title></circle>`).join('')}
 ${line(X(20),Y(a+b*20),X(120),Y(a+b*120),'class="ols"')}</g>
 <text x="72" y="69" class="eq">ŷ = ${fmt(a,1)} ${b>=0?'+':'−'} ${fmt(Math.abs(b))}x</text>
 <text x="73" y="92" class="rs">R² = ${fmt(r)}</text></svg>`;
 return markup
}
function art(i){
 let r=rand(4537+i),g='',c=['#276fa1','#127b62','#7354a1','#b86331','#327e88','#5366b0','#975579','#547c37'][i],bg=['#dcebf7','#dbf0e5','#ebe5f8','#fbe8d9','#dcf0ef','#e1e8fa','#f6e2eb','#e4efce'][i];
 let p=(d,w=2,attr='')=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" ${attr}/>`,dot=(x,y,rr=3.1,o=.78)=>`<circle cx="${x}" cy="${y}" r="${rr}" fill="${c}" opacity="${o}"/>`;
 const grid=seq(7,j=>p('M'+(70+38*j)+' 12V120',.6,'opacity=".19"'))+seq(5,j=>p('M48 '+(18+j*24)+'H318',.6,'opacity=".19"'));
 if(i===5){g=seq(3,k=>{let a=seq(6,j=>(65+j*46)+','+(100-k*26-j*4+22*(r()-.5))+' ');return p('M'+a,2.1,'opacity="'+(.5+k*.21)+'"')+a.trim().split(' ').map(v=>dot(...v.split(','))).join('')})}
 else if(i===6){g=p('M'+seq(221,k=>(70+k)+' '+(108-86/(1+Math.exp(-(k-110)/20)))+' '),2.6)+seq(42,j=>dot(70+220*r(),j%2?108:22,2.6,.6))}
 else if(i===7){g=p('M60 106L180 81 M180 51L300 25',2.4)+p('M180 11V120',1.4,'stroke-dasharray="4 4"')+seq(46,j=>{let x=60+240*r();return dot(x,119-.21*x-(x>=180?30:0)+24*(r()-.5),2.9,.72)})}
 else if(i===0||i===3){
 let f=x=>109-88*Math.exp(-((x-180)**2)/3100),curve='M'+seq(241,j=>(60+j)+' '+f(60+j)+' ');
 if(i===0)g+=seq(15,j=>{let x=68+j*15,h=(109-f(x+6))*(.55+r()*.46);return `<rect x="${x}" width="12" height="${h}" y="${109-h}" fill="${c}" opacity=".28"/>`});
 else g+=seq(121,j=>{let x=60+j*2;return p('M'+x+' 109V'+f(x),2.1,Math.abs(x-180)<60?'opacity=".09"':'opacity=".66"')})+p('M120 32V109M240 32V109',1.4,'stroke-dasharray="4 4"');
 g+=p(curve,2.4)+p('M49 109H311',1.2)
 }else if(i===2){
 const pos=(u,v)=>[68+u*137+86*v,78-40*u+34*v],pt=(u,v)=>pos(u,v).join(' ');
 g+=`<polygon points="68,78 205,38 291,72 154,112" fill="${c}" opacity=".17"/>`;
 g+=seq(7,j=>p('M'+pt(j/6,0)+'L'+pt(j/6,1)+' M'+pt(0,j/6)+'L'+pt(1,j/6),1,'opacity=".6"'));
 g+=seq(23,()=>{let [x,y]=pos(r(),r()),z=y-37+r()*61;return p('M'+x+' '+y+'V'+z,1,'stroke-dasharray="3 2"')+dot(x,z,3.2)});
 }else if(i===4)g=p('M65 112Q80 37 300 22',2.6)+p('M65 112L300 22',1.5,'stroke-dasharray="5 5"')+seq(24,j=>{let t=r();return dot(65+30*t+205*t*t,112-150*t+60*t*t+r()*22-11)});
 else g=seq(53,()=>{let x=r();return dot(64+234*x,(i===1?101-x*69:67)+(r()+r()-1)*(i===1?42:10+x*55),2.5+r()*1.5,.42+r()*.55)})+p(i===1?'M56 105L305 29':'M55 67H305',2.4);
 return `<svg viewBox="0 0 360 132" class="art" style="background:${bg}" aria-hidden="true">${grid}${g}</svg>`
}
