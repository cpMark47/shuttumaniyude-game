// These small animated parts share the existing instance batches. All birds
// and swimmers face local +Z, with separate wings, fins and tail movements.
const WILD_ART={};
function birdShape(back,belly,tip){
 return [
  ['s',back,.53,.48,1.02,0,0,0],['s',belly,.5,.36,.82,0,-.105,.07],
  ['s',back,.44,.44,.48,0,.115,.37],['k',0xffb132,.21,.38,.14,0,.095,.72,H],
  ['d',tip,.55,.1,.57,0,.04,-.55,.15],
  ...[-1,1].map(s=>['d',0x202f3c,.075,.085,.08,.164*s,.16,.49])
 ];
}
WILD_ART.robin=birdShape(0x2486bd,0xffc359,0x254576);
WILD_ART.gull=birdShape(0xfffff4,0xd1e8ed,0x7498b1);
for(const side of [-1,1]){
 for(const bird of ['robin','gull']){
  const col=bird==='gull'?0xf4faf9:0x308ecb;
  WILD_ART[bird+side]=[
   ['d',col,.99,.18,.56,.48*side,0,0,0,.05*side],
   ['d',col,.87,.116,.45,1.07*side,-.052,-.17,0,.41*side,-side*.15],
   ['d',0x364e74,.55,.08,.31,1.45*side,-.11,-.33,0,.57*side,-side*.14]
  ];
 }
 for(const hue of ['blue','gold']){
  const c=hue==='blue'?0x63edff:0xffb628;
  WILD_ART[hue+side]=[
   ['d',0x542e47,.46,.055,.47,side*.23,0,.095,0,-side*.36],
   ['d',c,.38,.072,.37,side*.21,.026,.11,0,-side*.35],
   ['d',hue==='blue'?0x2794ff:0xf57625,.32,.08,.29,side*.18,.01,-.18],
   ['d',0xfffdea,.105,.08,.09,side*.29,.05,.14]
  ];
 }
}
function minnow(color,fin){
 return [
  ['s',color,.38,.32,.94,0,0,.01],
  ['d',fin,.39,.13,.14,0,.065,.05],
  ['d',fin,.42,.18,.35,0,.02,-.5],
  ...[-1,1].flatMap(s=>[
   ['d',fin,.23,.055,.24,s*.22,.018,0,0,s*.66],
   ['d',0x244865,.075,.06,.069,s*.108,.115,.27]
  ])
 ];
}
WILD_ART.koi=minnow(0xff8a37,0xffdf9a);
WILD_ART.sprat=minnow(0x19819b,0x49b6c4);
WILD_ART.dolphin=[
 ['s',0x528bb9,.82,.83,1.89,0,0,.02],
 ['s',0xc4e9f2,.74,.58,1.72,0,-.161,.13],
 ['s',0x6cadd5,.75,.69,.86,0,.045,.66],
 ['s',0x689fc6,.38,.25,.78,0,-.08,1.18,.06],
 ['s',0xd6f8fd,.351,.135,.74,0,-.15,1.19,.06],
 ['k',0x376fa6,.14,.69,.57,0,.55,-.18,-.46],
 ...[-1,1].flatMap(s=>[
  ['d',0x356d9f,.85,.126,.4,s*.56,-.18,.02,0,s*.54,-s*.24],
  ['s',0x152d4a,.085,.116,.122,.354*s,.06,.746],
  ['d',0xffffff,.036,.049,.048,.398*s,.083,.76]
 ])
];
WILD_ART.fluke=[
 ['t',0x4985b3,.34,1.08,.5,0,0,-.36,-H],
 ...[-1,1].map(s=>['d',0x386fa3,.82,.14,.45,s*.312,.01,-.91,0,s*.43])
];
WILD_ART.ripple=[['o',0xcafcfa,1,.98,.052,0,0,0,H]];
WILD_ART.foam=[['d',0xe3ffff,.14,.18,.14]];
WILD_ART.pollen=[['d',0xffed68,.18,.18,.18]];
WILD_ART.snowflake=[['d',0xffffff,.098,.098,.098]];
WILD_ART.mote=[['d',0xcbe34f,.24,.05,.13]];
WILD_ART.spark=[['d',0xfffeed,.14,.03,.58],['d',0xfffffc,.43,.03,.102]];
WILD_ART.heart=[['d',0xff5e74,.35,.33,.18,-.128,.096,0],['d',0xff5e74,.35,.33,.18,.128,.096,0],['k',0xf24966,.56,.37,.22,0,-.074,0,Math.PI]];
// Photo subjects use the same model keys as the visible instances.
const GUIDE_BOOK={
 robin:['Bluebird','Circling over the pines'],
 rabbit:['Cottontail','Beside the forest path'],
 gold1:['Amber butterfly','Over sunny meadows'],
 blue1:['Sky butterfly','Among the flowers'],
 koi:['Golden koi','Just off the shoreline'],
 sprat:['Silver sprat','In shallow water'],
 gull:['Seagull','Above the coast and snow'],
 turtle:['Sea turtle','Swimming along the coast'],
 dolphin:['Dolphin','Leaping offshore'],
 owl:['Little owl','After dark in the woods']
};
WILD_ART.rabbit=[
 ['s',0xffefdc,.68,.66,.93,0,.37,0],['s',0xfffbef,.61,.6,.58,0,.72,.34],
 ['s',0xffffff,.32,.32,.32,0,.4,-.46],['d',0xde827f,.127,.11,.098,0,.69,.62],
 ...[-1,1].flatMap(s=>[
  ['s',0xfff8df,.21,.71,.17,s*.15,1.13,.29,-.2,0,-s*.19],
  ['s',0xf6ad9b,.113,.49,.09,s*.16,1.17,.36,-.2,0,-s*.19],
  ['s',0x322235,.082,.115,.09,s*.139,.77,.589],
  ['s',0xfff7db,.28,.23,.43,s*.245,.15,-.11]
 ])];
WILD_ART.owl=[
 ['s',0x96563d,.9,1.03,.77,0,.62,0],['s',0xffdd9d,.62,.68,.37,0,.53,.22],
 ['s',0x613f46,1,.72,.86,0,1,0],['k',0xffa43d,.25,.32,.26,0,.94,.42,H],
 ...[-1,1].flatMap(s=>[
  ['k',0x774732,.28,.41,.25,s*.29,1.29,0,0,0,-s*.28],
  ['s',0xfff5d9,.43,.43,.29,s*.2,1,.313],
  ['s',0xffbd3b,.31,.31,.13,s*.193,1,.45],
  ['s',0x352537,.18,.21,.1,s*.193,1,.49],
  ['d',0xffffff,.062,.068,.04,s*.193-.039,1.05,.54]
 ])];
WILD_ART.turtle=[
 ['s',0x294e4b,1.12,.47,1.39],['s',0x599454,.93,.51,1.22,0,.071],
 ['d',0xb9ce5d,.62,.28,.63,0,.21,0],['s',0x68b897,.44,.39,.59,0,.02,.77],
 ...[-1,1].flatMap(s=>[
  ['s',0x387f71,.79,.11,.29,s*.54,0,.39,0,s*.48],['d',0x52a189,.5,.13,.27,s*.44,0,-.52,0,s*.8],
  ['s',0x1b3a41,.076,.09,.08,s*.155,.12,.92]
 ])];
function wildlife(put,pc,plotAt,look,sound){
 const coasts=[],plots=[];
 const woodland=['home','deep','oak','orchard','jungle','honey','citrus','cocoaland','coffeeland','mapleland','birchland'];
 const coastal=['beach','harbor','villas','glassland','saltland','pearlbay','pierland','cargoland'];
 const gardens=['chicken','dairy','cows','garden','sheep','horses','wheat','maize','millvil','vineyard','cotton','town','veg','chillifarm','spicegarden','pumpkinhill','sugarland','berryland','teahill','flowerland','toyland','solarland'];
 const sin=Math.sin,cos=Math.cos;
 function refresh(){
  plots.length=coasts.length=0;
  let index=0;
  for(const id in PLOTS){
   const [x,z]=pc(id);index++;
   if(!plotAt(x,z))continue;
   const woods=woodland.includes(id),sea=coastal.includes(id);
   plots.push({id,x,z,seed:index*1.37,woods,sea,green:woods||gardens.includes(id)});
   for(const [a,b] of [[0,-1],[1,0],[0,1],[-1,0]]){
    if(Object.values(PLOTS).some(p=>p.g[0]===PLOTS[id].g[0]+a&&p.g[1]===PLOTS[id].g[1]+b))continue;
    // Leave the water under the town bridge free.
    if(id==='village'&&b===1)continue;
    // Boats and ships use the water east of these lands.
    if(a===1&&['saltland','pierland','cargoland'].includes(id))continue;
    // Keep the harbor's moored ship clear.
    const extra=id==='harbor'&&b===1?5:0;
    coasts.push({x:x+a*(PW*.5+3),z:z+b*(PD*.5+3+extra),a,b,sea,
     lastSplash:-1,seed:index*2.48+a*3.72+b*1.44,snow:id==='snow'});
   }
  }
 }
 function bird(id,x,y,z,yaw,scale,t){
  const beat=.2+Math.max(.12,sin(t*1.6))*.79*sin(t*14);
  put(id,x,y,z,yaw,scale);
  for(const s of [-1,1])put(id+s,x,y+.05*scale,z,yaw,scale,0,s*beat);
 }
 function garden(p,t,night){
  const {x,z,id,green,seed,sea,woods}=p;
  if(woods){
   const a=t*.48+seed,step=Math.max(0,sin(t*6+seed))**2;
   if(night){
    put('owl',x+4.4,.08,z-3.1,.6*sin(a*2),1.1,0,.095*sin(t*2));
   }else{
    put('rabbit',x+4+sin(a)*1.5,.08+step*.32,z-2.8+.65*cos(a),Math.atan2(1.5*cos(a),-.65*sin(a)),.91,.16*sin(t*6));
   }
  }
  if(id==='snow'||green){
   const snow=id==='snow',amount=snow?52:night?23:woods?12:6;
   for(let i=0;i<amount;i++){
    const a=i*37.37+seed,u=(t*(snow?.19:.14)+i*.523)%1;
    const X=x+sin(a)*10.9+sin(t+a),Z=z+cos(3*a)*9.1+cos(t*.8+a);
    if(!snow&&night)put('pollen',X,1+.6*sin(a+t),Z,0,.75+.52*cos(2*t+a));
    else put(snow?'snowflake':'mote',X,(1-u)*4.65,Z,a+t,sin(u*Math.PI),t*1.7+a);
   }
  }
  if(night)return;
  if(green){
   for(let i=0;i<4;i++){
    const a=t+seed+1.75*i,hue=i%2?'blue':'gold';
    const X=x+(i%2?1:-1)*(3.2+i*1.7)+1.34*sin(.92*a);
    const Z=z+2+i*1.94+1.29*cos(a*.63),y=.78+.32*sin(3*a)+.09*sin(9*a);
    const beat=.54+.69*sin(t*22+i);
    for(const s of [-1,1])put(hue+s,X,y,Z,a,.88,0,s*beat);
   }
  }
  if(woods||sea||id==='snow'){
   for(let j=0;j<(sea?3:2);j++){
    const a=t*.34+seed+j*.24;
    const X=x+sin(a)*(10+j),Z=z+cos(a)*(7+j);
    bird(sea||id==='snow'?'gull':'robin',X,4.8+.6*sin(a*2)+j*.44,Z,a+H,sea?.88:.61,t+j*3);
   }
  }
 }

 function coast(c,t,night){
  const {x,z,a,b,seed,sea,snow}=c,u=-b,v=a;
  if(sea&&!snow){
   const h=t*.27+seed,f=sin(h)*5.6,d=1.5+cos(h)*1.85;
   put('turtle',x+u*f+a*d,-1.25+.07*sin(t*2),z+v*f+b*d,Math.atan2(u*cos(h)*5.6-a*sin(h)*1.85,v*cos(h)*5.6-b*sin(h)*1.85),1.3,.06*sin(t*3),.08*sin(t*4));
  }
  for(let i=0;i<8;i++){
   const along=sin(i*13.12+seed)*8,d=1+2.51*cos(i*2.8+seed);
   const size=Math.max(0,sin(i*3.7+seed+t*1.79))**6;
   if(size>.08)put('spark',x+u*along+a*d,-1.266,z+v*along+b*d,.2,size*.91);
  }
  for(let i=0;i<(sea?6:4);i++){
   const k=t*.58+seed-i*.22,d=sin(k)*6.7,off=.73*cos(k)+i*.24-.52;
   const X=x+u*d+a*off,Z=z+v*d+b*off;
   const yaw=Math.atan2(u*6.7*cos(k)-a*.73*sin(k),v*6.7*cos(k)-b*.73*sin(k));
   put(!snow&&i%3===0?'koi':'sprat',X,-1.245+.041*sin(t*2+i),Z,yaw+.16*sin(t*9+i),1-i*.065);
  }
  if(snow||night)return;
  // A pair travels parallel to the beach. The body follows a ballistic
  // arc and pitches along its tangent, while the flukes beat vertically.
  const period=sea?6.4:10.8;
  for(let i=0;i<2;i++){
   const sec=(t+period+seed-i*.49)%period;
   if(sec>2.25)continue;
   const dur=1.42,k=sec/dur;
   const along=-6+k*9.6,offset=1.65+1.16*i;
   const X=x+along*u+a*offset,Z=z+along*v+b*offset;
   const Y=-2.28+4*3.03*k*(1-k);
   const yaw=Math.atan2(u,v),pitch=-Math.atan2(12.12*(1-2*k),9.6);
   const size=i?.81:1.06;
   if(k<=1){
    put('dolphin',X,Y,Z,yaw,size,pitch);
    const h=.65*size;
    put('fluke',X-u*h*cos(pitch),Y+h*sin(pitch),Z-v*h*cos(pitch),yaw,size,pitch+.19*sin(sec*11));
   }
   for(const at of [.09,.91]){
    const age=sec-dur*at;
    if(age<0||age>.89)continue;
    const d=-6+at*9.6,px=x+d*u+a*offset,pz=z+d*v+b*offset;
    if(age<.12&&at>.5&&i===0&&t-c.lastSplash>1&&Math.hypot(px-look.x,pz-look.z)<20){sound.sfx('splash');c.lastSplash=t}
    put('ripple',px,-1.27-age*.047,pz,0,.5+age*2.35);
    if(age>.55)continue;
    for(let j=0;j<9;j++){
     const r=.2+age*1.8,y=-1.21+(4+1.5*cos(j*22))*age-9.8*age*age;
     put('foam',px+sin(j*4)*r,y,pz+cos(j*4)*r,0,.84+.24*sin(j*10));
    }
   }
  }
 }
 function draw(time,day=(time%300)/300){
  const night=day>.715&&day<.937;
  for(const p of plots)if(Math.abs(p.x-look.x)<33&&Math.abs(p.z-look.z)<40)garden(p,time,night);
  for(const c of coasts)if(Math.abs(c.x-look.x)<29&&Math.abs(c.z-look.z)<32)coast(c,time,night);
 }
 return {refresh,draw};
}

