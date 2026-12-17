{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
let cart=[];try{cart=JSON.parse(sessionStorage.getItem('gp-cart')||'[]')}catch(e){}
const save=()=>{try{sessionStorage.setItem('gp-cart',JSON.stringify(cart))}catch(e){}};
const money=n=>'$'+n.toLocaleString('en-NZ');
const d=document.createElement('aside');d.id='drawer';d.setAttribute('aria-label','Cart');
const sc=document.createElement('div');sc.id='scrim';document.body.append(sc,d);
function draw(){
  const c=$('#cartCount');if(c)c.textContent=cart.length;
  const sub=cart.reduce((a,b)=>a+(b.n||0),0);
  d.innerHTML='<div style="display:flex;justify-content:space-between;align-items:center"><h3>Your cart</h3><button id="x" style="background:none;border:0;font:12px IBM Plex Mono,monospace;letter-spacing:.14em">CLOSE ✕</button></div>'+
   '<div style="margin-top:16px;border-top:1px solid #D8D2C4">'+(cart.length?cart.map((it,i)=>'<div class="row"><i style="background-image:url('+it.img+')"></i><div style="flex:1"><div style="font:20px 'Tiro Devanagari Hindi',Georgia,serif">'+it.t.replace(/</g,'&lt;')+'</div><div style="font:11px IBM Plex Mono,monospace;letter-spacing:.12em;text-transform:uppercase;color:#6B6455;margin-top:6px">'+it.f+'</div><button data-i="'+i+'" class="rm" style="background:none;border:0;padding:0;margin-top:8px;font-size:13px;color:#6B6455;text-decoration:underline">Remove</button></div><div style="font:18px 'Tiro Devanagari Hindi',Georgia,serif">'+it.p+'</div></div>').join(''):'<p style="color:#6B6455;padding:24px 0">Nothing here yet.</p>')+'</div>'+
   '<div style="margin-top:auto"><div style="display:flex;justify-content:space-between;font-size:16px"><span>Subtotal</span><span>'+(sub?money(sub):'$0')+'</span></div><div style="margin-top:8px;font-size:13px;color:#6B6455">Shipping added at checkout. NZ only.</div>'+
   '<button class="go" id="checkout"'+(cart.length?'':' disabled style="opacity:.5"')+'>Checkout</button><div style="margin-top:12px;text-align:center;font-size:12px;color:#6B6455">Preview only. The live site hands off to Stripe here.</div></div>';
  $('#x').onclick=close;$$('.rm').forEach(b=>b.onclick=()=>{cart.splice(+b.dataset.i,1);save();draw()});
  const co=$('#checkout');if(co)co.onclick=()=>{cart=[];save();location.href='thanks.html'};
}
function open(){draw();d.classList.add('open');sc.classList.add('open')}
function close(){d.classList.remove('open');sc.classList.remove('open')}
sc.onclick=close;addEventListener('keydown',e=>{if(e.key==='Escape')close()});
const cb=$('#cartBtn');if(cb){cb.onclick=open;cb.onkeydown=e=>{if(e.key==='Enter')open()}}
// frame picker
const opts=$$('.opt');let pick=opts[0];
function sel(o){opts.forEach(x=>{x.classList.remove('on');x.style.background='';x.style.color='';x.style.border='1px solid #C0B9A8'});o.classList.add('on');pick=o;
  const [n,p]=[...o.querySelectorAll('span')].map(s=>s.textContent);const pl=$('#priceLine');
  if(pl)pl.innerHTML=p+' <span style="font-family:IBM Plex Mono,monospace;font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:#6B6455">'+n+'</span>'}
opts.forEach(o=>{o.onclick=()=>sel(o);o.onkeydown=e=>{if(e.key==='Enter')sel(o)}});if(opts[0])sel(opts[0]);
const add=$('#addCart');if(add){const go=()=>{const [f,p]=[...pick.querySelectorAll('span')].map(s=>s.textContent);
  cart.push({t:add.dataset.title,f,p,n:parseInt(p.replace(/[^0-9]/g,''))||0,img:add.dataset.img});save();open()};add.onclick=go;add.onkeydown=e=>{if(e.key==='Enter')go()}}
// filter chips (artwork, prints, journal)
const chipRow=$$('span').filter(s=>/height:38px/.test(s.getAttribute('style')||''));
chipRow.forEach(ch=>{ch.style.cursor='pointer';ch.onclick=()=>{
  chipRow.filter(c=>c.parentNode===ch.parentNode).forEach(c=>{c.style.background='none';c.style.color='#1F2A1C';c.style.border='1px solid #C9C2B1'});
  ch.style.background='#1F2A1C';ch.style.color='#F5F3EE';ch.style.border='0';
  const v=ch.textContent.trim();$$('a.card[data-cat]').forEach(a=>{a.style.display=(v==='All'||a.dataset.cat===v)?'block':'none'})}});
// sign-up and enquiry: no backend in the preview
function toast(t){const e=document.createElement('div');e.className='toast';e.textContent=t;document.body.append(e);setTimeout(()=>e.remove(),2600)}
$$('div').filter(x=>/^(Sign up|Send enquiry)$/.test(x.textContent.trim())&&!x.children.length).forEach(b=>{b.style.cursor='pointer';b.onclick=()=>toast(b.textContent.trim()==='Sign up'?"Thanks. You're on the list (preview, nothing was sent).":"Thanks. Enquiry received (preview, nothing was sent).")});
draw();
}