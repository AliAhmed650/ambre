const __boot=()=>{
'use strict';
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const seg=(t,a,b)=>clamp((t-a)/(b-a));
const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
const eo=t=>1-Math.pow(1-t,3);
const lerp=(a,b,t)=>a+(b-a)*t;
const NS='http://www.w3.org/2000/svg';
const mk=(tag,attrs,parent)=>{const e=document.createElementNS(NS,tag);for(const k in attrs)e.setAttribute(k,attrs[k]);parent&&parent.appendChild(e);return e};
const S={};
const CFG=window.AMBRE||{};
const CUR=CFG.currency||'EGP', VAT=CFG.vatPercent==null?14:CFG.vatPercent;
const LARGE=CFG.largeExtra==null?15:CFG.largeExtra, ALT=CFG.altMilkExtra==null?10:CFG.altMilkExtra;
const P=id=>(CFG.menu||[]).find(x=>x.id===id)||{price:0,missing:true};
const DEF_TC={Coffee:'#e9d4ac',Iced:'#f0cf98',Bakery:'#ead3a5'};
const SB=CFG.supabase&&CFG.supabase.url?CFG.supabase:null;
async function post(table,row){
  const r=await fetch(SB.url+'/rest/v1/'+table,{method:'POST',headers:Object.assign({apikey:SB.key,'Content-Type':'application/json',Prefer:'return=minimal'},/^eyJ/.test(SB.key)?{Authorization:'Bearer '+SB.key}:{}),body:JSON.stringify(row)});
  if(!r.ok)throw new Error('HTTP '+r.status);
}

/* ================= HERO: the bean ================= */
(()=>{
  const hL=$('#hL'),hR=$('#hR'),g=$('#beanG'),gl=$('#glowL'),gr=$('#glowR'),cr=$('#crease'),cr2=$('#crease2'),fl=$('#fLr'),fr=$('#fRr'),tag=$('#tag'),sh=$('#beanShadow');
  const crumbsG=$('#crumbs');
  let seed=11;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
  const cols=['#2a1409','#3d2010','#5a3319','#7a4a28','#9a6238'];
  const crumbs=[];
  for(let i=0;i<46;i++){
    const r=2+rnd()*6.5;
    const el=mk(rnd()>.45?'circle':'polygon',{},crumbsG);
    if(el.tagName==='circle'){el.setAttribute('r',r)}else{el.setAttribute('points',`0,${-r} ${r*1.1},${r*.7} ${-r*.9},${r*.5}`)}
    el.setAttribute('fill',cols[(rnd()*cols.length)|0]);
    crumbs.push({el,x:300+(rnd()-.5)*10,y:70+rnd()*250,vx:(rnd()-.5)*(i%3?240:420),vy:-60+rnd()*60,g:320+rnd()*260,rot:rnd()*360,rs:(rnd()-.5)*500,r});
  }
  S.top=p=>{
    const open=ease(seg(p,.08,.74));
    const k=innerWidth<700?52:92;
    const rot=open*10, dx=open*k;
    hL.setAttribute('transform',`translate(${-dx} ${open*8}) rotate(${-rot} 300 190)`);
    hR.setAttribute('transform',`translate(${dx} ${open*8}) rotate(${rot} 300 190)`);
    g.setAttribute('transform',`translate(300 190) scale(${1+open*.1}) translate(-300 -190)`);
    const w=open*40;
    fl.setAttribute('x',300-w);fl.setAttribute('width',w);fr.setAttribute('x',300);fr.setAttribute('width',w);
    gl.setAttribute('opacity',(open*.9).toFixed(3));gr.setAttribute('opacity',(open*.9).toFixed(3));
    cr.setAttribute('opacity',(.85*(1-seg(open,0,.25))).toFixed(3));cr2.setAttribute('opacity',(.35*(1-seg(open,0,.25))).toFixed(3));
    tag.style.opacity=1-seg(open,0,.3);
    sh.setAttribute('rx',220+open*70);
    const t=seg(p,.12,.82);
    crumbs.forEach(c=>{
      const x=c.x+c.vx*t, y=c.y+c.vy*t+c.g*t*t*1.3;
      c.el.setAttribute('transform',`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(c.rot+c.rs*t).toFixed(0)})`);
      c.el.setAttribute('opacity',t<.02?0:(1-seg(t,.78,1)).toFixed(2));
    });
  };
})();

/* ================= SLOW DRIP ================= */
(()=>{
  const svg=$('#dripSvg'),cf=$('#cf'),cfTop=$('#cfTop'),kt=$('#kettle'),st=$('#stream'),st2=$('#stream2'),bloom=$('#bloom'),bub=$('#bubbles'),steam=$('#steam'),bed=$('#bed');
  const bT=$('#bT'),bG=$('#bG'),bP=$('#bPhase'),bF=$('#bFill'),L=[$('#l0'),$('#l1'),$('#l2'),$('#l3')];
  const fmt=s=>`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,'0')}`;
  S.drip=p=>{
    const t=p*180; bT.textContent=fmt(t);
    const grams=p<.2?60*seg(p,.02,.2):p<.8?60+240*seg(p,.2,.8):300;
    bG.textContent=Math.round(grams)+' g';
    bF.style.width=(p*100).toFixed(1)+'%';
    const ph=p<.2?0:p<.8?1:p<.985?2:3;
    bP.textContent=['Bloom','Pour','Drawdown','Serve'][ph];
    L.forEach((l,i)=>l.classList.toggle('on',i===ph));
    const pouring=p>.012&&p<.8;
    const sw=Math.sin(p*70)*(p<.2?4:15);
    kt.setAttribute('transform',`translate(${190+sw} 154) scale(.8)`);
    const bx=200+sw*.8;
    st.setAttribute('d',`M${190+sw} 156 L${bx} 233`);st2.setAttribute('d',`M${190+sw+1} 158 L${bx-1} 231`);
    st.setAttribute('opacity',pouring?.85:0);st2.setAttribute('opacity',pouring?.9:0);
    bloom.setAttribute('opacity',(.9*seg(p,.02,.1)*(1-seg(p,.6,.9))).toFixed(2));
    bloom.setAttribute('ry',8+6*Math.sin(Math.PI*seg(p,.02,.22)));bloom.setAttribute('cy',234-3*Math.sin(Math.PI*seg(p,.02,.22)));
    bub.setAttribute('opacity',(seg(p,.04,.12)*(1-seg(p,.3,.5))).toFixed(2));
    bed.setAttribute('fill',p>.2?'#3b2012':'#2a160b');
    const fill=eo(seg(p,.1,.97))*158;
    cf.setAttribute('y',550-fill);cf.setAttribute('height',fill+2);
    cfTop.setAttribute('cy',550-fill);cfTop.setAttribute('opacity',fill>4?.8:0);
    steam.setAttribute('opacity',seg(p,.1,.3).toFixed(2));
    const dripping=p>.1&&p<.995;
    svg.classList.toggle('brewing',dripping);
    svg.style.setProperty('--fall',(550-fill-356-4)+'px');
  };
})();

/* ================= ICED ================= */
(()=>{
  const cubesG=$('#cubes'),liq=$('#liq'),liqTop=$('#liqTop'),r1=$('#rib1'),r2=$('#rib2'),hi=$('#ribHi'),esp=$('#espStream'),car=$('#carTop');
  const li=$$('#ing li');
  const spec=[[110,200,14],[165,172,-18],[128,262,24],[188,270,-9],[108,330,-14],[168,342,20],[132,404,8],[184,418,-22],[150,222,4]];
  const cubes=spec.map(([x,y,r],i)=>{
    const g=mk('g',{},cubesG);
    mk('rect',{x:-24,y:-24,width:48,height:48,rx:8,transform:`rotate(${r})`},g);
    mk('path',{d:'M-14 -12 L-4 -16',stroke:'#fff','stroke-width':3,'stroke-linecap':'round','stroke-opacity':.7,fill:'none',transform:`rotate(${r})`},g);
    return {g,x,y};
  });
  S.iced=p=>{
    r1.setAttribute('stroke-dashoffset',(1-eo(seg(p,0,.26))).toFixed(3));
    r2.setAttribute('stroke-dashoffset',(1-eo(seg(p,.05,.3))).toFixed(3));
    hi.setAttribute('opacity',seg(p,.1,.2));
    cubes.forEach((c,i)=>{
      const t=eo(seg(p,.24+i*.022,.24+i*.022+.16));
      const bounce=t<1?0:0;
      c.g.setAttribute('transform',`translate(${c.x} ${c.y-(1-t)*320+bounce})`);
      c.g.setAttribute('opacity',t>0?1:0);
    });
    const f=eo(seg(p,.52,.96)), H=352*f;
    liq.setAttribute('y',492-H);liq.setAttribute('height',H+2);
    liqTop.setAttribute('y',492-H);liqTop.setAttribute('opacity',f>0?.35:0);
    esp.setAttribute('opacity',(seg(p,.5,.56)*(1-seg(p,.92,.97))).toFixed(2));
    esp.setAttribute('d',`M150 20 L150 ${Math.max(60,492-H)}`);
    car.setAttribute('opacity',seg(p,.93,1).toFixed(2));
    li[0].classList.toggle('on',p>.02);li[1].classList.toggle('on',p>.5);li[2].classList.toggle('on',p>.74);
  };
  let size='R';
  const R=$('#szR'),Lg=$('#szL'),pr=$('#icePrice');
  const setSize=s=>{size=s;R.setAttribute('aria-pressed',s==='R');Lg.setAttribute('aria-pressed',s==='L');pr.textContent=P('iced-caramel').price+(s==='L'?LARGE:0)};
  R.onclick=()=>setSize('R');Lg.onclick=()=>setSize('L');
  window.__iced=()=>{const b=P('iced-caramel');return size==='L'?{name:b.name+' (Large)',price:b.price+LARGE}:{name:b.name,price:b.price}};
})();

/* ================= LATTE ================= */
(()=>{
  const hearts=$('#hearts'),pull=$('#pull'),stream=$('#lstream'),sR=$('#streamR'),rip=$('#ripple');
  const L=[[250,1],[212,.8],[176,.6],[142,.42],[114,.24]];
  const hs=L.map(([y,s])=>{const u=mk('use',{href:'#ht'},hearts);return {u,y,s}});
  let ov=null;
  const draw=p=>{
    hs.forEach((h,i)=>{
      const t=eo(seg(p,.08+i*.13,.08+i*.13+.2));
      const sc=h.s*(.35+.65*t);
      h.u.setAttribute('transform',`translate(200 ${h.y}) scale(${sc.toFixed(3)})`);
      h.u.setAttribute('opacity',t.toFixed(3));
    });
    pull.setAttribute('stroke-dashoffset',(1-eo(seg(p,.78,.96))).toFixed(3));
    const yp=lerp(262,112,seg(p,.08,.8));
    sR.setAttribute('height',yp+10);
    rip.setAttribute('cy',yp);
    stream.setAttribute('opacity',(seg(p,.04,.1)*(1-seg(p,.8,.87))).toFixed(2));
  };
  S.latte=(p,force)=>{if(ov!==null&&!force)return;draw(p)};
  $('#replay').onclick=()=>{
    const t0=performance.now();ov=0;
    const run=now=>{const k=clamp((now-t0)/(RM?1:4200));ov=k;draw(k);if(k<1)requestAnimationFrame(run);else ov=null};
    requestAnimationFrame(run);
  };
  let milk='Whole';
  $$('[data-milk]').forEach(b=>b.onclick=()=>{
    milk=b.dataset.milk;$$('[data-milk]').forEach(x=>x.setAttribute('aria-pressed',x===b));
    $('#lattePrice').textContent=P('velvet').price+(milk==='Whole'?0:ALT);
  });
  window.__latte=()=>{const b=P('velvet');return milk==='Whole'?{name:b.name,price:b.price}:{name:`${b.name} (${milk})`,price:b.price+ALT}};
})();

/* ================= FILM GRID ================= */
(()=>{
  const g=$('#grid3d');
  const F=[['Slow drip','#17372d','#f2e6cf','i-drip'],['Over ice','#c1782a','#fff3df','i-glass'],['Velvet latte','#e9d9bb','#241811','i-cup'],['The bean','#e7cf9d','#241811','i-bean'],['From the oven','#dcc08b','#241811','i-pastry'],['Visit','#17100b','#f3e2c3','i-cup']];
  const order=[0,1,2,3, 4,5,0,1, 2,3,4,5, 1,2,0,4];
  g.innerHTML=order.map(i=>{const f=F[i];return `<div class="mini" style="--c1:${f[1]};--c2:${f[2]}"><span class="mb"><i></i><i></i><i></i></span><svg viewBox="0 0 120 120"><use href="#${f[3]}"/></svg><b>${f[0]}</b></div>`}).join('');
  S.film=p=>{
    g.style.setProperty('--tx',lerp(120,-340,p).toFixed(1)+'px');
    g.style.setProperty('--ty',lerp(-60,-280,p).toFixed(1)+'px');
  };
})();

/* ================= BAKERY ================= */
(()=>{
  const faceL=$('#faceL'),faceR=$('#faceR'),crL=$('#crGL'),crR=$('#crGR'),crumbC=$('#crumbC'),chip=$('#tapchip'),steps=$$('#steps li');
  const art=$('#crArt');
  // build croissant from overlapping segments
  const N=9,R=150,cx=260,cy=268;
  const segs=[];
  for(let i=0;i<N;i++){const t=(i/(N-1))*2-1;segs.push(t)}
  const order=segs.map((t,i)=>({t,i})).sort((a,b)=>Math.abs(b.t)-Math.abs(a.t));
  order.forEach(({t})=>{
    const th=t*62*Math.PI/180;
    const x=cx+R*Math.sin(th), y=cy-R*Math.cos(th);
    const rx=36-10*Math.abs(t), ry=64*(1-.5*t*t)-6*Math.abs(t);
    const g=mk('g',{transform:`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(t*62).toFixed(1)})`},art);
    const left=t<-.02||(Math.abs(t)<.02&&false);
    mk('ellipse',{cx:0,cy:0,rx,ry,fill:'url(#gGold)',stroke:'#7e4210','stroke-opacity':.55,'stroke-width':2},g);
    mk('path',{d:`M${-rx*.55} ${-ry*.55} Q0 ${-ry*.8} ${rx*.55} ${-ry*.55}`,stroke:'#ffd997','stroke-opacity':.6,'stroke-width':3.4,fill:'none','stroke-linecap':'round'},g);
    mk('path',{d:`M${-rx*.6} ${ry*.2} Q0 ${ry*.05} ${rx*.6} ${ry*.2}`,stroke:'#7e4210','stroke-opacity':.28,'stroke-width':2.4,fill:'none','stroke-linecap':'round'},g);
    if(t<0.05){
      const c=mk('g',{},g);
      mk('ellipse',{cx:0,cy:-ry*.12,rx:rx*.9,ry:ry*.86,fill:'url(#gChoc)'},c);
      mk('path',{d:`M${-rx*.55} ${-ry*.55} Q0 ${-ry*.78} ${rx*.55} ${-ry*.55}`,stroke:'#c98a62','stroke-opacity':.55,'stroke-width':3,fill:'none','stroke-linecap':'round'},c);
    }
  });
  // crumbs
  const cr=[];let seed=5;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
  for(let i=0;i<22;i++){const el=mk('circle',{r:1.5+rnd()*3.2,fill:rnd()>.5?'#c98332':'#e6b15f'},crumbC);cr.push({el,x:250+rnd()*20,y:120+rnd()*100,vx:(rnd()-.5)*260,vy:-30+rnd()*50,g:240+rnd()*200})}
  let ct=0,tgt=0,manual=null,pTap=0,run=false,lastP=0;
  const draw=o=>{
    const e=ease(o);
    crL.setAttribute('transform',`translate(${-e*58} ${e*4}) rotate(${-e*7} 200 250)`);
    crR.setAttribute('transform',`translate(${e*58} ${e*4}) rotate(${e*7} 320 250)`);
    const sc=`translate(260 0) scale(${e.toFixed(3)} 1) translate(-260 0)`;
    faceL.setAttribute('transform',sc);faceR.setAttribute('transform',sc);
    chip.style.opacity=1-seg(e,0,.2);
    cr.forEach(c=>{const x=c.x+c.vx*e,y=c.y+c.vy*e+c.g*e*e;c.el.setAttribute('cx',x.toFixed(1));c.el.setAttribute('cy',y.toFixed(1));c.el.setAttribute('opacity',e<.03?0:(1-seg(e,.7,1)).toFixed(2))});
  };
  const tick=()=>{ct+=(tgt-ct)*(RM?1:.1);draw(ct);if(Math.abs(tgt-ct)>.002){requestAnimationFrame(tick)}else{ct=tgt;draw(ct);run=false}};
  const kick=()=>{if(!run){run=true;requestAnimationFrame(tick)}};
  S.bakery=p=>{
    lastP=p;
    if(manual!==null&&Math.abs(p-pTap)>.12)manual=null;
    tgt=manual!==null?manual:ease(seg(p,.55,.85));
    kick();
    steps[0].classList.toggle('on',p>.04);steps[1].classList.toggle('on',p>.3||tgt>.2);steps[2].classList.toggle('on',p>.5||tgt>.6);
  };
  $('#photo').onclick=()=>{manual=tgt>.5?0:1;pTap=lastP;tgt=manual;kick();steps[1].classList.add('on');steps[2].classList.toggle('on',manual===1)};
  draw(0);
})();

/* ================= MENU + CART ================= */
const MENU=CFG.menu;
const byId=Object.fromEntries(MENU.map(m=>[m.id,m]));
const itemsEl=$('#items');
itemsEl.innerHTML=MENU.map(m=>`<article class="item" data-cat="${m.cat}"><div class="tile" style="--tc:${m.tc||DEF_TC[m.cat]||'#e9d4ac'}"><svg viewBox="0 0 120 120" aria-hidden="true"><use href="#${m.ico||'i-cup'}"/></svg>${m.img?`<img src="${m.img}" alt="${m.name}" loading="lazy" onload="this.parentNode.classList.add('has')">`:''}</div><div class="body"><h3>${m.name}</h3><p>${m.desc}</p><div class="foot"><b>${m.price}<small>${CUR}</small></b><button class="add" data-add="${m.id}" aria-label="Add ${m.name} to your order">Add +</button></div></div></article>`).join('');
const cats=[...new Set(MENU.map(x=>x.cat))];
$('#filters').innerHTML=['All',...cats].map((c,i)=>`<button type="button" data-f="${i?c:'all'}" aria-pressed="${i===0}">${c}</button>`).join('');
$$('#filters button').forEach(b=>b.onclick=()=>{
  $$('#filters button').forEach(x=>x.setAttribute('aria-pressed',x===b));
  $$('.item').forEach(it=>it.hidden=!(b.dataset.f==='all'||it.dataset.cat===b.dataset.f));
});
// prices and options shown inside the big scenes come from the menu above
$$('[data-price]').forEach(e=>{const it=P(e.dataset.price);if(it.missing){const r=e.closest('.buyrow,.buy');r&&(r.hidden=true)}else e.textContent=it.price});
$$('[data-add]').forEach(b=>{if(!b.closest('.item')&&P(b.dataset.add).missing)b.hidden=true});
$('#icePrice').textContent=P('iced-caramel').price;$('#lattePrice').textContent=P('velvet').price;
$('#szL').textContent='Large +'+LARGE;
$$('[data-milk="Oat"]').forEach(e=>e.textContent='Oat +'+ALT);$$('[data-milk="Almond"]').forEach(e=>e.textContent='Almond +'+ALT);
$$('[data-fill="milk"]').forEach(e=>e.textContent='Get milk +'+ALT);

let cart=[],pickup=10,receipt=null;const cust={name:'',phone:''};const escA=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
try{const s=JSON.parse(sessionStorage.getItem('ambre-cart')||'[]');if(Array.isArray(s))cart=s.filter(l=>l&&byId[l.id])}catch(e){}
const save=()=>{try{sessionStorage.setItem('ambre-cart',JSON.stringify(cart))}catch(e){}};
const money=n=>n.toFixed(2).replace(/\.00$/,'');
const toast=$('#toast');let tt=0;
const say=m=>{toast.textContent=m;toast.classList.add('show');clearTimeout(tt);tt=setTimeout(()=>toast.classList.remove('show'),1900)};
const cnt=$('#cnt');
function add(id){
  let m=byId[id];let name=m.name,price=m.price,key=id;
  if(id==='iced-caramel'){const v=window.__iced();name=v.name;price=v.price;key=id+'|'+price}
  if(id==='velvet'){const v=window.__latte();name=v.name;price=v.price;key=id+'|'+name}
  const ex=cart.find(l=>l.key===key);
  if(ex)ex.qty++;else cart.push({key,id,name,price,qty:1});
  save();renderCart();say(`Added ${name} to your order`);
  cnt.classList.add('bump');setTimeout(()=>cnt.classList.remove('bump'),280);
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-add]');if(b)add(b.dataset.add)});
const dBody=$('#dBody'),dFoot=$('#dFoot');
function renderCart(){
  const n=cart.reduce((a,l)=>a+l.qty,0);cnt.textContent=n;
  if(receipt){
    dBody.innerHTML=`<div class="receipt"><svg class="ok" viewBox="0 0 84 84" fill="none" stroke="#b4651a" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><circle pathLength="1" cx="42" cy="42" r="38"/><path pathLength="1" d="M26 43 L38 55 L59 30"/></svg><h4>Order ${receipt.no}</h4><p>Ready for pickup in about ${receipt.min} minutes.</p><p style="font-size:13px">${receipt.lines}</p><p style="font-size:12.5px;margin-top:18px">${receipt.sent?'Your order was sent to the shop. Pay at pickup.':'This is a preview. Nothing was charged and no order was sent.'}</p></div>`;
    dFoot.innerHTML=`<button class="add" id="backMenu">Back to the menu</button>`;
    $('#backMenu').onclick=()=>{receipt=null;closeCart();go('menu')};
    return;
  }
  if(!cart.length){
    dBody.innerHTML=`<div class="empty"><h4>Nothing here yet</h4><p>Add a V60, an iced caramel or a warm croissant and it will wait for you here.</p></div>`;
    dFoot.innerHTML=`<button class="add" id="browse" style="width:100%;justify-content:center;padding:16px">Browse the menu</button>`;
    $('#browse').onclick=()=>{closeCart();go('menu')};
    return;
  }
  dBody.innerHTML=cart.map((l,i)=>`<div class="line"><span class="ic" style="--tc:${byId[l.id].tc||DEF_TC[byId[l.id].cat]||'#e9d4ac'}"><svg viewBox="0 0 120 120"><use href="#${byId[l.id].ico||'i-cup'}"/></svg></span><div><b>${l.name}</b><small>${money(l.price)} ${CUR} each</small></div><div class="qty"><button data-q="${i}" data-d="-1" aria-label="One less ${l.name}">−</button><span>${l.qty}</span><button data-q="${i}" data-d="1" aria-label="One more ${l.name}">+</button></div></div>`).join('');
  const sub=cart.reduce((a,l)=>a+l.price*l.qty,0),vat=sub*VAT/100;
  dFoot.innerHTML=`<div class="cust"><input id="cName" placeholder="Your name" autocomplete="name" maxlength="80" value="${escA(cust.name)}"><input id="cPhone" placeholder="Phone (optional)" inputmode="tel" autocomplete="tel" maxlength="30" value="${escA(cust.phone)}"></div><div class="chips" role="group" aria-label="Pickup time">${[10,20,30].map(m=>`<button type="button" data-pk="${m}" aria-pressed="${m===pickup}">Ready in ${m} min</button>`).join('')}</div>
  <div class="tt"><span>Subtotal</span><span>${money(sub)} ${CUR}</span></div>${VAT?`<div class="tt"><span>VAT ${VAT}%</span><span>${money(vat)} ${CUR}</span></div>`:''}<div class="tt big"><span>Total</span><span>${money(sub+vat)} ${CUR}</span></div>
  <p class="cerr" id="cErr" role="alert"></p><button class="add" id="place">Place order</button>`;
  $('#place').onclick=async()=>{
    const err=$('#cErr'),btn=$('#place');err.textContent='';
    if(SB&&!cust.name.trim()){err.textContent='Please add your name so we can call it out.';$('#cName').focus();return}
    const no='A-'+(1000+Math.floor(Math.random()*8999));
    if(SB){
      btn.disabled=true;btn.textContent='Sending…';
      try{await post('orders',{code:no,customer_name:cust.name.trim().slice(0,80),customer_phone:cust.phone.trim().slice(0,30),pickup_min:pickup,items:cart.map(l=>({name:l.name,qty:l.qty,price:l.price})),subtotal:+sub.toFixed(2),vat:+vat.toFixed(2),total:+(sub+vat).toFixed(2),currency:CUR})}
      catch(e){btn.disabled=false;btn.textContent='Place order';err.textContent='We could not send your order. Please try again'+(CFG.phone?' or call '+CFG.phone:'')+'.';return}
    }
    receipt={no,min:pickup,sent:!!SB,lines:cart.map(l=>`${l.qty} × ${escA(l.name)}`).join('<br>')};
    cart=[];save();renderCart();
  };
}
dBody.addEventListener('click',e=>{const b=e.target.closest('[data-q]');if(!b)return;const l=cart[+b.dataset.q];l.qty+=+b.dataset.d;if(l.qty<1)cart.splice(+b.dataset.q,1);save();renderCart()});
dFoot.addEventListener('input',e=>{if(e.target.id==='cName')cust.name=e.target.value;if(e.target.id==='cPhone')cust.phone=e.target.value});
dFoot.addEventListener('click',e=>{const b=e.target.closest('[data-pk]');if(!b)return;pickup=+b.dataset.pk;renderCart()});
const drawer=$('#drawer'),scrim=$('#scrim');let lastFocus=null;
function openCart(){lastFocus=document.activeElement;drawer.classList.add('open');scrim.classList.add('open');drawer.setAttribute('aria-hidden','false');setTimeout(()=>$('#closeCart').focus(),50)}
function closeCart(){drawer.classList.remove('open');scrim.classList.remove('open');drawer.setAttribute('aria-hidden','true');if(receipt){receipt=null;renderCart()}lastFocus&&lastFocus.focus&&lastFocus.focus()}
$('#openCart').onclick=openCart;$('#closeCart').onclick=closeCart;scrim.onclick=closeCart;
addEventListener('keydown',e=>{if(e.key==='Escape'){closeCart();closeSheet()}});
renderCart();


/* ================= PHONES ================= */
(()=>{
  const main=$('#phMain'),L=$('#phL'),R=$('#phR'),scr=$$('#phMain .scr'),pT=$('#pT'),pF=$('#pF');
  const fmt=s=>`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,'0')}`;
  S.phones=p=>{
    const k=ease(seg(p,0,.3));
    main.style.transform=`translate(-50%,${lerp(3,0,k).toFixed(2)}em) scale(${lerp(.92,1,k).toFixed(3)})`;
    const x=lerp(8,17,k),a=lerp(1,8,k),y=lerp(5,3,k);
    L.style.transform=`translate(calc(-50% - ${x.toFixed(2)}em),${y.toFixed(2)}em) rotate(${(-a).toFixed(2)}deg)`;
    R.style.transform=`translate(calc(-50% + ${x.toFixed(2)}em),${y.toFixed(2)}em) rotate(${a.toFixed(2)}deg)`;
    const f=seg(p,.18,.95)*3;
    scr.forEach((s,i)=>{const d=f-(i+.5);s.style.opacity=clamp((.75-Math.abs(d))*4,0,1).toFixed(3);s.style.transform=`translateY(${(-d*2.4).toFixed(2)}em)`});
    const t=seg(p,0,.4);
    pT.textContent=fmt(t*180);pF.style.width=(t*100).toFixed(1)+'%';
  };
})();

/* ================= SETTINGS FROM config.js ================= */
(()=>{
  const phone=CFG.phone||'',wa=(CFG.whatsapp||'').replace(/\D/g,''),mail=CFG.email||'';
  $$('[data-cfg="phone"]').forEach(e=>e.textContent=phone);
  $$('[data-cfg-href="wa"]').forEach(e=>{if(wa)e.href='https://wa.me/'+wa;else e.hidden=true});
  $$('[data-cfg="email"]').forEach(e=>{e.textContent=mail;e.href='mailto:'+mail});
  const safe=u=>/^https?:\/\//i.test(u||'')?u:'';
  [['fb',safe(CFG.facebook)],['ig',safe(CFG.instagram)]].forEach(([k,u])=>$$('[data-cfg-href="'+k+'"]').forEach(e=>{if(u){e.href=u;e.hidden=false;const b=$('#socialBox');if(b)b.hidden=false}}));
  $$('.cur').forEach(e=>e.textContent=CUR);
  if(CFG.address)$('#cAddr').innerHTML=CFG.address.map(l=>l.replace(/[<>&]/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;'}[c]))).join('<br>');
  if(CFG.hours)$('#cHours').innerHTML=CFG.hours.map(h=>`<dt>${h[0]}</dt><dd>${h[1]}</dd>`).join('');
  $$('[data-cfg="year"]').forEach(e=>e.textContent=new Date().getFullYear());
  const g=CFG.gallery||[];
  $('#gallery').hidden=false;
  if(g.length){
    $('#galGrid').innerHTML=g.map((src,i)=>`<figure class="gfig"><img src="${src}" alt="Ambré photo ${i+1}" loading="lazy" data-lb="${i}"></figure>`).join('');
    const lb=document.createElement('div');lb.className='lb';lb.hidden=true;lb.innerHTML='<button type="button" aria-label="Close">×</button><img alt="">';document.body.appendChild(lb);
    const open=i=>{lb.querySelector('img').src=g[i];lb.hidden=false};
    $('#galGrid').addEventListener('click',e=>{const im=e.target.closest('img[data-lb]');if(im)open(+im.dataset.lb)});
    lb.addEventListener('click',()=>{lb.hidden=true});
    document.addEventListener('keydown',e=>{if(e.key==='Escape')lb.hidden=true});
  }else{
    $('#galGrid').innerHTML=Array.from({length:6},()=>'<figure class="gfig soon"><span>Photos coming soon</span></figure>').join('');
  }
})();

/* ================= NAV, SCROLL ENGINE ================= */
const sheet=$('#sheet');
function closeSheet(){sheet.classList.remove('open')}
$('#openSheet').onclick=()=>sheet.classList.add('open');$('#closeSheet').onclick=closeSheet;
function go(id){
  const el=document.getElementById(id);if(!el)return;
  let y=el.getBoundingClientRect().top+scrollY;
  if(el.classList.contains('scene')&&id!=='top'){y+=Math.min(innerHeight*.06,60)}
  scrollTo({top:id==='top'?0:y,behavior:RM?'auto':'smooth'});
}
document.addEventListener('click',e=>{const a=e.target.closest('[data-go]');if(!a)return;e.preventDefault();closeSheet();go(a.dataset.go)});

const scenes=$$('.scene[data-live]').map(el=>({el,cur:-1,tgt:0,fn:S[el.id]||S[{drip:'drip'}[el.id]]}));
const hdr=$('#hdr'),secs=$$('main>section'),links=$$('[data-s]');
let raf=0,activeId='';
function spy(){
  const vh=innerHeight;let cur=secs[0];
  for(const s of secs){if(s.getBoundingClientRect().top<=vh*.45)cur=s}
  const id=cur.id==='film'?'latte':cur.id;
  if(id!==activeId){activeId=id;links.forEach(a=>a.classList.toggle('on',a.dataset.s===id&&a.closest('.nav,.rail')))}
  const dark=cur.dataset.tone==='dark';
  hdr.style.setProperty('--hfg',dark?'#f6ecda':'#241811');
  hdr.style.setProperty('--hbg',scrollY<24?'rgba(0,0,0,0)':dark?'rgba(14,37,32,.72)':'rgba(246,236,218,.78)');
  hdr.classList.toggle('solid',scrollY>=24);
  $('#rail').style.color=dark?'#f6ecda':'#241811';
  $$('.rail a').forEach(a=>a.style.setProperty('color',dark?'#f6ecda':'#241811'));
}
function frame(){
  raf=0;let busy=false;const vh=innerHeight;
  for(const s of scenes){
    const r=s.el.getBoundingClientRect();
    if(!(r.bottom>-vh*.3&&r.top<vh*1.3))continue;
    s.tgt=clamp(-r.top/Math.max(1,r.height-vh));
    const d=s.tgt-s.cur;
    if(s.cur<0||RM||Math.abs(d)<.0005){s.cur=s.tgt}else{s.cur+=d*.16;busy=true}
    s.fn&&s.fn(s.cur);
  }
  spy();
  if(busy)raf=requestAnimationFrame(frame);
}
const kick=()=>{if(!raf)raf=requestAnimationFrame(frame)};
addEventListener('scroll',kick,{passive:true});addEventListener('resize',()=>{scenes.forEach(s=>s.cur=-1);kick()});
scenes.forEach(s=>{if(s.fn)s.fn(0)});
frame();
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{scenes.forEach(s=>s.cur=-1);kick()});

/* ================= RESERVATION ================= */
$('#resForm').addEventListener('submit',async e=>{
  e.preventDefault();
  const n=$('#rName').value.trim(),note=$('#resNote'),btn=$('#resBtn');
  if(!n){note.textContent='Add a name so we know who to look for.';$('#rName').focus();return}
  if(SB){
    btn.disabled=true;
    try{await post('reservations',{name:n.slice(0,80),guests:+$('#rGuests').value,time:$('#rTime').value});note.textContent=`Thank you, ${n}. A table for ${$('#rGuests').value} at ${$('#rTime').value} is noted. We will see you then.`}
    catch(err){note.textContent='We could not save your booking. Please try again'+(CFG.phone?' or call '+CFG.phone:'')+'.'}
    btn.disabled=false;
  }else note.textContent=`Thank you, ${n}. A table for ${$('#rGuests').value} at ${$('#rTime').value} is noted. This is a preview, so nothing was actually booked.`;
});

/* ================= AMBIENT DUST ================= */
if(!RM){
  const c=document.createElement('canvas');c.setAttribute('aria-hidden','true');
  c.style.cssText='position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:45;opacity:.55';
  document.body.appendChild(c);const x=c.getContext('2d');let W,H,P=[];
  const size=()=>{W=c.width=innerWidth;H=c.height=innerHeight;P=Array.from({length:Math.round(W*H/26000)},()=>({x:Math.random()*W,y:Math.random()*H,r:.6+Math.random()*1.8,vx:(Math.random()-.5)*.12,vy:-.05-Math.random()*.18,a:.15+Math.random()*.35}))};
  size();addEventListener('resize',size);
  const loop=()=>{x.clearRect(0,0,W,H);for(const p of P){p.x+=p.vx;p.y+=p.vy;if(p.y<-4){p.y=H+4;p.x=Math.random()*W}if(p.x<-4)p.x=W+4;if(p.x>W+4)p.x=-4;x.fillStyle=`rgba(90,55,25,${p.a})`;x.beginPath();x.arc(p.x,p.y,p.r,0,6.283);x.fill()}requestAnimationFrame(loop)};
  loop();
}
};

/* ================= LIVE DATA FROM SUPABASE (falls back to js/config.js) ================= */
async function __preload(){
  const C=window.AMBRE||{},sb=C.supabase;
  if(!sb||!sb.url)return;
  const H={apikey:sb.key};if(/^eyJ/.test(sb.key))H.Authorization='Bearer '+sb.key;
  const ctl=new AbortController(),to=setTimeout(()=>ctl.abort(),4500);
  const get=p=>fetch(sb.url+'/rest/v1/'+p,{headers:H,signal:ctl.signal}).then(r=>{if(!r.ok)throw new Error(r.status);return r.json()});
  try{
    const [m,s,g]=await Promise.all([
      get('menu_items?select=*&available=eq.true&order=sort.asc,created_at.asc'),
      get('site_settings?select=data&id=eq.1'),
      get('gallery?select=url&order=sort.asc,id.asc')]);
    C.menu=m.map(x=>({id:x.id,name:x.name,cat:x.cat,price:+x.price,ico:x.ico,img:x.img||'',desc:x.description||''}));
    if(s[0]&&s[0].data)Object.assign(C,s[0].data);
    C.gallery=g.map(x=>x.url);
  }catch(e){/* keep the values from config.js */}
  finally{clearTimeout(to)}
}
__preload().then(()=>__boot()).catch(e=>console.error('Ambre boot failed:',e));
