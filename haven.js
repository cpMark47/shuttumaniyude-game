// Progress is a small, versioned extension of the original farm save.
const Haven=(()=>{
 const sounds={chime:'Wooden chime',fountain:'Bamboo fountain',pond:'Lily pond',birds:'Bird feeder',falls:'Waterfall',firepit:'Campfire',hive:'Meadow bees',shells:'Shell mobile',moon:'Moon lantern'};
 const themes={cottage:['Rainy cottage','rain','dusk','rain','home'],ocean:['Ocean sunset','ocean','dusk','sun','beach'],morning:['Morning forest','custom','sun','sun','deep'],winter:['Winter evening','sleep','dusk','snow','snow'],midnight:['Midnight garden','sleep','night','sun','garden'],pure:['Pure ASMR','pure','auto','auto','']};
 const tasks={fish:['Fishing','a_fish','Tap the water to cast. Tap again at the ripple.'],clean:['River cleaning','guide_turtle','Sweep the leaves away to reveal the stream'],mow:['Lawn mowing','wheat','Drag over the tall grass to cut a soft trail'],fruit:['Fruit picking','apple','Brush through the fruit to fill your basket'],snow:['Snow clearing','n_frostpine','Sweep away the snow to uncover the path'],grow:['Flower watering','rose','Water the buds with your finger'],feed:['Animal feeding','a_hen','Tap to scatter seed for the farm animals'],polish:['Gem polishing','n_crystal','Rub away the rough coat to uncover a gem'],sand:['Sand garden','n_palm','Drag to rake ripples across the sand'],tank:['My aquarium','guide_koi','Feed your fish and decorate their home'],room:['My cottage','home2','Tap a button below to change its colour']};
 const fishNames=['Sun carp','Blue tang','Peach gourami','Ruby tetra','Jade goby','Dawn goldfish','Tiger barb','Moon discus','Silver danio','Royal gramma','Honey guppy','Midnight betta'];
 const gifts=[
 ['chime','Sell a plank',s=>s.stat.planks>0],['hive','Grow all 24 flowers',s=>s.garden>=384],
 ['fountain','Photograph a koi or catch a fish',s=>s.album.includes('koi')||s.haven.fish.length],
 ['birds','Sell fruit or pick a basket',s=>s.haven.fruit>0||s.own.orchard],
 ['moon','Photograph an owl',s=>s.album.includes('owl')],
 ['shells','Visit the harbour or spot a dolphin',s=>s.own.harbor||s.album.includes('dolphin')],
 ['gold','Golden axe · Gather 100 plants or trees',s=>(s.stat.cut||0)+s.endless>=100],
 ['market','Festival stall · Serve 100 customers',s=>s.haven.buyers>=100],
 ['sanctuary','Butterfly garden · Grow 24 flowers',s=>s.garden>=384],
 ['tank','Coral reef · Complete your aquarium',s=>s.haven.fish.length===fishNames.length]];
 const defaults=()=>({v:1,auto:'off',project:'',allow:[],volumes:{},layouts:[null,null,null],fish:[],records:{},fruit:0,buyers:0,
  soft:0,harvest:1,coins:1,sales:1,garden:0,crew:'normal',minutes:0,drift:0,lock:0,hide:0,place:'',fav:[],scenes:[null,null,null],home:[0,0,0,0],tank:[0,0,0],routes:0,stamp:'',days:0,
  gifts:[],claimed:[],daily:'',today:0,photos:[],merchant:0,autoCount:0,notes:[],variety:[],skin:1,activity:'',play:0});
 const range=(n,max=1)=>Math.max(0,Math.min(max,Number.isFinite(n)?n:0));
 const valid=(o,k)=>typeof k==='string'&&Object.prototype.hasOwnProperty.call(o,k);
 function read(raw){
  const d=defaults(),r=raw||{};
  for(const k in d)if(typeof d[k]==='number')d[k]=range(r[k]??d[k],['harvest','coins','sales'].includes(k)?1:1e9);
  if(['store','sell','both'].includes(r.auto))d.auto=r.auto;
  if(['rest','work'].includes(r.crew))d.crew=r.crew;
  if(valid(PLOTS,r.place))d.place=r.place;
  for(const k of ['stamp','daily','project','activity'])if(typeof r[k]==='string')d[k]=r[k].slice(0,64);
  const list=(a,f)=>Array.isArray(a)?[...new Set(a.filter(f))]:[];
  d.allow=list(r.allow,k=>valid(ITEMS,k));d.fav=list(r.fav,k=>valid(PLOTS,k));
  d.gifts=list(r.gifts,k=>gifts.some(a=>a[0]===k));d.fish=list(r.fish,k=>Number.isInteger(k)&&fishNames[k]);
  d.variety=list(r.variety,k=>typeof k==='string'&&k.length<30).slice(-100);
  d.claimed=list(r.claimed,k=>typeof k==='string'&&k.length<50).slice(-60);
  for(const k in tasks)d.records[k]=range(r.records?.[k],1e9);
  for(const k in sounds)d.volumes[k]=range(r.volumes?.[k]??.75);
  for(const k of ['home','tank'])d[k]=d[k].map((_,i)=>range(r[k]?.[i],5)|0);
  for(let i=0;i<3;i++){
   const l=r.layouts?.[i];if(Array.isArray(l)&&l.length===9)d.layouts[i]=l.map(k=>valid(ORNAMENTS,k)?k:'');
   const scene=r.scenes?.[i];
   if(scene&&typeof scene==='object')d.scenes[i]={
    place:valid(PLOTS,scene.place)?scene.place:'',drift:!!scene.drift,still:!!scene.still,
    vol:['music','nature','work'].map((_,j)=>range(scene.vol?.[j])),
    light:['auto','sun','dusk','night'].includes(scene.light)?scene.light:'auto',
    weather:['auto','sun','rain','snow','mist'].includes(scene.weather)?scene.weather:'auto',
    mix:['pure','rain','ocean','sleep','bright'].includes(scene.mix)?scene.mix:'custom'};
  }
  if(Array.isArray(r.photos))d.photos=r.photos.filter(v=>typeof v==='string'&&v.length<24000&&/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(v)).slice(0,6);
  return d
 }
 function earn(s,show){
  for(const [k,,test] of gifts)if(!s.haven.gifts.includes(k)&&test(s)){
   s.haven.gifts.push(k);if(show)show((sounds[k]||({gold:'Golden axe',market:'Festival stall',sanctuary:'Butterfly garden',tank:'Coral reef'})[k])+' unlocked')
  }
 }
 const locked=(s,k)=>gifts.some(q=>q[0]===k)&&!s.haven.gifts.includes(k);
 const date=()=>new Date().toDateString();
 function day(s){
  const h=s.haven;if(h.daily!==date()){h.daily=date();h.today=0;h.days++;h.merchant=h.days%4}
 }
 const elem=(tag,text,cls)=>{const b=document.createElement(tag);if(text!==undefined)b.textContent=text;if(cls)b.className=cls;return b};
 const group=(...els)=>{const d=elem('div',undefined,'hvGroup');d.append(...els);return d};
 function button(name,fn,id){
  const b=elem('button',name,'hvButton');if(id)b.id=id;b.onclick=fn;return b
 }
 function select(label,initial,pairs,fn,id){
  const l=elem('label',label,'pref'),el=elem('select');if(id)el.id=id;
  for(const [value,text] of pairs)el.add(new Option(text,value));el.value=String(initial);
  el.onchange=()=>fn(el.value);l.append(el);return l
 }
 function slider(label,v,fn,preview){
  const l=elem('div',undefined,'hvSlider'),b=button(label,preview),r=elem('input');
  r.type='range';r.value=v*100;r.setAttribute('aria-label',label);r.oninput=()=>fn(+r.value/100);r.onchange=preview;l.append(b,r);return l
 }
 function stamp(box,{S,KEY,save,review,toast}){
  const h=elem('section',undefined,'hvSaves'),p=elem('p','Autosave keeps this game on this device. Save Now also keeps your last three manual saves here.','valleyNote');
  h.append(button('Save Now',()=>{save();box.querySelector('#transfer')?.refresh?.(FarmTransfer.encode(S));h.remove();stamp(box,{S,KEY,save,review,toast})},'saveAgain'),p);
  for(const [,d] of entries(KEY)){
   const n=Object.keys(PLOTS).filter(k=>d.own[k]).length;
   h.append(button(new Date(d.at).toLocaleString()+' · '+n+(n===1?' land':' lands')+' · Review',()=>review(d)))
  }
  box.insertBefore(h,box.querySelector('#transfer'))
 }
 function entries(key){
  const a=[];
  for(let i=0;i<3;i++)try{
   const code=localStorage.getItem(key+'-manual-'+i);
   if(code){const d=JSON.parse(code);if(d.v===1&&d.own?.home)a.push([code,d,i])}
  }catch(_){}
  return a.sort((a,b)=>b[1].at-a[1].at)
 }
 function checkpoint(key,S){
  const a=entries(key),slot=[0,1,2].find(i=>!a.some(t=>t[2]===i))??a[2][2],code=JSON.stringify(S);
  localStorage.setItem(key+'-manual-'+slot,code);
  return localStorage.getItem(key+'-manual-'+slot)===code
 }
 function audioPanel(box,s,sound,save){
  const h=s.haven;
  box.append(elem('h3','ASMR · tap to listen'));
  for(const [k,n,fx] of [['harvest','Harvest','wood'],['coins','Coins','coin'],['sales','Sales','till']])
   box.append(slider(n,h[k],v=>h[k]=v,()=>{save();sound.sfx(fx)}));
  box.append(select('Sharp sounds',h.soft,[[0,'Natural'],[1,'Softer']],v=>{h.soft=+v;save()}));
 }
 function page(page,box,card,note,api){
  const {S,open,save,toast,go,audio,calm,pin}=api,h=S.haven;
  const heading=t=>box.append(elem('h3',t));
  const set=(k,v)=>{h[k]=v;save()};
  const switcher=(key,name,opts)=>box.append(select(name,h[key],opts,v=>set(key,+v)));
  if(page==='play'){
   for(const [k,[title,pic,info]] of Object.entries(tasks)){
    card(k,pic,title,info,()=>go(k))
   }
  }else if(page==='gardenMix'){
   card('edit','decor_arch','Plant your garden','Place or clear objects and listen as you go',()=>go('garden'));
   switcher('garden','Hear on farm',[[0,'Garden only'],[1,'Everywhere']]);
   heading('Sound objects · tap to preview');
   for(const [k,title] of Object.entries(sounds)){
    if(locked(S,k)){note(title+' · '+gifts.find(q=>q[0]===k)[1]);continue}
    box.append(slider(title,h.volumes[k]??.75,v=>h.volumes[k]=v,()=>{save();audio.gardenSound(k,h.volumes[k]??.75)}))
   }
   heading('Three arrangements');
   for(let i=0;i<3;i++){
    const use=button('Use '+(i+1),()=>{S.decor=h.layouts[i].slice();save();go('garden')});use.disabled=!h.layouts[i];
    const b=button('Save '+(i+1),()=>{if(h.layouts[i]&&!b.dataset.ok){b.dataset.ok='y';b.textContent='Replace?';return}h.layouts[i]=S.decor.slice();save();open('gardenMix')});
    box.append(group(b,use))
   }
  }else if(page==='rewards'){
   const key=h.daily;
   const offer=[['apple','Orchard visitor'],['log','Carpenter'],['plank','Cabin maker'],['fish','Fishmonger']][h.merchant];
   const done=h.claimed.includes(key);
   heading('A little something each day');
   note('Gather, sell or play at your pace. Skip a day freely. Your keepsakes stay yours.');
   const prize=button(done?'Gift collected':h.today>=12?'Collect 12 petals':Math.floor(h.today)+' / 12 actions',()=>{
    if(h.today<12||h.claimed.includes(key))return;h.claimed.push(key);S.garden+=12;audio.sfx('bloom');save();open('rewards')
   });prize.disabled=done||h.today<12;box.append(prize);
   card('visitor',offer[0],offer[1],'Sell '+ITEMS[offer[0]].n.toLowerCase()+' today for 20% extra · '+(h.stamp===key?'Active':'Tap to welcome'),()=>{set('stamp',key);open('rewards')});
   heading('Keepsakes · '+h.gifts.length+' / '+gifts.length);
   for(const [k,hint] of gifts)note((h.gifts.includes(k)?'✓ ':'○ ')+(sounds[k]?sounds[k]+' · ':'')+hint);
   switcher('skin','Wear rewards',[[0,'Original'],[1,'Show rewards']]);
   heading('Aquarium · '+h.fish.length+' / '+fishNames.length);
   note(h.fish.map(i=>fishNames[i]).join(' · ')||'Cast a line in Fishing to meet your first fish.');
   card('tank','a_fish','My aquarium','Visit and feed your fish',()=>go('tank'));
   heading('Nature journal · '+h.variety.length);
   note(h.variety.join(' · ')||'Collect flowers, trees and polished gems in the activities.');
   heading('Pastimes');
   for(const k in tasks)if(h.records[k])note(tasks[k][0]+' · '+h.records[k].toLocaleString())
  }else if(page==='ambience'){
   card('start','decor_pond','Start Relax','Use the light, sound and view selected below',()=>calm());
   heading('Your favourite views');
   for(let i=0;i<3;i++){
    const p=h.scenes[i],use=button(p?'Play '+(i+1)+' · '+(PLOTS[p.place]?.n||'Here'):'Empty',()=>calm(null,p));
    use.disabled=!p;
    box.append(group(button('Save '+(i+1),()=>{
     h.scenes[i]={place:h.place,drift:h.drift,still:S.comfort.still,vol:Object.values(S.vol),mix:S.comfort.mix,light:S.comfort.light,weather:S.comfort.weather};
     save();open('ambience')
    }),use))
   }
   heading('Choose a scene');
   for(const [id,[title,,light,weather,plot]] of Object.entries(themes))
    card(id,({cottage:'home1',ocean:'r_boat',morning:'n_pine',winter:'n_frostpine',midnight:'decor_moon',pure:'decor_chime'})[id],title,(S.own[plot]?PLOTS[plot].n+' · ':'')+({sun:'Clear',snow:'Snow',rain:'Rain',auto:'Natural'}[weather]),()=>calm(id))
  }
 }
 return {page,read,defaults,checkpoint,stamp,earn,day,date,locked,select,button,group,elem,tasks,sounds,fishNames,themes,audioPanel}
})();
