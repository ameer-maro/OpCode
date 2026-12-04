(()=>{
const motionOff=matchMedia('(prefers-reduced-motion: reduce)').matches||document.body.dataset.motion==='off';
const hero=document.querySelector('.hero h1');
const finalHeadline='Code the<br><em>impossible.</em><span class="period">_</span>';
if(!motionOff){
 const intro=document.createElement('div');intro.id='opcodeIntro';intro.setAttribute('role','presentation');intro.innerHTML='<div class="intro-grid"></div><div class="intro-chrome"><span>OPCODE / INIT_SEQUENCE</span><span id="introCounter">00%</span></div><div class="intro-stage"><div class="intro-code-mark">⌁ <span>OPCODE</span></div><div class="intro-command"><span class="intro-prompt">~/ideas $</span> <span id="introText"></span><span class="intro-cursor">▌</span></div><div class="intro-sub">A thought becomes a line. A line becomes a world.</div></div><div class="intro-progress"><i></i></div><button class="intro-skip" aria-label="Skip intro">SKIP INTRO ↗</button>';document.body.append(intro);
 const text=intro.querySelector('#introText'),counter=intro.querySelector('#introCounter');let timers=[],ended=false;
 function later(fn,ms){timers.push(setTimeout(fn,ms))}
 function finish(){if(ended)return;ended=true;timers.forEach(clearTimeout);hero.innerHTML=finalHeadline;intro.classList.add('intro-exit');later(()=>intro.remove(),750)}
 intro.querySelector('.intro-skip').onclick=finish;
 const sequence=[['',450],['O',700],['Op',900],['Ope',1100],['Open',1300],['Ope',2350],['Op',2550],['OpC',3200],['OpCo',3420],['OpCod',3640],['OpCode',3860]];
 sequence.forEach(([value,delay],index)=>later(()=>{text.textContent=value;counter.textContent=String(Math.round(index/(sequence.length-1)*100)).padStart(2,'0')+'%'},delay));
 later(()=>{text.innerHTML='<strong>Op<span class="intro-code-ending">Code</span></strong>';counter.textContent='100%';intro.classList.add('intro-impact');intro.querySelector('.intro-sub').textContent='A world of code. Ready to explore.'},4300);
 later(finish,5600);
}else hero.innerHTML=finalHeadline;
const card=document.querySelector('.readme-card');if(!card)return;
const guide=document.createElement('div');guide.className='readme-experience';guide.innerHTML='<div class="guide-head"><span class="guide-light"></span><span>OPCODE / README</span><span class="guide-version">v2.2</span></div><div class="guide-layout"><div class="guide-steps" role="tablist" aria-label="OpCode guide"><button role="tab" aria-selected="true" data-step="0"><span>01</span> Discover</button><button role="tab" aria-selected="false" data-step="1"><span>02</span> Build</button><button role="tab" aria-selected="false" data-step="2"><span>03</span> Understand</button><button role="tab" aria-selected="false" data-step="3"><span>04</span> Share</button></div><div class="guide-screen" role="tabpanel"><div class="guide-overline" id="guideOverline">EXPLORE / 01</div><div class="guide-glyph" id="guideGlyph">{ }</div><h3 id="guideTitle">Discover a language.</h3><p id="guideBody">Tap a language tile. See what it does, why people use it, and where to learn more.</p><div class="guide-visual" id="guideVisual"><i></i><i></i><i></i><i></i><i></i></div><a id="guideLink" href="#universe">Explore languages</a></div></div><div class="guide-footer"><span>BUILT BY AMEER THE PRINCE</span><span>SOURCE → MACHINE → POSSIBILITY</span></div>';
card.replaceWith(guide);
const steps=[
 ['EXPLORE / 01','{ }','Discover a language.','Tap a language tile. See what it does, why people use it, and where to learn more.','#universe','Explore languages'],
 ['CREATE / 02','</>','Make your first change.','Run JavaScript in an isolated worker or preview a live HTML page. Save your project in this browser.','#studio','Open the studio'],
 ['COMPILE / 03','⚙','Follow the transformation.','Step through source, tokens, syntax tree, types, optimization, and output.','#pipeline','See the compiler'],
 ['CONNECT / 04','✦','Share what you learned.','Research with Op, give feedback, and explore the project on GitHub.','#research','Ask Op']
];
let active=0;function render(i){active=i;const d=steps[i];guide.querySelectorAll('[role=tab]').forEach((b,j)=>{b.setAttribute('aria-selected',String(i===j));b.classList.toggle('selected',i===j)});const screen=guide.querySelector('.guide-screen');if(!motionOff)screen.animate([{opacity:.2,transform:'translateX(18px)'},{opacity:1,transform:'none'}],{duration:420,easing:'ease-out'});guide.querySelector('#guideOverline').textContent=d[0];guide.querySelector('#guideGlyph').textContent=d[1];guide.querySelector('#guideTitle').textContent=d[2];guide.querySelector('#guideBody').textContent=d[3];const link=guide.querySelector('#guideLink');link.href=d[4];link.textContent=d[5]}guide.querySelectorAll('[role=tab]').forEach((b,i)=>b.onclick=()=>render(i));guide.addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return;e.preventDefault();const next=(active+(['ArrowRight','ArrowDown'].includes(e.key)?1:3))%4;render(next);guide.querySelectorAll('[role=tab]')[next].focus()});
})();

