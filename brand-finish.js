(()=>{
const q=s=>document.querySelector(s),footer=q('.footer-row'),icon=q('.github-top svg').outerHTML;
const links=document.createElement('div');links.className='footer-socials';links.innerHTML='<a href="https://github.com/ameer-maro" target="_blank" rel="noopener">'+icon+'<span>GitHub profile<small>@ameer-maro</small></span></a><a href="https://github.com/ameer-maro/OpCode" target="_blank" rel="noopener">'+icon+'<span>OpCode source<small>Explore the repository</small></span></a><a href="https://github.com/ameer-maro/OpCode/issues/new" target="_blank" rel="noopener"><span class="footer-feedback-icon">◎</span><span>Feedback<small>Suggest an improvement</small></span></a>';footer.prepend(links);
const banners=[
 ['studio','BUILD SOMETHING REAL','One line can start a whole world.','Edit. Run. Preview. Export.','</>'],
 ['universe','CHOOSE YOUR LANGUAGE','Different syntax. Endless possibilities.','Tap a logo to explore its story.','{ }'],
 ['library','FIND YOUR NEXT TOOL','Small libraries. Bigger ideas.','Documentation and install commands, one tap away.','⌘'],
 ['pipeline','FOLLOW THE SIGNAL','From your idea to an instruction.','Explore the six stages of compilation.','01'],
 ['research','KEEP ASKING','Curiosity is a developer’s superpower.','Find programming discussions with Op.','✦'],
 ['community','BUILD THIS WITH ME','Your next idea could shape OpCode.','Explore the guide and share your feedback.','+']
];
banners.forEach(([id,label,title,description,glyph])=>{const view=document.getElementById(id);if(!view)return;const banner=document.createElement('aside');banner.className='section-banner';banner.innerHTML='<div><small>'+label+'</small><h3>'+title+'</h3><p>'+description+'</p></div><span class="banner-glyph" aria-hidden="true">'+glyph+'</span><i class="banner-signal" aria-hidden="true"></i>';const head=view.querySelector('.section-head');head?.after(banner)});
const intro=q('#opcodeIntro');if(intro){intro.querySelector('.intro-code-mark').innerHTML='<span class="intro-seed">⌁</span>';intro.querySelector('.intro-prompt').textContent='';intro.querySelector('.intro-sub').textContent='Watch the name come to life.';intro.querySelector('.intro-chrome span').textContent='WELCOME / NAME SEQUENCE'}
})();

