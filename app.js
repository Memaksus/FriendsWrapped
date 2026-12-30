const deck=document.getElementById('deck');
const el=(tag,cls,text,parent)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;parent&&parent.append(e);return e};
const fmt=n=>n.toLocaleString('uk-UA',{maximumFractionDigits:1});
const num=(cls,n,p)=>{const e=el('span',cls,fmt(n),p);e.dataset.n=n;return e};
SLIDES.forEach(s=>{
  const x=el('section',s.bg+' '+(s.k||''),null,deck);
  if(s.name)el('div','name',s.name,x);
  if(s.big)num('big',s.big,x);
  if(s.k==='cover'||s.k==='end')s.title.forEach(t=>el('h1','',t,x));
  else{const h=el('h2','',s.title.join('\n'),x);h.style.whiteSpace='pre-line';
    if(s.secret){h.textContent=s.title[0];el('span','secret',s.secret,h);h.append('\n'+s.title.slice(1).join('\n'))}}
  if(s.stats){const g=el('div','stats',null,x);s.stats.forEach(([n,t])=>{const d=el('div','',null,g);num('num',n,d);el('span','',t,d)})}
  if(s.bars){const g=el('div','',null,x),max=Math.max(...s.bars.map(b=>b[1]));s.bars.forEach(([t,n])=>{const d=el('div','bar',null,g);el('span','',t,d);const c=el('span','',null,d);el('i','',null,c).style.setProperty('--w',n/max*100+'%');el('b','',fmt(n),c)})}
  if(s.list){const o=el('ol','',null,x);s.list.forEach(([a,b])=>{const l=el('li','',null,o);el('b','',a,l);el('span','',b,l)})}
  if(s.hint){const h=x.querySelector('h2'),b=el('button','reveal'),n=el('p','hint',s.hint);h.before(b);b.append(h);b.after(n);b.onclick=()=>n.classList.add('show')}
  if(s.k==='end'){const deco=el('div','deco',null,x);deco.setAttribute('aria-hidden','true');
    for(let i=0;i<36;i++){const f=el('b','',null,deco),r=Math.random;f.style.cssText=`left:${r()*100}%;width:${4+r()*7}px;animation-duration:${6+r()*8}s;animation-delay:-${r()*14}s`}
    }
  if(s.text)el('p','',s.text,x);
  if(s.quotes){const g=el('div','quotes',null,x);s.quotes.forEach(([n,t])=>{const q=el('blockquote','',t,g);el('small','',n,q)})}
  if(s.k==='arrow'){const b=el('button','swipe','↓',x);b.setAttribute('aria-label','Далі');b.onclick=()=>go(cur+1)}
  if(s.tap){const b=el('button','corner tap',s.tap[0],x);b.onclick=()=>{b.onclick=null;const big=x.querySelector('.big'),from=+big.dataset.n;delete big.dataset.n;const t0=performance.now();
    const step=t=>{const k=Math.max(0,(t-t0)/2500);if(k<1){big.textContent=fmt(Math.floor(from+93*k*k));fit();requestAnimationFrame(step)}else{big.textContent=s.tap[1];big.classList.add('done');fit()}};requestAnimationFrame(step)}}
  if(s.count){const c=el('div','big counter','0',x);c.dataset.to=s.count.to;c.dataset.word=s.count.word}
  if(s.films){const b=el('button','films',null,x);s.films.forEach(([n,t])=>{const d=el('span','',null,b);num('num',n,d);el('span','',t,d)});const n=el('div','corner left',s.note,x);b.onclick=()=>n.classList.add('show');el('div','corner',s.corner,x)}
  if(s.quote){const q=el('blockquote','',s.quote,x);if(s.by)el('small','',s.by,q)}
  if(s.reply)el('p','',s.reply,x);
  if(s.k==='quiz'){let i=0,score=0;const q=el('blockquote','',null,x),o=el('div','opts',null,x),r=el('p','',null,x);r.setAttribute('aria-live','polite');
    const ask=()=>{if(i===s.q.length){q.textContent=`${score} з ${i}`;o.textContent='';r.textContent=score===i?'Ти реально читаєш чат.':'Перечитай чат, бєдолага.';return}
      q.textContent=s.q[i][0];o.textContent='';q.classList.remove('in');void q.offsetWidth;q.classList.add('in');s.names.forEach((n,j)=>{const b=el('button','',n,o);b.style.setProperty('--d',j*80+'ms');b.onclick=()=>{const a=s.q[i][1],ok=a===j;score+=ok;b.className=ok?'ok':'bad';o.children[a].className='ok';[...o.children].forEach(c=>c.disabled=true);r.textContent=ok?'Так!':'Ні, це '+s.names[a]+'.';setTimeout(()=>{i++;r.textContent='';ask()},1300)}})};ask()}
});
const pages=[...deck.children];let cur=0;
const go=i=>pages[Math.max(0,Math.min(pages.length-1,i))].scrollIntoView({behavior:'smooth'});
const show=e=>{cur=pages.indexOf(e);
  if(e.classList.contains('on'))return;e.classList.add('on');
  e.querySelectorAll('.counter').forEach(c=>{const t0=performance.now();const step=t=>{const k=Math.max(0,(t-t0)/4000);if(k<1){c.textContent=fmt(Math.floor(c.dataset.to*k**3));requestAnimationFrame(step)}else{c.textContent=c.dataset.word;c.classList.add('done')}};requestAnimationFrame(step)});
  e.querySelectorAll('[data-n]').forEach(n=>{const to=+n.dataset.n,t0=performance.now();const step=t=>{if(!n.dataset.n)return;const k=Math.max(0,Math.min(1,(t-t0)/700));n.textContent=fmt(k<1?Math.round(to*k):to);k<1&&requestAnimationFrame(step)};requestAnimationFrame(step)})};
const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&show(e.target)),{root:deck,threshold:.5});
pages.forEach(p=>io.observe(p));
addEventListener('keydown',e=>{const d={ArrowDown:1,ArrowRight:1,PageDown:1,ArrowUp:-1,ArrowLeft:-1,PageUp:-1}[e.key]||(e.key===' '&&e.target.tagName!=='BUTTON'?1:0);if(d){e.preventDefault();go(cur+d)}});

// Підганяє великі написи під ширину екрана, навіть якщо веб-шрифт не завантажився
function fit(){deck.querySelectorAll('h1,h2,.big,.num').forEach(e=>{e.style.fontSize='';const w=e.clientWidth,need=e.scrollWidth;if(w&&need>w+1)e.style.fontSize=parseFloat(getComputedStyle(e).fontSize)*w/need*.97+'px'})}
fit();document.fonts.ready.then(fit);addEventListener('resize',fit);
