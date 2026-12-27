// ---------- How buildings change as they are upgraded ----------
// A look is {p: fixed parts, mv: [{p, at, f(mesh, time, busy)}], sign: [height, z]}.
// Buildings change at these displayed levels.
const LOOK_LEVELS=[1,5,10,20,30];
const lookOf=l=>{let t=0;LOOK_LEVELS.forEach((v,i)=>{if(l+1>=v)t=i});return t};

// Gable roof: width, height, length along x, and the height of its lower edge.
const gable=(c,w,h,len,x,y,z)=>['r',c,w/.866,h/.75,len,x,y+h/3,z,0,H,0];
const pane=(x,y,z,w=.8,h=.8)=>[['b',0xffffff,w+.2,h+.2,.1,x,y,z],['b',0x9fdcf5,w,h,.12,x,y,z+.02],['b',0xe2f8ff,w*.26,h*.8,.13,x-w*.22,y,z+.03]];
const lampPost=(x,z)=>[['c',0x3b4a63,.12,2.1,.12,x,1.05,z],['s',0xffe27a,.34,.34,.34,x,2.2,z]];
const bush=(x,z,s=.6)=>[['d',0x58b83e,s,s*.85,s,x,s*.35,z],['c',0xff7c9c,.16,.1,.16,x+.1,s*.8,z+.12]];
const timber=(c1,c2,w,h,d,x,y,z)=>Array.from({length:Math.round(h/.4)},(_,i,n=Math.round(h/.4))=>['b',i%2?c1:c2,w,h/n,d,x,y+h/n*(i+.5),z]);
// A log on its side: along x by default
const bark=(x,y,z,l=1.7,r=.46)=>[['c',0x864325,r,l,r,x,y,z,0,0,H],['c',0xf6bf74,r*.8,l+.02,r*.8,x,y,z,0,0,H],['c',0xc07d43,r*.45,l+.04,r*.45,x,y,z,0,0,H]];
const boards=(x,y,z,n=4,w=1.5)=>Array.from({length:n},(_,i)=>['b',i%2?0xe8b36a:0xf4c885,w,.11,.62,x,y+i*.12,z]);

const spin=v=>(m,t,busy)=>{m.rotation.z=busy?-t*v:-.3};
const blade=(x,y,z,r=.62)=>({at:[x,y,z],f:spin(13),p:[['c',0xc9d5de,r*2,.07,r*2,0,0,0,H],['c',0xeef6fb,r*1.4,.08,r*1.4,0,0,0,H],['c',0x4b4f5c,.24,.12,.24,0,0,0,H],
 ...[0,1,2,3,4,5,6,7].map(i=>['b',0x9aa8b4,.17,.17,.06,Math.sin(i*.785)*r,Math.cos(i*.785)*r,0,0,0,-i*.785])]});
const belt=(y,z,w)=>[['b',0x4b4f5c,w,.18,.86,0,y,z],['b',0x2f333c,w+.08,.08,.7,0,y+.1,z],...[-1,1].flatMap(s=>[-.3,.3].map(d=>['b',0x6b7079,.14,y,.14,s*w*.4,y/2,z+d]))];
const riders=(y,z,w)=>[0,1,2].map(i=>({at:[0,y,z],p:boards(0,0,0,2,.9),f:(m,t,busy)=>{const k=((busy?t*.36:0)+i/3)%1;m.position.x=(k-.5)*w;m.scale.setScalar(Math.min(1,k*9,(1-k)*9)+.01)}}));

function millLook(t){
 if(t===0)return {sign:[2.35,.55],p:[
  ['b',0xc9a066,5.2,.08,3.9,0,.05,0],
  ...[-2.2,2.2].flatMap(x=>[['c',0x8a5530,.22,2.5,.22,x,1.25,-1.6],['c',0x8a5530,.22,2.1,.22,x,1.05,0]]),
  ...Array.from({length:9},(_,i)=>['b',i%2?0xbb4d35:0xdc6642,.546,.15,2.4,(i-4)*.56,2.4,-.8,.2]),
  ['b',0x773724,5.2,.22,.2,0,2.12,.38],['b',0xffce80,5.32,.12,.22,0,2.22,.38],
  ...[-2.58,2.58].map(x=>['b',0xffd587,.16,.22,2.54,x,2.42,-.8,.2]),...lantern(-2.18,1.75,.16),
  ['b',0xa9683c,.2,.9,.2,-1.1,.42,.75,0,0,.5],['b',0xa9683c,.2,.9,.2,-1.1,.42,.75,0,0,-.5],
  ['b',0xa9683c,.2,.9,.2,.6,.42,.75,0,0,.5],['b',0xa9683c,.2,.9,.2,.6,.42,.75,0,0,-.5],
  ...bark(-.25,.95,.75,2.5),...bark(-1.2,.25,-1.1),...bark(-.7,.62,-1.1),...boards(1.7,.12,-.9,3)],
  mv:[{at:[.1,1.32,.75],p:[['b',0xdfe8ee,.07,.34,1.5,0,0,0],['b',0xc33524,.12,.42,.24,0,.04,.82]],f:(m,t,b)=>{m.position.z=.75+(b?Math.sin(t*9)*.34:.1);m.position.y=1.32-(b?(t*.4%1)*.22:0)}}]};
 if(t===1)return {sign:[2.95,.6],p:[
  ['b',0xb98a56,5.4,.16,4,0,.08,0],...timber(0xc07f48,0xd3935a,4.7,2.1,.18,0,.16,-1.75),
  ...[-2.3,2.3].flatMap(x=>[['b',0x7a4728,.24,2.4,.24,x,1.3,-1.6],['b',0x7a4728,.24,2.4,.24,x,1.3,.25]]),
  gable(0xd4513c,3.1,1.15,5.6,0,2.45,-.75),gable(0xffe3b8,2.5,.95,5.4,0,2.42,-.75),
  ['b',0x8f5a30,3.4,.16,1,0,.95,.95],...[-1.5,1.5].map(x=>['b',0x6b4a2f,.2,.9,.8,x,.5,.95]),
  ...bark(-1.05,1.24,.95,1.3,.4),...boards(1.2,1.06,.95,3,.9),...bark(-1.7,.42,-1),...boards(1.5,.2,-1,5)],
  mv:[blade(.1,1.2,.98)]};
 if(t===2)return {sign:[3.1,.75],p:[
  ['b',0x9b968c,5.7,.5,3,0,.25,-.75],...[-2.3,-1.1,.2,1.5,2.4].map((x,i)=>['d',i%2?0xb9b4a9:0x86827a,.8,.5,.4,x,.27,.72]),
  ...timber(0xb0703c,0xc78549,5.2,2.3,2.5,0,.5,-.75),
  ...[-2.6,0,2.6].map(x=>['b',0x74452a,.22,2.3,2.62,x,1.65,-.75]),
  gable(0x4f8a3c,3.5,1.6,5.9,0,2.8,-.75),gable(0xfff0d0,2.8,1.35,5.7,0,2.76,-.75),
  ...pane(-1.35,1.75,.55),['b',0x5b3a24,1.2,1.7,.14,1.25,1.35,.55],
  ['b',0x4fb6e0,1.1,.12,3.8,-3.35,.08,-.4],['b',0x8f5a30,2.8,.15,.95,.1,.92,1.45],...[-1.1,1.3].map(x=>['b',0x6b4a2f,.2,.86,.7,x,.45,1.45]),
  ...boards(1,1.02,1.45,4,.9),...bark(-.75,1.2,1.45,1,.38)],
  mv:[blade(.12,1.16,1.47,.56),{at:[-3.3,1.35,-.5],f:(m,t)=>{m.rotation.x=t*.75},p:[['c',0x6b4a2f,.3,1,.3,0,0,0,0,0,H],
   ...[0,1,2,3,4,5,6,7].flatMap(i=>{const a=i*.785;return[['b',0xa9683c,.7,.12,.55,0,Math.cos(a)*1.3,Math.sin(a)*1.3,a],['b',0x8a5530,.12,1.3,.12,.28,Math.cos(a)*.65,Math.sin(a)*.65,a],['b',0xc78549,.14,.14,1.08,.3,Math.cos(a+.39)*1.24,Math.sin(a+.39)*1.24,a+.39]]})]}]};
 if(t===3)return {sign:[3.5,.8],chim:1,p:[
  ['b',0x8d8f98,6,.3,4.1,0,.15,0],...Array.from({length:8},(_,i)=>['b',i%2?0xb9523f:0xc9614a,5.5,.36,2.7,0,.48+i*.36,-.75]),
  ...[-2.7,2.7].map(x=>['b',0xf1e3cf,.3,2.9,2.8,x,1.75,-.75]),['b',0xf1e3cf,5.7,.2,2.9,0,3.25,-.75],
  gable(0x4b4f5c,3.3,1.4,5.9,0,3.35,-.75),...[-1.7,0,1.7].flatMap(x=>pane(x,2.35,.62,.9,.95)),
  ['b',0x9c4636,.95,3.1,.95,-1.7,4.7,-1.1],['b',0xf1e3cf,1.15,.24,1.15,-1.7,6.2,-1.1],
  ['b',0x3b4a63,1.3,1.1,.16,-1.8,.9,.63],...belt(.85,1.5,5.2),...boards(2.4,.32,-1.9,5)],
  mv:[blade(0,1.35,1.02,.6),...riders(1.05,1.5,4.6)]};
 return {sign:[4.05,.95],chim:1,p:[
  ['b',0xaab4c0,6.4,.26,4.3,0,.13,0],['b',0xf4f8fb,5.8,3,2.9,0,1.75,-.75],['b',0x1f8fd6,5.86,.42,2.96,0,.55,-.75],['b',0xffc928,5.88,.12,2.98,0,.82,-.75],
  ...[-1.95,0,1.95].flatMap(x=>[gable(0x3f78c0,1.95,.95,2.9,x,3.25,-.75)].map(q=>{q[9]=0;return q})),
  ...[-1.95,0,1.95].map(x=>['b',0x9fdcf5,1.6,.95,.1,x,2.35,.72]),...[-1.95,0,1.95].map(x=>['b',0xe2f8ff,.34,.8,.12,x-.4,2.35,.74]),
  ['c',0xdfe6ea,.8,3.4,.8,2.3,4.6,-1.5],['c',0xe8413c,.84,.36,.84,2.3,5.8,-1.5],['c',0xdfe6ea,.8,2.8,.8,1.2,4.3,-1.5],['c',0xe8413c,.84,.36,.84,1.2,5.2,-1.5],
  ...lampPost(-3,1.9),...lampPost(3,1.9),...belt(.85,1.5,5.4)],
  mv:[...riders(1.05,1.5,4.8),{at:[0,3.1,1.1],p:[['b',0xffb81c,.3,1.2,.3,0,-.2,0],['b',0x3b4a63,.7,.2,.5,0,-.85,.3],['s',0xffb81c,.5,.5,.5,0,.4,0]],f:(m,t,b)=>{m.position.x=b?Math.sin(t*1.7)*1.7:0;m.position.y=3.1-(b?Math.max(0,Math.sin(t*3.4))*.35:0)}},blade(-1.9,1.3,1.02,.5)]};
}

// The shop front stays at the same place, so customers and goods line up with every look.
const counter=(c,top,y=1.1)=>[['b',c,4.6,y-.1,.85,0,y/2,1.02],['b',top,5,.14,1.2,0,y,1.02],...Array.from({length:9},(_,i)=>['b',i%2?0xd88749:0xc6713c,.48,y-.2,.08,(i-4)*.5,y/2,1.48])];
const awning=(y,z,c,n=9,w=5.4)=>canopy(c,y,z,n,w);
const SHOP_COLOR={m2:0x3f8fd0,m3:0x1f9e9a,m4:0xf2a01c,m5:0x8a5cc4,m6:0x4b5f8c};
// Canvas valance, brass corner caps and painted trim. All parts batch with the stall.
function canopy(c,y,z,n,w,depth=1.5,pitch=.36){
 const edge=z+depth*.5*Math.cos(pitch),low=y-depth*.5*Math.sin(pitch);
 const p=[['b',0x704335,w+.14,.12,.14,0,low-.07,edge-.07]];
 for(let j=0;j<n;j++){
  const x=(j-(n-1)/2)*w/n,tone=j%2?0xfff3cf:c;
  p.push(['b',tone,w/n,.13,depth,x,y,z,pitch],
   ['b',tone,w/n,.21,.11,x,low-.1,edge],
   ['c',tone,w/n,.12,.32,x,low-.19,edge,H],
   ['b',0xffd684,w/n,.045,.065,x,low+.055,edge+.035,pitch]);
 }
 return p;
}
function lantern(x,y,z){
 return [['b',0x573944,.24,.14,.24,x,y-.22,z],['t',0xffb537,.32,.39,.32,x,y,z],
  ['b',0xfff3a3,.19,.26,.23,x,y,z+.05],['k',0x245264,.44,.25,.44,x,y+.29,z]];
}
function plankShopLook(t){
 if(t<0)return {gy:1.02,sign:[2.54,-.24,.78],p:[
  ...[-1.84,1.84].flatMap(x=>[['b',0x773c24,.23,2.42,.23,x,1.21,-.85],
   ['b',0xffca68,.27,.18,.27,x,2.1,-.85],['b',0x8f4726,.34,.91,.72,x,.45,1.05]]),
  ['b',0x643c2a,4.1,.86,.9,0,.44,1.08],
  ...Array.from({length:7},(_,i)=>['b',i%2?0xc2733d:0xde8c43,.54,.76,.13,(i-3)*.57,.45,1.53]),
  ...[0,1,2].map(i=>['b',i%2?0xe8a95f:0xffce85,4.37,.16,.43,0,.9,.62+.45*i]),
  ['b',0x1e8479,1,.045,1.36,-1.03,1,1.07],['b',0x1e8479,1,.49,.07,-1.03,.77,1.73],
  ...[-1.36,-.7].map(x=>['b',0xffe1a2,.07,.06,1.36,x,1.01,1.07]),
  ...canopy(0x14998c,2.55,-.96,7,4.6,1.55),...lantern(1.86,1.79,-.5),
  ...bark(-.83,.25,-.6),...bark(-.85,.64,-.63,1.45),
  ['b',0xd08443,.82,.64,.8,1.15,.32,-.57],...[-1,1].map(j=>['b',0xffce77,.1,.69,.84,1.15+j*.26,.35,-.57])]};
 if(t===0)return {gy:1.22,sign:[3.26,-.69,.89],p:[...shopRoom(0xb98a56,0xc99a62,0x994e2a,0xffc079,2.6),
  ...canopy(0x13877e,2.97,-1.55,9,5.62,1.35),...[-2.53,2.53].flatMap(x=>lantern(x,2.21,-.68))]};
 if(t===1)return marketLook(0xf44738);
 if(t===2)return {gy:1.22,sign:[4.1,-.72,1],p:[...shopRoom(0xb9a98a,0xedc88a,0xa9683c,0xffd18a,3),
  gable(0xd8573f,2,1.5,5.9,0,3,-1.8),gable(0xfff4dc,1.6,1.2,5.7,0,2.98,-1.8),...trim(3.12,0x2f9e84),...bush(-2.9,1.9),...bush(2.9,1.9)]};
 if(t===3)return {gy:1.22,sign:[3.5,-.6,.9],p:[...shopRoom(0xb9a98a,0xffe9c4,0xa9683c,0xffd18a,3),
  ['b',0xffe9c4,5.4,2,1.3,0,4,-1.75],['b',0xffffff,5.6,.16,1.42,0,3.05,-1.75],gable(0x3f78c0,2.1,1.4,6,0,5,-1.75),gable(0xffffff,1.7,1.1,5.8,0,4.97,-1.75),
  ...[-1.75,1.75].flatMap(x=>[...pane(x,4.15,-1.07,.95,1),['b',0x8f5626,1.2,.2,.26,x,3.5,-1],...[-.3,0,.3].map((d,i)=>['s',[0xff6b8a,0xffd23c,0xffffff][i],.22,.2,.22,x+d,3.68,-.98])]),
  ...trim(3.12,0xf44738),...lampPost(-3,1.7),...lampPost(3,1.7)]};
 return {gy:1.22,sign:[4.05,-.55,1.05],p:[...shopRoom(0xdfe6ea,0x8fd6f2,0xffffff,0xeaf6ff,3.2),
  ['b',0xffffff,5.9,1.7,1.5,0,4.05,-1.75],['b',0x1f8fd6,5.94,.2,1.54,0,3.32,-1.75],['b',0xffc928,5.94,.1,1.54,0,4.82,-1.75],['b',0xffffff,6.1,.16,1.7,0,4.96,-1.75],
  ...[-2,2].flatMap(x=>pane(x,4.1,-.98,1.1,.9)),['b',0xffffff,4.64,.92,.12,0,.55,1.5],['b',0x1f8fd6,4.68,.2,.12,0,.35,1.52],...[-2.62,2.62].map(x=>['b',0xffc928,.2,3.2,.2,x,1.7,-.75]),...lampPost(-3.05,1.7),...lampPost(3.05,1.7),...bush(-3,.9,.7),...bush(3,.9,.7)]};
}
// Shops are open at the front: a counter, room for the shopkeeper, and shelves in steps along the back wall.
// The camera looks down from the front, so nothing may hang over the room.
const SHELF=[[1.66,-1.4],[.94,-.98]],SHELF_X=[-1.8,-.9,0,.9,1.8];
function shopRoom(floor,wall,front,top,h){return [
 ['b',floor,5.6,.2,3.9,0,.1,-.1],...Array.from({length:6},(_,i)=>['b',i%2?0xd9ab72:0xcf9d62,.84,.06,1.5,(i-2.5)*.84,.21,-.2]),
 ['b',wall,5.2,h,.2,0,h/2,-1.85],...[-2.55,2.55].flatMap(x=>[['b',wall,.16,h,1.15,x,h/2,-1.3],['b',front,.16,1.05,.9,x,.55,1.05]]),
 ...SHELF.flatMap(([y,z],i)=>[['b',0x8a5228,4.9,.1,.62,0,y-.05,z],['b',0x7d4d26,4.9,y-.1,.08,0,y/2,z-.2],['b',0xffe3b0,4.9,.1,.05,0,y-.05,z+.32]]),
 ...counter(front,top),
 ['b',front,4.9,.12,.08,0,.19,1.54],['b',0xffda91,4.91,.075,.09,0,.29,1.55],
 ...[-2.25,2.25].flatMap(x=>[['b',0x703d2e,.18,.95,.18,x,.57,1.48],['b',0xffc159,.2,.16,.2,x,.86,1.48],
  ['b',front,.24,h,.15,x*1.13,h/2,-.71],['b',top,.27,.16,.2,x*1.13,h-.4,-.68]]),
 ...[.78,1.24].map(z=>['b',0xc98049,4.97,.012,.023,0,1.176,z]) ]}
const trim=(y,c)=>Array.from({length:11},(_,i)=>['b',i%2?0xfff0c9:c,.5,.24,.3,(i-5)*.5,y,-.92]);
// The market stalls on the other lands, each with its own colours.
const marketLook=c=>({gy:1.22,sign:[3.95,-.75,1],p:[...shopRoom(0x945234,0xe0b47a,0x994e2a,0xffc079,2.9),
 ...canopy(c,3.2,-1.6,9,5.76,1.5,.45),
 ...[-1,1].flatMap(x=>[['s',0xffc449,.26,.26,.26,x*2.9,3.5,-2.2],['b',0x824125,.2,1.7,.2,x*2.55,.95,1.5],['s',0xffc449,.24,.24,.24,x*2.55,1.85,1.5]])]});

const deck=(a,b)=>Array.from({length:14},(_,i)=>['b',i%2?a:b,.541,.1,4.54,(i-6.5)*.566,.23,0]);
function storeLook(t){
 if(t===0)return {p:[
  ...Array.from({length:9},(_,i)=>['b',i%2?0xcf9a5c:0xdcab6c,.5,.09,4.1,(i-4)*.88,.21,0]),...[-1.5,0,1.5].map(z=>['b',0x9a6738,7.7,.16,.22,0,.08,z]),
  ...[-3.9,3.9].flatMap(x=>[-2,2].map(z=>['c',0x8a5530,.2,1.1,.2,x,.5,z])),...[-2,0,2].map(x=>['c',0x8a5530,.2,1.5,.2,x,.7,-2.2]),['b',0xb5773f,8,.12,.1,0,1.05,-2.15]]};
 if(t===1)return {p:STORE_ART};
 if(t===2)return {p:[['b',0x774023,8.3,.2,4.7,0,.1,0],...deck(0xd49a5c,0xe4b073),
  ...timber(0xb94a34,0xc9563d,8.1,2.7,.24,0,.2,-2.2),...[-4,4].flatMap(x=>timber(0xb94a34,0xc9563d,.22,2.3,1.9,x,.2,-1.3)),
  ...[-4,-2,0,2,4].map(x=>['b',0xfff0d8,.2,2.8,.12,x,1.6,-2.03]),gable(0x5a4636,2.6,1.5,8.9,0,2.9,-1.6),gable(0xfff0d8,2,1.2,8.7,0,2.87,-1.6),
  ...[-4,4].map(x=>['b',0x8a5530,.24,1.1,.24,x,.6,2.1])]};
 if(t===3)return {p:[['b',0x8d8f98,8.7,.2,4.9,0,.1,0],...deck(0xc9b08a,0xd8c19c),
  ...timber(0xa83e2c,0xbd4d38,8.5,3.7,.9,0,.2,-2.5),...[-4.2,4.2].flatMap(x=>timber(0xa83e2c,0xbd4d38,.24,2.6,2.6,x,.2,-1)),
  gable(0x4b4f5c,2.7,1.5,5.2,-1.9,3.9,-2.2),gable(0x4b4f5c,3.4,1.9,3.6,2.4,3.9,-2.2),gable(0xfff0d8,2.6,1.55,3.4,2.4,3.9,-2.2),
  ...[-2.7,-.3].flatMap(x=>[['b',0xfff0d8,1.9,2.1,.1,x,1.5,-2.02],['b',0x8f3324,1.6,1.9,.12,x,1.4,-2.01],['b',0xfff0d8,.14,2.2,.13,x,1.4,-2,0,0,.7]]),
  ...pane(2.4,3.1,-2,1,.8),['c',0xdfe6ea,1.3,4.2,1.3,4.6,2.1,-2.7],['s',0xa9b7c2,1.3,1,1.3,4.6,4.2,-2.7],
  ['b',0xffc928,1.6,.14,.8,3.1,.24,2.35],['b',0x3b4a63,1.6,.1,.2,3.1,.33,2.3]]};
 return {p:[['b',0xaab4c0,8.9,.2,5,0,.1,0],...deck(0xc4ccd4,0xd3dae0),['b',0xf4f8fb,8.7,4,.9,0,2.2,-2.6],['b',0x8a5cc4,8.74,.6,.94,0,3.6,-2.6],['b',0xffc928,8.76,.12,.96,0,3.25,-2.6],
  ...[-2.9,0,2.9].flatMap(x=>[['b',0x9aa6b4,2.2,2.3,.1,x,1.4,-2.12],...[.6,1.1,1.6,2.1].map(y=>['b',0xc9d3dc,2.2,.1,.12,x,y,-2.1])]),
  ...[-4.35,4.35].flatMap(x=>[['b',0xffb81c,.3,5,.3,x,2.6,-1.6],['b',0xffb81c,.3,5,.3,x,2.6,1.9],['b',0xffb81c,.3,.3,3.9,x,5.1,.15]]),...lampPost(-4.4,2.5),...lampPost(4.4,2.5)],
  mv:[{at:[0,5.1,0],p:[['b',0xffb81c,8.9,.34,.4,0,0,0],['b',0x3b4a63,8.9,.08,.44,0,.2,0]],f:(m,t)=>{m.position.z=Math.sin(t*.35)*1.3}},
   {at:[0,5,0],p:[['b',0x3b4a63,.7,.4,.6,0,0,0],['c',0x55585f,.07,1.4,.07,0,-.8,0],...boards(0,-1.75,0,2,1.2)],f:(m,t)=>{m.position.z=Math.sin(t*.35)*1.3;m.position.x=Math.sin(t*.52)*3.1}}]};
}

function homeLook(t){
 const fire={at:[1.45,.2,1.1],p:[['k',0xff8a2c,.42,.7,.42,0,.35,0],['k',0xffd84a,.24,.45,.24,0,.28,.06]],f:(m,t)=>{m.scale.set(1+.1*Math.sin(t*11),1+.2*Math.sin(t*8.3),1);m.rotation.y=t}};
 const pit=[0,1,2,3,4,5].map(i=>['d',i%2?0x9a948c:0xb9b4a9,.26,.22,.26,1.45+Math.sin(i*1.047)*.42,.1,1.1+Math.cos(i*1.047)*.42]);
 if(t===0)return {p:[
  ['r',0xef7040,2.88,2.54,2.66,-.2,.65,-.18],['r',0xffd279,2.55,2.28,2.7,-.2,.58,-.18],
  ['r',0x513139,1.8,1.88,2.74,-.2,.48,-.18],
  ['b',0x723a2c,.14,.16,3.07,-.2,1.94,-.18],
  ...[-1,1].flatMap(j=>[
   ['b',0x1e8179,.16,.24,2.72,-.2+j*1.2,.15,-.18],
   ['c',0x713622,.12,.52,.12,-.2+j*1.4,.26,1.23,0,0,-j*.16],
   ...[-1.34,.81].map(z=>['b',0xffd786,.1,2.33,.18,-.2+j*.65,1,z,0,0,j*.58])]),
  ['b',0x1c8f83,1.62,.07,.72,-.2,.06,1.49],
  ...[-.82,.42].map(x=>['b',0xffe7a0,.095,.08,.73,x,.07,1.49]),
  ['c',0x60382e,.1,2.56,.1,-.2,1.28,1.24],['b',0x29948d,.73,.41,.06,.14,2.36,1.23],
  ['b',0xffcf52,.14,.42,.07,.35,2.36,1.23],...lantern(-1.42,.74,1.24),
  ...bark(1.66,.18,-.43,1.13,.36),...bark(1.61,.47,-.52,1,.32),...pit],mv:[fire]};
 // The family house: two floors, a porch and a balcony with flowers. The campfire stays.
 if(t===2)return {p:[['b',0x9b968c,3.8,.24,3.1,-.15,.12,-.3],['b',0xfff1dc,3.1,1.55,2.2,-.2,1,-.45],['b',0xd8573f,3.2,.14,2.3,-.2,1.82,-.45],['b',0xffe3c4,2.9,1.35,2,-.2,2.5,-.5],
  gable(0x3f78c0,3.1,1.3,3.6,-.2,3.15,-.5),gable(0xffffff,2.5,1.05,3.4,-.2,3.12,-.5),['b',0x9c5a48,.5,1.5,.5,.75,4.1,-1],['b',0xf1e3cf,.62,.16,.62,.75,4.85,-1],
  ['b',0x2f9e84,.72,1.2,.1,-.95,.84,.68],['s',0xffc928,.1,.1,.1,-.7,.84,.75],...pane(.45,1.1,.66,.85,.7),...pane(-1,2.55,.51,.6,.7),...pane(.5,2.55,.51,.6,.7),
  ['b',0xa9683c,1.5,.12,.8,-.95,.26,1.05],...[-1.62,-.28].map(x=>['b',0xffffff,.12,1.4,.12,x,1,1.35]),['b',0xd8573f,1.6,.12,.95,-.95,1.74,1.05,.12],
  ['b',0x8f5626,1,.16,.24,.5,2.08,.62],...[-.3,0,.3].map((d,i)=>['s',[0xff6b8a,0xffd23c,0xffffff][i],.2,.2,.2,.5+d,2.24,.64]),...lampPost(-1.95,1.2),...bush(.3,.95,.45),...pit],mv:[fire]};
 // The mansion: three floors behind white columns, two wings, a golden dome and a fountain. The campfire never moved.
 if(t===4)return {p:[['b',0xe6dcc8,4.7,.2,3.5,-.1,.1,-.2],['b',0xfffaf0,2.3,2.9,1.9,-.2,1.65,-.8],...[-1.75,1.35].flatMap(x=>[['b',0xfff1dc,1.1,2,1.6,x,1.2,-.8],['b',0x2f6f8f,1.24,.16,1.76,x,2.28,-.8],gable(0x3f86a8,1.7,.7,1.2,x,2.34,-.8),...pane(x,.95,.02,.55,.62),...pane(x,1.75,.02,.55,.5)]),
  ['b',0xffc928,2.44,.12,2.04,-.2,3.14,-.8],['c',0xfffaf0,1.3,.4,1.3,-.2,3.4,-.8],['s',0xffc928,1.3,1.1,1.3,-.2,3.6,-.8],['c',0xffe27a,.12,.5,.12,-.2,4.3,-.8],
  ...[-1,-.47,.07,.6].map(x=>['c',0xffffff,.18,2.1,.18,x,1.25,.5]),['b',0xffffff,2.1,.2,.7,-.2,2.35,.4],['r',0xffffff,2.2,.6,.5,-.2,2.6,.45],['s',0xffc928,.26,.26,.1,-.2,2.66,.72],
  ['b',0x8a3b2a,.66,1.2,.1,-.2,.85,.18],['s',0xffc928,.1,.1,.1,.02,.85,.25],...pane(-.95,2.45,.16,.4,.6),...pane(.55,2.45,.16,.4,.6),...pane(-.95,1.1,.16,.36,.7),...pane(.55,1.1,.16,.36,.7),...[0,1].map(i=>['b',0xf1e3cf,1.6-i*.3,.1,.3,-.2,.16+i*.1,1.05-i*.24]),
  ['c',0xcfc9bb,1.15,.26,1.15,-1.5,.18,1.35],['c',0x57c7e8,.95,.06,.95,-1.5,.31,1.35],['c',0xffffff,.16,.6,.16,-1.5,.5,1.35],['c',0xffffff,.5,.08,.5,-1.5,.8,1.35],['k',0xbfeaf6,.3,.5,.3,-1.5,1.08,1.35],...bush(.55,1.15,.45),...lampPost(-2.3,.75),...pit],mv:[fire]};
 // The villa: white walls, big windows, a roof terrace with sunshades and a small pool. The campfire is still there.
 if(t===3)return {p:[['b',0xe6dcc8,4.2,.2,3.4,-.1,.1,-.2],['b',0xffffff,3.3,1.5,2.1,-.3,.95,-.6],['b',0x2f9e84,3.5,.14,2.3,-.3,1.77,-.6],['b',0xfff6e6,2.1,1.35,1.8,-.75,2.5,-.7],['b',0x2f9e84,2.4,.16,2.1,-.75,3.25,-.7],['b',0xffc928,2.44,.06,2.14,-.75,3.36,-.7],
  ...pane(-1.2,1.05,.48,1,1),...pane(.75,1.05,.48,.9,1),['b',0x8a5530,.62,1.15,.1,-.2,.8,.48],['s',0xffc928,.1,.1,.1,0,.8,.55],...pane(-.75,2.55,.23,1.4,.8),
  ...[-1.85,-.72,.42,1.2].map(x=>['c',0xffffff,.16,1.5,.16,x,.95,.85]),['b',0xffffff,3.3,.12,.6,-.3,1.74,.72],...[.45,.8,1.15].map(x=>['c',0xffffff,.06,.4,.06,x,2.03,.4]),['b',0xffc928,.95,.06,.06,.8,2.24,.4],
  ['c',0x8a5530,.06,1.1,.06,.85,2.35,-.6],['k',0xff7f6b,1.2,.4,1.2,.85,2.95,-.6],['b',0xffd23c,.7,.14,.4,.85,1.95,-.2],
  ['b',0xffffff,1.7,.16,1,-1.2,.2,1.5],['b',0x57c7e8,1.46,.1,.78,-1.2,.25,1.5],['s',0xff7f6b,.3,.1,.3,-.95,.34,1.5],...lampPost(-2.1,.95),...bush(.55,.95,.45),...pit],mv:[fire]};
 return {p:[['b',0x9b968c,3.3,.22,2.7,0,.11,-.15],...timber(0xb0703c,0xc78549,2.8,1.7,2.1,0,.2,-.2),...[-1.4,1.4].flatMap(x=>[-1.2,.8].map(z=>['c',0x8a5530,.26,1.85,.26,x,1.05,z])),
  gable(0x4f8a3c,2.9,1.3,3.4,0,1.85,-.2),gable(0xffe3b8,2.2,1.05,3.2,0,1.83,-.2),['b',0x6b3f24,.7,1.2,.1,-.55,.8,.9],['s',0xffc928,.1,.1,.1,-.32,.8,.98],...pane(.65,1.15,.88,.55,.5),
  ['b',0x9b968c,.5,1.4,.5,.85,2.9,-.7],...bush(-1.5,1.15,.5),...pit],mv:[fire]};
}

// Every other factory: the same building grows an awning, a floor, a wing and a bright finish.
function factoryLook(d,t){
 const p=shop(d);
 if(t>0)p.push(...awning(2.25,2.15,d.roof,9,5),...bush(-2.75,1.9),...bush(2.75,1.9));
 if(t>1)p.push(['b',d.wall,3.6,1.5,2.3,0,4,-.2],['b',0xffffff,3.8,.14,2.5,0,3.3,-.2],...pane(-.9,4.05,.98,.75,.7),...pane(.9,4.05,.98,.75,.7),gable(d.roof,3,1.3,4.1,0,4.75,-.2));
 if(t>2)p.push(['b',d.wall,1.5,2.6,2.4,-3.1,1.4,-.7],gable(d.roof,2.8,1,1.8,-3.1,2.7,-.7),...pane(-3.1,1.6,.54,.7,.8),...lampPost(-3.2,1.95),...lampPost(3.2,1.95));
 if(t>3)p.push(['b',0xffc928,5.1,.16,3.5,0,2.5,0],['b',0xffc928,3.9,.16,2.6,0,4.75,-.2],['c',0xdfe6ea,.12,1.5,.12,0,6.6,-.2],['b',d.roof,.9,.5,.06,.48,7,-.2],['s',0xffc928,.3,.3,.3,0,7.4,-.2]);
 return {p,sign:[2.9,2.55]};
}

// Course lines follow the triangular section of each pitched roof. Skip
// inner end caps, which sit just below the outer skin of some gables.
function roofTrim(parts){
 const extra=[];
 for(const [shape,color,width,height,len,x,y,z,rx,ry] of parts){
  if(shape!=='r'||ry!==H||len<2.5||height<1.1||[0xffffff,0xfff4dc,0xfff8e8].includes(color))continue;
  const half=width*.433013,rise=height*.75,ridge=y+height*.5;
  const slope=Math.atan2(rise,half),length=Math.hypot(rise,half),count=Math.max(3,Math.round(length/.57));
  const ink=new T.Color(color).multiplyScalar(.68).getHex(),cap=new T.Color(color).lerp(new T.Color(0xffcf91),.18).getHex();
  extra.push(['b',cap,len+.14,.19,.24,x,ridge,z]);
  for(const side of [-1,1]){
   const a=slope*side;
   for(let i=1;i<=count;i++){
    const u=(i-.065)/count;
    extra.push(['b',ink,len+.025,.052,.092,x,ridge-rise*u+.012,z+half*u*side,a]);
    for(let j=-1;j<=1;j++){
     const t=(i-.54)/count;
     extra.push(['b',ink,.026,.025,length/count*.94,x+(j+(i%2?.2:-.2))*len*.31,ridge-rise*t+.006,z+half*t*side,a]);
    }
   }
   extra.push(['b',0xffdfab,.14,.15,length+.12,x+side*len*.5,ridge-rise*.5,z+half*.5,slope],
    ['b',0xffdfab,.14,.15,length+.12,x+side*len*.5,ridge-rise*.5,z-half*.5,-slope]);
  }
 }
 return extra;
}
function buildLook(look){
 const g=new T.Group();g.add(mesh(look.p.concat(roofTrim(look.p))));g.mv=[];
 for(const v of look.mv||[]){const m=mesh(v.p);m.position.set(...v.at);g.add(m);g.mv.push((t,b)=>v.f(m,t,b));v.f(m,0,false)}
 return g;
}

function scaffold(w,d,h){
 const p=[],xs=[-w/2,0,w/2];
 for(const x of xs)for(const z of[-d/2,d/2])p.push(['c',0xd9b25a,.13,h,.13,x,h/2,z]);
 for(let y=1.2;y<h;y+=1.3)for(const z of[-d/2,d/2])p.push(['b',0xe8b36a,w+.5,.1,.5,0,y,z],['c',0xb98a46,.08,w,.08,0,y+.55,z,0,0,H]);
 for(const s of[-1,1])p.push(['c',0xb98a46,.08,Math.hypot(w/2,h),.08,s*w/4,h/2,d/2+.08,0,0,s*Math.atan2(w/2,h)]);
 return p;
}

// ---------- Land that is not bought yet: overgrown and quiet ----------
const WILD_TREE=[['patch',0x4c884e,2.24,.032,1.86,.18,.051,-.12],['patch',0x39764a,1.61,.043,1.44,.06,.063,0],['b',0x6b4630,.4,.9,.4,0,.4,0],['tip',0x205e4b,1.9,1.5,1.9,0,1.3,0,0,.4,0],['tip',0x308456,1.45,1.3,1.45,0,2.1,0],['tip',0x5baa59,.95,1.1,.95,0,2.85,0,0,.3,0]];
const WILD_BUSH=[['patch',0x548f4d,1.88,.025,1.35,.22,.051,0],['bud',0xfba14f,.19,.2,.19,.36,.71,.25],['bud',0xf27443,.18,.2,.18,.09,.76,.29],['d',0x3f8a4a,1.3,.9,1.2,0,.34,0],['d',0x529c50,.9,.75,.9,.6,.28,.25],['sprig',0x7fae52,.12,.7,.12,-.55,.4,.45,0,0,.2],['sprig',0x7fae52,.12,.6,.12,-.7,.34,.3,0,0,.5]];
const wildBits={};
function wildLand(id){
 const g=new T.Group(),plot=PLOTS[id],r=randomStream(911+id.charCodeAt(0)*61+id.length*977+plot.g[0]*13);
 const front=plot.g[1]>0,cold=id==='snow',c=new T.Color(plot.c).lerp(new T.Color(front?0xc9b274:0x468c60),.67).getHex();
 const p=[['b',c,PW,.4,PD,0,-.26,0],['b',0x8a5a3c,PW-.02,1.5,PD-.02,0,-1.15,0]];
 for(let i=0;i<34;i++){const a=.8+r()*2.6;p.push(['patch',new T.Color(c).multiplyScalar(i%2?.93:1.06).getHex(),a,.03,a*.8,(r()-.5)*(PW-3.4),-.05,(r()-.5)*(PD-3.4)])}
 for(let i=0;i<7;i++)p.push(['d',i%2?0x8c8b80:0x9c9a8d,.5+r(),.4+r()*.5,.5+r(),(r()-.5)*(PW-3),0,(r()-.5)*(PD-3),0,r()*3]);
 g.add(mesh(p,false));
 const m=new T.Matrix4(),q=new T.Quaternion(),e=new T.Euler(),tint=new T.Color();
 const scatter=(parts,key,n,lo,hi,edge)=>{
  const im=new T.InstancedMesh(wildBits[key]||(wildBits[key]=build(parts)),mat,n);
  for(let i=0;i<n;i++){
   const s=lo+r()*(hi-lo);
   m.compose(new T.Vector3((r()-.5)*(PW-edge),-.06,(r()-.5)*(PD-edge)),q.setFromEuler(e.set(0,r()*6,0)),new T.Vector3(s,s,s));
   im.setMatrixAt(i,m);im.setColorAt(i,tint.setHex(cold?0xe6f6ff:i%3?0xffffff:0xd1f7ff));
  }
  im.receiveShadow=true;im.computeBoundingSphere();g.add(im);
 };
 // Keep the lands in front low, so they never hide the land behind them.
 scatter(WILD_TREE,'tree',front?9:34,front?.5:.75,front?.8:1.3,3.2);
 scatter(WILD_BUSH,'bush',front?16:22,.6,1.25,2);
 return g;
}
// Shared shapes stay loaded; everything else in a wild land is thrown away.
function dropWild(g){g.removeFromParent();g.children.forEach(o=>o.isInstancedMesh?o.dispose():o.geometry.dispose())}

// ---------- Egg village ----------
const recolor=(L,map)=>({...L,p:L.p.map(q=>map[q[1]]===undefined?q:[q[0],map[q[1]],...q.slice(2)])});
const eggShopLook=t=>recolor(plankShopLook(t),{[0xf44738]:0xf2a01c,[0xd8573f]:0xf0b429,[0x3f78c0]:0xe0762e,[0x1f8fd6]:0xf2a01c,[0x2f9e84]:0xe0762e,[0xf7e6bd]:0xffe9a8,[0xe9d29b]:0xf7d071,[0x8fd6f2]:0xfff0c4});
// The hotel: an open restaurant below, rooms with windows above. Each look adds rooms.
function hotelLook(t){
 const wall=[0xf6e3c0,0xffe0d0,0xffd9c4,0xfff1dc,0xffffff][t],roof=[0xc9824a,0xd8573f,0xb8446a,0x7a3f8a,0x2a4f8f][t],trimC=[0x9a6738,0xffffff,0xffffff,0xffc928,0xffc928][t],floors=[1,1,2,2,3][t],h=1.55,base=3;
 const p=[...shopRoom(0xb9a98a,wall,[0x994e2a,0xa9683c,0x8f3f55,0x6d3a78,0x2a4f8f][t],0xffe3b0,base)],wide=t>0?5.5:4.4;
 for(let f=0;f<floors;f++){const y=base+h*f;
  p.push(['b',wall,wide,h,1.35,0,y+h/2,-1.8],['b',trimC,wide+.16,.14,1.5,0,y+.03,-1.8]);
  for(const x of t>0?[-1.85,0,1.85]:[-1.1,1.1]){if(f==0&&x==0)continue;p.push(...pane(x,y+.85,-1.1,.8,.8),['b',0x8f5626,1.05,.16,.22,x,y+.32,-1.02],...[-.28,0,.28].map((d,i)=>['s',[0xff6b8a,0xffd23c,0xffffff][i],.18,.17,.18,x+d,y+.46,-1]))}}
 const top=base+h*floors;
 if(t<4)p.push(gable(roof,2,1.25,wide+.6,0,top,-1.8),gable(0xfff4dc,1.6,1,wide+.4,0,top-.02,-1.8));
 else p.push(['b',0xffffff,wide+.5,.24,1.9,0,top+.1,-1.8],['b',0xffc928,wide+.54,.1,1.94,0,top+.12,-1.8],...[-2,0,2].map(x=>['k',0x2f9e44,.5,.9,.5,x,top+.7,-1.9]),['c',0xdfe6ea,.1,1.5,.1,2.6,top+.9,-2],['b',0x2a4f8f,.8,.45,.05,2.2,top+1.4,-2]);
 // A tower of extra rooms, on the side away from the queue.
 if(t>2)p.push(['b',wall,1.7,base+h*2,1.4,-3.65,(base+h*2)/2,-1.85],...[1.4,3.3,4.9].flatMap(y=>pane(-3.65,y,-1.12,.7,.85)),['k',roof,2.5,1.5,2.2,-3.65,base+h*2+.75,-1.85]);
 // A table outside for guests.
 p.push(['c',0x8a5530,.1,.75,.1,-3.35,.4,1.15],['c',0xfff3dc,1,.08,1,-3.35,.8,1.15],['c',0xffffff,.3,.05,.3,-3.35,.86,1.15],['s',0xffd23c,.2,.1,.14,-3.35,.9,1.15],['c',0xb9824a,.4,.45,.4,-3.35,.23,2]);
 if(t>0)p.push(['c',0x8a5530,.07,2.1,.07,-3.35,1.4,1.15],['k',roof,1.9,.5,1.9,-3.35,2.4,1.15],...trim(base+.12,roof));
 if(t>1)p.push(...lampPost(3.1,1.7));
 return {gy:1.22,sign:[base+.72,-.78,.82],p};
}
const wheel=(x,z,r=.62)=>[['c',0x26272c,r,.07,r,x,r/2,z,0,0,H],['c',0xdfe6ea,r*.72,.08,r*.72,x,r/2,z,0,0,H],['c',0x55585f,.12,.12,.12,x,r/2,z,0,0,H]];
const BIKE=[...wheel(0,.62),...wheel(0,-.62),['b',0xe0457b,.07,.07,.95,0,.62,.02],['b',0xe0457b,.07,.5,.07,0,.58,-.3,-.25],['b',0xe0457b,.07,.55,.07,0,.6,.52,-.2],['b',0x2b2d33,.24,.08,.36,0,.86,-.36],['b',0x2b2d33,.62,.06,.06,0,.95,.42],['b',0x9a6534,.62,.34,.5,0,.78,-.86],['b',0x7d4d26,.66,.06,.54,0,.95,-.86]];
const CART=[...wheel(.52,-.1,.7),...wheel(-.52,-.1,.7),['b',0xa9683c,1,.1,1.5,0,.5,-.1],['b',0x7d4d26,.08,.3,1.5,.5,.66,-.1],['b',0x7d4d26,.08,.3,1.5,-.5,.66,-.1],['b',0x7d4d26,1,.3,.08,0,.66,-.85],['b',0x8a5530,.07,.07,1,.34,.62,1.05],['b',0x8a5530,.07,.07,1,-.34,.62,1.05]];
const HAMMER=[['c',0x9a6534,.1,.8,.1,0,-.42,.3,H-.15],['b',0x55585f,.22,.26,.42,0,-.4,.72]];
const at=(art,x,z,ry=0)=>art.map(q=>{const o=q.slice(),c=Math.cos(ry),s=Math.sin(ry);o[5]=q[5]*c+q[7]*s+x;o[7]=q[7]*c-q[5]*s+z;return o});
function bikeLook(){const L=marketLook(0xe0457b);return {...L,p:[...L.p,...at(BIKE,-3.35,.2),...at(BIKE,-4.05,.2),['b',0x8a929a,1.7,.08,.08,-3.7,.5,.95]]}}
// The yard: an open shed with planks, a cart, tools and road signs.
const YARD=[['b',0xb98a56,3.4,.14,3,0,.07,0],...[-1.5,1.5].flatMap(x=>[-1.3,.5].map(z=>['c',0x8a5530,.18,z<0?2.5:2.1,.18,x,z<0?1.25:1.05,z])),...Array.from({length:6},(_,i)=>['b',i%2?0xf28c1c:0xfff0c9,.6,.12,2.4,(i-2.5)*.6,2.45,-.4,.2]),
 ...boards(-.6,.2,-.9,8,1.7),...boards(.85,.2,-.9,5,1),...bark(.6,.3,-.1,1.4,.36),...at(CART,-.6,.75,H),['k',0xf28c1c,.5,.7,.5,1.25,.5,1.05],['c',0xffffff,.3,.12,.3,1.25,.52,1.05],['b',0x8a5530,.08,1.5,.08,-1.55,.75,1.35],['b',0xffd23c,.75,.55,.07,-1.55,1.55,1.38],['b',0x2b2d33,.5,.08,.08,-1.55,1.55,1.4]];
// The bridge to the main town, which lies beyond the edge of the screen.
const bridgeArt=(n=34)=>[...Array.from({length:n},(_,i)=>['b',i%2?0xd49a5c:0xc48a4c,3.3,.14,.86,0,-.05,i*.9+.5]),...[-1.65,1.65].flatMap(x=>[['b',0x8a5530,.12,.12,n*.9,x,.95,n*.45],['b',0x8a5530,.1,.1,n*.9,x,.5,n*.45],['b',0x774023,.24,.3,n*.9,x,-.2,n*.45],...Array.from({length:Math.ceil(n/4.2)},(_,i)=>['c',0x774023,.24,3.4,.24,x,-.6,i*3.7+.7])]),...(n>9?[0,4,8]:[0]).flatMap(i=>lampPost(1.9,i*3.7+.7))];
// One road tile. Boards lie across the way people walk.
const ROAD_BOARD=[['b',0xd9a566,.47,.1,2.3,0,.02,0],['b',0x7a5230,.09,.03,.09,0,.08,.9],['b',0x7a5230,.09,.03,.09,0,.08,-.9]];
// Striped barriers and a pile of boards show where the road is being built.
const ROAD_SITE=[...[-1.55,1.55].flatMap(z=>[...[-.6,.6].map(x=>['b',0xf4f1ea,.1,.8,.1,x,.4,z]),...[-.5,-.17,.17,.5].map((x,i)=>['b',i%2?0xffffff:0xe8541c,.34,.24,.09,x,.68,z]),['s',0xffc928,.2,.2,.2,.6,.9,z]]),...[0,1,2].map(i=>['b',[0xd9a566,0xcb9455,0xe0b073][i],.42,.1,1.5,-1.75+i*.1,.1+i*.11,-.1])];

// The room windows of each hotel look, in the order the rooms are given out. They light up while a guest stays.
function hotelWindows(t){
 const o=[];for(let f=0;f<[1,1,2,2,3][t];f++)for(const x of t>0?[-1.85,0,1.85]:[-1.1,1.1])if(f||x)o.push([x,3.85+1.55*f,-1.1,.8,.8]);
 if(t>2)for(const y of[1.4,3.3,4.9])o.push([-3.65,y,-1.12,.7,.85]);
 return o}
const SUITCASE=[['b',0xa9552f,.5,.42,.22,.5,.32,.1],['b',0x7a3a1f,.54,.07,.24,.5,.32,.1],['b',0x4a2c17,.2,.05,.05,.5,.58,.1],['b',0xffd23c,.08,.1,.24,.5,.38,.1]];
const BROOM=[['c',0xb9824a,.07,1.25,.07,0,-.35,.3,.35],['b',0xf2c14e,.42,.3,.16,0,-.95,.08,.35]];

// Where food waits. A stall with a striped roof for what is made, a table for what a kitchen needs.
const tableArt=(w,cloth)=>[['b',0xb9824a,w,.1,.95,0,.6,0],['b',cloth,w+.04,.16,.06,0,.56,.48],...[-1,1].flatMap(x=>[-.36,.36].map(z=>['b',0x8a5530,.1,.56,.1,x*(w/2-.1),.28,z]))];
const FOOD_ART={
 stall:[...tableArt(2.1,0xf2a01c),...[-1,1].map(x=>['b',0x8a5530,.1,2,.1,x*.98,1,-.44]),...Array.from({length:7},(_,i)=>['b',i%2?0xfff6dc:0xe8553d,.32,.07,.8,(i-3)*.32,2.02,-.3,.3])],
 table:tableArt(1.9,0x3f8fd0),
 smalltable:tableArt(1.02,0x3f8fd0),
 basket:[['c',0xb9824a,1.15,.3,1.15,0,.16,0],['c',0xd9a566,1.24,.08,1.24,0,.31,0],['c',0x8a5a2c,1,.04,1,0,.33,0]],
 crate:[['b',0xc48a4c,2.2,.1,1.85,0,.36,0],['b',0x9a6534,2.26,.2,.08,0,.44,.92],['b',0x9a6534,2.26,.2,.08,0,.44,-.92],['b',0x9a6534,.08,.2,1.85,1.1,.44,0],['b',0x9a6534,.08,.2,1.85,-1.1,.44,0],...[-1,1].flatMap(x=>[-.75,.75].map(z=>['b',0x7d4d26,.14,.34,.14,x,.17,z]))]
};

// ---------- Grain land ----------
// The flour mill is a windmill. It grows from a wooden tower to a tall white mill with golden rings.
function windmillLook(t){
 const wall=[0xc99a62,0xfff6e4,0xfff1dc,0xf6dcc0,0xffffff][t],cap=[0x8a5530,0xd4513c,0x3f78c0,0x7a3f8a,0x1f8fd6][t],h=[2.9,3.5,4,4.6,5.2][t],w=3.1,front=y=>-.35+w*(.5-.15*y/h);
 const p=[['b',0xb9a98a,5.6,.2,4.2,0,.1,0],['t',wall,w,h,w,0,.2+h/2,-.35],['k',cap,2.7,1.5,2.7,0,h+.9,-.35],['b',0x6b4a2f,.95,1.5,.2,-.1,.95,front(1)-.02],['b',0x9fdcf5,.6,.6,.2,0,h*.62,front(h*.62)],
  ['s',0xfff6e4,.7,.7,.6,-2.1,.5,1.1],['s',0xf3e6cc,.6,.62,.55,-1.6,.45,1.45],['c',0xe8d8b8,.25,.14,.25,-2.1,.88,1.1]];
 if(t===0)for(let i=0;i<4;i++)p.push(['c',0xa9753f,w*(.93-.07*i),.1,w*(.93-.07*i),0,.7+i*.62,-.35]);
 if(t>0)p.push(...bush(-2.75,1.9),...bush(2.75,1.9));
 if(t>1)p.push(['t',0x9b968c,w+.35,.9,w+.35,0,.6,-.35],['b',wall,1.7,1.7,2.2,2,1.05,-.7],gable(cap,2.7,1,2,2,1.9,-.7),...pane(2,1.2,.42,.6,.6));
 if(t>2)p.push(['c',0xdfe6ea,1.3,3.2,1.3,-2.3,1.8,-1],['s',cap,1.3,1,1.3,-2.3,3.4,-1],...lampPost(-3.2,1.95),...lampPost(3.2,1.95));
 if(t>3)p.push(['c',0xffc928,2.45,.16,2.45,0,h+.18,-.35],['s',0xffc928,.4,.4,.4,0,h+1.75,-.35],['c',0xffc928,2.98,.12,2.98,0,1.25,-.35]);
 const k=[.72,.84,.95,1.05,1.16][t];let a=.4,last=0;
 return {sign:[1.2,2.4,.62],p,mv:[{at:[0,h*.94,1.15],p:[['c',0x6b4a2f,.4,.5,.4,0,0,-.2,H],...[0,1,2,3].flatMap(i=>{const q=i*H;return[['b',0x8f5626,.14,3*k,.1,-Math.sin(q)*1.5*k,Math.cos(q)*1.5*k,0,0,0,q],['b',i%2&&t>1?cap:0xffffff,.7*k,2.2*k,.05,(-Math.sin(q)*1.8+Math.cos(q)*.35)*k,(Math.cos(q)*1.8+Math.sin(q)*.35)*k,.02,0,0,q]]})],
  f:(m,time,busy)=>{a+=Math.min(.1,Math.max(0,time-last))*(busy?1.5:.35);last=time;m.rotation.z=-a}}]};
}
// The café: an open counter with a terrace that gets more tables and colour with every look.
function cafeLook(t){
 const L=recolor(plankShopLook(t),{[0xf44738]:0x3f8f7a,[0xd8573f]:0x3f8f7a,[0x3f78c0]:0x2f7a68,[0x1f8fd6]:0x3f8f7a,[0x2f9e84]:0xe08a4c,[0xf7e6bd]:0xcfeee0,[0xe9d29b]:0x8fcdb8,[0x8fd6f2]:0xd8f5ea}),c=[0xb9824a,0x3f8f7a,0xe08a4c,0x3f8f7a,0xffc928][t];
 const table=(x,z,k)=>[['c',0x8a5530,.1,.75,.1,x,.4,z],['c',0xfff3dc,.9,.08,.9,x,.8,z],['u',0xffffff,.2,.18,.2,x+.15,.93,z],['s',0xd98f3f,.3,.16,.2,x-.16,.9,z+.1],['c',0xb9824a,.38,.45,.38,x,.23,z+.78],...(k?[['c',0x8a5530,.07,2.1,.07,x,1.4,z],['k',c,1.7,.5,1.7,x,2.4,z]]:[])];
 return {...L,p:[...L.p,...table(-3.4,1.2,t>0),...(t>1?table(-3.6,-1.1,1):[]),...(t>2?[...lampPost(-2.95,2.3)]:[])]};
}
Object.assign(FOOD_ART,{trough:[['b',0x8a5530,1.5,.1,.6,0,.34,0],['b',0xa9683c,1.6,.26,.1,0,.44,.32],['b',0xa9683c,1.6,.26,.1,0,.44,-.32],...[-1,1].flatMap(x=>[['b',0xa9683c,.1,.26,.7,x*.78,.44,0],['b',0x7d4d26,.12,.34,.5,x*.6,.17,0]])]});

// ---------- Animal land and town ----------
// The clothes shop: a rose-coloured shop with dressed dolls outside. Each look adds one more.
function clothesLook(t){
 const L=recolor(plankShopLook(t),{[0xf44738]:0xc8455a,[0xd8573f]:0xc8455a,[0x3f78c0]:0x8a4f9f,[0x1f8fd6]:0xc8455a,[0x2f9e84]:0xe8a0b4,[0xf7e6bd]:0xffd9e0,[0xe9d29b]:0xf0a8b8,[0x8fd6f2]:0xffe4ea,[0xffe9c4]:0xffe6ea,[0xedc88a]:0xf6cfd2});
 const doll=(x,z,c,d)=>[['c',0x8a5530,.36,.08,.36,x,.05,z],['c',0x8a5530,.07,.7,.07,x,.4,z],['t',d,.62,.7,.42,x,.85,z],['b',c,.5,.5,.3,x,1.35,z],['b',c,.14,.45,.2,x+.34,1.33,z],['b',c,.14,.45,.2,x-.34,1.33,z],['s',0xf0d2b0,.26,.3,.26,x,1.78,z]];
 return {...L,p:[...L.p,...doll(-3.3,1.3,0xc8455a,0x3f5f9a),...(t>0?doll(-3.4,.2,0x3f8fd0,0xffd23c):[]),...(t>1?doll(-3.5,-.9,0x7e57c2,0xf0a8b8):[]),...(t>2?doll(-4.2,.8,0xffc928,0xc8455a):[])]};
}
// The ice cream cart stands on wheels, with a big cone on its roof.
function cartLook(t){
 const c=[0xffa8c4,0xff8fb3,0xec6c9b,0x57c7e8,0xffc928][t],w=[3.4,3.6,3.8,4,4.2][t],top=[2.7,2.9,3,3.1,3.3][t],n=[5,7,7,9,9][t];
 const p=[['b',0xfff8f0,w,.75,.9,0,.78,1.02],['b',c,w+.04,.22,.94,0,.55,1.02],['b',0xffffff,w+.3,.12,1.2,0,1.16,1.02],
  ...[-w/2+.5,w/2-.5].flatMap(x=>[['c',0x6b4a2f,.8,.1,.8,x,.4,1.5,H],['c',0xffe3b0,.5,.12,.5,x,.4,1.51,H]]),...[-w/2+.12,w/2-.12].flatMap(x=>[['b',0xffffff,.1,top-1,.1,x,1.2+(top-1)/2,.6],['b',0xffffff,.1,top-.6,.1,x,(top-.6)/2,-1.1]]),
  ...Array.from({length:n},(_,i)=>['b',i%2?0xffffff:c,(w+.3)/n,.13,1.9,(i-(n-1)/2)*(w+.3)/n,top,-.35,.16]),['b',0xb9824a,.1,.08,1.1,-w/2-.1,1,0],
  ['k',0xe0a45c,.8,1.1,.8,0,top+.75,-.4,0,Math.PI],['s',0xff9ec0,.95,.8,.95,0,top+1.4,-.4],['s',t>1?0xfff3dc:0xff9ec0,.72,.62,.72,0,top+1.9,-.4],['s',0xe23b4b,.24,.24,.24,0,top+2.3,-.4]];
 if(t>0)p.push(...bush(-2.75,1.9),['c',0xfff3dc,.9,.08,.9,-3.4,.78,.6],['c',0x8a5530,.1,.74,.1,-3.4,.4,.6],['c',c,.4,.45,.4,-3.4,.23,1.4]);
 if(t>1)p.push(['c',0x8a5530,.07,2.1,.07,-3.4,1.4,.6],['k',c,1.8,.5,1.8,-3.4,2.4,.6],...lampPost(2.9,1.9));
 if(t>2)p.push(['c',0xfff3dc,.9,.08,.9,-3.6,.78,-1.2],['c',0x8a5530,.1,.74,.1,-3.6,.4,-1.2],['c',0x8a5530,.07,2.1,.07,-3.6,1.4,-1.2],['k',0xffc928,1.8,.5,1.8,-3.6,2.4,-1.2]);
 if(t>3)p.push(...[-1.7,-.85,0,.85,1.7].map((x,i)=>['s',[0xff6b8a,0xffd23c,0x57c7e8,0x8fdc6a,0xffffff][i],.22,.22,.22,x,top-.12,.66]));
 return {gy:1.22,p};
}
// Van and truck garage: a counter for the goods and a bay for every kind of vehicle.
function garageLook(t){
 const L=recolor(plankShopLook(t),{[0xf44738]:0x3b5b8c,[0xd8573f]:0x3b5b8c,[0x3f78c0]:0x2f4a78,[0x1f8fd6]:0x3b5b8c,[0x2f9e84]:0xffb81c,[0xf7e6bd]:0xd6e2f0,[0xe9d29b]:0x9db4d0,[0x8fd6f2]:0xe0ecf8});
 const bay=(x,h,wall,roof,door)=>[['b',wall,2.5,h,.2,x,h/2,-1.9],...[-1.2,1.2].map(d=>['b',wall,.2,h,2.4,x+d,h/2,-.8]),['b',roof,2.8,.18,2.8,x,h+.05,-.8,.06],['b',door,2.1,.5,.12,x,h-.3,.38],...[.12,-.08].map(y=>['b',0xffffff,2.1,.05,.14,x,h-.3+y,.38]),['b',0x4b4f5c,2.2,.05,2.2,x,.05,-.8],['b',0x8a5530,1.2,.7,.4,x-.3,.4,-1.6],['c',0x26272c,.5,.2,.5,x+.75,.15,-1.5],['c',0x26272c,.5,.2,.5,x+.75,.36,-1.5]];
 const wall=[0xb0703c,0xc78549,0xc9614a,0xdfe6ea,0xf4f8fb][t],roof=[0x8a5530,0x3b5b8c,0x4b4f5c,0x3b5b8c,0xffb81c][t];
 return {...L,p:[...L.p,...bay(-4.2,2.5+t*.15,wall,roof,[0x9a6738,0xffb81c,0xf1e3cf,0xffb81c,0x3b5b8c][t]),...(t>1?bay(4.2,2.5+t*.15,wall,roof,[0,0,0xf1e3cf,0xffb81c,0x3b5b8c][t]):[]),...(t>3?[['b',wall,2.5,1.4,2.4,-4.2,3.9,-.8],['b',roof,2.7,.16,2.6,-4.2,4.65,-.8],...pane(-4.2,3.95,.42,1.2,.7)]:[])]};
}
// Fuel station: a roof over the pumps. It grows from one pump under planks to a bright station with four.
function fuelLook(t){
 const c=[0xc98a4b,0xe8413c,0xe8413c,0x1f9e9a,0x1f8fd6][t],n=[1,2,2,3,4][t],w=[3.4,4.4,5.2,6.2,7][t],h=[2.5,2.8,3,3.2,3.5][t];
 const p=[['b',0xb9b4a9,w+1.4,.12,4.2,0,.06,-.3],...[-1,1].map(s=>['c',t?0xffffff:0x8a5530,.24,h,.24,s*(w/2-.4),h/2,-.6]),
  ['b',t?0xffffff:0xe6c46f,w+.6,.26,2.6,0,h+.1,-.6],['b',c,w+.7,.22,2.7,0,h+.3,-.6]];
 for(let i=0;i<n;i++){const x=(i-(n-1)/2)*1.5;p.push(['b',0xdfe6ea,1.1,.2,.9,x,.2,-.5],['b',c,.62,1.25,.5,x,.9,-.5],['b',0xffffff,.66,.2,.54,x,1.6,-.5],['b',0xbfe6f5,.4,.26,.06,x,1.2,-.23],['c',0x26272c,.07,.8,.07,x+.38,.95,-.35],['b',0x26272c,.1,.22,.16,x+.38,1.3,-.28])}
 if(t>1)p.push(['b',0xfff3dc,2,1.7,1.5,-w/2+.5,.95,-2.6],['b',c,2.2,.18,1.7,-w/2+.5,1.88,-2.6],...pane(-w/2+.5,1.05,-1.83,1,.7));
 if(t>2)p.push(...lampPost(-w/2-.4,1.4),...lampPost(w/2+.4,1.4),...bush(w/2+.2,-2,.7));
 if(t>3)p.push(['b',0xffc928,w+.74,.1,2.74,0,h+.44,-.6],['b',0x3b4a63,.2,4.6,.2,w/2+.6,2.3,-2.2],['b',c,1.2,1.2,.2,w/2+.6,4.4,-2.2],['b',0xffffff,.7,.7,.24,w/2+.6,4.4,-2.2]);
 return {p};
}
// Worker houses: a small village of its own. Two huts at first, then more and better homes.
function homesLook(t){
 const spots=[[-2.6,-1.5],[1,-1.5],[-2.6,1.3],[1,1.3],[4.2,-1.5],[4.2,1.3]].slice(0,[2,3,4,5,6][t]),walls=[0xffe3c4,0xdcecff,0xffd9e0,0xe6f2cc,0xfff1b8,0xe9ddff],roofs=[0xd8573f,0x3f78c0,0x2f9e84,0x8a5cc4,0xe0762e,0xc8455a],p=[['b',0xe8d6a8,9.6,.06,1,.6,.04,0],['b',0xe8d6a8,1,.06,5.2,-.8,.04,0]];
 spots.forEach(([x,z],i)=>{const two=t>2&&i<t-1,h=two?2.4:1.4,wood=t==0,wall=wood?0xb0703c:walls[i],roof=wood?0x6f9a3c:roofs[i];
  p.push(['b',0x9b968c,2.4,.14,1.8,x,.07,z-.3],['b',wall,2.1,h,1.5,x,.14+h/2,z-.3],gable(roof,2.1,.9,2.5,x,.14+h,z-.3),['b',0x6b3f24,.45,.85,.08,x-.5,.56,z+.48],['b',0xffffff,.62,.56,.06,x+.45,.9,z+.46],['b',0xffe27a,.48,.42,.08,x+.45,.9,z+.47],['b',0x9c5a48,.28,.7,.28,x+.6,h+.95,z-.6]);
  if(two)for(const d of[-.5,.45])p.push(['b',0xffffff,.56,.5,.06,x+d,1.95,z+.46],['b',0xffe27a,.42,.36,.08,x+d,1.95,z+.47]);
  if(t>0)p.push(['s',[0xff6b8a,0xffd23c,0xffffff][i%3],.2,.2,.2,x+1,.2,z+.75],['s',0x58b83e,.4,.34,.4,x+1.1,.15,z+.62])});
 // Washing on the line, a well, and lamps once the village has grown.
 p.push(['c',0x8a5530,.08,1.4,.08,-4.3,.7,-.6],['c',0x8a5530,.08,1.4,.08,-4.3,.7,1.8],['b',0xfff6dc,.04,.03,2.4,-4.3,1.3,.6],...[0,1,2,3].map(i=>['b',[0xe8553d,0xffffff,0x3f8fd0,0xffc928][i],.05,.5,.4,-4.3,1.05,-.2+i*.55]));
 if(t>1)p.push(['c',0xb9b4a9,.9,.6,.9,-.8,.3,0],['c',0x3f8fd0,.7,.62,.7,-.8,.3,0],...[-.42,.42].map(d=>['c',0x8a5530,.08,1.3,.08,-.8+d,.7,0]),['k',0xd8573f,1.3,.5,1.3,-.8,1.5,0]);
 if(t>2)p.push(...lampPost(2.7,.1),...lampPost(-4.2,-2.2));
 if(t>3)p.push(...lampPost(5.6,.1),['k',0x2f9e44,1,1.8,1,-4.2,1,-3],['k',0x2f9e44,1,1.8,1,5.7,1,-2.8]);
 return {p};
}
const coldLook=t=>recolor(storeLook(t),{[0xcf9a5c]:0xb8d8e8,[0xdcab6c]:0xcfe8f4,[0xd49a5c]:0xb8d8e8,[0xe4b073]:0xcfe8f4,[0xb94a34]:0x4f9fc8,[0xc9563d]:0x62b0d8,[0xa83e2c]:0x3f8ab8,[0xbd4d38]:0x4f9fc8,[0x8f3324]:0x2f6f98,[0x5a4636]:0xffffff,[0x613897]:0x3f8ab8,[0x9555ce]:0xffffff,[0xae69d8]:0x8fd0ec,[0x7738a0]:0x3f8ab8,[0xbd6934]:0x8fc4dc,[0xc6783a]:0x9fd0e6,[0xe49b51]:0xb8d8e8,[0xeeb368]:0xcfe8f4,[0x8a5cc4]:0x4f9fd8,[0xffc928]:0xbfeaff,[0x774023]:0x7a98a8});
// The van and the truck are open at the back, so everyone can see what goes to town.
const VAN=[...[[.72,1.05],[-.72,1.05],[.72,-1.2],[-.72,-1.2]].flatMap(([x,z])=>wheel(x,z,.68).map(q=>{const o=q.slice();o[3]*=3;return o})),['b',0x2f6fc0,1.5,.35,3.5,0,.55,-.1],['b',0x2f6fc0,1.5,.45,.75,0,.85,1.35],['b',0xffffff,1.52,.12,.76,0,.7,1.36],
 ['b',0x2f6fc0,1.5,.5,.12,0,1,-.05],...[-.68,.68].flatMap(x=>[['b',0x2f6fc0,.1,.4,.9,x,.9,.5],['b',0xffffff,.09,1.1,.09,x,1.5,.95,-.12],['b',0xffffff,.09,1.1,.09,x,1.5,0]]),['b',0x2f6fc0,1.6,.12,1.25,0,2.32,.48],
 ['b',0xb9824a,1.44,.08,1.75,0,.74,-.95],...[-.72,.72].map(x=>['b',0xffffff,.08,.35,1.75,x,.92,-.95]),['b',0xffffff,1.5,.35,.08,0,.92,-1.82],['s',0xfff4b8,.22,.22,.12,.5,.8,1.74],['s',0xfff4b8,.22,.22,.12,-.5,.8,1.74]];
const TRUCK=[...[[.85,1.5],[-.85,1.5],[.85,-1],[-.85,-1],[.85,-1.9],[-.85,-1.9]].flatMap(([x,z])=>wheel(x,z,.86).map(q=>{const o=q.slice();o[3]*=4;return o})),['b',0x3b3f4a,1.4,.24,5,0,.62,-.35],['b',0xe07a1c,1.9,.75,1.35,0,1.1,1.6],['b',0xffffff,1.92,.14,1.36,0,.95,1.61],
 ['b',0xe07a1c,1.9,1.1,.12,0,1.9,.95],...[-.88,.88].flatMap(x=>[['b',0xffffff,.1,1,.1,x,1.95,2.2,-.1],['b',0xe07a1c,.12,.3,1.2,x,1.55,1.6]]),['b',0xe07a1c,2,.16,1.6,0,2.52,1.55],['s',0xffc928,.26,.2,.26,.6,2.68,1.7],['s',0xffc928,.26,.2,.26,-.6,2.68,1.7],
 ['b',0xa9683c,1.95,.1,3.4,0,.8,-.95],...[-.96,.96].flatMap(x=>[['b',0xe07a1c,.08,.24,3.4,x,.98,-.95],['b',0xfff0d0,.08,.16,3.4,x,1.32,-.95],...[-2.6,-1.5,-.4,.7].map(z=>['b',0x3b3f4a,.1,.75,.1,x,1.15,z])]),['b',0xe07a1c,1.95,.5,.08,0,1.05,-2.65],['s',0xfff4b8,.28,.28,.12,.62,1,2.3],['s',0xfff4b8,.28,.28,.12,-.62,1,2.3],['c',0x9aa3ab,.14,1.5,.14,-1.02,2.1,.85]];
// A driver sits in the cab. The whole vehicle turns with them.
function driverBody(kind,shirt,hat,skin,cut,b){const o=new T.Group(),q=person(shirt,hat,skin,0x46505e,shirt,cut),big=kind=='truck';if(kind=='train')return trainBody(o,q,b);if(kind=='tour')return tourBody(o,q,b);if(kind=='fisher'||kind=='captain')return seaBody(o,q,b,kind);q.position.set(0,big?.55:.32,big?1.5:.42);q.scale.setScalar(.82);q.p.L.rotation.x=q.p.R.rotation.x=-1.4;q.p.A.rotation.x=q.p.B.rotation.x=-1.1;o.add(q,mesh(painted([...(big?TRUCK:VAN),...(b?[-1,1].flatMap(s=>logoArt(b,s*(big?1.03:.8),big?1.16:.98,big?-.6:.5,big?.8:.44,s*H)):[])],b)));o.p=q.p;o.big=big;return o}
const TROLLEY=[...wheel(.32,.75,.34),...wheel(-.32,.75,.34),['b',0x9aa3ab,.8,.07,.9,0,.24,.85],['b',0xe8413c,.07,1,.07,.34,.75,.42],['b',0xe8413c,.07,1,.07,-.34,.75,.42],['b',0xe8413c,.75,.07,.07,0,1.22,.42]];
const NOZZLE=[['b',0x26272c,.12,.32,.14,0,-.56,.16],['c',0x9aa3ab,.06,.36,.06,0,-.6,.36,H],['c',0x26272c,.07,.8,.07,.05,-.3,-.12,.4]];
const BUCKET=[['u',0x57c7e8,.36,.36,.36,0,-.72,.06],['s',0xf0c03c,.32,.16,.32,0,-.56,.06]];
// Washing lines with coloured cloth in the free corner of Tailor village.
const CLOTH_LINES=[0,1,2].flatMap(j=>[['c',0x8a5530,.12,1.9,.12,3.6,.95,3.2+j*2.2],['c',0x8a5530,.12,1.9,.12,10.2,.95,3.2+j*2.2],['b',0xfff6dc,6.6,.04,.04,6.9,1.78,3.2+j*2.2],...[0,1,2,3,4].map(i=>['b',[0xc8455a,0x3f8fd0,0xffc928,0x3fae8a,0x8a5cc4,0xfff3dc,0xe8875a][(i+j*2)%7],1,1.2,.05,4.5+i*1.2,1.16,3.2+j*2.2])]);
// ---------- Market street ----------
const shopIn=(t,c)=>recolor(plankShopLook(t),{[0xf44738]:c[0],[0xd8573f]:c[0],[0x3f78c0]:c[0],[0x1f8fd6]:c[0],[0x2f9e84]:c[1],[0xf7e6bd]:c[2],[0xe9d29b]:c[3],[0x8fd6f2]:c[2]});
// Farm shop: green, with crates of vegetables and sacks of grain outside.
function farmLook(t){
 const L=shopIn(t,[0x3f9a48,0xf2a01c,0xeaf5c8,0xb9d67a]),crate=(x,z,c)=>[['b',0xb9824a,.8,.42,.6,x,.21,z],...[-.22,0,.22].flatMap(a=>[-.13,.13].map(b=>['s',c,.24,.24,.24,x+a,.47,z+b]))],sack=(x,z)=>[['s',0xe6d2a0,.56,.7,.5,x,.3,z],['k',0xd8bf86,.3,.3,.3,x,.7,z]];
 return {...L,p:[...L.p,...crate(-3.4,1.5,0xf28a1c),...sack(-3.5,.6),...(t>0?crate(-4.4,1.5,0xd8392f):[]),...(t>1?[...sack(-4.2,.5),...crate(3.5,1.4,0x8a4fb0)]:[]),...(t>2?crate(4.5,1.4,0xf5d13c):[]),...(t>3?crate(-3.4,-.6,0x6fbf3a):[])]};
}
// Furniture shop: dark wood and teal, with chairs and baskets to try.
function furnLook(t){
 const L=shopIn(t,[0x1f7f86,0xc98a4b,0xd8efec,0x8fc4bf]),chair=(x,z)=>[['b',0xb0703c,.6,.1,.6,x,.5,z],['b',0xb0703c,.6,.75,.1,x,.9,z-.26],...[-.24,.24].flatMap(a=>[-.24,.24].map(b=>['b',0x8a5530,.09,.5,.09,x+a,.25,z+b])),['b',0xd8573f,.5,.08,.5,x,.58,z]],basket=(x,z)=>[['u',0xd9a75a,.6,.5,.6,x,.25,z],['o',0xb9824a,.62,.62,.5,x,.5,z,H]];
 return {...L,p:[...L.p,...chair(-3.4,1.2),...(t>0?basket(-4.3,1.4):[]),...(t>1?[...chair(3.5,1.2),['c',0xb0703c,1,.1,1,4.5,.7,1.2],['c',0x8a5530,.14,.7,.14,4.5,.35,1.2]]:[]),...(t>2?basket(-3.5,-.2):[]),...(t>3?chair(-4.4,-.3):[])]};
}
// Jewellery shop: deep violet and white, with stones on pedestals.
function jewelLook(t){
 const L=shopIn(t,[0x5b3f9a,0xffc928,0xf1eaff,0xb9a6e0]),gem=(x,z,c)=>[['b',0xf4f1fa,.6,.9,.6,x,.45,z],['b',0xffc928,.68,.1,.68,x,.92,z],['d',c,.46,.6,.46,x,1.28,z]];
 return {...L,p:[...L.p,...gem(-3.4,1.3,0x57d8e8),...(t>0?gem(-4.4,1.3,0xff6b8a):[]),...(t>1?gem(3.5,1.3,0x8fdc6a):[]),...(t>2?gem(4.5,1.3,0xffd23c):[]),...(t>3?gem(-3.5,0,0xc77dff):[])]};
}
// ---------- Vegetable and stone land ----------
Object.assign(FOOD_ART,{sprinkler:[['c',0xdfe6ea,.16,1.9,.16,0,.95,0],['b',0x1f8fd6,1.3,.15,.15,0,1.95,0],['s',0x1f8fd6,.4,.34,.4,0,1.98,0]]});
const bigger=(art,k,x,y,z)=>art.map(q=>{const o=q.slice();for(const i of[2,3,4])o[i]*=k;o[5]=q[5]*k+x;o[6]=q[6]*k+y;o[7]=(q[7]||0)*k+z;return o});
// Vegetable market: striped green and orange, with boxes that fill up as it grows.
function vegLook(t){
 const L=shopIn(t,[0x4fae3f,0xe8791a,0xf4f8d8,0xd5e59a]),box=(x,z,it)=>[['b',0xb9824a,1,.36,.72,x,.18,z],...[-.25,.25].flatMap(a=>bigger(ITEM_ART[it],.9,x+a,.3,z))];
 return {...L,p:[...L.p,...box(-3.5,1.5,'tomato'),...(t>0?box(-4.7,1.5,'potato'):[]),...(t>1?box(3.6,1.4,'pumpkin'):[]),...(t>2?box(4.8,1.4,'chilli'):[]),...(t>3?[...box(-3.5,.3,'mushroom'),...box(3.6,.2,'carrot')]:[])]};
}
// Pickle and spice shop: deep red and gold, with giant jars and open spice sacks.
function spiceLook(t){
 const L=shopIn(t,[0xb8322c,0xf2b61c,0xfff0d4,0xf0cf9a]),jar=(x,z,k=2)=>bigger(ITEM_ART.pickle,k,x,0,z),sack=(x,z,c)=>[['u',0xd8b878,.72,.5,.72,x,.25,z],['k',c,.6,.36,.6,x,.64,z]];
 return {...L,p:[...L.p,...sack(-3.4,1.5,0xf0a51e),...(t>0?sack(-4.3,1.5,0xc8392f):[]),...(t>1?jar(3.6,1.4):[]),...(t>2?[...jar(4.8,1.3,1.6),...sack(-3.4,.5,0x6f9a3c)]:[]),...(t>3?[...jar(-4.5,.3,2.2),...sack(3.6,.2,0xe8791a)]:[])]};
}
// Stone and pottery shop: terracotta, with tall pots outside.
function potLook(t){
 const L=shopIn(t,[0xc0603a,0x3f8f96,0xfbe8d4,0xe6bf9c]),pot=(x,z,k)=>bigger(ITEM_ART.pot,k,x,0,z),pal=(x,z,it,n)=>Array.from({length:n},(_,i)=>bigger(ITEM_ART[it],1,x+(i%2-.5)*.8,(i>>1)*(it=='brick'?.22:.32),z)).flat();
 return {...L,p:[...L.p,...pot(-3.5,1.4,1.8),...(t>0?pal(3.7,-.4,'brick',4):[]),...(t>1?pot(-4.6,1.3,2.4):[]),...(t>2?pal(3.7,-1.3,'slab',6):[]),...(t>3?[...pot(5.2,-1,2.6),...pot(-3.6,.2,1.5)]:[])]};
}
// Stone yard: the storage look in grey stone and terracotta.
const yardLook=t=>recolor(storeLook(t),{[0xcf9a5c]:0xb4aea0,[0xdcab6c]:0xc6c0b2,[0xd49a5c]:0xb4aea0,[0xe4b073]:0xc6c0b2,[0xc9b08a]:0xb4aea0,[0xd8c19c]:0xc6c0b2,[0xb94a34]:0x9a9486,[0xc9563d]:0xaaa598,[0xa83e2c]:0x9a9486,[0xbd4d38]:0xaaa598,[0x8f3324]:0x6f6a60,[0x5a4636]:0xb8583a,[0x613897]:0x8a8478,[0x9555ce]:0xb8583a,[0xae69d8]:0xd0744e,[0x7738a0]:0x9a4a32,[0xbd6934]:0x9a9486,[0xc6783a]:0xaaa598,[0xe49b51]:0xb4aea0,[0xeeb368]:0xc6c0b2,[0x8a5cc4]:0xb8583a,[0x774023]:0x6f6a60});
// Water tower: a barrel on wooden legs at first, a tall white and gold tower in the end.
function towerLook(t){
 const h=[1.9,2.4,3,3.7,4.4][t],w=[1.9,2.3,2.7,3,3.3][t],body=[0xb9824a,0xa9683c,0x57a7d8,0xf4f8fb,0xffffff][t],band=[0x7d4d26,0xd8dde2,0xffffff,0x3f8fd0,0xffc928][t],roof=[0x8a5530,0xc8553a,0x2f6fa8,0x3f8fd0,0x1f8fd6][t],leg=t<2?0x8a5530:t<4?0x8a929a:0xdfe6ea,d=w*.36,top=h+[1.3,1.6,1.8,2,2.2][t];
 const p=[['b',t<2?0xb9a98a:0xb9b4a9,4,.14,3.2,0,.07,0],...[-1,1].flatMap(a=>[-1,1].map(b=>['c',leg,.2,h,.2,a*d,h/2,b*d])),...[-1,1].flatMap(b=>[['b',leg,2*d,.12,.12,0,h*.5,b*d],['b',leg,Math.hypot(2*d,h*.5),.09,.09,0,h*.75,b*d,0,0,Math.atan2(h*.5,2*d)]]),
  ['c',leg,w+.3,.14,w+.3,0,h+.05,0],['c',body,w,top-h,w,0,(h+top)/2,0],...[.2,.5,.8].map(k=>['c',band,w+.06,.12,w+.06,0,h+(top-h)*k,0]),['k',roof,w+.5,1,w+.5,0,top+.45,0],
  ['c',0x3f8fd0,.18,h,.18,0,h/2,0],['b',leg,.08,top,.08,w/2+.12,top/2,.2],['b',leg,.08,top,.08,w/2+.12,top/2,-.2],...Array.from({length:Math.floor(top/.45)},(_,i)=>['b',leg,.07,.06,.44,w/2+.12,.3+i*.45,0]),
  ['c',0x3f8fd0,.2,.9,.2,0,.5,1.35],['o',0xe8413c,.62,.62,.5,0,1.05,1.4]];
 if(t>0)p.push(...bush(-2,1.4),['u',0x8a5530,.9,.5,.9,1.6,.3,1.3],['c',0x57c7e8,.8,.05,.8,1.6,.55,1.3]);
 if(t>1)p.push(['c',0x3f8fd0,.16,1.5,.16,-1.2,.25,1.35,0,0,H],['b',0xdfe6ea,1,.9,.8,-2,.55,-.4],['b',0x3f8fd0,1.1,.14,.9,-2,1.05,-.4]);
 if(t>2)p.push(...lampPost(-2.3,1.9),...lampPost(2.3,1.9),['s',0xffffff,.5,.5,.12,0,(h+top)/2,w/2],['k',0x57c7e8,.3,.36,.1,0,(h+top)/2+.06,w/2+.06]);
 if(t>3)p.push(['s',0xffc928,.4,.4,.4,0,top+1.1,0],...[-2,2].map(x=>['c',0xffc928,.16,1.1,.16,x,.6,-1.4]),['b',0xffc928,4,.08,.08,0,1.1,-1.4],...bush(2.2,-.6,.8));
 return {p};
}
// Brick kiln: a round oven of clay and brick. It gets a second oven, stone walls and at last a golden crown.
function kilnLook(t){
 const c=[0xb8704a,0xc0603f,0xc0523a,0xc85a40,0xd06848][t],dome=(x,z,k)=>[['c',0x8f4a34,2.9*k,.5,2.7*k,x,.35,z],['s',c,2.8*k,3*k,2.6*k,x,.95*k,z],['c',0x8f4a34,2.72*k,.14,2.52*k,x,1.35*k,z],['b',0x7a3a28,1.15*k,1.2*k,.3,x,.75*k,z+1.2*k],['b',0x2a1410,.85*k,.95*k,.32,x,.65*k,z+1.22*k],['b',0xff9a2e,.7*k,.35*k,.34,x,.4*k,z+1.23*k],['b',0xffd23c,.4*k,.2*k,.36,x,.32*k,z+1.24*k]];
 const p=[['b',t>2?0xb9b4a9:0xb9a98a,5.6,.2,4.2,0,.1,0],...dome(t>1?-.1:.3,0,t>1?1.12:1),['c',0x9c5a48,.7,3.9,.7,-1.7,2.9,-.7],['c',0xe8dccb,.86,.2,.86,-1.7,4.85,-.7]];
 const rows=(x,z,n)=>Array.from({length:n},(_,i)=>['b',i%2?0xd0644a:0xc0523a,.9,.2,.44,x,.3+(i>>1)*.21,z+(i%2)*.46]);
 p.push(...rows(2.1,.9,4));if(t>0)p.push(...rows(2.1,-.4,8),...bush(-2.75,1.9),...bush(2.75,1.9));
 if(t>1)p.push(...dome(2,-.9,.72));
 if(t>2)p.push(...[-2.6,2.6].flatMap(x=>timber(0xaaa598,0xc2bdb0,.24,1.6,3.6,x,.2,-.2)),...timber(0xaaa598,0xc2bdb0,5.4,2,.24,0,.2,-1.95),...lampPost(-3.2,1.95),...lampPost(3.2,1.95));
 if(t>3)p.push(['c',0xffc928,3,.14,2.8,-.1,1.9,0],['c',0xffc928,.9,.16,.9,-1.7,4.6,-.7],['b',0xffc928,5.6,.12,.3,0,2.25,-1.95],['s',0xffc928,.34,.34,.34,-.1,2.8,0]);
 return {p,sign:[3.1,1.2]};
}
// The new kitchens and factories show what they make beside the door. More stands there with every look.
const PROPS={chips:['potato','chips'],sauce:['tomato','sauce'],pickle:['carrot','pickle'],masala:['spice','masala'],curry:['pumpkin','curry'],pottery:['clay','pot'],ojuice:['orange','ojuice'],sugar:['cane','sugar'],split:['banana','split'],bonbon:['cocoa','bonbon'],lassi:['mango','lassi'],jam:['strawberry','jam'],oil:['coconut','oil'],teafac:['tealeaf','hilltea'],roastery:['bean','coffee'],candle:['comb','candle'],glass:['sand','glass'],perfume:['rose','perfume'],soap:['lavender','soap'],furniture:['maple','table'],bookcase:['book','bookcase'],paper:['birch','paper'],toy:['maple','toy'],kite:['paper','kite'],print:['paper','book'],giftw:['toy','gift'],cannery:['tuna','tin'],pearlroom:['oyster','seapearl'],necklace:['seapearl','necklace'],grill:['tuna','grill'],chowder:['oyster','chowder'],marsh:['sugar','marsh'],pie:['strawberry','pie'],lantern:['paper','lantern']};
function makerLook(id,d,t){
 if(id=='kiln')return kilnLook(t);if(id=='boats')return dockLook(t);const L=factoryLook(d,t),q=PROPS[id];if(!q)return L;const[a,b]=q,stand=(x,z)=>['b',0x9a6534,1.1,.24,1,x,.12,z];
 return {...L,p:[...L.p,stand(-3.6,1.1),...bigger(ITEM_ART[a],1.5,-3.6,.24,1.1),...(t>0?[stand(3.6,1.1),...bigger(ITEM_ART[b],1.7,3.6,.24,1.1)]:[]),...(t>1?[stand(3.7,-.3),...bigger(ITEM_ART[b],1.5,3.7,.24,-.3)]:[]),...(t>3?bigger(ITEM_ART[b],3,0,5.4,1.1):[])]};
}

// ---------- Fruit land ----------
const crateOf=(x,z,it,k=.9)=>[['b',0xb9824a,1,.36,.72,x,.18,z],...[-.25,.25].flatMap(a=>bigger(ITEM_ART[it],k,x+a,.3,z))];
// Fruit and juice bar: orange and leaf green, with fruit crates and at last a giant orange with a straw.
function fruitLook(t){
 const L=shopIn(t,[0xf58a1c,0x4fae3f,0xfff6d8,0xf0dca0]);
 return {...L,p:[...L.p,...crateOf(-3.5,1.5,'orange'),...(t>0?crateOf(-4.7,1.5,'banana'):[]),...(t>1?crateOf(3.6,1.4,'mango'):[]),...(t>2?[...crateOf(4.8,1.4,'strawberry'),['c',0xffffff,.1,2,.1,-4.3,1,.2],['k',0xff7f6b,2,.6,2,-4.3,2.2,.2],['c',0xb9824a,1,.1,1,-4.3,.8,.2]]:[]),...(t>3?bigger(ITEM_ART.ojuice,2.6,4.2,0,.1):[])]};
}
// Sweet shop: pink and mint, with lollipops, a sugar sack and a box of bonbons that grows.
function sweetLook(t){
 const L=shopIn(t,[0xf07fae,0x6fd0c0,0xfff0f6,0xf6cfe0]),lolly=(x,z,c,h=1.5)=>[['c',0xffffff,.09,h,.09,x,h/2,z],['s',c,.72,.72,.2,x,h+.25,z],['s',0xffffff,.4,.4,.22,x,h+.25,z],['s',c,.18,.18,.24,x,h+.25,z]];
 return {...L,p:[...L.p,...lolly(-3.4,1.5,0xe8413c),...(t>0?lolly(3.5,1.5,0x57a7d8):[]),...(t>1?bigger(ITEM_ART.sugar,1.7,-4.4,0,1.4):[]),...(t>2?[...lolly(4.4,1.2,0xffc928,2),...bigger(ITEM_ART.jam,1.8,3.7,0,.4)]:[]),...(t>3?[...bigger(ITEM_ART.bonbon,2.4,-4.2,0,.1),...lolly(5,.2,0x9555ce,2.4)]:[])]};
}
// The cups won so far stand on two wooden steps in front of the player's home.
function cupStand(ids){
 const p=[['b',0x8a5530,3,.34,.5,0,.17,.3],['b',0xa9683c,3,.7,.5,0,.35,-.2]];
 ids.forEach((id,i)=>{const x=(i%5-2)*.56,z=i<5?.3:-.2,y=i<5?.34:.7,c=AWARDS[id][4];p.push(['b',c,.3,.12,.24,x,y+.06,z],['c',0xffc928,.08,.16,.08,x,y+.2,z],['u',0xffc928,.34,.26,.34,x,y+.4,z],['c',0xffe27a,.26,.03,.26,x,y+.53,z],...[-1,1].map(a=>['b',0xf2b61c,.06,.16,.06,x+a*.19,y+.42,z]))});
 return p;
}

// ---------- Hill land ----------
// A pail with three flowers in it.
const pail=(x,z,it,k=1.2)=>[['c',0x9fc6d2,.62,.5,.62,x,.25,z],['c',0xd8ecf0,.68,.08,.68,x,.5,z],...[-.16,.16].flatMap((a,i)=>bigger(ITEM_ART[it],k,x+a,.3,z+(i?-.08:.08)))];
// Tea stall: tea green and wood, with crates of leaves and beans, small tables, and at last a giant cup.
function teaLook(t){
 const L=shopIn(t,[0x3f8f58,0xc8552f,0xf4f0d8,0xe2d4a4]),seat=(x,z,c)=>[['c',0xa9683c,1,.1,1,x,.72,z],['c',0x8a5530,.12,.7,.12,x,.36,z],['c',c,.44,.42,.44,x-.8,.21,z+.1],['c',c,.44,.42,.44,x+.8,.21,z+.1],...bigger(ITEM_ART.hilltea,.8,x,.77,z)];
 return {...L,p:[...L.p,...crateOf(-3.5,1.5,'tealeaf'),...(t>0?crateOf(-4.7,1.5,'bean'):[]),...(t>1?seat(4,1.3,0xc8552f):[]),...(t>2?[['c',0xffffff,.1,2,.1,-4.3,1,.2],['k',0x3f8f58,2,.6,2,-4.3,2.2,.2],['c',0xb9824a,1,.1,1,-4.3,.8,.2]]:[]),...(t>3?bigger(ITEM_ART.coffee,3.2,4.4,0,-.6):[])]};
}
// Flower shop: rose pink and fresh green, with more pails of flowers at every look and a rose arch at last.
function flowerLook(t){
 const L=shopIn(t,[0xe8587f,0x57ad5c,0xfff2f4,0xf6d9dc]);
 return {...L,p:[...L.p,...pail(-3.4,1.5,'rose'),...(t>0?pail(-4.4,1.4,'lavender'):[]),...(t>1?[...pail(3.4,1.5,'lavender'),...pail(4.3,1.3,'rose')]:[]),...(t>2?[['b',0xb9824a,1.8,.5,.7,-4,.25,.1],...[-.55,0,.55].flatMap((a,i)=>bigger(ITEM_ART[i%2?'lavender':'rose'],1.3,-4+a,.45,.1))]:[]),
  ...(t>3?[...[3.4,5].map(x=>['c',0xffffff,.14,2.3,.14,x,1.15,.1]),...Array.from({length:9},(_,i)=>{const a=i*Math.PI/8;return['s',[0xe0304f,0x57ad5c,0xffb0c4][i%3],.55,.5,.5,4.2-Math.cos(a)*.85,2.2+Math.sin(a)*.8,.1]})]:[])]};
}
// Soap and perfume shop: lavender and gold, with candles, bottles and at last a giant perfume bottle.
function scentLook(t){
 const L=shopIn(t,[0x8f6cd0,0xe0a63a,0xf8f2ff,0xe4d8f4]);
 return {...L,p:[...L.p,...crateOf(-3.5,1.5,'glass'),...(t>0?bigger(ITEM_ART.candle,1.8,3.5,0,1.4):[]),...(t>1?crateOf(-4.7,1.5,'soap'):[]),...(t>2?[...bigger(ITEM_ART.candle,2.6,4.5,0,.9),...bigger(ITEM_ART.soap,2.2,-4.2,0,.2)]:[]),...(t>3?bigger(ITEM_ART.perfume,3.6,4.3,0,-.7):[])]};
}

// ---------- Workshop land ----------
// Furniture showroom: deep teal and maple, with furniture on show outside and at last a giant armchair.
function showroomLook(t){
 const L=shopIn(t,[0x2f6f6a,0xd8662f,0xfbf0dc,0xe6cfa4]),set=(x,z)=>[...bigger(ITEM_ART.table,1.6,x,0,z),['c',0xfff3dc,.18,.24,.18,x,.88,z],['d',0xf4587a,.24,.24,.24,x,1.08,z]];
 const chair=(x,z,k,c)=>bigger([['b',c,1,.34,.9,0,.4,0],['b',c,1,.8,.26,0,.8,-.4],['b',0xfff3dc,.7,.14,.62,0,.62,.08],...[-.5,.5].map(a=>['b',c,.22,.62,.9,a,.48,0]),...[-.4,.4].flatMap(a=>[-.3,.3].map(b=>['b',0x7a4a30,.1,.22,.1,a,.11,b]))],k,x,0,z);
 return {...L,p:[...L.p,...set(-3.6,1.4),...(t>0?bigger(ITEM_ART.bookcase,1.8,3.5,0,1):[]),...(t>1?chair(-4.9,1.2,.9,0xd8662f):[]),...(t>2?[...chair(4.7,1,.9,0x3f8fd0),...set(-4.4,-.2)]:[]),...(t>3?chair(4.3,-1,1.9,0xe0548a):[])]};
}
// Gift shop: red, white and gold, with more parcels at every look and at last one as big as a hut.
function giftLook(t){
 const L=shopIn(t,[0xe0405a,0x2f9e84,0xfff4ec,0xf6dccb]),box=(x,z,k,a,b)=>[['b',a,k,k*.8,k,x,k*.4,z],['b',b,k*.24,k*.84,k*1.04,x,k*.41,z],['b',b,k*1.04,k*.84,k*.24,x,k*.41,z],['d',b,k*.5,k*.34,k*.3,x-k*.24,k*.98,z,0,0,.4],['d',b,k*.5,k*.34,k*.3,x+k*.24,k*.98,z,0,0,-.4]];
 return {...L,p:[...L.p,...box(-3.5,1.4,.8,0x3f8fd0,0xffd23c),...(t>0?box(3.5,1.4,.9,0x6fbe4a,0xffffff):[]),...(t>1?[...box(-4.5,1.1,1,0xff6f91,0xffd23c),...bigger(ITEM_ART.toy,1.9,3.5,0,.2)]:[]),...(t>2?[...box(4.6,1.1,1.1,0x7a4fb0,0xffb0d0),...bigger(ITEM_ART.book,2,-3.5,0,.3)]:[]),...(t>3?box(4.6,-1.1,2.1,0xe0405a,0xffd23c):[])]};
}
// Train station: a counter for the goods and a platform beside it. It grows a roof, a clock and at last a clock tower.
function railLook(t){
 const L=shopIn(t,[0x7d3b2e,0xffc928,0xf6e4c8,0xdcb98c]),w=t<2?0xb9824a:0xc9bba4;
 return {...L,p:[...L.p,['b',w,3,.34,3.6,4.9,.17,1.7],['b',0xffd23c,3,.05,.14,4.9,.36,3.4],['b',0x8a5530,1.5,.1,.45,4.7,.7,.7],...[-.55,.55].map(x=>['b',0x8a5530,.1,.36,.4,4.7+x,.5,.7]),...lampPost(6.2,2.9),
  ...(t>0?[['b',0xa9683c,.7,.5,.5,3.9,.6,2.2],['b',0xffc928,.72,.08,.52,3.9,.66,2.2]]:[]),
  ...(t>1?[...[3.6,6.1].flatMap(x=>[['c',0x5a4636,.14,2.7,.14,x,1.6,.3],['c',0x5a4636,.14,2.7,.14,x,1.6,1.7]]),['b',0x7d3b2e,3.3,.14,2.2,4.9,2.95,1,.08],['b',0xffc928,3.3,.12,.1,4.9,2.84,2.1]]:[]),
  ...(t>2?[['c',0x3b4a63,.12,2.4,.12,3.6,1.5,3],['s',0xffffff,.8,.8,.2,3.6,2.9,3],['b',0x26272c,.05,.3,.24,3.6,3.02,3],['b',0x26272c,.2,.05,.24,3.68,2.9,3]]:[]),
  ...(t>3?[['b',0xf6e4c8,1.5,4.6,1.5,-3.9,2.3,-1],['b',0xffc928,1.7,.16,1.7,-3.9,4.6,-1],['s',0xffffff,1,1,.2,-3.9,3.9,-.24],['b',0x26272c,.06,.4,.24,-3.9,4.05,-.22],['b',0x26272c,.28,.06,.24,-3.8,3.9,-.22],['k',0x7d3b2e,2.2,1.4,2.2,-3.9,5.35,-1]]:[])]};
}
// Goods shed: the storage look in barn red and cream.
const shedLook=t=>recolor(storeLook(t),{[0x5a4636]:0x7d3b2e,[0x613897]:0x9a4a32,[0x9555ce]:0xb5583a,[0xae69d8]:0xd0744e,[0x7738a0]:0x7d3b2e,[0x8a5cc4]:0xffc928,[0xb94a34]:0x7d3b2e,[0xc9563d]:0x964a38,[0xa83e2c]:0x7d3b2e,[0xbd4d38]:0x964a38,[0x8f3324]:0x5f2a20});
// Solar field: rows of blue panels on the left, and beside them a small house with the batteries.
function solarLook(t){
 const p=[],rows=[1,2,2,3,3][t],cols=[2,2,3,3,4][t],frame=[0xb9824a,0xc9d0d6,0xdfe6ea,0xffffff,0xffc928][t];
 for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){const x=-13.4+(i-(cols-1)/2)*2.2,z=(j-(rows-1)/2)*2.1;
  p.push(['b',frame,2.05,.1,1.5,x,.95,z,.55],['b',0x24508f,1.9,.12,1.36,x,.97,z+.005,.55],['b',0x3f7fd0,.86,.13,.58,x-.48,1.16,z-.32,.55],['b',0x3f7fd0,.86,.13,.58,x+.48,.8,z+.34,.55],['b',0x8a929a,.12,.95,.12,x-.7,.45,z],['b',0x8a929a,.12,.95,.12,x+.7,.45,z])}
 const wall=[0xb0703c,0xe6d2b0,0xf4f1ea,0xf4f8fb,0xffffff][t],roof=[0x8a5530,0xe07a1c,0x3f8fd0,0x2f6fa8,0xffb81c][t];
 p.push(['b',0xb9b4a9,4.3,.16,3.2,0,.08,0],['b',wall,2.6,1.9,2,-.5,1.1,-.3],gable(roof,2.6,.9,3,-.5,2.05,-.3),['b',0x8a5530,.7,1.2,.1,-1,.75,.73],...pane(.1,1.2,.72,.6,.6),
  ...Array.from({length:1+(t>1)+(t>3)},(_,i)=>[['b',0x3b4a63,.62,1.1,.62,1.45,.7,.7-i*.8],['b',0x7fe08a,.64,.14,.64,1.45,.55,.7-i*.8],['b',0xffc928,.64,.1,.64,1.45,1.28,.7-i*.8]]).flat(),['b',0x3b4a63,4.6,.08,.08,-3.9,.1,-1.2]);
 if(t>0)p.push(...bush(-2.2,1.3));
 if(t>1)p.push(...lampPost(-2.2,1.85));
 if(t>2)p.push(['b',0x24508f,1.3,.08,1.1,-1.1,2.72,.3,.72],['b',0x24508f,1.3,.08,1.1,.3,2.72,.3,.72]);
 if(t>3)p.push(['c',0xffffff,.18,4.6,.18,-1.9,2.3,-1.5],['s',0xffc928,.7,.7,.22,-1.9,4.6,-1.4],...[0,1,2,3].map(i=>['b',0xffc928,1.3,.12,.12,-1.9,4.6,-1.45,0,0,i*.785]));
 return {p};
}
// The train: an engine with its driver, and open wagons behind it.
const TRAIN_WHEEL=(x,z,k=.62)=>[['c',0x26272c,k,.14,k,x,k/2+.12,z,0,0,H],['c',0xdfe6ea,k*.6,.16,k*.6,x,k/2+.12,z,0,0,H]];
const ENGINE=[...[-.52,.52].flatMap(x=>[1.25,.45,-.45,-1.25].flatMap(z=>TRAIN_WHEEL(x,z))),['b',0x3b3f4a,1.2,.22,3.9,0,.62,0],['c',0xc8392f,1.06,2.2,1.06,0,1.3,.75,H],['c',0xffc928,1.1,.12,1.1,0,1.3,.1,H],['c',0xffc928,1.1,.12,1.1,0,1.3,1.2,H],['c',0x3b3f4a,.9,.12,.9,0,1.3,1.88,H],['s',0xfff4b8,.3,.3,.16,0,1.75,1.85],
 ['c',0x3b3f4a,.34,.8,.34,0,2.1,1.35],['u',0xffc928,.56,.24,.56,0,2.55,1.35],['s',0xffc928,.5,.44,.5,0,1.9,.35],['b',0xc8392f,1.5,.95,1.5,0,1.2,-1.15],...[-.7,.7].flatMap(x=>[-1.82,-.48].map(z=>['b',0xffffff,.1,1.1,.1,x,2.2,z])),['b',0xc8392f,1.75,.14,1.8,0,2.8,-1.15],['b',0xffc928,1.3,.3,.3,0,.45,2]];
const WAGON=[...[-.52,.52].flatMap(x=>[.85,-.85].flatMap(z=>TRAIN_WHEEL(x,z,.56))),['b',0x3b3f4a,1.1,.18,2.9,0,.58,0],['b',0xb9824a,1.5,.1,2.7,0,.72,0],...[-.75,.75].map(x=>['b',0xc8392f,.09,.46,2.7,x,.98,0]),...[-1.35,1.35].map(z=>['b',0xc8392f,1.5,.46,.09,0,.98,z]),...[-.76,.76].map(x=>['b',0xffc928,.1,.08,2.72,x,1.22,0]),['b',0x3b3f4a,.12,.12,.6,0,.55,1.6]];
const WAGONS=[2,2,3,3,4],WAGON_STEP=3.25;
function trainBody(o,q,b){
 q.position.set(0,.78,-1.15);q.scale.setScalar(.8);q.p.L.rotation.x=q.p.R.rotation.x=0;o.add(q,mesh(painted([...ENGINE,...(b?[-1,1].flatMap(s=>logoArt(b,s*.78,1.22,-1.15,.72,s*H)):[])],b)));
 o.wagons=[1,2,3,4].map(i=>{const w=mesh(painted([...WAGON,...(b?[-1,1].flatMap(s=>logoArt(b,s*.82,.98,0,.42,s*H)):[])],b));w.position.z=-.35-i*WAGON_STEP;o.add(w);return w});
 o.p=q.p;return o;
}
// The track runs along the south side of the land and over the sea on wooden legs.
const trackArt=(a,b)=>{const n=Math.floor((b-a)/.8),sea=PW/2;return[...Array.from({length:n},(_,i)=>['b',i%2?0x8a5530:0x774023,.3,.1,1.7,a+i*.8+.4,.06,0]),...[-.52,.52].map(z=>['b',0x9aa3ab,b-a,.12,.1,(a+b)/2,.16,z]),['b',0xb9824a,b-sea,.2,2,(sea+b)/2,-.1,0],...Array.from({length:Math.ceil((b-sea)/4)},(_,i)=>[-.8,.8].map(z=>['c',0x774023,.28,3.2,.28,sea+1+i*4,-1.6,z])).flat(),['b',0xe8413c,.3,.8,1.8,a-.1,.6,0],['b',0xffffff,.32,.2,1.82,a-.1,.75,0]]};

// ---------- Harbour land ----------
// The fishing harbour: a boat house with a jetty. It grows a lamp, a drying rack, a second floor and at last a lighthouse.
function dockLook(t){
 const wall=[0xb9824a,0xe6cfa4,0xf4f1ea,0xfdf6e6,0xffffff][t],roof=[0x8a5530,0x3f8fd0,0x2f7f9e,0xe0563c,0x2f5f9e][t],barrel=(x,z,c)=>[['c',0x9a6534,.62,.74,.62,x,.37,z],['c',0x5a4636,.66,.08,.66,x,.55,z],...bigger(TUNA(0,0,0),.7,x,.8,z).map(q=>q),['c',c,.5,.05,.5,x,.74,z]];
 const p=[['b',0xb9a98a,5.6,.16,4,0,.08,0],...Array.from({length:10},(_,i)=>['b',i%2?0xd49a5c:0xc48a4c,.56,.06,4,-2.52+i*.56,.18,0]),['b',wall,3.4,2,2.6,-.9,1.2,-.5],gable(roof,3.4,1.2,3,-.9,2.2,-.5),['b',0x3a2a20,1.5,1.4,.1,-1.2,.9,.82],['b',0x5b4030,.08,1.4,.12,-1.2,.9,.84],...pane(.25,1.35,.8,.6,.6),
  ...JETTY(2.8,t>2?13.2:11.8,.2,1.5),...barrel(1.6,1.2,0xd9e8f0),['o',0xe8413c,.62,.62,.5,.25,2,.86],['c',0x8a5530,.18,1.1,.18,2.6,.6,1.6],['c',0x8a5530,.18,1.1,.18,2.6,.6,-1.2]];
 if(t>0)p.push(...lampPost(11.4,.75).map(q=>{const o=q.slice();o[6]-=.1;return o}),...barrel(2.2,.3,0xffffff));
 if(t>1)p.push(...[-3.6,-5.4].map(x=>['c',0x8a5530,.12,1.7,.12,x,.85,.9]),['b',0x8a5530,2,.08,.08,-4.5,1.7,.9],...[-5,-4.5,-4].flatMap(x=>[['s',0x2f6390,.2,.7,.26,x,1.25,.9],['k',0x24507a,.24,.2,.08,x,.82,.9]]));
 if(t>2)p.push(['b',wall,2,1.2,1.7,-.9,3.6,-.6],gable(0xffc928,2,.8,2,-.9,4.2,-.6),...pane(-.9,3.6,.28,.8,.6),...lampPost(12.9,-.4).map(q=>{const o=q.slice();o[6]-=.1;return o}));
 if(t>3)p.push(...[0,1,2,3].map(i=>['c',i%2?0xe0563c:0xffffff,1.5-i*.16,1.5,1.5-i*.16,1.9,.9+i*1.45,-1.1]),['c',0x3b4a63,1.3,.16,1.3,1.9,6.2,-1.1],['c',0xffe27a,.8,.8,.8,1.9,6.65,-1.1],['k',0xe0563c,1.2,.7,1.2,1.9,7.4,-1.1]);
 return {p,sign:[2.95,1.05,.8]};
}
// Seafood shop: sea blue and coral, with tubs of ice and fish and at last a giant tuna.
function seafoodLook(t){
 const L=shopIn(t,[0x2f8fb8,0xff7f5c,0xe8f6fa,0xb8dbe6]),tub=(x,z,it)=>[['b',0x7fb4c8,1.1,.42,.76,x,.21,z],['b',0xf2fbff,1,.08,.66,x,.43,z],...[-.26,.26].flatMap(a=>bigger(ITEM_ART[it],.85,x+a,.46,z))];
 return {...L,p:[...L.p,...tub(-3.6,1.4,'tuna'),...(t>0?tub(3.6,1.4,'oyster'):[]),...(t>1?[...tub(-4.8,1.1,'salt'),...bigger(ITEM_ART.tin,1.9,3.6,0,.3)]:[]),...(t>2?[...tub(4.8,1.1,'tuna'),['c',0x8a5530,.12,2.6,.12,-4.7,1.3,-.4],['o',0xe8413c,.9,.9,.6,-4.7,2.2,-.36]]:[]),...(t>3?bigger(TUNA(0,0,0),3.2,4.4,1.4,-1):[]),...(t>3?[['c',0x8a5530,.2,1.2,.2,4.4,.5,-1]]:[])]};
}
// Pearl shop: soft white, rose and silver. Pearls in their shells stand outside, and at last a shell as big as a boat.
function pearlLook(t){
 const L=shopIn(t,[0xd07fa8,0x7f9fd0,0xfdf6fa,0xf0dbe6]),stand=(x,z,k)=>[['c',0xffffff,.9*k,.6*k,.9*k,x,.3*k,z],['c',0xffc928,.94*k,.08*k,.94*k,x,.58*k,z],...bigger(ITEM_ART.seapearl,1.5*k,x,.62*k,z)];
 return {...L,p:[...L.p,...stand(-3.5,1.4,.9),...(t>0?stand(3.5,1.4,.9):[]),...(t>1?[...bush(-4.5,1.2,.7),...bigger(ITEM_ART.necklace,2,3.6,0,.2)]:[]),...(t>2?[...lampPost(-3.4,.1),...lampPost(4.6,1.2)]:[]),...(t>3?[...bigger(SHELL(0,.1,0,1,0xff9fb0),4.4,4.5,0,-1.2),['s',0xff9fb0,2.3,1.7,.5,4.5,1.2,-2,-.35],['s',0xf6eef2,2,1.4,.4,4.5,1.2,-1.84,-.35],['s',0xfff9fc,1.05,1.05,1.05,4.5,1.05,-1.1]]:[])]};
}
// Seafood restaurant: red and cream, with laid tables under sunshades and at last a giant lobster-red crab on the roof corner.
function platterLook(t){
 const L=shopIn(t,[0xe0563c,0x2f7f9e,0xfff6e4,0xf4dcb4]),table=(x,z,c)=>[['c',0xffffff,1.1,.08,1.1,x,.62,z],['c',0x8a5530,.12,.6,.12,x,.3,z],...bigger(ITEM_ART.grill,.8,x,.66,z),...[-.85,.85].map(a=>['c',c,.42,.36,.42,x+a,.18,z]),['c',0xffffff,.08,2.2,.08,x,1.1,z-.3],['k',c,1.9,.5,1.9,x,2.3,z-.3]];
 return {...L,p:[...L.p,...table(-4,1.3,0xe0563c),...(t>0?table(4,1.3,0x2f7f9e):[]),...(t>1?[...lampPost(-3.1,2.2),...lampPost(3.1,2.2),...bush(-3.3,.1,.6)]:[]),...(t>2?[...table(-4.4,-.9,0xffc928),...bigger(ITEM_ART.chowder,2,3.5,0,-.2)]:[]),
  ...(t>3?[['s',0xe0452f,2.1,1.1,1.5,4.5,1.6,-1.3],['c',0x8a5530,.24,1.4,.24,4.5,.6,-1.3],...[-.35,.35].flatMap(x=>[['c',0xe0452f,.09,.5,.09,4.5+x,2.3,-.95],['s',0xffffff,.3,.3,.3,4.5+x,2.6,-.95],['s',0x1b1f26,.14,.14,.14,4.5+x,2.63,-.82]]),...[-1,1].flatMap(q=>[['c',0xe0452f,.2,.9,.2,4.5+q*1.25,1.85,-.9,0,0,-q*.9],['s',0xe0452f,.7,.55,.5,4.5+q*1.7,2.25,-.85],...[0,1,2].map(i=>['c',0xc23a26,.12,.9,.12,4.5+q*1.1,1.1,-1.7+i*.35,0,0,q*.9])])]:[])]};
}
// Cargo dock: a counter for the goods, and a harbour crane that swings while the ship is loaded.
function portLook(t){
 const L=shopIn(t,[0x2f5f9e,0xf2a01c,0xeef2f4,0xc4d2da]),H2=[4.4,4.8,5.4,6,6.6][t],c=[0xe0a02c,0xe0a02c,0xe8413c,0x2f8fb8,0xffc928][t],box=(x,z,y,k)=>[['b',k,1.5,.95,1,x,y+.48,z],...[-.5,-.17,.17,.5].map(a=>['b',0xffffff,.05,.8,1.03,x+a,y+.48,z])];
 return {...L,p:[...L.p,['b',0x8a929a,1.9,.3,1.9,4.75,.15,1.1],...[-.55,.55].flatMap(x=>[-.55,.55].map(z=>['b',c,.16,H2,.16,4.75+x,H2/2,1.1+z])),...Array.from({length:Math.floor(H2/1.1)},(_,i)=>[['b',c,1.2,.09,.09,4.75,.8+i*1.1,1.65],['b',c,.09,.09,1.2,5.3,.8+i*1.1,1.1],['b',c,.09,1.45,.09,4.75,.8+i*1.1,1.65,0,0,i%2?.75:-.75]]).flat(),['b',0x3b4a63,1.4,.2,1.4,4.75,H2,1.1],
   ...box(-3.7,1.4,0,0xe8413c),...(t>0?box(-3.7,.2,0,0x3fae5a):[]),...(t>1?box(-3.7,.8,.95,0xf2b61c):[]),...(t>2?[...box(-5.3,1.2,0,0x3f8fd0),...box(-5.3,.1,0,0xec6c9b)]:[]),...(t>3?box(-5.3,.7,.95,0xffffff):[])],
  mv:[{at:[4.75,H2+.2,1.1],p:[['b',c,6.6,.24,.3,1.9,.5,0],['b',c,.2,1.2,.2,0,1.1,0],['b',0x55585f,2.4,.05,.05,1.2,1.25,0,0,0,-.42],['b',0x55585f,1,.6,.8,-1.3,.4,0],['b',0xffffff,.9,.8,.9,.1,.5,.7],['b',0x9fdcf5,.7,.4,.1,.1,.6,1.16],['b',0x26272c,.05,1.9,.05,4.9,-.5,0],['b',0x26272c,.8,.1,.4,4.9,-1.45,0],['b',0x3fae5a,1.5,.95,1,4.9,-2,0]],f:(m,t)=>m.rotation.y=-.95+.95*Math.cos(t*.7)}]};
}
// Port warehouse: the storage look in harbour blue with orange doors.
const portStoreLook=t=>recolor(storeLook(t),{[0x5a4636]:0x24507a,[0x613897]:0x2f6fa8,[0x9555ce]:0x3f8fc8,[0xae69d8]:0x5fa8d8,[0x7738a0]:0x24507a,[0x8a5cc4]:0xf28a1c,[0xb94a34]:0x24507a,[0xc9563d]:0x3a6f9e,[0xa83e2c]:0x24507a,[0xbd4d38]:0x3a6f9e,[0x8f3324]:0x1b3a5c});
// Fishing boats: a small open boat first, then a mast, a cabin, a net boom, and gold at last.
function fishBoat(t){
 const c=[0xb0703c,0x3f8fd0,0xe0563c,0x2f7f9e,0x24508f][t],rim=[0xe6cfa4,0xffffff,0xffffff,0xffc928,0xffc928][t];
 return [...HULL(c,rim,1.5,2.9+t*.1),['b',0xd9a566,.8,.34,.7,0,.48,-1.2],['b',0xf2fbff,.68,.06,.58,0,.64,-1.2],
  ...(t>0?[['c',0x8a5530,.1,2.6,.1,0,1.5,1.2],['b',0xffc928,.04,.4,.7,0,2.6,.85],['b',0xffffff,.05,1.2,.95,0,1.65,.72]]:[]),
  ...(t>1?[['b',0xffffff,1,.8,.7,0,.72,.75],['b',c,1.16,.1,.86,0,1.16,.75],['b',0x9fdcf5,.8,.3,.72,0,.85,.76]]:[]),
  ...(t>2?[...[-.8,.8].flatMap(x=>[.5,-.4].map(z=>['o',0xe8413c,.4,.4,.3,x,.2,z,0,H])),['c',0x55585f,.08,1.7,.08,.55,1.1,-1.3,-.5]]:[]),
  ...(t>3?[['s',0xffe27a,.3,.3,.3,0,2.9,1.2],['s',0xffc928,.3,.3,.3,0,.3,2.45],['b',0xffc928,1.56,.08,2.9,0,.1,-.3]]:[])];
}
const ROD=[['c',0x8a5530,.06,1.9,.06,1.05,1.35,-.1,0,0,-1],['b',0xffffff,.025,1.9,.025,1.85,.95,-.1],['s',0xe8413c,.2,.2,.2,1.85,.02,-.1]];
// The cargo ship carries more containers with every look. The captain stands on top of the bridge.
const SHIPS=[4,6,8,10,12];
function cargoShip(t){
 return [['b',0xc8392f,3.6,1.5,9,0,.1,-.4],['k',0xc8392f,3.6,2.8,1.5,0,.1,5.5,H],['b',0x3b3f4a,3.64,.5,9.02,0,-.55,-.4],['b',0xffffff,3.76,.2,9.1,0,.92,-.4],['b',0xb07a48,3.3,.08,8.7,0,1.03,-.4],['b',0xb07a48,1.9,.08,1.2,0,.93,4.6],
  ['b',0xffffff,2.9,1.8,1.6,0,1.95,-3.9],['b',0x9fdcf5,3,.5,1.7,0,2.35,-3.9],['b',0xffffff,3.2,.12,1.9,0,2.9,-3.9],...[-1.55,1.55].map(x=>['b',0xc8392f,.08,.4,1.9,x,3.15,-3.9]),['b',0xc8392f,3.2,.4,.08,0,3.15,-4.82],['c',0xf2b61c,.7,1.5,.7,1,3.6,-4.4],['c',0x2b2d33,.74,.3,.74,1,4.3,-4.4],
  ['c',0x55585f,.09,1.5,.09,0,1.8,5],['s',0xffe27a,.24,.24,.24,0,2.6,5],
  ...(t>0?[-1.95,1.95].flatMap(x=>[['b',0xf28a1c,.4,.34,1.3,x,1.35,-2.6]]):[]),
  ...(t>1?Array.from({length:7},(_,i)=>['k',[0xe0483c,0xffc928,0x3f8fd0,0x57ad5c][i%4],.24,.34,.06,-1.2+i*.4,3.4,-3,Math.PI]):[]),
  ...(t>2?[['c',0xf2b61c,.7,1.5,.7,-1,3.6,-4.4],['c',0x2b2d33,.74,.3,.74,-1,4.3,-4.4]]:[]),
  ...(t>3?[['b',0xffc928,3.68,.16,9.04,0,.45,-.4],['s',0xffc928,.6,.6,.6,0,1.3,6.3]]:[])];
}
const CARGO=[0x3f8fd0,0xf2b61c,0x3fae5a,0xe8413c,0xec6c9b,0x7a4fb0],crateArt=c=>[['b',c,1.45,1,1.9,0,.5,0],...[-.7,-.23,.23,.7].map(z=>['b',0xffffff,1.48,.86,.05,0,.5,z])];
// The hull is a model of its own, so it can change with the level of the dock.
function seaBody(o,q,b,kind){
 const big=kind=='captain';o.kind=kind;o.b=b;o.hull=new T.Group();q.scale.setScalar(big?.95:.8);q.position.set(0,big?2.95:.32,big?-3.7:-.35);q.p.L.rotation.x=q.p.R.rotation.x=0;q.p.A.rotation.x=q.p.B.rotation.x=-.9;o.add(q,o.hull);o.p=q.p;o.who=q;
 if(big)o.boxes=Array.from({length:12},(_,i)=>{const m=mesh(crateArt(CARGO[(i*5+(i>>2))%6]));m.position.set(i%2?.8:-.8,1.08+(i>>1<3?0:1.02),-1.7+(i>>1)%3*2.1);o.add(m);return m});
 else{o.rod=mesh(ROD);o.add(o.rod);o.rod.visible=false}
 seaHull(o,0);return o;
}
function seaHull(o,t){
 if(o.look===t)return;o.look=t;o.hull.children.slice().forEach(c=>{o.hull.remove(c);c.geometry.dispose()});const b=o.b,big=o.kind=='captain';
 o.hull.add(mesh(painted([...(big?cargoShip(t):fishBoat(t)),...(b?[-1,1].flatMap(s=>logoArt(b,s*(big?1.84:.78),big?.12:.06,big?1.6:.3,big?1.1:.42,s*H)):[])],b)));
}

// ---------- The company town ----------
// Festival market: orange and plum, with lanterns, pies and balloons, and at last a giant lantern.
function festiveLook(t){
 const L=shopIn(t,[0xf07a1c,0xa8408a,0xfff4dc,0xf6d8a8]),stand=(x,z,it,c)=>[['b',0xb9824a,1,.6,.7,x,.3,z],['b',c,1.1,.08,.8,x,.62,z],...[-.26,.26].flatMap(a=>bigger(ITEM_ART[it],.8,x+a,.66,z))],pole=(x,z)=>[['c',0x8a5530,.1,2.5,.1,x,1.25,z],['b',0x8a5530,.7,.07,.07,x,2.45,z],...[-.3,.3].flatMap(a=>bigger(ITEM_ART.lantern,.85,x+a,1.9,z))];
 return {...L,p:[...L.p,...stand(-3.7,1.4,'pie',0xc8443a),...(t>0?stand(3.7,1.4,'marsh',0xf08fb0):[]),...(t>1?[...pole(-4.8,1.2),...pole(4.8,1.2)]:[]),
  ...(t>2?[[-4.5,0,0xe0483c],[-4.1,.45,0x3f8fd0],[-4.8,.6,0xffc928]].flatMap(([x,y,c])=>[['s',c,.55,.65,.55,x,2.8+y,-.6],['b',0xffffff,.03,2.6+y,.03,x,1.4+y/2,-.6]]):[]),
  ...(t>3?[['b',0xc8322c,1.8,.5,1.8,4.6,.25,-1.1],...bigger(ITEM_ART.lantern,4.6,4.6,.5,-1.1)]:[])]};
}
// Headquarters: a wooden office first, then brick, then a glass tower with a turning gold star. The desk stands under the awning.
function hqLook(t){
 const F=[1,2,3,4,5][t],W=[4,4.6,5,5.2,5.4][t],D=3.1,h=1.28,wall=[0xb9824a,0xe6cfa4,0xb9563c,0xeef4f8,0x3f7fa8][t],trim=[0x8a5530,0x8a5530,0xf4e6cc,0x3f8fd0,0xffc928][t],glass=t>2?0x9fdcf5:0xbfe8f8,z=-.35,f=z+D/2,top=.3+F*h;
 const p=[['b',0xcfc8b6,W+1.1,.18,D+1.7,0,.09,.05],['b',wall,W,F*h,D,0,.3+F*h/2,z],['b',trim,W+.16,.16,D+.16,0,.3,z]];
 for(let i=0;i<F;i++){const y=.3+i*h+.78;if(i||t>2){p.push(['b',0xffffff,W-.4,.86,.06,0,y,f+.01],['b',glass,W-.56,.7,.08,0,y,f+.03],['b',0xe2f8ff,.5,.62,.09,-W*.28,y,f+.035]);for(let j=1;j<4;j++)p.push(['b',trim,.09,.8,.1,-W/2+.28+j*(W-.56)/4,y,f+.04]);p.push(['b',glass,.08,.66,D-.6,W/2+.01,y,z])}p.push(['b',trim,W+.12,.1,D+.12,0,.3+(i+1)*h,z])}
 if(t<3)p.push(...pane(-W*.32,1.1,f+.02,.7,.7),...pane(W*.32,1.1,f+.02,.7,.7));
 p.push(['b',t>2?0x9fdcf5:0x5b3a22,1,1.15,.12,0,.88,f+.06],['b',0xffffff,1.16,.1,.14,0,1.5,f+.06],...Array.from({length:6},(_,i)=>['b',i%2?0xffffff:trim,.5,.08,1.1,-1.25+i*.5,1.68,f+.5,.16]),
  ['b',0x8a5530,1.5,.1,.62,-.75,.82,f+1],['b',0xa9683c,1.36,.62,.1,-.75,.48,f+1.24],['b',0x3b4a63,.42,.28,.05,-.9,1.02,f+.98,-.2],['b',0xffffff,.3,.03,.24,-.35,.885,f+1],['c',0xc8322c,.12,.14,.12,-1.32,.94,f+1.05]);
 if(t<2)p.push(gable([0x7a4a2a,0x3f7f4e][t],W,1.1,D+.5,0,top,z));else p.push(['b',0xffffff,W+.1,.3,.12,0,top+.15,f],['b',0xffffff,W+.1,.3,.12,0,top+.15,z-D/2],...[-1,1].map(q=>['b',0xffffff,.12,.3,D,q*W/2,top+.15,z]),['b',0x8a929a,1,.5,.8,W*.28,top+.25,z-.6]);
 if(t>0)p.push(...bush(-W/2-.1,f+.6,.7),...bush(W/2+.1,f+.6,.7));
 if(t>1)p.push(...[-1,1].flatMap(q=>[['c',0xffffff,.1,3.2,.1,q*(W/2+.35),1.6,f+1],['b',q<0?0xffc928:0x3f8fd0,.9,.6,.05,q*(W/2+.35)+.5,2.85,f+1]]));
 if(t>2)p.push(['b',0xeef4f8,1.5,1.5,2.2,-W/2-.6,.95,z],['b',glass,1.2,.8,.08,-W/2-.6,1.05,z+1.12],['b',trim,1.6,.12,2.3,-W/2-.6,1.75,z],...bush(-W/2-.6,z,.8).map(q=>{const o=q.slice();o[6]+=1.8;return o}));
 return {p,top,front:f,wide:W,mv:t>3?[{at:[0,top+1.35,z],p:[['s',0xffc928,.9,.9,.34,0,0,0],...[0,1,2,3,4].map(i=>['k',0xffc928,.5,.95,.24,-Math.sin(i*1.257)*.7,Math.cos(i*1.257)*.7,0,0,0,i*1.257]),['c',0x8a929a,.12,1,.12,0,-.95,0]],f:(m,x)=>m.rotation.y=x*.6}]:[]};
}
// The tractor of the farm tour, and the wagon with hay seats it pulls. The wagon follows on its own hitch.
const TRACTOR=[...[-.72,.72].flatMap(x=>[...wheel(x,-.55,1.25).map(q=>{const o=q.slice();o[3]*=4;return o}),...wheel(x*.86,1.05,.72).map(q=>{const o=q.slice();o[3]*=3;return o})]),['b',0xc8392f,.82,.62,1.5,0,1.02,.75],['b',0xffffff,.84,.12,1.52,0,.86,.75],['b',0xffc928,.7,.42,.06,0,1,1.52],['b',0xc8392f,1.1,.36,1,0,.86,-.5],['b',0x3b3f4a,.7,.4,.12,0,1.22,-.86],
 ...[-.58,.58].flatMap(x=>[['b',0xffffff,.07,1.35,.07,x,1.75,.05],['b',0xffffff,.07,1.35,.07,x,1.75,-.95]]),['b',0xc8392f,1.4,.1,1.35,0,2.45,-.45],['c',0x55585f,.1,.9,.1,.28,1.7,1.1],['s',0xfff4b8,.18,.18,.1,-.24,1.2,1.53],['s',0xfff4b8,.18,.18,.1,.24,1.2,1.53],['b',0x3b3f4a,.12,.1,.9,0,.5,-1.35]];
const HAYWAGON=[...[[.78,.9],[-.78,.9],[.78,-.9],[-.78,-.9]].flatMap(([x,z])=>wheel(x,z,.62).map(q=>{const o=q.slice();o[3]*=2.4;return o})),['b',0xa9683c,1.7,.14,3.3,0,.66,0],...[-.82,.82].flatMap(x=>[['b',0xd9a566,.07,.18,3.3,x,.95,0],...[-1.5,-.5,.5,1.5].map(z=>['b',0x8a5530,.09,.5,.09,x,.88,z])]),['b',0xd9a566,1.7,.4,.07,0,.9,-1.62],...[-.95,.05,1.05].map(z=>['b',0xe8c45a,1.4,.36,.5,0,.9,z]),['b',0x3b3f4a,.1,.1,1.1,0,.55,2.05]];
const WAGON_EXTRAS=[
 [...[-.8,.8].flatMap(x=>[-1.5,1.5].map(z=>['c',0xffffff,.08,1.7,.08,x,1.75,z])),...Array.from({length:7},(_,i)=>['b',i%2?0xffffff:0x3f9a48,1.9,.09,.5,0,2.62,-1.5+i*.5])],
 [-1,1].flatMap(q=>Array.from({length:7},(_,i)=>['k',[0xe0483c,0xffc928,0x3f8fd0,0x57ad5c][i%4],.2,.28,.05,q*.96,2.42,-1.5+i*.5,Math.PI])),
 [...[-.95,.95].flatMap(x=>[-1.62,1.62].map(z=>['s',0xffe27a,.24,.26,.24,x*.92,2.2,z])),...[-.9,.9].flatMap(x=>[-1.1,0,1.1].map((z,i)=>['s',[0xff7c9c,0xffffff,0xffce2c][i],.24,.2,.24,x,1.02,z]))],
 [['b',0xffc928,2,.1,.1,0,2.72,1.75],['b',0xffc928,2,.1,.1,0,2.72,-1.75],['s',0xffc928,.4,.4,.4,0,2.9,0],...[-.86,.86].map(x=>['b',0xffc928,.06,.08,3.3,x,.74,0])]];
function tourBody(o,q,b){
 q.scale.setScalar(.8);q.position.set(0,.62,-.45);q.p.L.rotation.x=q.p.R.rotation.x=-1.4;q.p.A.rotation.x=q.p.B.rotation.x=-1.1;o.add(q,mesh(painted([...TRACTOR,...(b?[-1,1].flatMap(s=>logoArt(b,s*.43,1.05,.75,.44,s*H)):[])],b)));o.p=q.p;
 const w=o.wagon=new T.Group();w.add(mesh(painted(HAYWAGON,b)));w.extra=WAGON_EXTRAS.map(p=>{const m=mesh(p);w.add(m);return m});
 w.crowd=[[-.38,1.05,0xffb326,0xc37e55,0x2b1d16],[.38,1.05,0x52a0ed,0xf7b88a,0x5a2d18],[-.38,.05,0xf57093,0x8f5a3a,0x1f1714],[.38,.05,0x88c638,0xffce96,0xd9a441],[-.38,-.95,0xa559d7,0x995539,0x2b1d16],[.38,-.95,0x18b99c,0xe6a878,0x74381f]].map(([x,z,c,k,h])=>{const m=mesh(SITTER(x,1.02,z,c,k,h));w.add(m);return m});
 o.add(w);return o;
}
