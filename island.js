// A separate, lazy scene. All scenery belongs to this visit. Coordinates,
// existing sales, field cooldowns and upgrades on the farm stay untouched.
const ORNAMENTS={
 blooms:['Poppies',Array.from({length:12},(_,i)=>{
  const a=2.4*i,x=Math.sin(a)*Math.sqrt(i)*.32,z=Math.cos(a)*Math.sqrt(i)*.32,h=.48+.18*Math.cos(i);
  return [['c',0x367f56,.066,h,.066,x,h/2,z],['s',0x73bf3c,.46,.19,.25,x,h*.47,z,0,a,.45],
   ['u',[0xeb5051,0xffb326,0xfff2bd,0xe85d93][i%4],.5,.29,.5,x,h,z],['d',0xffce47,.27,.14,.27,x,h+.17,z]]
 }).flat(),1],
 bench:['Bench',[
  ...[-1,0,1].map(j=>['b',0xe09750,2.58,.14,.26,0,.61,j*.29]),
  ...[.95,1.29].map(y=>['b',0xc87540,2.58,.29,.14,0,y,-.39]),
  ...[-1,1].flatMap(x=>[['b',0x654133,.16,1.52,.16,x,.76,-.4],['b',0x654133,.16,.68,.16,x,.34,.32],['b',0x825435,.18,.14,.97,x,.49,0]]),
  ['b',0xf8e9ae,.74,.59,.2,.61,1.01,-.13,-.18,0,.07],['b',0x479e9c,.6,.56,.24,-.45,1,-.12,-.3,0,-.2]
 ],1],
 lantern:['Lantern',[
  ['t',0x67828c,1.26,.4,1.26,0,.2],['c',0x925035,.26,1.53,.26,0,1.08],['b',0x603540,1.15,.16,1.15,0,1.74],
  ['b',0xffdf76,.86,1,.86,0,2.3],['k',0xc54a38,2,.65,2,0,3.11],['d',0xffca56,.29,.39,.29,0,3.54],
  ...[-.43,.43].flatMap(x=>[-.43,.43].map(z=>['b',0x6c3935,.1,1,.1,x,2.3,z]))
 ],.88],
 pond:['Lily pond',[
  ['c',0x51cacf,3.21,.11,2.9,0,.12],
  ...Array.from({length:16},(_,i)=>['d',i%2?0x83969a:0xa9b7ac,.82,.45,.67,Math.sin(i*Math.PI/8)*1.57,.23,Math.cos(i*Math.PI/8)*1.38,0,i*Math.PI/8]),
  ...[-1,1].flatMap(i=>[['c',0x559833,.94,.06,.78,.66*i,.21,.44*i],['u',0xff8298,.53,.23,.55,.67*i,.36,.41*i],['k',0xffda60,.29,.22,.29,.67*i,.58,.41*i]])
 ],.93],
 pine:['Fir',NODE_ART.pine,.85],maple:['Maple',NODE_ART.maple,.77],apple:['Apple',NODE_ART.appletree,.76],
 arch:['Rose arch',[
  ...[-1,1].flatMap(x=>[['b',0xfff1c1,.21,2.75,.27,x,1.37,0],['b',0xffda8c,.52,.35,.58,x,.17,0],['b',0xffda8c,.38,.25,.46,x,2.68,0]]),
  ['b',0xffe4ab,2.84,.18,.63,0,2.88],...Array.from({length:15},(_,i)=>{
   const a=i*Math.PI/14,x=1.21*Math.cos(a),y=1+Math.sin(a)*2;
   return [['d',0x479862,.66,.68,.79,x,y,.05],['d',i%2?0xff7584:0xffeadf,.4,.4,.41,x,y+.05,.36]]
  }).flat()
 ],.96],
 crystal:['Geode',NODE_ART.crystal,.92]
};
function littleIsland(R,type,theme,S,models,pose,steer,sfx,pulse,still){
 const garden=type==='garden',harvest=type==='harvest',rail=type==='train',voyage=type==='sail',ride=rail||voyage;
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(40,1,.35,140),skyTone=voyage?0xffdaa2:0xc2edff;
 scene.background=new T.Color(skyTone);scene.fog=new T.Fog(skyTone,ride?30:47,ride?74:101);
 const sun=new T.DirectionalLight(voyage?0xffbd79:0xffefcd,2.26);
 sun.position.set(-15,voyage?13:29,11);sun.castShadow=true;
 sun.shadow.mapSize.set(768,768);
 Object.assign(sun.shadow.camera,{left:-18,right:18,top:18,bottom:-18,near:.1,far:80});
 sun.shadow.bias=-.0007;sun.shadow.normalBias=.038;
 scene.add(new T.HemisphereLight(0xfffeff,0xffd6be,1.91),sun,sun.target);
 const {sin,cos,PI,hypot}=Math,TAU=PI*2;
 const groups=new Map(),temp=new T.Object3D(),targetColor=new T.Color();
 // Only one draw call per type, even with dozens of animated trees.
 function stamp(key,x,y,z,ry=0,s=1,rx=0,rz=0){
  if(s<.005)return;
  let b=groups.get(key);
  if(!b){
   const p=pathParts[key]|| (key==='marker'?[['b',0xfff6cb,.81,.045,.21],['b',0xfff6cb,.21,.045,.81]]:
    key==='steam'?[['s',0xfff8ed,.9,.81,.84]]:key.startsWith('take_')?ITEM_ART[key.slice(5)]:ORNAMENTS[key]?.[1]||NODE_ART[key]||models[key]);
   b=new T.InstancedMesh(build(p),mat,96);
   b.instanceMatrix.setUsage(T.DynamicDrawUsage);b.frustumCulled=false;b.count=0;
   b.castShadow=!!(ORNAMENTS[key]||NODE_ART[key]);b.receiveShadow=true;
   groups.set(key,b);scene.add(b);
  }
  if(b.count>=96)return;
  temp.position.set(x,y,z);temp.rotation.set(rx,ry,rz,'YXZ');temp.scale.setScalar(s);temp.updateMatrix();b.setMatrixAt(b.count++,temp.matrix);
 }
 function disc(r,y,h,c,b=r){
  const o=new T.Mesh(new T.CylinderGeometry(r,b,h,72),new T.MeshLambertMaterial({color:c}));
  o.position.y=y-h*.5;o.receiveShadow=true;scene.add(o);return o
 }
 disc(95,-.84,.2,voyage?0x5cadbd:0x37bccd);
 disc(15.65,-.817,.02,0x60dfcd);const rim=disc(14.63,-.796,.03,0xe1fff2);
 disc(13.6,-.32,.62,0xffd995,14.22);disc(13.05,-.045,.29,0x95d462,13.2);
 const parts=[],trees=[],beds=[],drops=[],walking={x:0,z:1.3,w:0,ry:0,sw:0,sp:0};
 const palette={bamboo:['bamboo','bamboo','bamboo'],pine:['pine','log','wood'],fruit:['appletree','apple','fruit'],gems:['crystal','crystal','gem']};
 let elapsed=0,angle=.63,count=0,speed=still?.5:1,foot=0,tot=0,hit=-1,hitTime=0,selected='blooms',editing=true;
 // Low hummocks, a repeating wave line and little groups of wildflowers.
 for(let i=0;i<68;i++){
  const a=i*2.399,r=9.5+.56*sin(i*3),x=r*sin(a),z=r*cos(a);
  if(!harvest||i%2===0){
   parts.push(['d',i%2?0x5cb864:0x74c441,1.1,.55+.42*cos(i*3),.85,x,.23,z,0,a]);
   if(i%3===0)parts.push(['d',i%2?0xffd145:0xfff8db,.29,.28,.31,x,.59,z]);
  }
  const l=15.2+(i%5)*1.24;
  parts.push(['patch',i%2?0x97eadb:0xc6f4e7,1.32,.1,.13,l*sin(a),-.785,l*cos(a),0,a]);
  if(i%5===0){
   const d=39+i%4*5,h=6+i%6*3;
   parts.push(['d',i%2?0x559d8b:0x438e7c,18,h*2,18,d*sin(a),-1,d*cos(a)],
              ['d',0x92c978,16,h*1.3,16,d*sin(a),h*.33-1,d*cos(a)]);
  }
 }
 if(!harvest){
  for(let i=0;i<31;i++){
   const a=i*2.4,r=7.34+(i%3)*.85;
   if(garden&&cos(a)>-.22)continue;
   trees.push({x:r*sin(a),z:r*cos(a),k:i%5===0?'maple':'pine',s:.64+(i%7)*.086,a});
  }
  for(let i=0;i<9;i++){
   const x=i%3*4.25-4.25,z=(Math.floor(i/3)-1)*4.25;beds.push({x,z});
   parts.push(['c',0x7ebc52,4.02,.086,4.02,x,-.012,z],['c',0xacda68,3.72,.083,3.72,x,.009,z]);
   if(i%3<2)parts.push(['d',0xf7d593,.84,.17,1.25,x+2.12,.006,z]);
   if(i<6)parts.push(['d',0xf8e0ab,1.16,.17,.84,x,.006,z+2.12]);
  }
  for(let i=0;i<11;i++){
   const x=(i-5)*1.37,z=6.84-.03*x*x;
   if(!x)continue;
   parts.push(['b',0xffefd2,.18,.86,.18,x,.43,z],['k',0xf8ba68,.38,.25,.38,x,.96,z],
    ['b',0xffe3b2,1.3,.16,.14,x,.44,z,0,.057*x]);
  }
 }else{
  for(let j=-4;j<=4;j++)for(let i=-4;i<=4;i++){
   const x=i*2.55+(j%2)*.76,z=j*2.54;
   if(hypot(x,z)>10.25||hypot(x,z-1.3)<1.66)continue;
   const key=theme==='mix'||theme==='trail'?['fruit','pine','pine','gems'][trees.length%4]:theme;
   trees.push({x,z,k:palette[key][0],item:palette[key][1],sound:palette[key][2],a:x+z*4,s:.7+.084*sin(x*5+z),cut:-20});
   parts.push(['patch',0x80c556,2.38,.1,2.14,x,-.024,z,0,x]);
  }
 }
 let engine,car,boat,rider;
 if(ride){
  for(let i=0;i<104;i++){
   const a=i*TAU/104;
   parts.push(['b',0x9d6b4c,.24,.095,1.78,11.34*sin(a),.014,11.34*cos(a),0,a]);
   for(const r of [10.84,11.84])parts.push(['b',0x565164,.76,.124,.102,r*sin(a),.105,r*cos(a),0,a]);
  }
  engine=mesh(ENGINE);car=mesh(WAGON);boat=mesh(SAILBOAT(0x188697,0xff783f));
  rider=person(0x49ad93,'cap');rider.position.set(0,.8,-1.13);rider.scale.setScalar(.8);engine.add(rider);
  for(let i=0;i<4;i++){
   const flowers=mesh(ORNAMENTS.blooms[1]);flowers.scale.setScalar(.57);flowers.position.set((i%2-.5)*.64,.85,(i>>1)-.52);car.add(flowers)
  }
  scene.add(engine,car,boat);
 }
 const decorMesh=mesh(parts,false);scene.add(decorMesh);
 // Recycle rows around the walker instead of building an unbounded map.
 const track=[],moods=['pine','bamboo','fruit','gems'],names={pine:'Pine grove',fruit:'Orchard',gems:'Crystal glade',bamboo:'Bamboo creek',mix:'Mixed woods'};
 let distance=0;
 const pathParts={
  leftBank:[['b',0x8fd44d,25,.12,2.61,-9.22,-.081,0],['b',0xefe1a2,.5,.12,2.62,3.04,-.065,0]],
  rightBank:[['b',0x91ce4c,24,.12,2.61,18.42,-.081,0],['b',0xefe1aa,.5,.12,2.62,6.5,-.065,0]],
  river:[['b',0x46c7d6,4,.11,2.61,4.88,-.084,0],['b',0x8ce6ce,.39,.11,2.61,3.44,-.074,0],['b',0x83e5da,.37,.11,2.61,6.18,-.074,0]],
  reeds:[['d',0x9eae92,.66,.58,.84,0,.08,0],['d',0x759377,.31,.38,.59,.23,.07,.49],
   ...[-1,0,1].map(i=>['k',0x60a846,.14,.91+i*.17,.1,i*.14,.42,-.22,0,0,i*.25])],
  boards:[...Array.from({length:8},(_,i)=>['b',i%2?0xae713a:0xe7a754,.48,.14,2.35,3.14+i*.49,.042,0])],
  trailBud:[['d',0x77c647,.49,.52,.63,0,.11,0],['d',0xffe27e,.28,.25,.29,.17,.42,.18]]
 };
 const zone=row=>moods[((Math.floor((-row+5)/12)%4)+4)%4];
 const updatetree=(b,k)=>{[b.k,b.item,b.sound]=palette[k];b.cut=-30};
 function change(mode){
  theme=mode;sun.color.setHex(0xffefcd);distance=0;drops.length=0;walking.x=0;walking.z=1.3;
  decorMesh.visible=theme!=='trail';track.length=0;
  if(theme==='trail'){
   for(let i=-11;i<10;i++)for(let j=0;j<5;j++)track.push({row:i,j,a:i+j*2.4,s:.76+.08*sin(i*5+j),cut:-20});
   scrollTrail(0)
  }else trees.forEach((b,i)=>updatetree(b,theme==='mix'?['fruit','pine','pine','gems'][i%4]:theme))
 }
 function scrollTrail(dz){
  distance+=dz;
  const row=Math.floor(distance/2.6);
  for(const b of track){
   let r=b.row;
   if(r<row-11)r+=21;if(r>=row+10)r-=21;
   if(!b.k||r!==b.row){b.row=r;updatetree(b,zone(r));b.x=[-6.2,-3.6,-.9,1.58,8.2][b.j]+.42*sin(r+b.j*3)}
   b.z=r*2.6-distance
  }
 }
 function trailView(){
  for(let i=0;i<track.length;i+=5){
   const b=track[i],z=b.z;
   stamp('leftBank',0,0,z);stamp('rightBank',0,0,z);stamp('river',0,0,z);
   if(b.row%7===0)stamp('boards',0,0,z);
   else{
    stamp('spark',4.8+sin(i),.008,z+.47*cos(elapsed+i),.2,.56);
    if(i%3===0)stamp('koi',4.8+.75*sin(elapsed+i),-.025,z+.55*cos(elapsed+i),elapsed+i,.86);
    if(i%2)stamp('reeds',3.1,.02,z+.16,i);
    else stamp('reeds',6.45,.02,z-.26,i);
    for(let j=0;j<3;j++)stamp('foam',4+.78*j,-.018,z+1.29-((elapsed*2.6+j*.73)%2.6),j,.59);
   }
   stamp('trailBud',2.42,0,z+.9,i);stamp('trailBud',6.96,0,z-.86,-i);
   stamp('pine',-9,0,z,i,1.16);stamp('maple',-11+sin(i),0,z+1.17,i,1.34);stamp('pine',10.68,0,z,i,1.12);
   if(Math.abs(b.row)%5===1)stamp('creek',6.78,0,z,-H,.79)
  }
 }
 if(harvest)change(theme);
 let hero;
 if(harvest){
  hero=person(0xdb432f,S.hat);hero.tool=mesh(TOOL_ART);hero.p.B.add(hero.tool);hero.scale.setScalar(1.19);scene.add(hero)
 }
 const ray=new T.Raycaster(),at=new T.Vector3(),plane=new T.Plane(new T.Vector3(0,1,0),0);
 function tap(x,y){
  if(!garden||!editing)return;
  ray.setFromCamera({x:x/innerWidth*2-1,y:1-y/innerHeight*2},cam);
  if(!ray.ray.intersectPlane(plane,at))return;
  const i=beds.findIndex(b=>hypot(at.x-b.x,at.z-b.z)<2.11);
  if(i<0||S.decor[i]===selected)return;
  hit=i;hitTime=elapsed;S.decor[i]=selected;
  sfx(selected?'bloom':'leaf');pulse(7);return true
 }
 function step(dt,dir){
  const before=elapsed;
  if(!ride||speed)elapsed+=dt*(ride?speed:1);
  angle+=dt*speed*(voyage?.145:.213);
  if(rail&&Math.floor(before*1.76)!==Math.floor(elapsed*1.76))sfx('stepBoard');
  if(voyage&&before%7<1.84&&elapsed%7>=1.84)sfx('splash');
  if(!harvest)return;
  const p=walking,dx=theme==='trail'?dir[0]*cos(.22)-dir[1]*sin(.22):dir[0],dz=theme==='trail'?dir[0]*sin(.22)+dir[1]*cos(.22):dir[1];
  if(theme==='trail'){
   const goal=p.x+dx*dt*11.5;
   p.x=Math.max(-7.8,Math.min(9.3,goal));
   const next=distance+p.z+dz*dt*11.5;
   if(p.x>3&&p.x<6.68&&Math.abs(next-Math.round(next/18.2)*18.2)>1.25){if(Math.abs(dx)>.15)p.x=p.x<4.9?3:6.68}
   if(p.x<=3||p.x>=6.68||Math.abs(next-Math.round(next/18.2)*18.2)<=1.25)scrollTrail(dz*dt*11.5)
  }else{
   p.x+=dx*dt*11.5;p.z+=dz*dt*11.5;const r=hypot(p.x,p.z);
   if(r>11.12){p.x*=11.12/r;p.z*=11.12/r}
  }
  p.sp=hypot(dx,dz)*9;p.sw=Math.max(0,p.sw-6*dt);
  if(p.sp<.15)return;
  steer(p,Math.atan2(dx,dz),dt,19);
  foot+=dt*p.sp;
  if(foot>2.02){foot=0;sfx('step')}
  for(const b of theme==='trail'?track:trees){
   if(elapsed-b.cut<2.32||hypot(b.x-p.x,b.z-p.z)>1.64)continue;
   b.cut=elapsed;p.sw=1;count++;S.endless++;S.garden++;S.haven.today++;
   const label=names[theme==='trail'?zone(b.row):b.sound==='fruit'?'fruit':b.sound==='gem'?'gems':'pine'];
   if(!S.haven.variety.includes(label))S.haven.variety.push(label);
   b.fall=Math.atan2(dx,dz);sfx(b.sound,b.x-p.x);pulse(6);
   drops.push(b);
   if(S.garden%16===0&&S.garden<=384)sfx('bloom')
  }
  while(drops.length&&elapsed-drops[0].cut>.4)drops.shift();
 }
 function draw(dt){
  const t=elapsed,p=walking,aspect=innerWidth/innerHeight;
  cam.aspect=aspect;cam.updateProjectionMatrix();
  rim.scale.setScalar(1+.009*sin(t*1.7));
  for(const b of groups.values())b.count=0;
  if(harvest){
   const d=Math.min(39,Math.max(18,14/aspect))*S.comfort.zoom;
   const yaw=theme==='trail'?0:.22;
   cam.position.set(p.x+sin(yaw)*d*.62,d*.79,p.z+cos(yaw)*d*.62);cam.lookAt(p.x,.7,p.z);
   pose(hero,p,dt,false);
   if(theme==='trail'){
    trailView();
    const mood=zone(Math.floor(distance/2.6));
    const tone=mood==='gems'?0xb6bcfa:mood==='fruit'?0xffd38c:0xffefcd;
    sun.color.lerp(targetColor.setHex(tone),Math.min(1,dt*2));
    if(mood==='gems')for(let j=0;j<22;j++)stamp('pollen',sin(j*4)*6,1.4+sin(t+j),8*cos(j*4.11),t,.48+.17*cos(t*3+j));
   }
   for(const b of theme==='trail'?track:trees){
    const age=t-b.cut,u=Math.min(1,age/.2),grow=Math.max(0,Math.min(1,(age-1.79)/.53));
    const scale=age<.2?1-u*u:grow*(1+.18*sin(PI*grow));
    // Clear the line of sight just in front of the player.
    const h=b.z-p.z,near=h>.15&&h<3.9&&Math.abs(b.x-p.x-h*.22)<1.24;
    stamp(b.k,b.x,0,b.z,u===1?b.a:b.fall,b.s*scale*(near?.38:1),still||u===1?0:u*1.05);
   }
   for(const b of drops){
    const u=(t-b.cut)/.4;
    stamp('take_'+b.item,b.x+(p.x-b.x)*u,.83+.63*u+sin(u*PI)*1.26,b.z+(p.z-b.z)*u,u*5,1.14*(1-u**4));
    if(!still)for(let i=0;i<8;i++){
     const a=b.a+i*2.4;
     stamp(i%3?'leaf':'shaving',b.x+sin(a)*u*2,sin(u*PI)*(i%3+.5)*.57+.49,b.z+cos(a)*u*2,a,(1-u)*1.44,a,t*5);
    }
   }
  }else{
   for(const b of trees)stamp(b.k,b.x,0,b.z,b.a,b.s);
   for(const [i,b] of beds.entries()){
    const k=S.decor[i],model=ORNAMENTS[k];
    if(!model){
     if(garden&&editing)stamp('marker',b.x,.075,b.z,0,1);
     continue
    }
    const u=Math.min(1,(t-hitTime)/.41),pop=i!==hit||still?1:1-(1-u)**3+.19*sin(PI*u);
    stamp(k,b.x,.036,b.z,k==='bench'?.19:0,model[2]*pop);
    if(k==='birds')stamp('robin',b.x+.21,2.07+.15*Math.abs(sin(t*2)),b.z+.43,t,.8);
    if(k==='firepit')for(let j=0;j<4;j++)stamp('pollen',b.x+.5*sin(j*6+t),1.2+(t+j*.65)%2,b.z+.32*cos(j+t),t,.64);
    if(k==='hive')for(let j=0;j<3;j++)stamp('visitor25',b.x+sin(t*2+j)*1.3,1.85+.33*sin(t*3+j),b.z+.84*cos(t*2+j),t,.55);
    if(k==='fountain'||k==='falls')stamp('ripple',b.x+.54,.27,b.z+.5,t,.41+t%1);
    if(k==='pond')stamp('koi',b.x+sin(t)*.75,.224,b.z+cos(t)*.48,t+H,.68);
    if(k==='lantern')stamp('spark',b.x,.6*sin(t*1.7)+2.2,b.z+.59,t,.76);
    if(i===hit&&u<1&&!still)for(let j=0;j<8;j++)stamp('petal',b.x+sin(j*2.4)*1.28,u*2.7,b.z+cos(j*2.4)*1.28,j,1.4*(1-u),t*5);
   }
   for(let i=0;i<6;i++){
    const a=t*.45+i*5;
    for(const side of [-1,1])stamp((i%2?'blue':'gold')+side,4.9*sin(a),1.4+.49*cos(a*5),4.3*cos(a*2),a,.94,0,side*(.55+.59*sin(t*14+i)));
   }
   stamp('rabbit',-3+sin(t)*1.7,.11+.28*Math.max(0,sin(t*5)),6,1.45*cos(t),.96);
   if(garden){
    const d=Math.max(22.2,21.1/aspect);scene.fog.near=d+3;scene.fog.far=d+55;
    cam.position.set(0,d*.804,d*.598+.9);cam.lookAt(0,0,.9);
   }else{
    const r=rail?11.34:17.28,a=angle,l=rail?a:a+.9,v=voyage?a:a+1.4;
    function circle(m,theta,r,y){
     m.position.set(r*sin(theta),y,r*cos(theta));m.rotation.y=theta+H
    }
    circle(engine,l,11.34,.172);circle(car,l-.348,11.34,.172);
    circle(boat,v,17.28,-.79+.063*sin(t*2.8));boat.rotation.z=.047*cos(t*2);
    const dist=Math.min(1.49,Math.max(1,.86/aspect));
    const back=(voyage?11:9.5)*dist,out=(voyage?12:10)*dist;
    cam.position.set((r+out)*sin(a)-back*cos(a),(voyage?8:9)*dist,(r+out)*cos(a)+back*sin(a));
    const center=voyage?r+.26:r-1.48;
    cam.lookAt(center*sin(a+.036),1.25,center*cos(a+.036));
    for(let i=0;i<5;i++){
     const u=(t*.57+i/5)%1,b=l+.12-u*.4;
     if(!still)stamp('steam',11.34*sin(b),2.92+u*2.1,11.34*cos(b),u,.22+sin(u*PI)*.51);
    }
    for(let i=0;i<24;i++){
     const u=(i/24+t*.72)%1,b=v-.07-u*.27,j=17.28+(i%2?1:-1)*(.37+u*1.29);
     stamp('foam',j*sin(b),-.79,j*cos(b),u,1.45*(1-u));
    }
    const phase=(t%7)/7,jump=Math.min(1,phase*3.4),theta=v-.153+jump*.218;
    const leap=21.12;
    if(voyage){
     // Glints across the sun path and a second pair of ripples at splashdown.
     for(let j=0;j<26;j++){
      const a=v-.31+(j%6)*.108,d=18.2+(j%5)*.86;
      stamp('spark',d*sin(a),-.791,d*cos(a),a,.14+.52*Math.max(0,sin(t*2.7+j*15))**5)
     }
     const ring=(t%7)-1.84;
     if(ring>=0&&ring<1.27){
      const u=theta+ring*-.145;
      stamp('ripple',leap*sin(u),-.81-.029*ring,leap*cos(u),0,.48+ring*1.63);
      if(!still)for(let j=0;j<9&&ring<.62;j++){
       stamp('foam',leap*sin(u)+sin(j*5)*ring*2,-.81+sin(ring*5)*(j%3+1)*.24,leap*cos(u)+cos(j*5)*ring*2,j,1.12)
      }
     }
    }
    if(jump<1){
     const pitch=-cos(jump*PI)*.95,y=-1.6+2.65*sin(jump*PI),a=theta+H;
     stamp('dolphin',leap*sin(theta),y,leap*cos(theta),a,1.03,pitch);
     stamp('fluke',leap*sin(theta)-sin(a)*cos(pitch)*1.18,y+sin(pitch)*1.18,leap*cos(theta)-cos(a)*cos(pitch)*1.18,a,1.03,pitch);
    }
    for(let i=0;i<4;i++){
     const a=v+.26-i*.07,h=16.2+i*.38;
     stamp('sprat',sin(a)*h,-.78,cos(a)*h,a+H,.96);
    }
   }
  }
  for(let i=0;i<37;i++){
   const a=i*2.4,d=15+i%5*1.8;
   stamp('spark',d*sin(a),-.756,d*cos(a),a,Math.max(0,sin(i+t*1.87))**4);
  }
  for(const b of groups.values()){
   b.visible=b.count>0;
   if(b.visible){b.instanceMatrix.clearUpdateRanges();b.instanceMatrix.addUpdateRange(0,b.count*16);b.instanceMatrix.needsUpdate=true}
  }
  tot+=dt;
  if(tot>=1/25||dt===0){tot=0;R.shadowMap.needsUpdate=true}
  R.render(scene,cam)
 }
 return {type,step,draw,tap,change,get theme(){return theme},get label(){return names[theme==='trail'?zone(Math.floor(distance/2.6)):theme]},get bearing(){return angle},get stream(){return theme==='trail'},get count(){return count},get moving(){return speed},
  setPace(v){speed=v},select(key){selected=key},toggle(){editing=!editing;return editing},
  dispose(){sun.shadow.dispose();scene.traverse(o=>{if(o.isInstancedMesh)o.dispose();o.geometry?.dispose();if(o.material&&o.material!==mat)o.material.dispose()})}}
}
