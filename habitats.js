// Additional plants and sound objects use the same batched parts as the island.
const Habitat=(()=>{
 const {sin,cos,PI}=Math;
 const each=(n,f)=>Array.from({length:n},(_,i)=>f(i));
 const sides=f=>[-1,1].flatMap(f);
 const ball=(c,x,y,z,w,h=w,d=w)=>['s',c,w,h,d,x,y,z];
 const box=(c,x,y,z,w,h,d)=>['b',c,w,h,d,x,y,z];
 const post=(x,y,z,h,c=0x965234,w=.16)=>['c',c,w,h,w,x,y,z];
 const roof=(c,x,y,z,w)=>['k',c,w,.83,w,x,y,z];
 const blue=0x4bd3ee,wood=0x92512e,amber=0xffc347,moss=0x399661,ink=0x342b42,white=0xfff7df;
 const rock=(x,y,z,i=0)=>['d',i%2?0x718688:0x9ab0a8,.88,.73,.87,x,y,z];
 const basin=[['c',0x40b7c1,2.7,.19,2.5,0,.1],...each(13,i=>rock(Math.sin(i*.483)*1.27,.21,Math.cos(i*.483)*1.14,i))];
 const frame=[...sides(x=>[post(x,1.4,0,2.8),post(x,.24,0,.48,0x65675d,.46)]),box(wood,0,2.86,0,2.54,.21,.28)];
 const waterfall=[...basin,...each(13,i=>rock((i%4-1.5)*.64,.36+.53*(i>>2),-.8,i)),
  ...each(4,i=>box(i%2?blue:0x9fe7f8,(i-1.5)*.32,1.15,-.26,.34,2.02,.35)),
  ...each(7,i=>ball(white,(i-3)*.23,.32,.04,.38,.23,.47))];
 Object.assign(ORNAMENTS,{
  chime:['Chime',[...frame,...each(5,i=>[post((i-2)*.37,2.37,0,.9,0xe9c481,.042),post((i-2)*.37,1.72,0,1.17-i*.14,i%2?0xeaa342:amber,.21)]).flat()],1],
  fountain:['Bamboo',[...basin,post(-.68,1.22,0,2.2,0x6bac35,.3),['c',0xbbdd57,.36,1.78,.36,.07,1.87,0,0,0,1.14],post(.87,.9,0,1.29,blue,.086)],1],
  hive:['Bee house',[box(wood,0,.4,0,1.56,.8,1.22),...each(4,i=>box(i%2?amber:0xffe992,0,.8+i*.28,0,1.84,.27,1.26)),box(ink,0,1,.65,.52,.12,.11),roof(0xee8051,0,2.19,0,3)],1],
  birds:['Feeder',[post(0,1,0,2),box(wood,0,1.86,0,1.82,.18,1.34),...sides(x=>[post(.66*x,2.34,0,1)]),roof(0xe05c48,0,3,0,2.65),...each(6,i=>ball(amber,Math.sin(i)*.58,2,Math.cos(i)*.46,.15))],1],
  falls:['Falls',waterfall,1],
  firepit:['Fire',[...each(10,i=>rock(Math.sin(i*.628)*.96,.2,Math.cos(i*.628)*.96,i)),...each(6,i=>['k',i%2?0xffb422:0xfe6626,.72,1.3+Math.sin(i)*.48,.72,Math.sin(i)*.35,.91,Math.cos(i)*.35,.16*i,0,.2])],.96],
  moon:['Moonlight',[post(0,1.4,0,2.8),ball(amber,0,3,0,.86),['o',0xffc244,1.74,1.74,.83,0,3],...basin],.93],
  shells:['Shells',[...frame,...each(5,i=>[post((i-2)*.4,2.1,0,1.49,white,.033),...each(3,j=>['u',[0xff865f,white,blue][(i+j)%3],.41,.37,.22,(i-2)*.4,1.04+j*.54+Math.cos(i)*.2,0,0,0,.27])]).flat()],1]
 });
 const art={},spawn=[];
 const woods=['home','deep','oak','orchard','jungle','honey','citrus','coffeeland','mapleland','birchland','cocoaland'];
 const sea=['beach','harbor','villas','glassland','saltland','pearlbay','pierland','cargoland'];
 const hills=['stonehill','quarry','crystal','snow','teahill'];
 const weather={until:0,was:false,prev:0};
 const eyes=(x,y,z)=>sides(s=>[ball(ink,x*s,y,z,.096,.13,.084)]);
 function buildAnimal(type,c,i){
  if(type==='fin'||type==='whale'){
   if(type==='whale')return [...WILD_ART.dolphin.slice(0,3).map(p=>{const a=p.slice();a[2]*=1.45;a[3]*=1.25;return a}),...WILD_ART.fluke.map(p=>{const a=p.slice();a[7]-=1;return a}),...eyes(.43,.04,.67)];
   return [...minnow(c,i%2?amber:white),...each(i%3+1,j=>['b',i%2?white:ink,.43,.21,.06,0,.02,-.25+j*.21])]
  }
  if(type==='wing'||type==='duck'){
   return [ball(c,0,.18,0,.64,.57,.94),ball(c,0,.47,.36,.51),...eyes(.17,.51,.53),['k',amber,.22,.36,.19,0,.41,.71,H],
    ...sides(s=>[['d',i%2?0x604f54:0xd6f8eb,type==='duck'?.28:1.17,.16,.55,s*(type==='duck'?.29:.76),.25,0,0,.22*s,.22*s]]),['d',ink,.33,.14,.52,0,.25,-.5]]
  }
  if(type==='bug')return [ball(ink,0,0,0,.11,.13,.61),...sides(s=>[ball(c,s*.23,.03,.14,.51,.12,.42),ball(i%2?amber:0xd6f6ff,s*.21,.02,-.18,.43,.1,.33),ball(ink,s*.32,.11,.15,.106)])];
  if(type==='crab'||type==='frog'){
   return [ball(c,0,.31,0,.82,.56,.62),...eyes(.19,.57,.18),...sides(s=>[ball(c,s*.51,.37,.27,.32,.33,.3),...each(3,j=>['d',c,.49,.14,.16,.45*s,.16,(j-1)*.23,0,0,-s*.31])])]
  }
  const antler=type==='deer',fox=type==='fox',tail=type==='squirrel',ear=fox?.5:.24;
  return [ball(c,0,.51,0,.72,.73,1.08),ball(c,0,.89,.44,.76,.68,.67),
   ball(white,0,.787,.75,.39,.23,.27),ball(ink,0,.83,.89,.135),...eyes(.163,.96,.731),
   ...sides(s=>[...each(2,j=>post(s*.206,.24,(j-.5)*.59,.48,c,.16)),['k',c,.26,ear,.21,s*.23,1.21,.42,0,0,-s*.42],
    ...(antler?[['c',wood,.081,.69,.081,s*.19,1.48,.42,0,0,-s*.25],['c',wood,.081,.32,.081,s*.31,1.53,.42,0,0,-s*1.16]]:[])]),
   ['s',c,tail?.54:.28,tail?1.21:.7,.38,0,tail?.9:.55,-.6,tail?-.23:-.89],
   ...(i%2?[ball(white,0,.64,-.82,.24)]:[])]
 }
 const groups=[
  ['wood','squirrel','Red squirrel|Grey squirrel|Chipmunk|Pine marten',[0xce6a2b,0x929399,0xdd9e46,0x70432c]],
  ['wood','deer','Spotted deer|Roe deer|Elk|Fallow deer',[0xd98d49,0xb96627,0x855a46,0xf8c997]],
  ['field','fox','Red fox|Badger|Hedgehog|Raccoon',[0xf5822f,0x343440,0xba8b68,0x716366]],
  ['snow','fox','Arctic fox|Ermine|Snow hare|Lynx',[0xfffbee,0xceeff1,0xe0dae6,0xe2a558]],
  ['hill','wing','Golden eagle|Peregrine|Raven|Kestrel',[0xa76b32,0x647aaf,0x283140,0xba5024]],
  ['field','wing','Kingfisher|Sunbird|Oriole|Green parrot|Bullfinch',[0x1c90b3,0xd0438d,0xf7a521,0x6fc538,0xd04a31]],
  ['water','duck','Mallard|Duckling|White goose|Teal',[0x24a96e,0xffd32b,0xf9f9ee,0x228393]],
  ['field','bug','Monarch|Lime butterfly|Scarlet dragonfly|Luna moth|Violet swallowtail',[0xff6d24,0xbcf352,0xe73933,0xeefac6,0xb185e6]],
  ['rain','frog','Tree frog|Golden frog|Blue dart frog',[0x6ac839,0xffac18,0x268de8]],
  ['coast','crab','Fiddler crab|Ghost crab|Rock crab',[0xff5936,0xffeeda,0xaf464a]],
  ['sea','fin','Clownfish|Blue tang|Parrotfish|Butterflyfish|Lionfish',[0xff842c,0x2963fb,0x4ae8b4,0xffdc23,0xea5343]],
  ['sea','whale','Humpback whale',[0x4875a5]]
 ];
 const hints={wood:'Pine and oak woods',field:'Meadows and farms',hill:'Hilltops and quarries',snow:'Snowfields',water:'By the home shore',rain:'Grassy places in rain',coast:'Warm sandy shores',sea:'Off the home beach and coast'};
 const byArea={};
 for(const [area,type,names,colors] of groups){
  const keys=byArea[area]||(byArea[area]=[]);
  names.split('|').forEach((name,j)=>{
   const key='visitor'+spawn.length;
   GUIDE_BOOK[key]=[name,hints[area]];
   const parts=buildAnimal(type,colors[j],j);
   if(name==='Raccoon'||name==='Badger'){
    parts.push(...sides(s=>[ball(ink,s*.17,.95,.703,.35,.19,.15),ball(white,s*.173,.98,.792,.049)]))
   }
   if(name==='Hedgehog')parts.push(...each(17,k=>['k',0x845638,.193,.32,.18,.295*sin(k*2.4),.81+.04*sin(k),-.31+cos(k*1.66)*.26,-.36,0,-.49*sin(k*2.4)]));
   if(name.includes('deer'))parts.push(...sides(s=>each(5,k=>ball(white,.29*s,.63+sin(k)*.061,(k-2)*.154,.103))));
   if(name==='Snow hare')parts.push(...sides(s=>[['s',white,.15,.73,.19,.17*s,1.34,.4,0,0,-s*.13]]));
   if(type==='duck')parts.push(...sides(s=>[ball(amber,s*.12,.035,.15,.15,.12,.23)]));
   if(name.includes('dragonfly'))parts.push(ball(0xdd3b49,0,.01,-.48,.1,.12,.78));
   art[key]=WILD_ART[key]=parts;
   spawn.push(key);keys.push({key,type})
  })
 }
 const stripe=[0xf87d76,0xf7ad5b,0xffdf66,0x72df85,0x8dbafa,0xc89ce9];
 WILD_ART.bow=stripe.flatMap((color,i)=>each(18,j=>{const a=(j+.5)*Math.PI/18,r=4.7+i*.16;return box(color,r*Math.cos(a),r*Math.sin(a),0,.19,1.08,.11).concat(0,0,a)}));
 WILD_ART.creek=waterfall;WILD_ART.flowerShell=[['u',0xffdfa3,.5,.28,.41,0,.21,0,.6],ball(white,0,.32,0,.22)];
 WILD_ART.swirl=[['d',0x91ffe2,.32,1.99,.32],['d',0x90daf7,.26,1.54,.33,.26,.19,0]];
 WILD_ART.bunting=each(10,i=>['k',stripe[i%6],.52,.56,.14,(i-4.5)*.5,0,0,Math.PI]);
 WILD_ART.chimney=[ball(0xfdf4e2,0,0,0,.66,.62,.63)];
 WILD_ART.puff=[['s',0xf8faff,1,.34,1]];

 function visitors(put,S,look,pc,t,phase,rain,season,store,still,home){
  const night=phase>.715&&phase<.937;
  if(t<weather.prev)weather.until=0;weather.prev=t;
  if(rain>.5)weather.was=true;
  if(weather.was&&rain<.1){weather.was=false;weather.until=t+22}
  if(!night&&t<weather.until)put('bow',look.x-1,1.15,look.z-9,.08,Math.min(1,(weather.until-t)/1.8));
  if(night&&!still){
   const u=(t%17)/1.5;if(u<1)for(let i=0;i<9;i++)put('spark',look.x-8+15*u-i*.25,8-u*3+i*.05,look.z-6,0,(1-i/9)*sin(PI*u))
  }
  function show(area,x,z,seed=0){
   const a=byArea[area],sec=t+seed%13,idx=Math.floor(sec/16)%a.length,{key,type}=a[idx],v=sec%16;
   const k=Math.min(1,v*2,(16-v)*2),p=t*.55+seed;
   if(type==='wing')put(key,x+sin(p*.63)*5,4.1+.6*cos(p),z+cos(p*.63)*3,p*.63+H,.93*k,0,.18*sin(t*4));
   else if(type==='bug')put(key,x+sin(p)*2.4,1.66+.24*cos(p*5),z+cos(p)*2,p+H,1.15*k,0,.45*sin(10*t));
   else if(type==='fin'||type==='whale'||type==='duck'){
    const big=type==='whale',jump=type==='fin'?Math.max(0,sin(t*1.86))**7:0;
    const X=x+sin(p*.5)*4.4,Z=z+cos(p*.5)*.83;
    put(key,X,-1.26+(big?.13:jump*.94),Z,Math.atan2(4.4*cos(p*.5),-.83*sin(p*.5)),k*(big?2.37:1.06),-.24*jump);
    if(type==='duck')for(let j=1;j<4;j++)put(key,x+sin(p*.5-j*.31)*4.4,-1.26,z+cos(p*.5-j*.31)*.83,Math.atan2(4.4*cos(p*.5-j*.31),-.83*sin(p*.5-j*.31)),.58*k);
    if(big||jump>.4)put('ripple',X,-1.25,Z,0,big?3:1.1)
   }else put(key,x+sin(p)*1.8,.1+(type==='frog'?.55:.13)*Math.max(0,sin(4*p))**2,z+cos(p)*.44,1.35*cos(p),k*(type==='deer'?1.22:.94))
  }
  for(const id in PLOTS){
   if(!S.own[id])continue;const [x,z]=pc(id);if(Math.abs(look.x-x)>26||Math.abs(look.z-z)>30)continue;
   const seed=Math.abs(x+z*2);
   if(woods.includes(id))show('wood',x+5,z+4,seed);
   if(!sea.includes(id)&&id!=='snow')show('field',x-3.6,z-3,seed);
   if(rain>.35)show('rain',x+2,z+2,seed);
   if(sea.includes(id)){
    show('coast',x+5,z+8,seed);
    for(let i=0;i<7;i++)put('flowerShell',x-9+i*2.86,.06,z+9.7+.4*sin(i),i,.83)
   }
   if(id==='snow'){
    show('snow',x-3,z+4,seed);
    if(night)for(let i=0;i<36;i++)put('swirl',x+i*.37-6,4+.72*sin(t+i*.36),z-8,0,1.45+.46*sin(i+t),0,.26);
   }
   if(hills.includes(id)){
    show('hill',x,z-1,seed);
    put('creek',x+9,.06,z-7,0,1.36);
    for(let i=0;i<9;i++)put('bead',x+8.43+.15*i,.51+2.23*(1-(t*1.42+i*.31)%1),z-7.4,0,1.2)
   }
   if(id==='home'){
    if(phase>.65&&phase<.94)for(let j=0;j<5;j++)put('pollen',-10+sin(t+j*3.3)*1.7,1.8+.76*sin(t*2+j),6.2+.53*sin(j+2*t),0,.76+.29*cos(j+t));
    show('sea',x,z+16);show('water',x-4,z+13.7,9);
    if(S.haven.skin&&S.haven.gifts.includes('market')&&store)put('bunting',store.cx,2.52,store.cz+1.12);
    if(S.home>0)for(let j=0;j<4;j++){
     const v=(t*.3+j*.25)%1;
     put('chimney',-11+v,3.35+v*2.8,4.1,0,sin(PI*v)*.77)
    }
    if(season===3)put('puff',-10.2,3.1,4.3,0,2.16);
    if(S.haven.gifts.includes('sanctuary'))for(let i=0;i<4;i++)put('visitor'+(25+i),-6+3*sin(t+i*2),1.36+.27*cos(i+t*3),9.97+.56*sin(i*2+t),t,1,0,sin(t*9+i)*.55);
   }
   if(season===1)for(let i=0;i<2;i++)put('visitor27',x+2.6*sin(t*1.21+i),1.58+.36*cos(t+i*2),z+3.4*cos(t*.91+i),t,1.08,.11,sin(t*13)*.32);
   if(season===0||season===2)for(let i=0;i<10;i++)put(season===0?'petal':'fallen',x-7+i*1.52,.117,z+.97+sin(i*8)*.25,t*.04+i,.76,.7)
  }
 }
 return {visitors}
})();
