(()=>{
const $=s=>document.querySelector(s),story=$('#story'),stage=$('.stage'),hand=$('.hand'),title=$('.title'),process=$('.process'),reduce=matchMedia('(prefers-reduced-motion:reduce)');
const extra=[['Sales CRM','#project-1'],['AI Reporting','#project-2'],['Voice Receptionist','#project-3'],['Virtual Tour','#project-4'],['Automation','#project-5'],['The Handoff','.film']];
$('.film').id='film';
for(const [name,url] of extra){const a=document.createElement('a');a.href=url==='.film'?'#film':url;a.textContent=name;hand.append(a)}
const cards=[...hand.children];cards.forEach((a,i)=>{let s=document.createElement('strong');s.textContent=a.textContent;a.replaceChildren(s);a.style.setProperty('--art',((i%3)*50)+'% '+(Math.floor(i/3)%2*100)+'%');a.addEventListener('click',()=>{const target=document.querySelector(a.hash);if(target?.tagName==='DETAILS')target.open=true})});
const h=title.querySelector('h1');h.replaceChildren(...[...'Dennis Wang'].map((c,i)=>{const s=document.createElement('span');s.textContent=c===' '?'\u00a0':c;s.style.setProperty('--n',i);return s}));
const grids=['00000010/00001110/00111110/11111100/00111100/00101000/00001000','00011000/00111100/01011010/11111111/01111110/00111100','00010000/00111000/01111100/00010000/11111111/01111110','00011000/00111100/00011000/00011000/00111100/01111110','00111100/01111110/11011011/11111111/01111110/00111100'];
$('.intro-pixels').innerHTML=grids.map((g,i)=>'<svg style="--n:'+i+'" viewBox="0 0 8 8" fill="'+['#698fa6','#d5a189','#778e9d','#af9bbc','#dfb58b'][i]+'">'+g.split('/').map((r,y)=>[...r].map((b,x)=>b==='1'?'<rect x="'+x+'" y="'+y+'" width="1" height="1"/>':'').join('')).join('')+'</svg>').join('');
const clamp=x=>Math.max(0,Math.min(1,x)),seg=(p,a,b)=>clamp((p-a)/(b-a)),ease=t=>t*t*(3-2*t),mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
// Keep some velocity at each card transition, even for small scroll steps.
const motion=t=>.55*t+.45*ease(t);
let request=0,p=null,last=0;
function queue(){if(!request)request=requestAnimationFrame(draw)}
function draw(now){request=0;const simple=reduce.matches;document.body.classList.toggle('simple',simple);
if(simple){cards.forEach((a,i)=>{a.inert=i>=6;a.style.opacity='1'});title.removeAttribute('style');title.inert=false;p=null;return}
const w=stage.clientWidth,h=stage.clientHeight,m=w<820&&w<h*1.1,r=story.getBoundingClientRect(),target=clamp(-r.top/Math.max(1,story.offsetHeight-h)),dt=Math.min(65,now-last);last=now;
p=p===null?target:p+(target-p)*(1-Math.exp(-dt/88));if(Math.abs(target-p)<.0002)p=target;else queue();
const cw=m?Math.min(w*.31,h*.21):Math.min(w*.151,h*.265),ch=cw*1.32;
stage.style.setProperty('--cw',cw+'px');
function arc(slot,radius,cy){const a=slot*2*Math.asin(Math.min(.95,1.05*cw/(2*radius)));return [w/2+radius*Math.sin(a),cy+radius*(1-Math.cos(a)),a*180/Math.PI,1,1]}
const scattered=m?[[.06,.59,-20],[.44,.74,12],[.94,.59,16],[.17,.96,-14],[.79,.96,9],[.5,1.2,0]]:[[.09,.46,-20],[.21,.83,-12],[.79,.81,14],[.39,1.03,-8],[.91,.42,16],[.61,1.04,9]];
cards.forEach((a,i)=>{const init=arc(i-2.5,m?w*1.32:w*.86,h*.83),s=scattered[i%6],sc=[w*s[0],h*s[1],s[2],1,i<6?1:0],pile=[w*.5+(i%3-1)*3,h*.75,(i%4-1.5)*3,.95,1],wheel=arc(i-2.5-4*motion(seg(p,.66,1)),m?w*1.20:w*.61,h*(m?.76:.81));if(i>=6)init[4]=0;
let pose=mix(init,sc,motion(seg(p,0,.22)));pose=mix(pose,pile,motion(seg(p,.22,.44)));pose=mix(pose,wheel,motion(seg(p,.44,.66)));
const [x,y,angle,scale,alpha]=pose;a.style.transform='translate3d('+(x-cw/2)+'px,'+(y-ch/2)+'px,0) rotate('+angle+'deg) scale('+scale+')';a.style.opacity=alpha;a.inert=alpha<.5||x+cw/2<0||x-cw/2>w;});
const fade=seg(p,0,.14);title.style.transform='translateY('+(-fade*h*.55)+'px)';title.style.opacity=1-fade;title.inert=fade>.9;
const po=ease(seg(p,.09,.20));process.style.opacity=po;process.style.transform='translateY('+((1-po)*18)+'px)';process.inert=po<.3;
}
addEventListener('scroll',queue,{passive:true});addEventListener('resize',queue);reduce.addEventListener('change',queue);queue();
})();
