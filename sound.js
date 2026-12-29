// Short Foley clips, resonant taps and synthesized ambience. Prepare the
// buffers once, then vary timing, level and pitch while the player moves.
function valleySound(){
 let ac,master,clips,enabled=true,rainGain,seaGain;
 let mood='custom',rainMix=-1,seaMix=-1;
 function preset(name){mood=name;rainMix=seaMix=-1}
 const rate=24000,pan=[];
 function buffer(length,sampleRate=rate){
  return ac?ac.createBuffer(1,length,sampleRate):new AudioBuffer({numberOfChannels:1,length,sampleRate});
 }
 // Three groups with their own volume.
 const vol={music:.4,nature:.8,work:.8},bus={};
 const last={},chain={};
 const tau=Math.PI*2;
 function sample(seconds,fn){
  const b=buffer(Math.ceil(rate*seconds));
  const data=b.getChannelData(0);
  for(let i=0;i<data.length;i++){
   const t=i/rate;
   const edge=Math.min(1,t*1000,(seconds-t)*180);
   data[i]=fn(t)*edge;
  }
  return b;
 }
 // The bundled effects are already cut, de-clicked and mixed. Decode once
 // while the title is up, keeping the first gesture free of synthesis.
 function foley(bank,sr){
  for(const name in bank){
   const bytes=atob(bank[name]),b=buffer(bytes.length/2,sr),a=b.getChannelData(0);
   for(let i=0;i<a.length;i++){
    const v=bytes.charCodeAt(i*2)|(bytes.charCodeAt(i*2+1)<<8);
    a[i]=(v<<16>>16)/32768;
   }
   clips[name]=b;
  }
 }
 function pop(f){
  return sample(.12,t=>.39*Math.sin(tau*f*(t+.026*Math.exp(-t*26)))*Math.exp(-32*t));
 }
 function bell(f){
  return sample(.34,t=>{
   const main=.24*Math.sin(tau*f*t)*Math.exp(-t*14);
   const edge=.09*Math.sin(tau*f*2.43*t)*Math.exp(-t*40);
   return (main+edge)*Math.min(1,420*t);
  });
 }
 // Very quiet wind in the leaves. Use a filtered loop with a slow gain
 // envelope rather than creating new sound sources on each game frame.
 let breeze,nextCall=3,coast=false;
 function ambience(){
  let low=0,mid=0;
  // Blend the end of the noise into its start. A plain fade at the edges
  // leaves a small gap that can be heard each time the loop comes round.
  const length=rate*4,blend=Math.floor(rate*.5);
  const noise=new Float32Array(length+blend);
  for(let i=0;i<noise.length;i++){
   const v=Math.random()*2-1,t=i/rate;
   low+=.028*(v-low);mid+=.115*(v-mid);
   noise[i]=(.78*low+.22*mid)*(.8+.15*Math.sin(tau*t*.5)+.05*Math.sin(tau*t*.75));
  }
  const bed=buffer(length),data=bed.getChannelData(0);
  for(let i=0;i<length;i++){
   const k=i/blend;
   data[i]=k<1?noise[i]*Math.sqrt(k)+noise[length+i]*Math.sqrt(1-k):noise[i];
  }
  clips.wind=bed;
  // A short flutter of air as the courier slows down, with no sustained motor noise.
  let rotor=0;
  clips.air=sample(.52,t=>{
   rotor+=.16*(Math.random()*2-1-rotor);
   return rotor*.43*Math.sin(Math.PI*t/.52)**2*(.8+.2*Math.cos(tau*(35*t-14*t*t)));
  });
  // Soft rain: brighter noise with small random drops.
  const wet=buffer(rate*3),drops=wet.getChannelData(0);let a=0,b=0,tick=0;
  for(let i=0;i<drops.length;i++){const v=Math.random()*2-1;a+=.32*(v-a);b+=.05*(a-b);if(Math.random()<.0009)tick=.5+Math.random()*.5;tick*=.985;drops[i]=(a-b)*.5+tick*v*.16}
  for(let i=0,n=Math.floor(rate*.2);i<n;i++){const k=i/n;drops[i]=drops[i]*Math.sqrt(k)+drops[drops.length-n+i]*Math.sqrt(1-k)}
  clips.rain=wet;
  clips.call=sample(.235,t=>{
   const trill=1560*t+256*t*t+4*Math.sin(24*t);
   return Math.sin(tau*trill)*Math.sin(Math.PI*t/.235)**2*.065;
  });
  let wash=0;
  // A soft wooden train whistle: two notes with a little breath, heard from far away.
  clips.whistle=sample(1.1,t=>(.16*Math.sin(tau*440*t)+.12*Math.sin(tau*554.4*t)+.02*(Math.random()*2-1))*Math.min(1,t*14)*Math.exp(-Math.max(0,t-.45)*6));
  // The horn of the cargo ship: one deep, round note.
  clips.horn=sample(1.9,t=>(.2*Math.sin(tau*116.5*t)+.1*Math.sin(tau*233*t)+.05*Math.sin(tau*174.6*t))*Math.min(1,t*5)*Math.exp(-Math.max(0,t-1)*4));
  // A camera shutter: two short, dry ticks.
  clips.shutter=sample(.16,t=>(Math.random()*2-1)*.3*(Math.exp(-t*90)+(t>.075?Math.exp(-(t-.075)*110):0)));
  // Fireworks far away: a soft thump, then a quiet crackle. The camp fire crackles in the same way, but closer and softer.
  clips.firework=sample(1.3,t=>.42*Math.sin(tau*(62-18*t)*t)*Math.exp(-t*9)+(t>.16&&Math.random()<.02*Math.exp(-(t-.16)*2.6)?(Math.random()*2-1)*.5:0));
  clips.ember=sample(.12,t=>(Math.random()*2-1)*.5*Math.exp(-t*95));
  clips.splash=sample(.47,t=>{
   wash+=.28*(Math.random()*2-1-wash);
   return wash*.47*Math.exp(-6*t)+.064*Math.sin(tau*(410*t+460*t*t))*Math.exp(-13*t);
  });
 }
 // Slow music: a thumb piano wandering over four warm chords. It never repeats exactly.
 const CHORDS=[[0,4,7,12,14],[-3,0,4,9,12],[-7,0,5,9,12],[-5,2,7,11,14]],tone=n=>Math.pow(2,n/12);
 let nextNote=0,beat=0;
 function music(){
  if(!enabled||!ac||!clips||ac.state!=='running'||vol.music<=0)return;
  const now=ac.currentTime;if(nextNote<now)nextNote=now+.3;
  while(nextNote<now+.6){
   const chord=CHORDS[Math.floor(beat/8)%4],at=nextNote-now,first=beat%8===0;
   if(first)[0,1,2].forEach(i=>play(clips.pad,.3,tone(chord[i]),at,bus.music));
   if(first||Math.random()<.52)play(clips.thumb,(first?.5:.3)+Math.random()*.12,tone(chord[Math.random()*chord.length|0]+(Math.random()<.25?12:0)),at+Math.random()*.03,bus.music);
   nextNote+=.66;beat++;
  }
 }
 let woodTake=0;
 function outdoors(t,shore,night,rain=0){
  if(!enabled||!ac||!breeze||ac.state!=='running')return;
  music();
  const wet=mood==='rain'?Math.max(.72,rain):rain;
  const waves=mood==='ocean'?1:shore?.78:0;
  if(Math.abs(wet-rainMix)>.02||wet!==rainMix&&(wet===0||wet===1)){
   rainMix=wet;rainGain.gain.setTargetAtTime(wet*.34,ac.currentTime,.55);
  }
  if(seaMix!==waves){seaMix=waves;seaGain.gain.setTargetAtTime(waves*.115,ac.currentTime,.65)}
  if(coast!==shore){
   coast=shore;breeze.gain.setTargetAtTime(shore?.115:.067,ac.currentTime,.65);
  }
  if(t<nextCall&&nextCall-t<18)return;
  nextCall=t+7+Math.random()*7;
  if(night||wet>.3||mood==='sleep')return;
  const pitch=(shore?.79:1)+Math.random()*.22;
  play(clips.call,.37,pitch,0,bus.nature);
  play(clips.call,.26,pitch*1.12,.27,bus.nature);
 }
 function open(){
  if(ac)return;
  const Audio=window.AudioContext||window.webkitAudioContext;
  if(!Audio)return;
  ac=new Audio({latencyHint:"interactive"});
  const compressor=ac.createDynamicsCompressor();
  compressor.threshold.value=-14;compressor.ratio.value=5;
  master=ac.createGain();master.gain.value=enabled?.76:0;
  master.connect(compressor);compressor.connect(ac.destination);
  for(const k in vol){bus[k]=ac.createGain();bus[k].gain.value=level(k);bus[k].connect(master)}
  if(!clips)prepare();
  // Shared spatial buses keep the stereo movement subtle on headphones.
  for(const p of [-.34,0,.34]){
   if(!p||!ac.createStereoPanner){pan.push(bus.work);continue}
   const node=ac.createStereoPanner();node.pan.value=p;node.connect(bus.work);pan.push(node);
  }
  const stream=ac.createBufferSource();stream.buffer=clips.brook;stream.loop=true;brookGain=ac.createGain();brookGain.gain.value=0;stream.connect(brookGain);brookGain.connect(bus.nature);stream.start();
  const src=ac.createBufferSource();src.buffer=clips.wind;src.loop=true;
  breeze=ac.createGain();breeze.gain.value=.067;
  src.connect(breeze);breeze.connect(bus.nature);src.start();
  const waves=ac.createBufferSource();waves.buffer=clips.shore;waves.loop=true;
  seaGain=ac.createGain();seaGain.gain.value=0;waves.connect(seaGain);seaGain.connect(bus.nature);waves.start();
  const pour=ac.createBufferSource();pour.buffer=clips.rain;pour.loop=true;pour.loopEnd=2.8;
  rainGain=ac.createGain();rainGain.gain.value=0;pour.connect(rainGain);rainGain.connect(bus.nature);pour.start();
 }
 function prepare(){
  if(clips||(!ac&&typeof AudioBuffer==='undefined'))return;
  clips={pop:pop(690),thud:pop(323),
   thumb:sample(1.5,t=>.3*Math.sin(tau*261.6*t)*Math.exp(-t*3.6)+.09*Math.sin(tau*784.8*t)*Math.exp(-t*9)+.05*Math.sin(tau*1412*t)*Math.exp(-t*26)),
   pad:sample(6,t=>(.1*Math.sin(tau*130.8*t)+.06*Math.sin(tau*131.4*t)+.03*Math.sin(tau*261.6*t))*Math.sin(Math.PI*t/6)**1.4),
   note:bell(523),pick:pop(940),
   // A mallet on timber: short, dry and warm, so a run of taps stays pleasant.
   tap:sample(.16,t=>.34*Math.sin(tau*(392+90*Math.exp(-t*90))*t)*Math.exp(-t*44)+.2*Math.sin(tau*171*t)*Math.exp(-t*30)+.05*(Math.random()*2-1)*Math.exp(-t*190))};
  try{foley(valleyFoley,rate);foley(fieldSounds,16000);foley(gardenSounds,16000);ambience()}catch(e){clips=null;throw e}
 }
 function wake(){
  try{
   open();
   if(ac&&ac.state==='suspended')ac.resume().catch(()=>{});
  }catch(e){console.warn('Audio unavailable',e)}
 }
 // Volumes run from 0 to 1. The default of the older sounds is their volume from before.
 const level=k=>k==='music'?vol[k]*1.1:vol[k]*vol[k]*1.5625;
 function setVolume(k,v){vol[k]=v;if(bus[k])bus[k].gain.setTargetAtTime(level(k),ac.currentTime,.05)}
 function setEnabled(on){
  enabled=!!on;
  if(master)master.gain.setTargetAtTime(enabled?.76*fadeMix:0,ac.currentTime,.006);
 }
 // Muting alone keeps the audio thread busy while the app is in the background.
 function pause(hidden){
  if(ac)(hidden?ac.suspend():ac.resume()).catch(()=>{});
 }
 let detail={},strength=1,brookGain,brookMix=-1,fadeMix=1;
 function settings(c){detail=c||{}}
 function fade(k=1){
  if(!master||fadeMix===k)return;fadeMix=k;master.gain.setTargetAtTime(enabled?.76*k:0,ac.currentTime,.17)
 }
 function brook(v){
  if(!brookGain||Math.abs(v-brookMix)<.012&&v!==0||v===brookMix)return;
  brookMix=v;brookGain.gain.setTargetAtTime(v*.65,ac.currentTime,.38)
 }
 function gardenSound(k,v=1,side=0){
  if(!enabled||!ac||!clips||ac.state!=='running'||!v)return;
  const def={chime:['bamboo1',.46],fountain:['cup',.28],falls:['bubble',.25],birds:['call',.33],shells:['shell',.28],firepit:['ember',.38],hive:['brush',.18],moon:['dew',.16],cricket:['call',.14],roof:['dew',.16],pond:['bubble',.25]};
  if(!def[k])return;
  const [clip,level]=def[k];
  const dest=side&&ac.createStereoPanner?ac.createStereoPanner():bus.nature;
  if(dest!==bus.nature){dest.pan.value=Math.max(-.65,Math.min(.65,side));dest.connect(bus.nature)}
  const rate=k==='cricket'?1.47:k==='roof'?.54:k==='hive'?.43:.88+Math.random()*.21;
  play(clips[clip],level*v,rate,0,dest);
  if(k==='chime'||k==='cricket'||k==='birds')play(clips[k==='chime'?'bamboo2':clip],level*v*.62,rate*1.15,.18,dest)
 }
 function play(buffer,gain,rate=1,delay=0,to=bus.work){
  const node=ac.createBufferSource(),volume=ac.createGain();
  node.buffer=buffer;node.playbackRate.value=rate;volume.gain.value=gain*(to===bus.work||pan.includes(to)?strength:1);
  node.connect(volume);volume.connect(to);
  node.start(ac.currentTime+delay);
 }
 const scale=[1,1.12246,1.25992,1.49831,1.68179,2];
 function sfx(k,side=0,level=1){
  if(!enabled||!ac||!clips||ac.state!=='running')return;
  if(vol.work===0&&k!=='splash'&&k!=='ember'&&k!=='firework')return;
  const t=ac.currentTime,elapsed=t-(last[k]??-5);
  if(elapsed<(k==='wood'?.048:k==='catch'?.074:k==='till'?.115:k==='pay'?.115:k==='no'?1:.062))return;
  last[k]=t;
  chain[k]=elapsed<.65?(chain[k]+1)%scale.length:0;
  const pitch=scale[chain[k]],jitter=.96+Math.random()*.08;
  const lane=pan[side<-.25?0:side>.25?2:1];
  const kind=/^(coin|payout)$/.test(k)?'coins':/^(till|air|bundle|finish)$/.test(k)?'sales':/^(wood|bamboo|frost|wheat|fruit|stone|gem|leaf|sand|catch|mow|snow|polish)$/.test(k)?'harvest':'other';
  strength=(detail[kind]??1)*(detail.soft?.69:1);if(!strength&&kind!=='other')return;
  switch(k){
   case 'firework':if(mood==='sleep')return;play(clips.firework,.34,jitter,0,bus.nature);break;
   case 'ember':play(clips.ember,.1+Math.random()*.16,.6+Math.random()*.9,0,bus.nature);break;
   case 'horn':if(elapsed>1)play(clips.horn,.42,.99,0);break;
   case 'shutter':play(clips.shutter,.5,1,0);break;
   case 'whistle':if(elapsed>1){play(clips.whistle,.3,.99,0);play(clips.whistle,.36,.99,.55)}break;
   case 'splash':if(elapsed>1)play(clips.splash,.41,jitter,0,bus.nature);break;
   case 'bamboo':play(clips['bamboo'+(chain[k]%3)],.49,jitter,0,lane);play(clips.cup,.21,jitter*.84,.083,lane);break;
   case 'frost':play(clips.pine1,.39,.77*jitter,0,lane);play(clips.brush,.25,.61,.052,lane);break;
   case 'mow':case 'wheat':case 'snow':play(clips.brush,.26,k==='snow'?.6:k==='mow'?.79:1.09,0,lane);play(clips.rustle,.13,jitter,.052,lane);break;
   case 'polish':play(clips.rustle,.19,.62*jitter,0,lane);break;
   case 'finish':play(clips.cup,.35,.69,0,lane);play(clips.coin0,.32,.81,.037,lane);break;
   case 'wood':
    // Move through takes even on widely spaced trees. A quiet rustle trails the split.
    woodTake=(woodTake+1+(Math.random()<.21?1:0))%3;
    play(clips['pine'+woodTake],elapsed<.13?.41:.6,jitter*.92,0,lane);
    if(elapsed>.16)play(clips.brush,.152,.89+jitter*.17,.04,lane);
    else play(clips.snap,.14,.81*jitter,.018,lane);
    break;
   case 'catch':play(clips.catch,.31,jitter*(.93+.028*chain[k]),0,lane);break;
   case 'fruit':play(clips[chain[k]%2?'dew':'juice'],.47,jitter*(1+.04*chain[k]),0,lane);play(clips.rustle,.115,1.3,.04,lane);break;
   case 'leaf':play(clips.pluck,.42,jitter,0,lane);play(clips.brush,.22,jitter*1.32,.015,lane);break;
   case 'stone':case 'gem':
    play(clips.stone,.62,jitter*(k==='gem'?1.22:.76),0,lane);play(clips.clink,.28,jitter,.045,lane);
    if(k==='gem')play(clips.note,.31,jitter*1.82,.025,lane);break;
   case 'sand':play(clips.rustle,.3,jitter*.74,0,lane);break;
   case 'step':case 'stepSand':case 'stepSnow':case 'stepBoard':
    play(k==='stepBoard'?clips.tap:k==='stepSnow'?clips.brush:k==='stepSand'?clips.rustle:clips.wrap,
     k==='stepBoard'?.14:.105,jitter*(k==='stepBoard'?.59:k==='stepSnow'?1.25:.81),0,lane);break;
   case 'bloom':play(clips.brush,.17,.91);play(clips.dew,.27,.83,.035);play(clips.juice,.24,1.18,.16);break;
   case 'rod':play(clips.rustle,.16,1.32);play(clips.splash,.35,jitter,.09,bus.nature);play(clips.bubble,.29,.91,.24);break;
   case 'air':play(clips.air,.56,jitter,0,pan[2]);break;
   case 'bundle':play(clips.bundle,.79,jitter,0,lane);break;
   case 'till':play(clips.wrap,.27*level,.87*jitter,0,lane);play(clips['till'+(chain[k]%2)],.66*level,jitter,.034,lane);break;
   case 'pick':play(clips.pick,.38,pitch*.89);break;
   case 'drop':play(clips.thud,.75,jitter);play(clips.pop,.25,jitter,.035);break;
   case 'coin':case 'payout':{
    // Cap the rise and soften fast runs. A sale has already sounded the till.
    const step=chain[k]%5;
    play(clips['coin'+(step%2)],(k==='payout'?.43:elapsed<.12?.56:.82),[1,1,1.2599,1.335,1.4983][step]*jitter,0,lane);
    break;
   }
   case 'hammer':play(clips.tap,.48,[1,1.06,.94,1.12][chain[k]%4]*jitter);break;
   case 'reveal':[1,1.26,1.5,1.89,2.52].forEach((p,i)=>play(clips.note,.62,p,i*.085));play(clips.splash,.2,.55);break;
   case 'pay':play(chain[k]%2?clips.tap:clips.catch,.31,jitter*(.77+.036*chain[k]));break;
   case 'no':play(clips.thud,.44,.67);break;
   case 'build':case 'up':
    (k==='build'?[1,1.26,1.5,2]:[1.26,1.68]).forEach((p,i)=>play(clips.note,.89,p,i*.065));
    break;
  }
 }
 return {prepare,wake,setEnabled,setVolume,pause,sfx,outdoors,preset,brook,gardenSound,settings,fade};
}
