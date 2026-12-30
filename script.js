const $=id=>document.getElementById(id),app=$('app'),C=['#087f76','#db414d','#2877d6','#8150c6','#db8011','#27343d'],names=['Hijau','Merah','Biru','Ungu','Oranye','Hitam'],gold='#ffcb39'
let mode,L,rows,active,points,ball,trail,hits,frame,running=false,W,H,S,A,B,g,canvas,spawn,progress=[0,0],draft=[]
try{progress=progress.map((_,i)=>+localStorage['ks2_'+['graph','gravity'][i]]||0)}catch{}
const levels=[
[['Garis Datar',[[-4,2],[0,2],[4,2]],'Ketiga ordinat sama. Berapa nilai y yang tetap?'],['Mulai Menanjak',[[-3,-3],[0,0],[3,3]],'Bandingkan x dan y di setiap titik.'],['Jalur Menurun',[[-3,4],[0,1],[3,-2]],'Saat x bertambah 1, y turun 1. Cari c dari titik pada sumbu y.'],['Lebih Curam',[[-1,-3],[0,-1],[2,3]],'Bagi perubahan y dengan perubahan x.'],['Lembah Bintang',[[-2,2],[0,-2],[2,2]],'Coba y=x²+c. Perhatikan titik terendah.'],['Puncak Terakhir',[[-2,0],[0,4],[2,0]],'Coba y=−x²+c dengan puncak di (0,4).']],
[['Luncuran Pertama',[[-3,1.5],[0,0],[3,-1.5]],'Buat garis melalui titik asal dengan gradien −0,5.'],['Jalur Melayang',[[-2,2],[0,1],[4,-1]],'Garis turun 1 setiap maju 2 dan memotong sumbu y di 1.'],['Turunan Curam',[[-3,3],[0,0],[3,-3]],'Gradiennya −1 dan melalui titik asal.'],['Lembah Momentum',[[-2,-1.5],[0,-2],[2,-1.5]],'Gunakan y=ax²−2 dan substitusi (2,−1.5).'],['Naik Kembali',[[-2,-.5],[0,-1],[2,-.5]],'Coba y=ax²−1.'],['Lintasan Terakhir',[[-3,-1.5],[-1,-2],[1,-1.5]],'Gunakan y=a(x+1)²−2.']]]
const modes=['Graph Mode','Gravity Mode']
function page(body,back=''){stop();app.innerHTML='<main>'+(back?'<button class="back" onclick="'+back+'">← Kembali</button>':'')+body+'</main>'}
function home(){fromTutorial=false;page(`<i class=decor style="left:9%;top:23%">y = mx + c</i><i class=decor style="right:11%;top:33%">y = x²</i><article class=home><small class=badge>✦　 GRAPHING GAME　 ✦</small><h1>Kartesian<span>Star!</span></h1><p>Buat persamaan, bentuk lintasan,<br>dan kumpulkan semua bintang!</p><button class="big green" onclick="choose()">▶　Play Game Level</button><button class="big gold" onclick="play(2)">↗　Exercise</button><button class="big" onclick="tutorial()">▤　Tutorial</button></article><svg class=sky viewBox="0 0 1200 250" preserveAspectRatio="none"><path d="M-10 130Q210 -30 430 130T870 130Q1050 -15 1210 100V270H-10Z" fill="#cfefe6" fill-opacity=".7" stroke="#087f76" stroke-width="5"/><g font-size="54" fill="#ffca39" stroke="#19354c" stroke-width="2" text-anchor="middle"><text x="210" y="46">★</text><text x="650" y="206">★</text><text x="1040" y="52">★</text></g><g><animateMotion dur="9s" repeatCount="indefinite" path="M-10 111Q210 -49 430 111T870 111Q1050 -34 1210 81"/><circle r="18" fill="#f3615b" stroke="#19354c" stroke-width="3"/><circle cx="-6" cy="-6" r="5" fill="#ffc3b6"/></g></svg>`)}
function choose(){page('<article><small class=badge>PLAY GAME LEVEL</small><h2>Pilih Mode Permainan</h2><section class=modes>'+modes.map((m,i)=>`<button class=big onclick="pick(${i})"><svg viewBox="0 0 320 160" style="background:${i?'#fff1c8':'#daf6ea'}"><path d="M160 0V160M0 80H320" stroke="#78959b" stroke-dasharray="4 5"/><path d="${i?'M20 55Q160 210 300 55':'M20 140L300 20'}" stroke="#087f76" fill="none" stroke-width="4"/><g fill="#ffc327" stroke="#946516" font-size="30" text-anchor="middle">${[80,160,240].map(x=>'<text x="'+x+'" y="'+(i?133-78*((x-160)/140)**2:90-(x-160)*3/7)+'">★</text>').join('')}</g><circle r="10" fill="#ef605a" stroke="#19354c" stroke-width="2"><animateMotion path="${i?'M20 10L20 45Q160 200 300 45':'M20 140L300 20'}" dur="3s" repeatCount="indefinite"/></circle></svg><strong>${m}</strong><p>${i?'Bola jatuh dari posisi acak. Buat lintasan agar bola meluncur menuju tiga bintang.':'Bola mengikuti persamaanmu. Buat grafik yang melewati ketiga bintang.'}</p><small>${progress[i]} / 6 LEVEL　·　MAINKAN →</small></button>`).join('')+'</section></article>','home()')}
function pick(i){page('<article><small class=badge>'+modes[i]+'　★ '+progress[i]*3+' / 18</small><h2>Pilih Level</h2><p>Kumpulkan tiga bintang untuk membuka level berikutnya.</p><section>'+levels[i].map(([n],j)=>`<button class="big ${j===progress[i]?'green':''}" ${j>progress[i]?'disabled':''} onclick="play(${i},${j})"><strong>0${j+1}</strong>${n}<div style="margin:12px;color:#edb526">${j<progress[i]?'★★★':j===progress[i]?'☆☆☆':'🔒'}</div></button>`).join('')+'</section></article>','choose()')}
function check(v){if(!v)throw Error('Periksa penulisan persamaan atau batasnya.')}
function expr(s){
let t=s.match(/\d+\.?\d*|\.\d+|sqrt|max|min|mod|sign|asin|acos|atan|sinh|cosh|tanh|sin|cos|tan|abs|log|ln|exp|floor|ceil|round|cbrt|pi|[xye(),+*/^-]/g),i=0
check(t&&t.join('')===s)
function atom(){let a=t[i++]
if(a==='x')return x=>x
if(a==='y')return(x,y)=>y
if(a==='pi'||a==='e')return()=>a==='pi'?Math.PI:Math.E
if(!isNaN(+a))return()=>+a
if(['min','max','mod'].includes(a)){
check(t[i++]==='(')
let args=[sum()]
while(t[i]===','){i++;args.push(sum())}
check(t[i++]===')'&&args.length>=2)
if(a==='mod'){
check(args.length===2)
return(x,y)=>{let u=args[0](x,y),v=args[1](x,y);return v===0?NaN:u-v*Math.floor(u/v)}
}
return(x,y)=>Math[a](...args.map(fn=>fn(x,y)))
}
let op=a==='('?v=>v:a==='log'?Math.log10:a==='ln'?Math.log:Math[a]
check(op&&(a==='('||t[i++]==='('));let f=sum();check(t[i++]===')');return(x,y)=>op(f(x,y))}
function power(){if(t[i]==='-'||t[i]==='+'){let k=t[i++]==='-'?-1:1,f=power();return(x,y)=>k*f(x,y)}
let f=atom();if(t[i]==='^'){i++;let h=power();return(x,y)=>f(x,y)**h(x,y)}return f}
function product(){let f=power();while(i<t.length&&!['+', '-',')',','].includes(t[i])){let a=f,o=t[i];if(o==='*'||o==='/')i++;let b=power();f=o==='/'?(x,y)=>a(x,y)/b(x,y):(x,y)=>a(x,y)*b(x,y)}return f}
function sum(){let f=product();while(['+','-'].includes(t[i])){let a=f,k=t[i++]==='+'?1:-1,b=product();f=(x,y)=>a(x,y)+k*b(x,y)}return f}
let f=sum();check(i===t.length);return f}
const compare=(a,o,b)=>o==='<'?a<b:o==='>'?a>b:o==='≤'?a<=b:o==='≥'?a>=b:a===b
function normalizeCommas(s){
let stack=[],out=''
for(let ch of s){
if(ch==='(')stack.push(/(?:min|max|mod)$/.test(out))
if(ch===')')stack.pop()
out+=ch===','&&!stack.at(-1)?'.':ch
}
return out
}
function parameters(s,row){
return s.toLowerCase().replace(/max|min|mod|signum|[mk]/g,t=>t.length>1?t:'('+row[t]+')')
}
function parse(raw){
let s=raw.toLowerCase().replace(/\s/g,'').replaceAll('−','-').replaceAll('²','^2').replaceAll('³','^3').replaceAll('×','*').replaceAll('÷','/').replaceAll('√','sqrt').replaceAll('π','pi').replace(/⁴|⁵|⁶|⁷|⁸|⁹/g,t=>'^'+('⁴⁵⁶⁷⁸⁹'.indexOf(t)+4)).replace(/arc(sin|cos|tan)/g,'a$1').replace(/signum|sgn/g,'sign').replaceAll('<=','≤').replaceAll('>=','≥').replace(/^f\(x\)=/,'y=').replace(/^f\(y\)=/,'x=')
check(s.length<=220);s=normalizeCommas(s)
let parts=s.split('{'),a=parts.shift().split(/([=<>≤≥])/),tests=[],ends=[]
if(a.length===5&&!parts.length&&['x','y'].includes(a[2])&&!/[xy]/.test(a[0]+a[4])){
let [left,op1,d,op2,right]=a
check(op1!=='='&&op2!=='='&&('<≤'.includes(op1)==='<≤'.includes(op2)))
let lo=expr(left)(),hi=expr(right)()
check(Number.isFinite(lo)&&Number.isFinite(hi))
if('>≥'.includes(op1)){[lo,hi]=[hi,lo];[op1,op2]=[op2,op1]}
let closedL='≤≥'.includes(op1),closedR='≤≥'.includes(op2)
return {d:'band',axis:d,lo,hi,closedL,closedR,ok:(x,y)=>{let z=d==='x'?x:y;return (z>lo||closedL&&z===lo)&&(z<hi||closedR&&z===hi)}}
}
check(a.length===3)
for(let p of parts){check(p.endsWith('}'));let b=p.slice(0,-1).split(/([<>≤≥=])/);check(b.length>=3)
for(let i=1;i<b.length;i+=2){let l=b[i-1],r=b[i+1],o=b[i],u=expr(l),v=expr(r)
tests.push((x,y)=>compare(u(x,y),o,v(x,y)))
for(let [d,h] of [[l,r],[r,l]])if(['x','y'].includes(d)&&!/[xy]/.test(h))ends.push([d,expr(h)(),o.length&&'<>'.includes(o)])}}
let [l,o,r]=a
if(['x','y'].includes(r)&&!['x','y'].includes(l)){[l,r]=[r,l];o='=><≥≤'['=<>≤≥'.indexOf(o)]}
let u=expr(l),v=expr(r),d=['x','y'].includes(l)&&!r.includes(l)?l:'i',ok=(x,y)=>tests.every(h=>h(x,y))
let f=d==='y'?x=>v(x,0):d==='x'?y=>v(0,y):(x,y)=>u(x,y)-v(x,y)
if(o==='='&&d!=='i'&&ends.some(([axis])=>axis===d)){
let offset=f(0),slope=(f(1)-f(-1))/2,quad=(f(1)+f(-1))/2-offset
if(Number.isFinite(slope+quad)&&(slope||quad))for(let [axis,z] of ends.slice()){
if(axis!==d)continue
let disc=slope*slope-4*quad*(offset-z)
let roots=quad?[(-slope+Math.sqrt(disc))/(2*quad),(-slope-Math.sqrt(disc))/(2*quad)]:[(z-offset)/slope]
for(let t of new Set(roots))if(Math.abs(f(t)-z)<1e-9)ends.push([d==='y'?'x':'y',t,z])
}}
let jumps=d==='y'&&o==='='&&!tests.length&&r.match(/^(?:-?\d*\*?)?(sign|mod)\(\(*x([+-]\d+)?\)*(?:,(\d+))?\)(?:[+-]\d+)?$/)
return {d,o,f,ok,ends,jumps,stairs:d==='y'&&o==='='&&r.match(/^(floor|ceil|round)\(x\)(?:[+-]\d+)?$/)?.[1],limited:tests.length>0,path:x=>{let y=f(x);return ok(x,y)?y:NaN}}}
const X=x=>A+x*S,Y=y=>B-y*S,xx=x=>(x-A)/S,yy=y=>(B-y)/S
function line(x,y,u,v,c,w=1,dash=[]){g.beginPath();g.moveTo(X(x),Y(y));g.lineTo(X(u),Y(v));g.strokeStyle=c;g.lineWidth=w;g.setLineDash(dash);g.stroke();g.setLineDash([])}
function text(s,x,y,c='#19354c',dx=0,dy=0,font='bold 13px Arial'){g.font=font;g.textAlign='center';g.textBaseline='middle';g.strokeStyle='white';g.lineWidth=4;g.strokeText(s,X(x)+dx,Y(y)+dy);g.fillStyle=c;g.fillText(s,X(x)+dx,Y(y)+dy)}
function dot(x,y,c,r=5,open=false){if(!Number.isFinite(x+y))return;g.beginPath();g.arc(X(x),Y(y),r,0,7);g.fillStyle=open?'white':c;g.fill();g.strokeStyle=open?c:'white';g.lineWidth=2;g.stroke()}
function plot(rel,c){
if(rel.jumps){
let [,kind,off,period]=rel.jumps,origin=-Number(off||0),f=rel.f
if(kind==='sign'){
let a=f(origin-1),b=f(origin+1)
if(origin>xx(0))line(xx(0),a,origin,a,c,2.7)
if(origin<xx(W))line(origin,b,xx(W),b,c,2.7)
dot(origin,a,c,4,true);dot(origin,b,c,4,true);dot(origin,f(origin),c,4)
return
}
let delta=Number(period)
if(delta>0&&Number.isFinite(delta)){
for(let i=Math.floor((xx(0)-origin)/delta),last=Math.ceil((xx(W)-origin)/delta);i<last&&Number.isSafeInteger(i);i++){
let l=origin+i*delta,r=l+delta,start=f(l),end=2*f(l+delta/2)-start
line(l,start,r,end,c,2.7);dot(l,start,c,4);dot(r,end,c,4,true)
}
return
}
}
if(rel.stairs&&!rel.limited){
let ceil=rel.stairs==='ceil',off=ceil?1:rel.stairs==='round'?.5:0
for(let n=Math.floor(xx(0))-1;n<=Math.ceil(xx(W))+1;n++){
let a=n-off,b=a+1,z=rel.f(a+0.5)
line(a,z,b,z,c,2.7)
let rad=Math.min(4,S*.18)
dot(a,z,c,rad,ceil);dot(b,z,c,rad,!ceil)
}
return
}
if(rel.d==='band'){
let {axis,lo,hi,closedL,closedR}=rel
if(lo>hi||lo===hi&&!(closedL&&closedR))return
g.fillStyle=c+'29'
if(axis==='x')g.fillRect(X(lo),0,(hi-lo)*S,H)
else g.fillRect(0,Y(hi),W,(hi-lo)*S)
for(let [z,closed] of [[lo,closedL],[hi,closedR]]){
let ends=axis==='x'?[z,yy(0),z,yy(H)]:[xx(0),z,xx(W),z]
line(...ends,c,2.5,closed?[]:[7,6])
}
return
}
let {d,o,f,ok,ends,limited}=rel,h=d==='y',n=h?W:H
if(d==='i'||(limited&&o!=='=')){
let step=d==='i'?4:2,fn=(a,b)=>d==='i'?f(xx(a),yy(b)):h?yy(b)-f(xx(a)):xx(a)-f(yy(b))
g.fillStyle=c+'27'
for(let i=0;i<W;i+=step)for(let j=0;j<H;j+=step){
if(!ok(xx(i+step/2),yy(j+step/2)))continue
if(o!=='='&&compare(fn(i+step/2,j+step/2),o,0))g.fillRect(i,j,step,step)
if(d!=='i')continue
let pts=[[i,j],[i+step,j],[i+step,j+step],[i,j+step]],v=pts.map(p=>fn(...p)),cross=[]
for(let k=0;k<4;k++){let t=(k+1)%4;if((v[k]<0)!==(v[t]<0)){let m=v[k]/(v[k]-v[t]);cross.push(pts[k].map((a,b)=>a+m*(pts[t][b]-a)))}}
if('<>'.includes(o)&&(i+j)%12===0)continue
for(let k=1;k<cross.length;k+=2)line(xx(cross[k-1][0]),yy(cross[k-1][1]),xx(cross[k][0]),yy(cross[k][1]),c,2.5)}
if(d==='i')return}
g.beginPath();let last=null;g.fillStyle=c+'26'
for(let i=0;i<=n;i++){let t=h?xx(i):yy(i),z=f(t),p=h?Y(z):X(z),a=h?i:p,b=h?p:i
if(!Number.isFinite(p)||!ok(h?t:z,h?z:t)){last=null;continue}
if(!limited&&o!=='='){let up='>≥'.includes(o);if(h)g.fillRect(i,up?0:p,1,up?p:H-p);else g.fillRect(up?p:0,i,up?W-p:p,1)}
if(last===null||Math.abs(last-p)>Math.max(W,H)/2)g.moveTo(a,b);else g.lineTo(a,b);last=p}
g.strokeStyle=c;g.lineWidth=2.8;g.setLineDash('<>'.includes(o)?[7,6]:[]);g.stroke();g.setLineDash([])
if(o==='=')for(let [axis,t,z] of ends)if(axis===(h?'x':'y')){
let good=u=>h?ok(u,f(u)):ok(f(u),u)
let inside=z===undefined?good(t):h?ok(t,z):ok(z,t)
if(inside||good(t-.000001)||good(t+.000001))dot(h?t:f(t),h?f(t):t,c,5,!inside)}
}
function draw(){
if(!W||!canvas?.isConnected)return
g.clearRect(0,0,W,H);let k=S<12?5:S<23?2:S>110?.5:1
for(let i=Math.ceil(xx(0)/k);i<=xx(W)/k;i++)line(i*k,yy(0),i*k,yy(H),'#dee8e9')
for(let i=Math.ceil(yy(H)/k);i<=yy(0)/k;i++)line(xx(0),i*k,xx(W),i*k,'#dee8e9')
line(xx(0),0,xx(W),0,'#647b86',1.6);line(0,yy(0),0,yy(H),'#647b86',1.6)
for(let i=Math.ceil(xx(0)/k);i<=xx(W)/k;i++)text(i*k,i*k,0,'#637884',i?0:-12,15,'12px Arial')
for(let i=Math.ceil(yy(H)/k);i<=yy(0)/k;i++)if(i)text(i*k,0,i*k,'#637884',-15,0,'12px Arial')
text('x',xx(W-14),0,C[0],0,-14);text('y',0,yy(15),C[0],14)
if(mode===3){curves.forEach(r=>{if(r.show)plot(r.rel,r.c)});return}
rows.forEach(r=>{if(r.show&&r.rel)plot(r.rel,r.c)})
if(mode===2)return
trail.forEach(([x,y])=>dot(x,y,'#ea655888',2))
points.forEach(([x,y],i)=>{text(hits.has(i)?'✓':'★',x,y,hits.has(i)?C[0]:'#efa900',0,0,'bold 29px Arial');text('('+x+', '+y+')',x,y,'#89610b',0,-25)})
let x=points[0][0]-.7,b=ball||(mode?spawn:[x,track()?.rel.path(x)])
if(b){dot(...b,'#eb504c',mode?Math.max(6,S*.19):10);if(mode&&!ball)text('START',...b,C[1],0,-20)}
}
function center(){
let span=mode===3?(topic===2&&[5,6].includes(example)?4:topic===14?6:topic===19?7:13.5):13.5
S=Math.min(W,H)/span;A=W/2;B=H/2;draw()}
function zoom(k,x=W/2,y=H/2){let s=Math.max(5,Math.min(220,S*k));A=x+(A-x)*s/S;B=y+(B-y)*s/S;S=s;draw()}
let ro=new ResizeObserver(resize)
function resize(){if(!canvas?.isConnected)return;W=canvas.clientWidth;H=canvas.clientHeight;if(!W||!H)return;canvas.width=W*2;canvas.height=H*2;g=canvas.getContext('2d');g.scale(2,2);center()}
function workspace(back,title,side,end=''){
ro.disconnect();app.innerHTML='<div class="box"><header><button onclick="'+back+'">← '+(mode===3||fromTutorial?'Tutorial':mode===2?'Menu':'Level')+'</button>'+title+'<b id=score></b></header><div class=work><aside>'+side+'</aside><div class=panel><canvas></canvas><div class=zoom><button onclick="zoom(1.25)">+</button><button onclick="zoom(.8)">−</button><button onclick="center()">⌂</button></div><span class=coords id=coords>Geser grafik untuk menjelajah</span></div><button class="keyToggle" id="keyToggle" aria-controls="keys" aria-expanded="true" aria-label="Tutup keyboard" title="Tutup keyboard" onclick="keyboard()">⌨</button></div>'+end+'</div>'
if(mode===3){$('keyToggle').remove();app.querySelector('.box').classList.add('exampleView')}
W=0;canvas=document.querySelector('canvas');ro.observe(canvas)
let drag
canvas.onpointerdown=e=>{drag=[e.clientX,e.clientY];canvas.setPointerCapture(e.pointerId)}
canvas.onpointermove=e=>{if(drag){A+=e.clientX-drag[0];B+=e.clientY-drag[1];drag=[e.clientX,e.clientY];draw()}$('coords').textContent='x = '+xx(e.offsetX).toFixed(2)+'　y = '+yy(e.offsetY).toFixed(2)}
canvas.onpointerup=canvas.onpointercancel=()=>drag=null
canvas.onwheel=e=>{e.preventDefault();zoom(e.deltaY<0?1.12:1/1.12,e.offsetX,e.offsetY)}}
function play(i,j=0,seed=null){
stop();mode=i;L=j;rows=[];active=null;let ex=i===2,d=levels[i]?.[j]
points=d?.[1]||[];spawn=[+(-4.85+Math.random()*.55).toFixed(2),+(5.3+Math.random()*.4).toFixed(2)]
workspace(ex?(fromTutorial?'returnExample()':'home()'):'pick(mode)',ex?'Exercise':modes[i]+' · Level '+(j+1),
'<small>'+(ex?'LABORATORIUM GRAFIK':'LEVEL 0'+(j+1))+'</small><h2>'+(ex?'Eksplorasi Grafik':d[0])+'</h2>'+
(ex?'':'<p>'+(i?'Buat lintasan agar bola jatuh dan meluncur menuju tiga bintang.':'Buat grafik yang melewati ketiga bintang.')+'</p>'+(i?'<div class=note>Posisi awal ('+spawn.join(', ')+') · g = 9,8 m/s²</div>':'')+'<div id=targets></div>')+
'<div class=row><small>PERSAMAAN</small></div><div id=rows></div><button class=full onclick="add()">＋ Tambah persamaan</button><p id=msg></p>'+
(ex?'':'<button class="full green big" id=run onclick="run()">▶　Jalankan Bola</button><button class=full onclick="reset()">↻ Ulangi</button><details><summary>Petunjuk</summary>'+d[2]+'</details>'),
'<div class=keys id=keys></div>')
if(ex)$('score').innerHTML='<button onclick="play(2,0,[])">Reset</button>'
keys();let init=seed??(ex?draft:[]);(init.length?init:['']).forEach(r=>add(r));resize()}
function save(){if(mode===2&&!fromTutorial)draft=rows.map(r=>({s:r.input.value,c:r.c,show:r.show,m:r.m,k:r.k}))}
function add(val=''){
if(running)return
let el=document.createElement('div');el.innerHTML='<div class=eq><small></small><button class=wave title="Pengaturan grafik">∿</button><input aria-label="Persamaan" autocomplete=off spellcheck=false inputmode=none><button title="Hapus persamaan">×</button></div><div class=err></div><div class=parameters></div><div class=config hidden></div>'
let input=el.querySelector('input'),r={el,input,c:val.c||C[rows.length%6],show:val.show??true,m:val.m??2,k:val.k??4},[wave,del]=el.querySelectorAll('button'),box=el.lastChild
rows.push(r);$('rows').append(el);input.value=val.s??val
function style(){
wave.style.background=r.show?r.c:'#e0e6e5';wave.textContent=r.show?'∿':'⊘';wave.style.color=r.show?'white':r.c;input.style.opacity=r.show?1:.55
box.innerHTML='<b>Warna grafik</b><br>'+C.map((c,i)=>'<button class=chip title="'+names[i]+'" style="background:'+c+'">'+(c===r.c?'✓':'')+'</button>').join('')+'<label><input type=checkbox '+(r.show?'checked':'')+'> Tampilkan grafik</label>'
box.querySelectorAll('button').forEach((b,k)=>b.onclick=()=>{r.c=C[k];style();draw()})
box.querySelector('input').onchange=e=>{r.show=e.target.checked;style();reset()};save()}
wave.onclick=()=>{if(!running)box.hidden=!box.hidden}
del.onclick=()=>{if(running)return;rows.splice(rows.indexOf(r),1);el.remove();if(!rows.length)return add();rows.at(-1).input.focus();renumber();reset();save()}
input.onfocus=()=>{active=r;keyboard(true);draw()}
function compile(){r.rel=null;el.children[1].textContent='';if(input.value.trim())try{r.rel=parse(parameters(input.value,r))}catch(e){el.children[1].textContent=e.message}reset();save()}
input.oninput=()=>{
let controls=el.children[2];controls.replaceChildren()
for(let key of ['m','k'])if(input.value.toLowerCase().replace(/max|min|mod|signum/g,'').includes(key)){
let label=document.createElement('label')
label.innerHTML=key+'<input type="range" min="-6" max="6" step="0.5" value="'+r[key]+'"><b>'+r[key]+'</b>'
label.querySelector('input').oninput=e=>{r[key]=+e.target.value;label.lastChild.textContent=r[key];compile()}
controls.append(label)}
compile()}
input.onkeydown=e=>{if(e.key==='Enter')add();if(e.key==='Escape')keyboard(false)}
style();renumber();input.focus({preventScroll:true});input.oninput();if(rows.length>1)input.scrollIntoView({block:'nearest'})}
function renumber(){rows.forEach((r,i)=>r.el.querySelector('small').textContent=i+1)}
function keyboard(open=$('keys').hidden){
$('keys').hidden=!open
let b=$('keyToggle')
b.setAttribute('aria-expanded',open)
b.title=open?'Tutup keyboard':'Buka keyboard'
b.setAttribute('aria-label',b.title)
}
function keys(type=''){
let list=type==='ABC'?[...'abcdefghijklmnopqrstuvwxyz','123','⌫','←','→']:type==='Fungsi'?'sin cos tan asin acos atan sinh cosh tanh sign max min mod sqrt abs log ln exp floor ceil round cbrt π e x y 123 ⌫ →'.split(' '):'x y a² aᵇ 7 8 9 ÷ Fungsi ⌫ ( ) < > 4 5 6 × ← → { } ≤ ≥ 1 2 3 − ABC ↵ |a| √ π , 0 . = + ^ ⌨'.split(' ')
$('keys').innerHTML='<div></div>'
for(let k of list){let b=document.createElement('button');b.textContent=k;b.className=/^\d$/.test(k)?'num':k==='='?'gold':k==='↵'?'green':'';if(k.length>3)b.style.fontSize='12px'
b.onpointerdown=e=>e.preventDefault();b.onclick=()=>{
if(k==='⌨')return keyboard();if(running)return
if(['ABC','Fungsi','123'].includes(k))return keys(k==='123'?'':k)
if(k==='↵')return add()
let a=active.input,l=a.selectionStart,h=a.selectionEnd;a.focus({preventScroll:true})
if(k==='←'||k==='→'){let p=Math.max(0,l+(k==='←'?-1:1));a.setSelectionRange(p,p);return}
let s=({'a²':'²','aᵇ':'^','|a|':'abs()','√':'√()','⌫':''})[k]??(type==='Fungsi'&&k.length>1?k+'()':k)
a.setRangeText(s,k==='⌫'&&l===h?Math.max(0,l-1):l,h,'end')
if(s.endsWith('()')){let p=a.selectionStart-1;a.setSelectionRange(p,p);keys()}a.oninput()}
$('keys').firstChild.append(b)}}
function track(){let ok=r=>r?.show&&r.rel?.d==='y'&&r.rel.o==='=';return ok(active)?active:rows.find(ok)}
function stop(){running=false;cancelAnimationFrame(frame);$('win').close();if($('run'))$('run').disabled=false;rows?.forEach(r=>r.input.disabled=false)}
function score(){if(mode===2)return;$('score').textContent='★ '+hits.size+' / 3';$('targets').innerHTML=points.map((p,i)=>'<small style="letter-spacing:0">'+(hits.has(i)?'✓':'★')+' ('+p.join(', ')+')</small>').join('　')}
function reset(){stop();hits=new Set;trail=[];ball=null;$('msg').textContent='';score();draw()}
function fail(s){stop();$('msg').textContent=s}
function run(){
reset();let r=track();if(!r)return fail('Tampilkan satu lintasan berbentuk y = f(x).')
let f=r.rel.path,start=points[0][0],end=points[2][0],a=start,b=end
for(let i=1;i<=70&&Number.isFinite(f(start-i/100));i++)a=start-i/100
for(let i=1;i<=70&&Number.isFinite(f(end+i/100));i++)b=end+i/100
if(!mode){let old=f(a);for(let i=0;i<=1200;i++){let z=f(i===1200?b:a+(b-a)*i/1200);if(!Number.isFinite(z)||Math.abs(z-old)>3)return fail('Lintasan harus tersambung dari bintang pertama sampai terakhir. Periksa batas dan bentuk grafik.');old=z}}
if(mode&&f(spawn[0])+.19>=spawn[1])return fail('Letakkan lintasan di bawah bola.')
running=true;rows.forEach(t=>{t.input.disabled=true;t.el.lastChild.hidden=true});$('run').disabled=true;$('msg').textContent='Lintasan baris '+(rows.indexOf(r)+1)
center()
let [x,y]=spawn,vx=0,vy=0,speed=0,on=false,dt=1/240,t=0,rest=0,last=performance.now(),acc=0
let slope=x=>(f(x+.0005)-f(x-.0005))/.001
function step(){
t+=dt
if(!mode){x=a+(b-a)*Math.min(1,t/3);y=f(x)}
else{
if(on){
let m=slope(x),q=Math.hypot(1,m),curv=(f(x+.002)-2*f(x)+f(x-.002))/.000004
if(!Number.isFinite(m+curv)||9.8+curv*(speed/q)**2<0)on=false
else{speed+=(-9.8*m/q-.012*speed)*dt;vx=speed/q;vy=m*vx
let nx=x+vx*dt,ny=f(nx)+.19
if(Math.abs(ny-y)<.3){x=nx;y=ny;rest=Math.abs(speed)<.025&&Math.abs(m)<.01?rest+dt:0}else on=false}}
if(!on){let prev=f(x)+.19,py=y;vy-=9.8*dt;x+=vx*dt;y+=vy*dt;let floor=f(x)+.19,m=slope(x)
if(py>=prev-.00001&&y<=floor&&Math.abs(floor-prev)<.3&&Number.isFinite(m)){speed=(vx+m*vy)/Math.hypot(1,m);y=floor;on=true}}}
ball=[x,y];points.forEach(([u,v],i)=>{if(!hits.has(i)&&(mode?Math.hypot(x-u,y-v)<.43:x>=u&&Math.abs(f(u)-v)<.025)){hits.add(i);score()}})}
function tick(now){acc+=Math.min(.06,(now-last)/1000);last=now
while(acc>=dt){step();acc-=dt}
if(mode&&ball)trail.push(ball);draw()
if(hits.size===3){stop();progress[mode]=Math.max(progress[mode],L+1);try{localStorage['ks2_'+['graph','gravity'][mode]]=progress[mode]}catch{}
$('win').innerHTML='<h2 style="color:#eba912">★★★</h2><h3>Level '+(L+1)+' selesai!</h3><p></p><button class="full green" onclick="'+(L===5?'choose()':'play(mode,L+1)')+'">'+(L===5?'Pilih mode':'Level berikutnya →')+'</button><button onclick="pick(mode)">Pilihan level</button>';$('win').querySelector('p').textContent=r.input.value;$('win').showModal();return}
if(!mode&&t>=3){let [u,v]=points.find((p,i)=>!hits.has(i));return fail('Saat x = '+u+', grafikmu memberi y = '+ +f(u).toFixed(3)+'. Bintang ada di y = '+v+'.')}
if(mode&&(rest>.7||t>10||y< -8||Math.abs(x)>8))return fail('Terkumpul '+hits.size+'/3. Coba ubah kemiringan lintasan.')
frame=requestAnimationFrame(tick)}
frame=requestAnimationFrame(tick)}
const vert=f=>['y='+f,'y='+f+'+1','y='+f+'-1']
const shift=(s,v='x')=>[v,'('+v+'+1)','('+v+'-1)'].map(t=>s.replaceAll('@',t))
const family=s=>{let f=s.replaceAll('@','x');return [vert(f),vert('-'+f),shift('y='+s),['y='+f,'y=2*'+f,'y=0.5*'+f]]}
const pieces=v=>['y=-x'+v+' {x<0}','y=x²'+v+' {x≥0}']
const conic=(a,b)=>[shift('@²'+a+'y²'+b+'=1'),shift('x²'+a+'@²'+b+'=1','y')]
const examples=[
['Fungsi linear',[[...vert('x'),'y=-x'],vert('-x'),['y=x','y=-x'],['y=2x','y=4x','y=8x','y=16x'],vert('2x'),['y=0','y=1','y=-1'],['x=0','x=1','x=-1'],['y=x+2 {0<x<2}']]],
['Fungsi nilai mutlak',[...family('abs(@)'),['y=abs(x-1)','y=abs(x)-1'],vert('-2abs(x-1)')]],
['Fungsi polinomial',[...family('@³'),vert('x³-4x'),['y=x','y=x³','y=x⁵','y=x⁷'],['y=x²','y=x⁴','y=x⁶','y=x⁸'],['y=(x-1)²(x+2)','y=(x+1)²(x-2)']]],
['Fungsi rasional',[...family('1/@'),['y=1/x','y=2/x','y=1/x²'],vert('2/(x-1)'),vert('x+1/x')]],
['Fungsi akar',[...family('sqrt(@)'),['y=sqrt(x)','y=sqrt(-x)'],vert('cbrt(x)'),shift('y=cbrt(@)')]],
['Fungsi eksponensial',[...family('2^@'),['y=2^x','y=3^x','y=(1/2)^x'],vert('exp(x)'),vert('2^(-x)')]],
['Fungsi logaritma',[...family('log(@)'),vert('ln(x)'),['y=log(x)','y=ln(x)','y=ln(x)/ln(2)'],['y=ln(x)','y=exp(x)','y=x']]],
['Fungsi trigonometri',[vert('sin(x)'),vert('cos(x)'),vert('tan(x)'),['y=sin(x)','y=cos(x)','y=tan(x)'],shift('y=sin(@)'),['y=sin(x)','y=2sin(x)','y=-sin(x)'],['y=sin(x)','y=sin(2x)','y=sin(x/2)'],['y=cos(x)','y=cos(x+π/2)','y=cos(x-π/2)']]],
['Fungsi potongan',[pieces(''),pieces('+1'),pieces('-1'),['y=x {x<1}','y=3 {x≥1}'],['y=-2 {x<-2}','y=x {-2≤x≤2}','y=2 {x>2}'],['y=2-x {x<2}','y=x-2 {x≥2}']]],
['Ceil, floor, round',[vert('ceil(x)'),vert('floor(x)'),vert('round(x)'),['y=ceil(x)','y=floor(x)','y=round(x)']]],
['Lingkaran',[shift('@²+y²=9'),shift('x²+@²=9','y'),['x²+y²=1','x²+y²=4','x²+y²=9'],['(x-1)²+(y-1)²=4','(x+1)²+(y+1)²=4'],['x²+y²≤9']]],
['Elips',[...conic('/16+','/4'),['x²/16+y²/4=1','x²/4+y²/16=1'],['x²/16+y²/9=1','x²/16+y²/4=1','x²/16+y²=1']]],
['Parabola',[...family('@²'),['y=x²','y=x²+2x','y=x²-2x'],['x=y²','x=-y²'],['y=x² {-2<x≤2}'],['y>x²'],['y<-x²']]],
['Hiperbola',[...conic('/9-','/4'),['x²/9-y²/4=1','y²/9-x²/4=1'],['x²/4-y²/4=1','x²/9-y²/4=1','x²/16-y²/4=1']]],
['Fungsi arctrigonometri',[['y=arcsin(x)','y=arccos(x)','y=arctan(x)'],vert('arcsin(x)'),vert('arccos(x)'),vert('arctan(x)'),shift('y=arcsin(@)'),shift('y=arccos(@)'),shift('y=arctan(@)'),['y=sin(x) {-π/2≤x≤π/2}','y=arcsin(x)','y=x']]],
['Max dan min',[['y=max(x,-x)','y=min(x,-x)'],vert('max(x,0)'),vert('min(x,0)'),['y=max(x²,1)','y=min(x²,1)'],['y=max(x+1,2-x)','y=min(x+1,2-x)'],['y=max(-1,min(x,1))'],['y=max(x,-x,1)','y=min(x,-x,-1)']]],
['Modulo',[vert('mod(x,3)'),['y=mod(x,2)'],['y=mod(x,4)'],shift('y=mod(@,3)'),['y=mod(x,2)','y=mod(x,4)']]],
['Logaritma natural',[...family('ln(@)'),['y=ln(x)','y=log(x)'],['y=ln(x)','y=exp(x)','y=x'],['y=ln(x)','y=ln(-x)']]],
['Sinh, cosh, tanh',[['y=sinh(x)','y=cosh(x)','y=tanh(x)'],vert('sinh(x)'),vert('cosh(x)'),vert('tanh(x)'),shift('y=sinh(@)'),shift('y=cosh(@)'),shift('y=tanh(@)')]],
['Signum',[['y=sign(x)'],vert('sign(x)'),shift('y=sign(@)'),['y=-sign(x)'],['y=2sign(x)']]]
]
let topic=0,example=0,curves=[],fromTutorial=false
function tutorial(){
ro.disconnect();stop();mode=3;rows=[];canvas=null
app.innerHTML='<header><button onclick="home()">← Menu</button><b>Kartesian Star!</b><span>★</span></header><div class="gallery"><h2>Tutorial</h2><div class="topics">'+examples.map(([title],i)=>'<button onclick="openExample('+i+')"><canvas width="360" height="160"></canvas><span>'+title+'</span></button>').join('')+'</div></div>'
document.querySelectorAll('.topics canvas').forEach((el,i)=>{
g=el.getContext('2d');g.scale(2,2);W=180;H=80;A=90;B=40;S=i===14?17:i>=10?8:12
for(let n=-10;n<=10;n++)line(n,-5,n,5,'#19354c0c')
for(let n=-5;n<=5;n++)line(-12,n,12,n,'#19354c0c')
line(-12,0,12,0,'#19354c55');line(0,-5,0,5,'#19354c55')
let sets=examples[i][1],sample=i===0?sets[2]:i===7?sets[3]:sets[0]
sample.slice(0,2).forEach((s,k)=>plot(parse(s),k?'#e76c53':'#087f76'))
})
W=H=0;window.scrollTo(0,0)
}
function openExample(i,n=0){
stop();mode=3;topic=i;rows=[];active=null
let [title,sets]=examples[i]
workspace('tutorial()','Tutorial','<h2>'+title+'</h2><div class="switches">'+sets.map((ss,k)=>'<button onclick="setExample('+k+')" aria-label="Contoh '+(k+1)+'">'+(i===2&&k===5?'6 · Ganjil':i===2&&k===6?'7 · Genap':k+1)+'</button>').join('')+'</div><div id="formulas"></div><button class="green full" onclick="toPractice()">Exercise ↗</button><div class="row topicNav"><button onclick="openExample('+(i-1)+')" '+(!i?'disabled':'')+'>← Sebelumnya</button><button onclick="openExample('+(i+1)+')" '+(i===examples.length-1?'disabled':'')+'>Berikutnya →</button></div>')
$('score').textContent=(i+1)+' / '+examples.length
$('coords').textContent=''
setExample(n);resize()
}
function setExample(n){
example=n
curves=examples[topic][1][n].map((s,k)=>({s,c:C[k],rel:parse(s),show:true}))
document.querySelectorAll('.switches button').forEach((b,k)=>b.setAttribute('aria-pressed',k===n))
$('formulas').innerHTML=curves.map((r,k)=>'<button class="expression" aria-pressed="true" style="--curve:'+r.c+'" onclick="toggleCurve('+k+',this)"><span>✓</span><b>'+r.s.replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('-','−').replaceAll('=',' = ')+'</b></button>').join('')
center()
}
function toggleCurve(k,b){
curves[k].show=!curves[k].show;b.setAttribute('aria-pressed',curves[k].show);draw()
}
function toPractice(){fromTutorial=true;play(2,0,curves.map(({s,c,show})=>({s,c,show})))}
function returnExample(){fromTutorial=false;openExample(topic,example)}

home()
