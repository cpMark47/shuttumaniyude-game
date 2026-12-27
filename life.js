// ---------- Small life: talk, walks, animals at play, birds, rabbits, children and boats ----------
// Nothing in here earns money or moves goods. Everyone keeps doing their own job; this is what they do in between.
const SMALL_TALK=[
 ['Nice day today.','It is. The sea is so calm.','Perfect for a break.'],
 ['Did you sleep well?','Like a stone. And you?','The owl kept me company.'],
 ['What is for lunch?','Rice and vegetables.','Save me a place!'],
 ['Have you seen the new buildings?','I walk past just to look.','Me too.'],
 ['My feet are tired.','Sit with me for a minute.','Good idea.'],
 ['I had a dream about a giant pumpkin.','How big?','It had a door.'],
 ['Do you hear the birds?','They sing better every year.'],
 ['My sister is coming to visit.','Bring her to the café!','I will.'],
 ['Who left the hat on the fence?','I think it was the goat.','The goat has good taste.'],
 ['This land was all trees once.','I remember. One axe, one tent.','And look at it now.'],
 ['Want some tea?','Always.','Careful, it is hot.'],
 ['You work fast!','I had a good teacher.','Me?','You.'],
 ['Did you read the paper?','We are on the front page again.','My mother keeps them all.'],
 ['I am learning to whistle.','I heard. We all heard.','Sorry!'],
 ['The boss walked past today.','Did you wave?','Of course I did.'],
 ['What will you do on your day off?','Nothing at all.','That sounds wonderful.'],
 ['I found a smooth stone.','Keep it. It brings luck.'],
 ['Listen, no noise at all.','Just the wind.','I like it here.'],
 ['One of the hens followed me home.','What did you do?','I made her a bed.'],
 ['Is that a new shirt?','Yes! You noticed.','It suits you.'],
 ['I want to paint the shop yellow.','Yellow is a happy colour.'],
 ['Shall we fish on Sunday?','If you bring the bread.','Deal.']
];
const TALK_RAIN=[['Rain again.','The fields are happy.','Then I am happy too.'],['I forgot my umbrella.','Stand here, it is dry.','Thank you!'],['Smell that? Wet earth.','The best smell there is.']];
const TALK_NIGHT=[['Look, so many stars.','That one is moving.','Make a wish.'],['Still awake?','I like the quiet.','Me too.'],['The lamps are pretty tonight.','Like little moons.']];
const HELLO={day:['Hello!','Good to see you!','Hi, boss!','All going well here!','Nice to see you!'],morning:['Good morning!','Good morning, boss!'],night:['Good evening!','What a calm night.']};
// Letters for sleepers, umbrellas for the rain.
const LIFE_ART={zz:[['b',0xffffff,.34,.07,.05,0,.17,0],['b',0xffffff,.4,.07,.05,0,0,0,0,0,.78],['b',0xffffff,.34,.07,.05,0,-.17,0]]};
[[0xe0483c,0xfff4dc],[0x3f8fd0,0xffffff],[0xffc928,0xffffff]].forEach(([a,b],i)=>LIFE_ART['umbrella'+i]=[['c',0x8a5530,.05,1.5,.05,0,.75,0],['k',a,1.7,.5,1.7,0,1.6,0],['c',b,1.72,.05,1.72,0,1.36,0],['s',b,.12,.14,.12,0,1.88,0]]);
// A small sailing boat with someone at the rudder.
const SAILBOAT=(c,s)=>[...HULL(c,0xffffff,1.3,3),['c',0x8a5530,.1,3.6,.1,0,1.9,.3],['b',s,.06,2.3,.35,0,1.9,.02],['b',s,.06,1.9,.4,0,1.7,-.34],['b',s,.06,1.35,.4,0,1.42,-.73],['b',s,.06,.7,.36,0,1.1,-1.1],['b',0xffffff,.06,1.5,.4,0,1.5,.66],['b',0xffffff,.06,.8,.36,0,1.15,1.02],['b',0x8a5530,.08,.08,1.7,0,.72,-.5],...SITTER(.25,.3,-1.3,0xf28a3c,0xc98a5e,0x231612)];

function farmLife(G){
 const {put,pc,plotAt,look,P,walk,turn,push,hyp,rnd,pose,mesh,scene}=G,H=Math.PI/2,sin=Math.sin,cos=Math.cos,pick=a=>a[Math.random()*a.length|0];
 let time=0,day=1,rain=0;
 const seen=(x,z,a=18,b=20)=>Math.abs(x-look.x)<a&&Math.abs(z-look.z)<b;

 // ----- Speech bubbles -----
 const bubbles=[],pool=[];
 function say(e,text,t=2.5){
  const old=bubbles.find(b=>b.e===e);if(!old&&bubbles.length>2)return false;
  const b=old||{e};b.text=text;b.t=t;b.at=time;if(!old)bubbles.push(b);return true}
 function paint(s,text){
  if(s.text===text)return;s.text=text;const c=s.c.getContext('2d'),w=s.c.width;c.clearRect(0,0,w,128);c.font='700 30px Baloo';
  let L=[text];if(c.measureText(text).width>w-70){const words=text.split(' ');let k=1;for(let i=1;i<words.length;i++)if(Math.abs(words.slice(0,i).join(' ').length-text.length/2)<Math.abs(words.slice(0,k).join(' ').length-text.length/2))k=i;L=[words.slice(0,k).join(' '),words.slice(k).join(' ')]}
  let f=30;while(Math.max(...L.map(l=>c.measureText(l).width))>w-52&&f>16)c.font='700 '+--f+'px Baloo';
  const W=Math.max(...L.map(l=>c.measureText(l).width))+40,h=L.length>1?86:52,y=106-h;
  c.beginPath();c.moveTo(w/2-11,104);c.lineTo(w/2,124);c.lineTo(w/2+11,104);c.closePath();c.fillStyle='#fff';c.fill();roundRect(c,w/2-W/2,y,W,h,22);c.fillStyle='#4a2c17';c.textAlign='center';c.textBaseline='middle';L.forEach((l,i)=>c.fillText(l,w/2,y+h/2+2+(i-(L.length-1)/2)*34));
  s.labelWidth=W*4.3/384;s.labelHeight=h*1.43/128;s.material.map.needsUpdate=true}
 function drawBubbles(show){
  for(let i=0;i<3;i++){const b=show?bubbles[i]:null;let s=pool[i];if(!b){if(s)s.visible=false;continue}
   if(!s){const c=document.createElement('canvas');c.width=384;c.height=128;const x=new THREE.CanvasTexture(c);x.colorSpace=THREE.SRGBColorSpace;s=pool[i]=new THREE.Sprite(new THREE.SpriteMaterial({map:x,transparent:true,depthTest:false}));s.renderOrder=10;s.c=c;scene.add(s)}
   paint(s,b.text);const k=Math.min(1,(time-b.at)*7+.2,b.t*6+.01);s.visible=true;s.scale.set(4.3*k,1.43*k,1);s.position.set(b.e.x,(b.e.y||3.3)+.12*k,b.e.z);s.visible=G.placeLabel(s,true)}}

 // ----- Workers in their free time -----
 const chats=[],BUSY=['*van','*boat','*ship','*train','*tour','*bike'];let chatT=1,helloT=4,orderT=2;
 const talker=w=>!w.chat&&!w.car&&!w.in&&!w.away&&!BUSY.includes(w.src)&&(w.quiet||0)<time,free=w=>w.idle>1.6&&talker(w),mobile=w=>!!w.f||w.src==='*haul';
 function endChat(c){for(const w of[c.a,c.b]){w.chat=null;w.quiet=time+rnd(10,24)}chats.splice(chats.indexOf(c),1)}
 function findChat(){
  const L=G.crew().filter(w=>free(w)&&seen(w.x,w.z,14,15));let b=null,bd=16;
  for(const a of L)for(const q of L)if(a!==q){const d=hyp(a.x-q.x,a.z-q.z);if(d<bd&&!G.shopOf(a)&&(d<3.2||(mobile(a)||d<14)&&plotAt(a.x,a.z)===plotAt(q.x,q.z))){bd=d;b=[a,q]}}
  if(!b)return;// A shopkeeper stays behind the counter, so the other one comes to the side of the shop.
  const m=G.shopOf(b[1]),c={a:b[0],b:b[1],m,far:mobile(b[0]),t:0,n:0,wait:0,lines:pick(rain>.3?TALK_RAIN:day?SMALL_TALK:TALK_NIGHT),s:b[0].x<b[1].x?-1:1};b[0].chat=b[1].chat=c;chats.push(c)}
 // Whoever runs a machine or a shop stays there and talks from their place. A carrier or a cutter with nothing to do goes over to the other. As soon as there is work again, they go back to it.
 function goOver(w,dt){
  const c=w.chat;if(c.a!==w||!c.far)return false;
  if(G.hasWork(w,dt)){endChat(c);return false}
  w.sp=0;w.sw=0;if(!c.near){const to=c.m?[c.m.x+(c.m.d.at[0]>0?-2.2:2.2),c.m.z-.4]:[c.b.x+c.s*1.35,c.b.z+.35];if(walk(w,...to,2.7,dt)<.45||!c.m&&hyp(w.x-c.b.x,w.z-c.b.z)<1.5){c.near=1;w.sp=0}else if((c.wait+=dt)>10)endChat(c)}
  return true}
 function rest(w,ry,dt){
  const c=w.chat;
  if(c){const o=c.a===w?c.b:c.a;if(!(c.a===w&&c.far)&&(w.sp||!w.idle)){endChat(c);return}
   if(c.near){w.ry=ry;turn(w,Math.atan2(o.x-w.x,o.z-w.z),dt,7);if(c.who===w)w.arm=[-.75+.4*sin(time*6),-.45+.3*sin(time*4.4+1)]}return}
  if(w.hi>0){w.hi-=dt;w.arm=[null,-2.75+.35*sin(time*13)];if(!w.sp){w.ry=ry;turn(w,Math.atan2(P.x-w.x,P.z-w.z),dt,7)}return}
  if(!(w.idle>2.5)||BUSY.includes(w.src))return;
  // A stretch, a look around, a cup of tea. Everyone has their own rhythm.
  const k=(time+w.no*5+w.who.n*2.7+w.who.f)%17;
  if(k<2)w.arm=[-2.9*sin(k/2*Math.PI),-2.9*sin(k/2*Math.PI)];
  else if(k>5&&k<8.5&&!G.shopOf(w)){w.ry=ry;turn(w,.3+sin((k-5)*1.8)*1,dt,4)}
  else if(k>11&&k<15){w.tea=1;w.arm=[-1.35-.5*Math.max(0,sin((k-11)*3)),null]}
 }
 function talkStep(dt){
  for(const c of[...chats]){
   if(!G.crew().includes(c.a)||!G.crew().includes(c.b)||!seen(c.a.x,c.a.z,24,26)){endChat(c);continue}
   if(!c.far)c.near=1;if(!c.near)continue;
   if((c.t-=dt)>0)continue;if(c.n>=c.lines.length){endChat(c);continue}
   const w=c.n%2?c.b:c.a;if(!say(w,c.lines[c.n]))continue;c.who=w;c.n++;c.t=2.7}
  if((chatT-=dt)<0){chatT=.8;if(chats.length<2)findChat()}
  // Whoever is close when you come by says hello.
  if((helloT-=dt)<0){helloT=.4;const w=G.crew().find(w=>w.o.visible&&talker(w)&&(w.greet||0)<time&&hyp(w.x-P.x,w.z-P.z)<3.4);
   if(w){const f=time%300/300;if(say(w,pick(day?f<.12?HELLO.morning:HELLO.day:HELLO.night),1.9)){w.hi=1.7;w.greet=time+70;helloT=9}}}
 }
 // Now and then you can hear what a customer asks for, or how they say thank you.
 function order(m,it,n){if(time<orderT||bubbles.length>1||hyp(m.x-P.x,m.z-P.z)>11)return;orderT=time+7;const b=m.customers.line[0],p=b.model.position;say({x:m.cx+p.x,z:m.cz+p.z,y:2.6},pick([n+' '+G.many(it,n)+', please','I would like '+n+' '+G.many(it,n)]),1.9)}
 function thanks(m,b){if(time<orderT-3||bubbles.length>1||hyp(m.x-P.x,m.z-P.z)>11||Math.random()<.5)return;orderT=time+6;const p=b.model.position;say({get x(){return m.x+p.x},get z(){return m.cz+p.z},y:2.7},pick(['Thank you!','See you tomorrow!','That looks lovely.','Thanks, have a nice day!']),1.7)}

 const umbrella=(x,z,no,s=1)=>put('umbrella'+no%3,x,.95*s,z,no,s);

 // ----- Animals -----
 // What each kind likes to do besides walking about.
 const MOODS={hen:['peck','peck','hop','race'],duck:['peck','spin','nap'],cow:['graze','graze','nap'],pig:['roll','graze','nap','race'],sheep:['graze','hop','nap'],llama:['look','graze','hop'],horse:['race','graze','look'],goat:['hop','hop','graze','race'],penguin:['slide','hop','look'],fish:['leap'],bee:['race']};
 const LONG={peck:[2,4],hop:[1.5,2.6],race:[2.5,4],spin:[1.5,2.5],nap:[7,14],graze:[3,6],roll:[1.4,1.4],look:[2,3.5],slide:[1.6,2.4],leap:[1.1,1.1]};
 function newMood(o,a){
  const kind=o.d.pen,low=kind==='bee'?-1:-.8,close=hyp(P.x-o.cx,P.z-o.cz)<6;a.mood='walk';a.m.scale.y=1;a.spot=null;
  // Fresh feed calls everyone, and a visitor at the fence makes some of them curious.
  if(o.s.fd>0&&kind!=='fish'&&Math.random()<.3){a.mood='feed';a.w=rnd(3,5);a.tx=rnd(-3.4,-1.6);a.tz=rnd(1.6,2.6);return}
  if(close&&day&&kind!=='fish'&&kind!=='bee'&&Math.random()<.45){a.mood='visit';a.w=rnd(3,5);a.tx=Math.max(-3.8,Math.min(3.8,P.x-o.cx+rnd(-.9,.9)));a.tz=Math.max(low,Math.min(2.7,P.z-o.cz-1));return}
  if(!day&&kind!=='fish'&&kind!=='bee'&&Math.random()<.8)a.mood='nap';else if(Math.random()<.55)a.mood=pick(MOODS[kind]||['hop']);
  if(a.mood==='walk'||a.mood==='race'||a.mood==='slide'){a.tx=rnd(-4,4);a.tz=rnd(low,2.8)}
  const l=LONG[a.mood];a.w=l?rnd(...l):rnd(1.5,5);a.l=a.w}
 function animals(o,dt){
  const kind=o.d.pen,vis=seen(o.cx,o.cz,30,34);
  for(const a of o.an){a.w-=dt;if(a.w<0)newMood(o,a);const g=a.m,m=g.position,q=a.mood,run=q==='race'||q==='slide'?3.4:1.3;a.p+=dt*(q==='race'?15:9);
   let x=a.tx-m.x,z=a.tz-m.z,l=hyp(x,z),y=0,rx=0,rz=0;
   if(q==='race'&&l<.3){a.tx=rnd(-4,4);a.tz=rnd(kind==='bee'?-1:-.8,2.8)}
   if((q==='walk'||q==='race'||q==='visit'||q==='feed'||q==='slide')&&l>.1){const v=Math.min(l,run*dt);m.x+=x/l*v;m.z+=z/l*v;g.rotation.y=Math.atan2(x,z);y=q==='slide'?.12:Math.abs(sin(a.p))*.14;rx=q==='slide'?1.35:0}
   else if(vis)switch(q){
    case 'peck':case 'feed':rx=.35+.35*sin(a.p*.8);break;
    case 'graze':rx=.16+.08*sin(a.p*.5);break;
    case 'hop':y=Math.abs(sin(a.p*.55))*.55;break;
    case 'spin':g.rotation.y+=dt*4;break;
    case 'roll':rz=(1-a.w/a.l)*Math.PI*2;y=.1+Math.abs(sin(rz/2))*.75;break;
    case 'nap':y=-.12;rz=.05;break;
    case 'look':g.rotation.y+=dt*1.5*cos(a.p*.25);break;
    case 'visit':g.rotation.y=Math.atan2(P.x-o.cx-m.x,P.z-o.cz-m.z);y=Math.max(0,sin(a.p*.6))*.12;break;
    case 'leap':{const k=1-a.w/a.l;y=sin(k*Math.PI)*1.7;rx=-1+2*k;if(!a.wet){a.wet=1;if(seen(P.x,P.z,12,12)&&hyp(P.x-o.cx,P.z-o.cz)<10)G.sfx('splash')}break}}
   if(q!=='leap')a.wet=0;
   if(kind==='bee')y=sin(a.p*.6)*.25;
   m.y+=(y-m.y)*Math.min(1,dt*(q==='leap'||q==='roll'?40:14));g.rotation.x+=(rx-g.rotation.x)*Math.min(1,dt*12);g.rotation.z=q==='roll'?rz:g.rotation.z*(1-Math.min(1,dt*9))+rz*Math.min(1,dt*9);
   g.scale.y=q==='nap'?.86+.03*sin(time*1.6+a.tx):1}}
 function drawAnimals(){
  for(const o of Object.values(G.stations()))if(o.an.length&&seen(o.cx,o.cz,24,26))o.an.forEach((a,i)=>{const m=a.m.position;
   if(a.mood==='nap'&&a.w<a.l-.8){const k=(time*.45+i*.37)%1;put('zz',o.cx+m.x+.3+k*.35,1.25+k*1.1,o.cz+m.z,.22,.5+.6*sin(k*Math.PI),-.5)}
   else if(a.mood==='visit'&&a.w<1.4&&i%2===0)put('heart',o.cx+m.x,1.7+(1.4-a.w)*.5,o.cz+m.z,.22,.9*Math.min(1,a.w*3),-.65)})}

 // ----- Birds on the ground -----
 const COAST=['beach','harbor','villas','glassland','saltland','pearlbay','pierland','cargoland'];
 const flocks=[0,1].map(i=>({s:'off',t:1.5+i*4,x:0,z:0}));
 function birdStep(dt){
  for(const f of flocks){f.t-=dt;
   if(f.s==='off'){if(f.t>0||!day||rain>.4)continue;f.t=1;const x=look.x+rnd(-12,12),z=look.z+rnd(-12,7),id=plotAt(x,z);if(!id)continue;const[,cz]=pc(id);f.x=x;f.z=cz+rnd(-1.2,1.2);if(hyp(f.x-P.x,f.z-P.z)<5.5)continue;f.kind=COAST.includes(id)?'gull':'robin';f.a=rnd(0,6);f.s='down';f.t=1.7}
   else if(f.s==='down'){if(f.t<=0){f.s='ground';f.t=rnd(9,22)}}
   else if(f.s==='ground'){if(f.t<=0||!day||hyp(P.x-f.x,P.z-f.z)<3||G.crew().some(w=>w.sp&&Math.abs(w.x-f.x)<1.7&&Math.abs(w.z-f.z)<1.7)){f.s='up';f.t=2.2}}
   else if(f.t<=0){f.s='off';f.t=rnd(5,13)}}}
 function drawBirds(){
  for(const f of flocks){if(f.s==='off')continue;const up=f.s==='up'?1-f.t/2.2:f.s==='down'?f.t/1.7:0;
   for(let i=0;i<6;i++){const a=f.a+i*1.05,r=.5+(i*7%5)*.24,s=f.kind==='gull'?.55:.44,k=Math.max(0,up*1.15-i*.02),dir=f.a+(i-2.5)*.16;
    const x=f.x+cos(a)*r+sin(dir)*k*k*13,z=f.z+sin(a)*r+cos(dir)*k*k*13;
    if(k>0){const beat=.7*sin(time*24+i);put(f.kind,x,.2+k*7,z,dir+(f.s==='down'?Math.PI:0),s,-.2);for(const q of[-1,1])put(f.kind+q,x,.24+k*7,z,dir+(f.s==='down'?Math.PI:0),s,0,q*beat)}
    else{const h=(time*.9+i*.61)%2.4,j=Math.max(0,sin((time*.7+i*1.3)%6*3))*((time*.7+i*1.3)%6<1.05?.16:0);put(f.kind,x,.17+j,z,a+Math.floor(time*.3+i*.4)*1.9,s,h<1?.55*Math.abs(sin(h*9.4)):0);const ry=a+Math.floor(time*.3+i*.4)*1.9;for(const q of[-1,1])put(f.kind+q,x+cos(ry)*q*.07,.24+j,z-sin(ry)*q*.07,ry+q*1.25,s*.5,0,-q*.5)}}}}

 // ----- Rabbits in the woods, children in town -----
 const WOODS=['home','deep','oak','orchard','jungle','mapleland','birchland','citrus','cocoaland'];
 const rabbits=[0,1].map(i=>({x:0,z:0,ry:0,r:.3,sp:0,t:0,k:0,no:i})),kids=[0,1,2].map(i=>({x:0,z:0,ry:0,r:.25,sp:0,sw:0,w:i,t:0,k:0,no:i}));let wood=null,yard=null,it=0,itT=0;
 const inside=(e,id,a=10.5,b=8.5)=>{const[x,z]=pc(id);e.x=Math.max(x-a,Math.min(x+a,e.x));e.z=Math.max(z-b,Math.min(z+b,e.z))};
 function rabbitStep(dt){
  const id=plotAt(look.x,look.z),here=WOODS.includes(id)?id:null;
  for(const r of rabbits){
   if(here!==wood||!here){r.k=Math.max(0,r.k-dt*5);if(r.k>0||!here)continue}
   if(r.k===0){const[x,z]=pc(here);r.x=x+rnd(-10,10);r.z=z+rnd(-8,8);if(hyp(r.x-P.x,r.z-P.z)<6)continue;push(r)}
   r.k=Math.min(1,r.k+dt*3);const d=hyp(P.x-r.x,P.z-r.z);
   if(d<2.8&&!(r.run>0)){r.run=1.3;r.a=Math.atan2(r.x-P.x,r.z-P.z)+rnd(-.5,.5)}
   if(r.run>0){r.run-=dt;turn(r,r.a,dt,14);r.x+=sin(r.ry)*5.4*dt;r.z+=cos(r.ry)*5.4*dt;r.sp=5}
   else if((r.t-=dt)<0){r.go=!r.go;r.t=r.go?rnd(.7,1.8):rnd(1.5,4);r.a=rnd(-3,3)}
   else if(r.go){turn(r,r.a,dt,8);r.x+=sin(r.ry)*1.9*dt;r.z+=cos(r.ry)*1.9*dt;r.sp=2}else r.sp=0;
   // At a wall or at the water they turn to the side.
   const x=r.x,z=r.z;inside(r,here);push(r);if(r.sp&&hyp(r.x-x,r.z-z)>.02)r.a+=1.9*(r.no?1:-1)}
  if(rabbits.every(r=>r.k===0)||!wood)wood=here}
 function kidStep(dt){
  const near=['town','village'].find(id=>G.home(id)&&seen(...pc(id),22,20)),here=day&&rain<.3?near:null;
  if(here!==yard){for(const k of kids)k.k=Math.max(0,k.k-dt*3);if(kids.every(k=>k.k===0)){yard=here;if(here){const[x,z]=pc(here);for(const k of kids){k.x=x+rnd(-3,3);k.z=z+rnd(-1,1);push(k)}}}return}
  if(!here)return;itT-=dt;const c=kids[it];
  for(const k of kids){k.k=Math.min(1,k.k+dt*3);k.sp=0;let a;
   if(k===c){if(itT>0)continue;let b=null,bd=99;for(const q of kids)if(q!==k){const d=hyp(q.x-k.x,q.z-k.z);if(d<bd){bd=d;b=q}}
    if(bd<.75){it=b.no;itT=1.2;if(Math.random()<.5)say(k,pick(['Got you!','You are it!','Catch me!']),1.4);break}a=Math.atan2(b.x-k.x,b.z-k.z);k.sp=3.5}
   else{const d=hyp(c.x-k.x,c.z-k.z);if(d>6){turn(k,Math.atan2(c.x-k.x,c.z-k.z),dt,6);continue}
    // Run away, but curve back to the road before the edge of the land.
    const[x,z]=pc(here);let u=(k.x-c.x)/(d||1)+(x-k.x)*.11,v=(k.z-c.z)/(d||1)+(z-k.z)*.26;a=Math.atan2(u,v)+sin(time*1.3+k.no*2)*.6;k.sp=3.2}
   turn(k,a,dt,9);k.x+=sin(k.ry)*k.sp*dt;k.z+=cos(k.ry)*k.sp*dt;inside(k,here,9,4.5);push(k)}}

 // ----- Boats on the open sea -----
 // One tacks up and down in front of the first land, the others pass far out along the coast.
 const boats=[{c:0xe0483c,s:0xfff4dc,at:t=>{const a=t*.16;return[1+sin(a)*7.5,28-cos(a)*11,cos(a)*7.5,sin(a)*11]}},{c:0x3f8fd0,s:0xffd98a,at:t=>[(t*2.1)%330-105,-87+sin(t*.2)*1.5,1,0]},{c:0x3f9a48,s:0xffb9a8,at:t=>[215-(t*1.7+140)%330,-93+sin(t*.17)*1.5,-1,0]},{c:0xffc928,s:0xffffff,at:t=>[-99+sin(t*.2)*1.5,45-(t*1.6)%125,0,-1]}];
 function drawBoats(){
  for(const b of boats){const[x,z,u,v]=b.at(time),on=seen(x,z,40,44);if(b.m)b.m.visible=on;if(!on)continue;
   if(!b.m){b.m=mesh(SAILBOAT(b.c,b.s));b.m.rotation.order='YXZ';scene.add(b.m)}
   const yaw=Math.atan2(u,v),q=time*1.1+x*.05;b.m.position.set(x,-1.03+sin(q)*.06,z);b.m.rotation.set(sin(q*.8)*.03,yaw,.07+sin(q)*.05);
   for(let i=0;i<5;i++){const f=(time*.8+i/5)%1,e=i%2?1:-1,h=-1.5-f*2,a=e*(.4+f*.5);put('foam',x+sin(yaw)*h+cos(yaw)*a,-1.24,z+cos(yaw)*h-sin(yaw)*a,0,1.2*(1-f))}}}

 function step(dt){
  time=G.time();day=!G.isDark();rain=G.rain();
  for(let i=bubbles.length;i--;)if((bubbles[i].t-=dt)<=0)bubbles.splice(i,1);
  talkStep(dt);birdStep(dt);rabbitStep(dt);kidStep(dt)}
 function draw(dt,quiet){
  rabbits.forEach((r,i)=>{if(!r.m&&r.k>0){r.m=mesh(ANIMAL_ART.bunny);r.m.rotation.order='YXZ';scene.add(r.m)}if(!r.m)return;r.m.visible=r.k>0;const h=r.sp?Math.abs(sin(time*(r.sp>3?13:8)+i)):0;r.m.position.set(r.x,h*(r.sp>3?.42:.26),r.z);r.m.rotation.set(r.sp?-.25*cos(time*8+i):.12*Math.max(0,sin(time*5+i*2)),r.ry,0);r.m.scale.setScalar(Math.max(.01,r.k*(i?.72:.88)))});
  kids.forEach((k,i)=>{if(!k.o&&k.k>0){k.o=person([0xffb326,0x52a0ed,0xf57093][i],[0,'cap','straw'][i],[0xc37e55,0xf7b88a,0x8f5a3a][i],0x46505e,0,{c:[0x231612,0x74381f,0x1b1210][i],s:[3,0,1][i]});scene.add(k.o)}if(!k.o)return;k.o.visible=k.k>0;if(!k.o.visible)return;pose(k.o,k,dt,0);if(i===it&&k.sp){k.o.p.A.rotation.x=-1.4;k.o.p.B.rotation.x=-1.4}k.o.scale.setScalar(Math.max(.01,k.k*.66))});
  drawAnimals();drawBirds();drawBoats();drawBubbles(!quiet)}
 // A new or loaded valley starts fresh. The models stay in the scene and are used again.
 function reset(){bubbles.length=chats.length=0;wood=yard=null;for(const e of[...rabbits,...kids])e.k=0;for(const f of flocks){f.s='off';f.t=3}orderT=0}
 return {step,draw,reset,rest,goOver,animals,order,thanks,umbrella,say,chats,bubbles,flocks,rabbits,kids,boats,talking:w=>bubbles.some(b=>b.e===w)};
}
