(function(){try{
if(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
if(!('IntersectionObserver' in window))return;
var els=Array.prototype.slice.call(document.querySelectorAll('.pf-sec, .pf-lead, .pf-work, .pf-card, .pf-video, .pf-meta, .pf-sum, .pf-about-t, .pf-about-s, .pf-me, .pf-contact'));
var ci=0;
els.forEach(function(el){el.classList.add('pf-rv');if(el.classList.contains('pf-sec')||el.classList.contains('pf-lead'))el.classList.add('pf-l');if(el.classList.contains('pf-card')){el.classList.add(ci%2===0?'pf-l':'pf-r');el.style.transitionDelay=((ci%2)*0.12)+'s';ci++;}});
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('pf-in');io.unobserve(e.target);}});},{threshold:0.1});
els.forEach(function(el){io.observe(el);});
var strip=document.querySelector('.pf-strip'),hero=document.querySelector('.pf-hero');
if(strip&&hero){var th=[];for(var i=0;i<=20;i++)th.push(i/20);
var io2=new IntersectionObserver(function(es){es.forEach(function(e){var r=e.intersectionRatio;strip.style.transform='translateY('+((1-r)*80).toFixed(1)+'px)';var t=hero.querySelector('.pf-hero-text');if(t){t.style.opacity=String(Math.min(1,0.25+r*1.2));t.style.transform='translateY('+((1-r)*-40).toFixed(1)+'px)';}});},{threshold:th});
io2.observe(hero);}
}catch(e){}})();