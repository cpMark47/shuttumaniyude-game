// ---------- Weather and seasons. Both only ever help: nothing is lost, and nothing gets cheaper ----------
// A season lasts three game days. Goods in season grow 50% faster and sell for 15% more.
const SEASONS=[
 {n:'Spring',goods:['rice','carrot','egg','strawberry','rose'],t:'Rice, carrots, strawberries, roses and eggs',tint:0xfffaff,bit:'petal'},
 {n:'Summer',goods:['corn','coconut','honey','mango'],t:'Corn, coconuts, mangoes and honey',tint:0xfff4dc,bit:''},
 {n:'Autumn',goods:['wheat','apple','grape'],t:'Wheat, apples and grapes',tint:0xffe6c8,bit:'fallen'},
 {n:'Winter',goods:['log','plank','wool','orange'],t:'Logs, planks, wool and oranges',tint:0xe6f0ff,bit:'snowflake'}];
const SEASON_DAYS=3,SEASON_GROW=1.5,SEASON_PRICE=1.15,RAIN_GROW=1.3,DAY=300,SPELL=75;
// clock: seconds played, kept in the save, so a restart brings back the same sky.
function skyline(clock,put,look,changed){
 const hash=n=>{const x=Math.sin(n*127.1+31.7)*43758.5453;return x-Math.floor(x)};
 const state={rain:0,mist:0,snow:0};let was=null,told='',forced=null;
 const seasonNo=()=>Math.floor(clock()/(DAY*SEASON_DAYS))%4,season=()=>SEASONS[seasonNo()];
 // The first morning is always sunny.
 const plan=()=>{if(forced)return forced;const n=Math.floor(clock()/SPELL),r=hash(n);return n<4||r>.42?'sun':r<.26?'rain':'mist'};
 const kind=()=>{const k=plan();return k==='rain'&&seasonNo()===3?'snow':k};
 function step(dt){
  const k=kind(),f=Math.min(1,dt/4);
  for(const q in state){state[q]+=((k===q?1:0)-state[q])*f;if(k!==q&&state[q]<.004)state[q]=0}
  const s=seasonNo();if(was!==null&&s!==was)changed('season',season());was=s;
  if(told&&k!==told&&k!=='sun')changed('weather',{k});told=k;
 }
 const inSeason=it=>season().goods.includes(it);
 const growMul=it=>(1+(RAIN_GROW-1)*state.rain)*(inSeason(it)?SEASON_GROW:1);
 const priceMul=it=>inSeason(it)?SEASON_PRICE:1;
 // Drops belong to the land, not to the screen: they stay in place when the player walks.
 const wrap=(v,c,w)=>c+((v-c)%w+w*1.5)%w-w/2;
 function draw(t,view=state){
  const drops=Math.round(view.rain*210),flakes=Math.round(view.snow*120);
  for(let i=0;i<drops;i++){
   const x=wrap(hash(i)*46,look.x,46),z=wrap(hash(i+500)*50,look.z,50),k=(t*(1.5+hash(i+90)*.4)+hash(i+7))%1;
   put('drop',x-k*1.1,15*(1-k),z,0,1,0,-.09);
   if(i<34)put('ripple',wrap(hash(i+40)*40,look.x,40),.12,wrap(hash(i+60)*44,look.z,44),0,.08+.3*((t*1.4+hash(i))%1));
  }
  // Snow, and a few petals or leaves on every spring and autumn day.
  const bit=season().bit,n=view.snow>0?flakes:0,drift=(k,count,seed,speed)=>{for(let i=0;i<count;i++){
   const f=(t*speed*(.7+hash(i+seed)*.6)+hash(i+seed+3))%1,sway=Math.sin(t*1.1+i*2)*.7;
   put(k,wrap(hash(i+seed+11)*46+sway,look.x,46),13*(1-f)+.1,wrap(hash(i+seed+23)*50,look.z,50),t+i,k==='snowflake'?1.5:1,t*.9+i,i)}};
  if(n)drift('snowflake',n,200,.1);
  if(bit)drift(bit,bit==='snowflake'?16:20,300,.07);
 }
 return {step,draw,state,season,seasonNo,kind,growMul,priceMul,inSeason,force:k=>forced=k,
  name:()=>({sun:'Sunny',rain:'Rain',mist:'Mist',snow:'Snow'})[kind()]};
}
const SKY_ART={flare0:[['d',0xff9a5c,.24,.24,.24]],flare1:[['d',0x8fe0ff,.24,.24,.24]],flare2:[['d',0xffa8d0,.24,.24,.24]],spark:[['d',0xffe27a,.2,.3,.2],['d',0xfffbe0,.1,.4,.1]],bead:[['s',0xe2f6ff,.27,.27,.27]],drop:[['b',0xe6f6ff,.045,.85,.045]],petal:[['b',0xffb3cc,.17,.03,.12]],fallen:[['b',0xe88a2c,.2,.03,.14],['b',0xd8573f,.1,.035,.2]]};
