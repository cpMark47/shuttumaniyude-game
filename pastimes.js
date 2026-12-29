// Touch activities share one high-DPI canvas and a small particle budget.
// Coordinates are CSS pixels. Progress is normalized across rotation.
function createPastime(type,S,audio,pulse,save,notice,still){
 const $=id=>document.getElementById(id),c=$('studio'),g=c.getContext('2d'),nav=$('studioTools'),h=S.haven;
 const [title,,instructions]=Haven.tasks[type],sfx=audio.sfx;
 const {sin,cos,PI,hypot,abs}=Math,T=PI*2;
 $('pastime').hidden=false;nav.replaceChildren();
 const ink='#244746',cream='#fff2c9',warm='#f09549',dark='#613631';
 const colors=['#3f867b','#eb936e','#9f89c7','#779d52','#468fbc','#daae54'];
 const water=['fish','tank','clean'].includes(type),room=type==='room',snow=type==='snow',sand=type==='sand';
 let w=0,l=0,unit=1,t=0,clock=0,total=0,done=false,hit=0,active=null,hand=null,cast=null,touch=null,flash=0;
 let points=[],puffs=[],rings=[],seeds=[],fish=[],paths=[],path=[],trail=[],hits=new Set();
 const settings=room?h.home:h.tank;
 const rnd=i=>{let a=Math.sin(i*71.67+37.43)*54312;return a-Math.floor(a)};
 const fill=(color)=>{g.fillStyle=color;g.fill()};
 function oval(x,y,a,b,color,rot=0){g.beginPath();g.ellipse(x,y,Math.max(.01,a),Math.max(.01,b),rot,0,T);fill(color)}
 function line(x,y,x2,y2,r,color){g.beginPath();g.moveTo(x,y);g.lineTo(x2,y2);g.lineWidth=r;g.strokeStyle=color;g.lineCap='round';g.stroke()}
 function rect(x,y,a,b,r,color){g.beginPath();if(g.roundRect)g.roundRect(x,y,a,b,r);else g.rect(x,y,a,b);fill(color)}
 function poly(color,...a){g.beginPath();g.moveTo(a[0],a[1]);for(let i=2;i<a.length;i+=2)g.lineTo(a[i],a[i+1]);g.closePath();fill(color)}
 function grad(a,b,y=0,z=l){const v=g.createLinearGradient(0,y,0,z);v.addColorStop(0,a);v.addColorStop(1,b);return v}
 function light(x,y,size,alpha=.4){
  const v=g.createRadialGradient(x,y,0,x,y,size);v.addColorStop(0,'rgba(255,236,137,'+alpha+')');v.addColorStop(1,'#ffca6900');oval(x,y,size,size,v)
 }
 function local(x,y,size,angle,fn){g.save();g.translate(x,y);g.rotate(angle);g.scale(size,size);fn();g.restore()}
 function flower(x,y,r,i){
  const a=['#ff685e','#ffe997','#feaade','#f7fff0','#c39fff'][i%5];
  for(let j=0;j<6;j++)oval(x+r*.61*sin(j*T/6),y+r*.61*cos(j*T/6),r*.42,r*.49,a,j);
  oval(x,y,r*.46,r*.46,'#f09c39');oval(x,y-r*.1,r*.37,r*.35,'#ffdb63')
 }
 function ripple(x,y){if(rings.length<20)rings.push({x,y,at:t})}
 function cheer(x,y,n=8,color=cream){
  if(still)return;
  for(let i=0;i<n&&puffs.length<88;i++)puffs.push({x,y,at:t,dx:Math.random()*130-65,dy:65+Math.random()*80,color:i%2?color:cream})
 }
 function credit(amount=1){
  total+=amount;h.records[type]=(h.records[type]||0)+amount;h.today+=amount;S.garden+=amount;
  $('visitTitle').textContent=title+' · '+total;
 }
 function finish(name){
  if(done)return;done=true;flash=t;credit();sfx('bloom');pulse(9);cheer(w/2,l*.52,38);
  if(name&&!h.variety.includes(name))h.variety.push(name);
  $('visitHint').textContent=name?name+' added to your journal':'Beautiful work · tap Again for another round';
  $('changeView').textContent='Again';save()
 }
 function reset(){
  done=false;cast=null;points=[];paths=[];hits.clear();hand=null;seeds=[];active=null;hit=0;
  $('changeView').textContent=room||type==='tank'?'Hide':sand?'Clear':'Restart';
  $('visitHint').textContent=instructions;
  const n=({grow:15,fruit:18,clean:22,feed:6})[type]||0;
  for(let i=0;i<n;i++){
   let x=.14+.72*rnd(i+29),y=.25+.55*rnd(i+90);
   if(type==='grow'){x=.18+i%3*.32;y=.27+Math.floor(i/3)*.132}
   if(type==='fruit'){const a=i*2.4,d=.34*Math.sqrt((i+1)/18);x=.5+d*cos(a);y=.465+d*.65*sin(a)}
   points.push({x,y,at:-5,i})
  }
 }
 function resize(){
  if(w===innerWidth&&l===innerHeight)return;
  w=innerWidth;l=innerHeight;const d=Math.min(S.comfort.power?1:1.7,devicePixelRatio||1,Math.sqrt(1800000/(w*l)));
  c.width=Math.round(w*d);c.height=Math.round(l*d);g.setTransform(d,0,0,d,0,0);unit=Math.min(w,l,555)/400;
 }
 function plant(x,y,r,i){
  local(x,y,r,0,()=>{
   for(let j=-2;j<=2;j++)line(0,0,j*6+sin(i+j+t)*2,-17-rnd(j+i)*26,5,j%2?'#6dbd74':'#aed96a')
  })
 }
 function fishBody(x,y,r,j,angle,dir=1){
  const a=['#ff8e42','#298eff','#ffa579','#db4a5b','#48ba9d','#f8ba45','#ef994b','#cae6f7','#9bc7c9','#a270cf','#ffd24a','#3764c9'][j%12];
  local(x,y,r,angle,()=>{
   g.scale(dir,1);const q=sin(t*5+j)*4;
   poly(a,-11,1,-28,-11+q,-25,1+q,-29,11+q);oval(0,1,18,10+j%3,a);
   oval(1,6,14,4,'#ffefbfad');oval(-4,7,6,3,'#ffffff8c',-.5);
   if(j%3!==1)for(let i=0;i<2;i++)oval(-9+i*9,0,2.4,9,i%2?'#fff6be':j%2?'#37647c':'#fff5df',-.22);
   oval(10,-1,3.5,3.5,'#fafff6');oval(11,-1,2,2,ink);oval(11,-2,1,1,'white')
  })
 }
 function swim(){
  const tank=type==='tank',list=tank&&h.fish.length?h.fish:[0,1,4,7];
  for(let j=0;j<list.length;j++){
   const a=.31*t+j*5.9+1.2,x=w*(.49+.36*sin(a)),y=l*(.31+.37*rnd(j)+.061*cos(2*a)),k=seeds.at(-1);
   const blend=k&&tank?Math.min(1,(t-k.at)*2,Math.max(0,4-t+k.at))*.76:0;
   fishBody(x*(1-blend)+(k?.x||0)*blend,y*(1-blend)+(k?.y||0)*blend+sin(a*2)*11,unit*(tank?1.52:1.07),list[j],.28*sin(a*2),cos(a)>0?1:-1)
  }
 }
 function stream(){
  const tank=type==='tank',q=tank?h.tank[0]:0;
  g.fillStyle=grad(['#8ceddd','#f8bb7a','#ba9fec','#a9da65','#90e2ff','#fec781'][q],['#197994','#554772','#294678','#21796f','#145892','#386e96'][q]);g.fillRect(0,0,w,l);
  for(let i=0;i<8;i++){
   const x=w*(i*.16-.2)+17*sin(t*.38+i);poly('#ffffff13',x,0,x+w*.05,0,x+w*.65,l,x+w*.46,l)
  }
  for(let i=0;i<48;i++){
   const a=(rnd(i)*l+t*11)%l,x=rnd(i+121)*w;
   oval(x,a,(i%4+2)*unit,(i%4+2)*unit,'#c9fffa42');oval(x-1,a-1,1,1,'#ffffffce')
  }
  if(tank){
   for(let i=0;i<38;i++)oval(w*rnd(i),l*(.85+rnd(i+72)*.14),24*unit,15*unit,i%2?colors[h.tank[1]]:'#d6c890');
   for(let i=0;i<11;i++)plant(w*(i+.5)/11,l*.88,unit*(1.6+.25*h.tank[2])*rnd(i+5)+.76,i);
   for(let i=0;i<3+h.tank[2];i++){
    const x=w*rnd(90+i),y=l*.85;line(x,y,x+10,y-43,9,colors[h.tank[2]]);
    for(let j=-1;j<=1;j++)line(x+4,y-18,x+20*j,y-43-j*9,6,colors[h.tank[2]])
   }
   if(h.gifts.includes('tank'))for(let i=0;i<10;i++)flower(w*i/9,l*.81+sin(i)*13,11,i);
  }else for(let i=0;i<18;i++){
   const x=(i%2?w:0)+(i%2?-1:1)*rnd(i)*w*.08,y=rnd(i+17)*l;
   oval(x,y,33*unit,20*unit,'#20637570');oval(x,y-6,30*unit,20*unit,i%2?'#499f71':'#6bb76f');if(i%3===0)flower(x,y-6,13*unit,i)
  }
  swim();
  for(let i=0;i<30;i++){
   const x=rnd(i+42)*w,y=l*rnd(i+24);line(x,y,x+8+7*sin(t*1.9+i),y,2,'#ffffff76')
  }
  if(cast){
   const age=t-cast.at,ready=age>1.25;
   line(w*.84,l+14,cast.x,cast.y,1.6,'#fff3bd');
   if(ready){
    g.beginPath();g.arc(cast.x,cast.y,17+age%1*33,0,T);g.lineWidth=3;g.strokeStyle='#fffcc3';g.stroke();
    $('visitHint').textContent='A nibble! Tap anywhere to reel in'
   }
   const y=cast.y+sin(t*(ready?11:2))*(ready?6:1);
   oval(cast.x,y,9,13,'#fff4c9');oval(cast.x,y-5,9,8,'#fa5238')
  }
 }
 function cottage(){
  const [wall,floor,seat,decor]=settings;
  g.fillStyle=grad(colors[wall],'#ffe9ba');g.fillRect(0,0,w,l*.65);
  g.fillStyle=colors[floor];g.fillRect(0,l*.65,w,l*.35);
  for(let i=0;i<11;i++)line(w*.5,l*.43,w*(i*.17-.35),l,1.2,'#5e391838');
  for(let i=0;i<6;i++)line(0,l*(.65+i*.056),w,l*(.65+i*.056),1.5,'#512c343e');
  rect(0,l*.635,w,l*.032,3,wood);
  const u=Math.min(l/680,w/404);
  local(w*.33,l*.35,u,0,()=>{
   rect(-95,-101,190,204,20,wood);rect(-85,-92,170,186,11,grad('#6bcadb','#ffe1a2',-92,94));
   oval(32,-48,23,23,'#fff3ae');
   for(let j=0;j<3;j++)poly(['#75ba9e','#488c79','#397560'][j],-85,80,-42+j*44,-21+j*16,85,80);
   for(let i=0;i<37;i++){const y=(t*85+i*23)%160-80,x=rnd(i)*148-74;line(x,y,x-3,y+7,1.6,'#e7fff9a3')}
   rect(-5,-96,10,190,0,wood);rect(-86,-6,173,11,0,wood);rect(-106,88,212,14,5,cream)
  });
  local(w*.776,l*.54,u,0,()=>{
   rect(-66,-105,132,191,8,'#9c6452');rect(-52,-45,104,124,29,'#442b32');
   rect(-76,-107,152,18,7,wood);
   for(let i=0;i<4;i++)oval(-33+i*21,43,15,22+9*sin(t*5+i),i%2?'#ffbd41':'#fd6c34',sin(t+i)*.2);
   light(0,26,130,.42);rect(-36,-156,72,48,5,colors[decor]);flower(0,-133,16,decor)
  });
  oval(w*.47,l*.78,w*.37,l*.094,'#73452d66');oval(w*.47,l*.77,w*.36,l*.092,colors[decor]);oval(w*.47,l*.77,w*.28,l*.077,'#fff4ce88');
  local(w*.32,l*.673,u,0,()=>{
   oval(0,42,108,29,'#4d292a52');rect(-98,-78,196,121,24,colors[seat]);rect(-86,-59,172,74,21,'#ffffff36');
   rect(-107,-15,214,50,17,colors[seat]);rect(-77,-41,52,47,11,cream);flower(-51,-19,16,decor);
   for(const x of [-79,72])rect(x,30,12,26,5,wood)
  });
  local(w*.64,l*.77,u,0,()=>{oval(0,12,50,16,'#452a264d');rect(-7,-14,14,32,4,wood);oval(0,-14,52,21,'#eab979');rect(-12,-42,26,29,6,cream);oval(1,-42,13,5,dark);plant(20,-22,.68,1)});
 }
 const wood='#854d34';
 function land(){
  const orchard=type==='fruit',grass=type==='mow';
  g.fillStyle=grad(orchard?'#8de7e4':'#bada64',orchard?'#68ac55':'#4ca45b');g.fillRect(0,0,w,l);
  if(orchard){
   oval(w*.5,l*.77,w*.47,l*.075,'#468e50');rect(w*.44,l*.39,w*.12,l*.39,13,wood);
   for(let i=0;i<22;i++)oval(w*(.5+.27*sin(i)),l*(.47+.147*cos(i)),w*.162,l*.122,['#3c9356','#61b94c','#86cb42'][i%3]);
   rect(w*.26,l*.797,w*.48,l*.104,17,wood);for(let j=0;j<3;j++)rect(w*.26,l*(.799+.034*j),w*.48,l*.026,8,'#e6a75d');
  }else if(!grass){
   for(let i=0;i<120;i++){
    const x=w*rnd(i),y=l*rnd(i+13);
    line(x,y,x+3,y-6,3,'#eef99551');if(i%6===0)flower(x,y,6*unit,i)
   }
  }
 }
 function sweep(){
  const gem=type==='polish',cols=18,rows=22;
  if(gem){
   g.fillStyle=grad('#416a77','#1f3f53');g.fillRect(0,0,w,l);light(w*.5,l*.51,w*.62,.22);
   const r=146*unit;
   local(w*.5,l*.51,r,0,()=>{
    for(let i=0;i<9;i++){
     const a=i*T/9,b=(i+1)*T/9;
     poly(['#72ffee','#3cd8ce','#57c8fe','#ad94ec','#fff5b4'][(i+total)%5],0,.12,sin(a),cos(a),sin(b),cos(b));
     poly('#ffffff33',0,.12,sin(a)*.65,cos(a)*.66,sin(b)*.65,cos(b)*.66)
    }
   })
  }else{
   g.fillStyle=grad(snow?'#78cdd3':'#bad867',snow?'#89b9e7':'#70ae52');g.fillRect(0,0,w,l);
   for(let i=0;i<13;i++){
    const x=w*(.5+.19*sin(i*.55)),y=l*(i/15+.11);
    oval(x,y,w*.18,l*.046,'#68974440');
    if(snow)oval(x,y,w*.12,l*.037,i%2?'#c18b65':'#e4b78c');
    else flower(w*.045+(i%2)*w*.91,y,9*unit,i)
   }
  }
  let remaining=0;
  for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
   const u=(i+.5)/cols,v=(j+.5)/rows,x=w*u,y=l*v,key=i+j*cols;
   if(v<.215||v>.878||u<.05||u>.95)continue;
   if(gem&&hypot(x-w*.5,y-l*.51)>145*unit)continue;
   if(hits.has(key))continue;
   remaining++;
   const a=w/cols,b=l/rows;
   rect(x-a*.56,y-b*.56,a*1.13,b*1.13,Math.min(9,a*.28),gem?['#76858e','#82979c','#919ea0'][key%3]:snow?(key%2?'#f6ffff':'#e9f6ff'):i%2?'#479b51':'#56a847');
   if(!gem&&!snow)for(let k=-1;k<2;k++)line(x+k*a*.25,y+7,x+k*a*.41+2,y-b*.34,3.6,k?'#7bc643':'#9dda56');
   else if(snow)oval(x,y,a*.34,b*.23,'#ffffff')
  }
  if(!remaining&&!done)finish(gem?['Ocean opal','Honey stone','Forest jade','Rose quartz'][total%4]:'');
  if(hand&&hand.down){
   oval(hand.x,hand.y,33*unit,31*unit,'#fffce749');
   if(!gem){
    rect(hand.x-24,hand.y-13,48,29,8,snow?'#43667d':'#d86032');
    rect(hand.x-29,hand.y-19,58,8,3,'#fff1ba');
    for(let j of [-1,1])oval(hand.x+24*j,hand.y+7,5,10,ink)
   }
  }
 }
 function rake(){
  g.fillStyle=grad('#f9dba4','#e4bb7b');g.fillRect(0,0,w,l);
  for(let i=0;i<245;i++)oval(w*rnd(i),l*rnd(i+7),1,1,'#9b773c55');
  for(const a of paths){
   g.lineJoin='round';g.lineCap='round';if(!a.length)continue;
   for(let k=0;k<8;k++){
    g.beginPath();g.moveTo(a[0].x*w,a[0].y*l);
    for(let j=1;j<a.length;j++)g.lineTo(a[j].x*w,a[j].y*l);
    g.lineWidth=(42-k*5)*unit;g.strokeStyle=k%2?'#f9dfa8':'#cf995c';g.stroke()
   }
  }
  for(let i=0;i<5;i++){
   const x=w*rnd(i+4),y=l*rnd(i+32);oval(x+3,y+6,36*unit,24*unit,'#714d3566',i);
   oval(x,y,35*unit,24*unit,'#547372',i);oval(x-3,y-6,26*unit,17*unit,'#849e8e',i);
   if(i%2)flower(x-16,y+12,10,i)
  }
 }
 function objects(dt){
  for(const p of points){
   const x=w*p.x,y=l*p.y,age=t-p.at,used=p.at>=0;
   if(type==='feed'){
    const food=seeds.find(o=>!o.gone);
    if(food){
     const length=hypot(food.x-x,food.y-y)||1,pace=Math.min(1,dt*153*unit/length);
     p.x+=(food.x-x)*pace/w;p.y+=(food.y-y)*pace/l;
     if(length<23*unit){food.gone=true;credit();p.at=t;cheer(x,y);sfx('fruit');if(total&&total%12===0){save();sfx('bloom')}}
    }
    local(x,y+sin(p.i+t*5)*3,unit*.92,0,()=>{
     oval(0,16,29,8,'#37672770');oval(0,0,24,19,p.i%2?'#fff8d9':'#f6c257');oval(2,-14,17,16,cream);
     oval(0,-29,7,7,'#ee5846');for(let s of [-1,1])oval(s*7,-16,2.4,3,ink);poly(warm,-6,-11,7,-11,1,-3);oval(-12,2,11,10,'#ed9c45')
    });continue
   }
   if(type==='grow'){
    oval(x,y+17*unit,32*unit,16*unit,wood);
    const h=used?Math.min(1,age*2.56):0;
    line(x,y+14*unit,x,y-12*unit*h,4,'#318253');oval(x+9*unit,y+6*unit,14*unit,6*unit,'#62ac4c',-.51);
    oval(x-8*unit,y+6*unit,12*unit,6*unit,'#448953',.61);
    flower(x,y-14*unit*h,(5+16*h)*unit,p.i+total);continue
   }
   if(used&&age>.44&&type==='clean')continue;
   if(type==='clean'){
    local(x,y,unit*(used?Math.max(0,1-age*2.25):1),p.i+sin(t+p.i)*.23,()=>{
     oval(0,0,23,11,p.i%2?'#fdad39':'#a36a3e');line(-26,0,15,0,2,wood)
    });continue
   }
   const k=used?Math.min(1,age*2.3):0;
   local(x*(1-k)+w*(.31+.38*p.i/18)*k,y*(1-k)+l*.79*k-sin(PI*k)*78,unit*(1-.37*k),0,()=>{
    oval(1,4,17,18,'#81462e55');oval(0,0,17,18,p.i%3?'#f54c36':'#ffb021');oval(-6,-6,5,4,'#fff8caad');oval(4,-17,10,4,'#226947',-.41)
   })
  }
 }
 function draw(dt){
  resize();if(!dt)dt=.016;
  if(room)cottage();else if(water)stream();else if(sand)rake();else if(['mow','polish','snow'].includes(type))sweep();else land();
  objects(dt);
  seeds=seeds.filter(s=>!s.gone&&t-s.at<10);
  for(const s of seeds)for(let j=0;j<6;j++)oval(s.x+8*sin(j*2.4),s.y+7*cos(j*2.4),2.8,2.1,'#ffe08c');
  rings=rings.filter(r=>t-r.at<.85);
  for(const r of rings){
   const k=(t-r.at)/.85;g.globalAlpha=1-k;g.strokeStyle='#ddfffc';g.lineWidth=2;g.beginPath();g.ellipse(r.x,r.y,51*k,25*k,0,0,T);g.stroke()
  }
  puffs=puffs.filter(p=>t-p.at<.66);
  for(const p of puffs){const a=t-p.at;g.globalAlpha=1-a*1.49;oval(p.x+p.dx*a,p.y-p.dy*a+a*a*160,3,4,p.color,a*7)}
  g.globalAlpha=1;
  if(!still)for(let i=0;i<23;i++)oval(rnd(i+3)*w,(rnd(i+2)*l+t*(snow?24:6))%l,snow?3:1.8,snow?3:1.8,'#fffde49f')
 }
 function touchAt(x,y,press){
  if(done||room)return;
  hand={x,y,down:true};
  if(type==='fish'&&press){
   if(!cast){cast={x,y,at:t};ripple(x,y);sfx('splash');$('visitHint').textContent='Watch the float…'}
   else if(t-cast.at>1.25){
    const i=((h.records.fish||0)*5+2)%Haven.fishNames.length;
    if(!h.fish.includes(i))h.fish.push(i);
    credit();sfx('rod');cheer(x,y,22);$('visitHint').textContent=Haven.fishNames[i]+' · '+h.fish.length+' / 12 · Cast again';cast=null;save()
   }
  }else if(['tank','feed'].includes(type)&&press){
   seeds.push({x,y,at:t});if(seeds.length>14)seeds.shift();ripple(x,y);sfx(type==='feed'?'leaf':'fruit')
  }else if(sand){
   if(press){path=[];paths.push(path);if(paths.length>22)paths.shift();credit()}
   if(path.length<450)path.push({x:x/w,y:y/l});if(t>clock){sfx('sand');clock=t+.18}
  }else if(['mow','snow','polish'].includes(type)){
   const n=hits.size;
   for(let j=0;j<22;j++)for(let i=0;i<18;i++)if(hypot(x-w*(i+.5)/18,y-l*(j+.5)/22)<Math.max(43*unit,w/18,l/22))hits.add(i+j*18);
   if(hits.size>n&&t>=clock){sfx(type,x/w-.5);pulse(6);clock=t+.13;cheer(x,y,4,snow?'#c9eeff':'#ddec68')}
  }else for(const p of points){
   if(p.at>=0||hypot(x-w*p.x,y-l*p.y)>Math.max(30,39*unit))continue;
   p.at=t;credit();sfx(type==='grow'?'bloom':type==='clean'?'leaf':'fruit',x/w-.5);ripple(x,y);cheer(x,y,7);pulse(6);
   if(points.every(o=>o.at>=0)){
    if(type==='fruit')h.fruit++;
    finish(type==='fruit'?['Apple tree','Apricot tree','Golden pear','Citrus tree'][h.fruit%4]:type==='grow'?['Poppies','Sunflowers','Magnolia','Lily bed','Bluebells'][Math.floor(total/15)%5]:'')
   }
  }
 }
 c.onpointerdown=e=>{
  if(active!=null)return;active=e.pointerId;c.setPointerCapture(e.pointerId);
  touch={x:e.clientX,y:e.clientY};touchAt(e.clientX,e.clientY,true)
 };
 c.onpointermove=e=>{
  if(active!==e.pointerId||!touch)return;const dx=e.clientX-touch.x,dy=e.clientY-touch.y,n=Math.min(32,Math.ceil(hypot(dx,dy)/14));
  for(let i=1;i<=n;i++)touchAt(touch.x+dx*i/n,touch.y+dy*i/n,false);
  touch={x:e.clientX,y:e.clientY}
 };
 c.onpointerup=c.onlostpointercapture=c.onpointercancel=e=>{if(e.pointerId===active){active=null;hand=null;touch=null}};
 const opts=room?['Walls','Floor','Sofa','Rug']:type==='tank'?['Water','Gravel','Reef']:[];
 for(let i=0;i<opts.length;i++)nav.append(Haven.button(opts[i],()=>{settings[i]=(settings[i]+1)%6;save();sfx('catch')}));
 nav.hidden=!opts.length;
 $('visitTitle').textContent=title;$('changeView').hidden=false;$('visitHint').hidden=false;
 $('changeView').onclick=()=>{
  if(opts.length){nav.hidden=!nav.hidden;$('changeView').textContent=nav.hidden?'Edit':'Hide';$('visitHint').hidden=nav.hidden}else reset()
 };
 resize();reset();
 return {type,step(dt){t+=dt},draw,dispose(){c.onpointerdown=c.onpointermove=c.onpointerup=c.onpointercancel=c.onlostpointercapture=null;c.width=c.height=1;nav.replaceChildren();$('pastime').hidden=true}}
}
