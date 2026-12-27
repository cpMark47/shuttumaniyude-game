// Terrain is painted once per plot. All small 3D details share a single mesh.
function randomStream(seed) {
 return () => (seed = seed * 16807 % 2147483647) / 2147483647;
}
function paintLand(id, color, matTex) {
 const random = randomStream(3529 + id.charCodeAt(0) * 773 + id.length);
 const width = id === 'home' ? 1024 : 512;
 const tex = matTex((ctx, w, h) => {
  ctx.fillStyle = '#' + color.toString(16).padStart(6,'0');
  ctx.fillRect(0,0,w,h);
  const wash=ctx.createLinearGradient(0,h,w*.45,0);
  wash.addColorStop(0,'#faff941a');wash.addColorStop(.38,'#2085730b');wash.addColorStop(1,'#096c6740');
  ctx.fillStyle=wash;ctx.fillRect(0,0,w,h);
  ctx.translate(w/2,h/2);
  ctx.scale(w/PW,h/PD);
  function spot(x,z,r,d,fill){
   ctx.fillStyle = fill;
   ctx.beginPath();
   ctx.ellipse(x,z,r,d,0,0,7);
   ctx.fill();
  }
  for(let i=0;i<520;i++){
   const r=.15+random()*1.35;
   spot(random()*PW-13,random()*PD-11,r,r*.74,i%2?'#fff5a115':'#32745612');
  }
  // Scattered leaf pairs in grass, paths with a soft grass verge and worn edges.
  if(!['snow','crystal','quarry','beach','harbor','rocket','garden','cotton','wheat','maize','veg','stonehill','chillifarm','spicegarden','pumpkinhill','sugarland','glassland','saltland','pearlbay','pierland','cargoland','hqland'].includes(id)){
   for(let i=0;i<620;i++){
    const x=random()*PW-13,z=random()*PD-11;
    ctx.fillStyle=i%3?'#387e3b38':'#fff58380';
    ctx.beginPath();ctx.moveTo(x-.12,z-.07);ctx.lineTo(x,z);ctx.lineTo(x+.11,z-.1);
    ctx.lineTo(x+.06,z+.04);ctx.lineTo(x-.07,z+.055);ctx.fill();
   }
  }
  function path(radius,fill) {
   ctx.fillStyle=fill;
   ctx.fillRect(-13,-radius,26,radius*2);ctx.fillRect(-radius,-11,radius*2,22);
   spot(0,0,radius*1.68,radius*1.68,fill);
   for(let i=-13;i<=13;i+=.19){
    for(const s of [-1,1]){
     const r=.09+random()*.25;
     spot(i,s*(radius-.03),r,.16,fill);spot(s*(radius-.03),i,.16,r,fill);
    }
   }
  }
  path(1.57,'#68974f');
  path(1.49,'#b4c462');
  path(1.36,'#cf975c');
  path(1.29,'#edc382');
  for(let i=-13;i<=13;i+=.44)for(const sign of [-1,1]){
   const z=sign*(1.47+random()*.23);
   if(Math.abs(i)>1.65){
    spot(i,z,.1,.065,'#fff294b0');spot(z,i,.06,.11,'#f4f89ba8');
   }
  }
  // Scuffed, irregular flagstones on the two most travelled tracks.
  function stone(x,z,rx,rz){
   ctx.save();ctx.translate(x,z);ctx.rotate((random()-.5)*.25);
   ctx.beginPath();ctx.moveTo(-rx,-.42*rz);ctx.lineTo(-.64*rx,-rz);ctx.lineTo(.55*rx,-rz);
   ctx.lineTo(rx,-.55*rz);ctx.lineTo(rx,.4*rz);ctx.lineTo(.5*rx,rz);ctx.lineTo(-.7*rx,rz);ctx.lineTo(-rx,.48*rz);ctx.closePath();
   ctx.lineWidth=.065;ctx.strokeStyle='#bb774a58';ctx.stroke();ctx.fillStyle=random()<.5?'#ffdfa0':'#f5d49a';ctx.fill();ctx.restore();
  }
  for(let i=-12.8;i<13;i+=.91+random()*.54){
   const a=(random()-.5)*1.08;
   if(random()>.3)stone(i,a,.27+random()*.23,.18+random()*.12);
   if(Math.abs(i)<10.6&&Math.abs(i)>1.15&&random()>.25)stone(a,i,.3+random()*.21,.22+random()*.13);
  }
  for(let i=0;i<300;i++){
   const r=.03+random()*.18;
   const x=random()*26-13,z=(random()-.5)*2.76;
   spot(i%2?x:z,i%2?z:x,r,.51*r,i%3?'#d9984b44':'#fff5bc8c');
  }
  // Sun-bleached stones, deepest at the borders of each trail.
  for(let i=0;i<84;i++){
   const x=random()*26-13,z=(.65+random()*.73)*(random()>.5?1:-1),r=.06+random()*.13;
   spot(i%2?x:z,(i%2?z:x)+.035,r,r*.63,'#c78a43');
   spot(i%2?x:z,i%2?z:x,r,r*.63,'#ffebb0');
  }
  if(id==='home'){
   const shade=ctx.createRadialGradient(-7,-7,.2,-7,-7,7);
   shade.addColorStop(0,'#0c724dc0');shade.addColorStop(1,'#0c724d00');
   spot(-7,-7,7,7,shade);
   for(let i=0;i<5;i++){
    const x=-7.5+i*.64,z=1.7+random()*.25;
    spot(x,z,.37,.26,'#b47b44');spot(x,z-.04,.36,.24,'#f9db9e');
   }
  }
 },width,Math.round(width*PD/PW));
 const surface=new T.Mesh(new T.PlaneGeometry(PW,PD),new T.MeshLambertMaterial({map:tex}));
 surface.rotation.x=-H;
 surface.position.y=.01;
 surface.receiveShadow=true;
 return surface;
}

const HARBOUR=['saltland','pearlbay','pierland','cargoland'];
const TOWNLAND=['campland','festland','hqland'];
// The statues on Company square: one for every kind of land, in the order the company grew.
const STATUES=['log','egg','wheat','milk','tomato','orange','hilltea','toy','tuna'];
function landscape(id){
 const p=[],r=randomStream(769*id.charCodeAt(0)+id.length*233);
 const meadow=!['quarry','harbor','beach','crystal','rocket','snow','cotton','garden','wheat','maize','depot','street','veg','stonehill','chillifarm','spicegarden','pumpkinhill','sugarland','glassland','solarland',...HARBOUR,...TOWNLAND].includes(id);
 const flowerColors=[0xff8262,0xfffcdb,0xffce2c,0xfffbee,0xfb6887];
 function grass(x,z){
  for(let j=-1;j<=1;j++){
   const h=.14+r()*.24;
   p.push(['sprig',j?0x60af39:0xa7d944,.11,h,.1,x+j*.085,h/2,z,0,0,-j*.48]);
  }
 }
 function flowers(x,z){
  const col=flowerColors[Math.floor(r()*5)];
  grass(x,z);
  for(let j=0;j<3;j++){
   const dx=x+r()*.56-.3,dz=z+r()*.45-.2,h=.22+r()*.26;
   p.push(['b',0x3b903c,.045,h,.045,dx,h*.5,dz],['bud',col,.27,.14,.27,dx,h,dz,.22,0,.15],['bud',0xffae27,.123,.08,.123,dx,h+.065,dz]);
  }
 }
 function rocks(x,z){
  for(let j=0;j<3;j++){
   const a=.23+r()*.65;
   p.push(['d',j?0xb9b69c:0x979691,a,.76*a,.9*a,x+r()*.8-.4,.21*a,z+r()*.8-.4,.08,r()*3,.12]);
  }
 }
 function shrub(x,z,scale){
  for(let j=-1;j<=1;j++){
   const a=scale*(j?.75:1);
   p.push(['d',[0x3e9d4b,0x58b83e,0x72c344][j+1],a,a*.88,a,x+.47*scale*j,.31*a,z+r()*.3,0,r()*3,.08]);
  }
  for(let i=0;i<5;i++){
   const t=i*2.4,a=scale*(.25+i*.085);
   p.push(['bud',i%3?0xff795f:0xffdab1,.17,.19,.17,x+a*Math.cos(t),scale*(.7-.055*i),z+.2+.36*scale*Math.sin(t)]);
  }
  flowers(x+.42*scale,z+.45*scale);
 }
 function fence(x,z,n,yaw=0){
  const a=Math.cos(yaw),b=-Math.sin(yaw);
  for(let i=0;i<=n;i++){
   const X=x+i*a*1.4,Z=z+i*b*1.4;
   p.push(['b',0xad6338,.24,.95,.24,X,.45,Z,0,yaw],['b',0xffcf83,.26,.09,.26,X,.94,Z,0,yaw]);
   if(i<n)for(const y of [.33,.7])p.push(['b',0xecab60,1.41,.17,.11,X+.7*a,y,Z+.7*b,0,yaw]);
  }
 }
 for(let i=0;i<(id==='home'?116:48);i++){
  const x=(r()-.5)*(PW-1),z=(r()-.5)*(PD-1);
  if(Math.abs(x)<1.78||Math.abs(z)<1.8)continue;
  if(id==='home'&&((x>2.7&&x<11.3&&z<0)||(x<-2.05&&x>-12.4&&z<9.75&&z>1.8)))continue;
  if(meadow)(i%4?grass:flowers)(x,z);
  else if(['veg','chillifarm','spicegarden','pumpkinhill','sugarland','solarland'].includes(id)){if(i%2&&(id!=='solarland'||z<7.6))grass(x,z)}
  else if(TOWNLAND.includes(id)){if(id!=='hqland'&&!(id==='campland'&&x<0&&z<0))(i%4?grass:flowers)(x,z)}
  else if(i%3===0&&!HARBOUR.includes(id)&&(id!=='stonehill'&&id!=='glassland'||x>11))rocks(x,z);
 }
 if(meadow){
  fence(-11.85,9.95,3);fence(6.55,9.95,4);
  fence(12.15,-9.75,3,-H);
  for(const [x,z] of [[-11.7,8.9],[-10.6,9.3],[11.7,9.1],[7,9.58],[-12,-9.9],[11.7,-9]])
   shrub(x,z,.8+r()*.6);
  for(const [x,z] of [[-9.8,9.25],[10.9,9.5],[11.7,-7.45],[-12.3,-2.24]])rocks(x,z);
 }
 if(id==='home'){
  // Bright festival flags across the seafront fence.
  for(const x of [6.55,12.15]){
   p.push(['b',0x7c482d,.18,2.03,.18,x,1,9.95],['s',0xffbe4d,.29,.29,.29,x,2.05,9.95]);
  }
  for(let j=0;j<9;j++){
   const x=6.86+.622*j,y=1.51+.4*((j-4)/4)**2;
   p.push(['b',0xffedc9,.65,.045,.05,x,y,9.95,0,0,(j-4)*.08],
    ['r',[0xe45440,0xffbe39,0x23948c,0xfff7cc][j%4],.56,.61,.055,x,y-.15,9.96,0,0,Math.PI]);
  }
  for(const [x,z] of [[-2.04,5.52],[-2.03,4.35],[2.1,-4.3],[11.77,-2.75],[9.45,9.1],[-7.4,9.83]])shrub(x,z,1+r()*.4);
  for(const [x,z] of [[-1.96,7.9],[-1.98,8.1],[4.7,4.8],[4,5.3],[8.35,3],[9,3.1],[7.2,8.9],[3.3,-2],[10.48,-1.8],[-8.3,-1.9]])flowers(x,z);
  for(const [x,z] of [[-2.3,-4],[-4,-2],[-8.6,-2.5],[3.25,8.45],[3.55,8.2],[-2,6.2],[-9.9,6.8]]){
   p.push(['c',0xffeac2,.15,.28,.15,x,.14,z],['d',0xed4830,.48,.36,.48,x,.31,z],['c',0xfff8d8,.11,.04,.11,x,.49,z]);
  }
 }
 // Stone hill: broken rock at the back. Pumpkin hill: a scarecrow and the mossy boulders of the mushroom cave.
 if(id==='stonehill')for(const [x,z,a] of [[-12,-10,1.9],[-9.4,-10.3,1.4],[-6.8,-10.4,1.1],[-12.3,-7.4,1.3],[11.9,-10,1.7],[9.6,-10.3,1.1]])
  p.push(['b',0x9f998b,a*1.25,a*1.1,a,x,a*.4,z,0,a,0],['b',0xbdb7a9,a*.8,a*.8,a*.7,x+.2,a*1.05,z,0,a*2,0]);
 if(id==='pumpkinhill'){
  for(const [x,z,a] of [[-12.4,3,1.5],[-12.5,5.2,1.9],[-12.4,7.6,1.7],[-11.9,9.9,1.5],[-9.4,10.3,1.1]])p.push(['d',0x7d7a72,a,a*1.3,a,x,a*.45,z,0,a,0],['d',0x5f9a4a,a*.8,a*.3,a*.8,x,a*.98,z]);
  p.push(['c',0x8a5530,.12,2,.12,-1.9,1,-9.9],['b',0x8a5530,1.5,.1,.1,-1.9,1.35,-9.9],['b',0xc8553a,.6,.7,.34,-1.9,1.1,-9.9],['s',0xf2d9a0,.42,.42,.42,-1.9,1.75,-9.9],['k',0xd9a93c,.8,.4,.8,-1.9,2.05,-9.9]);
 }
 // The strawberry greenhouse: glass walls and white ribs, open at the front so everyone can walk in.
 if(id==='berryland'){
  p.push(['b',0xbfe6ea,10.4,1.5,.1,-7.5,.9,-10.5],['b',0xffffff,10.6,.24,.24,-7.5,.12,-10.5],['b',0xffffff,10.6,.14,.14,-7.5,1.7,-10.5]);
  p.push(['b',0xbfe6ea,.1,1.1,7.9,-12.75,.7,-6.5],['b',0xffffff,.24,.24,8,-12.75,.12,-6.5],['b',0xffffff,.14,.14,8,-12.75,1.3,-6.5]);
  for(const z of [-10.5,-7.8,-5.2,-2.5]){
   for(const x of [-12.75,-2.25])p.push(['c',0xffffff,.14,2.6,.14,x,1.3,z]);
   p.push(['b',0xffffff,5.5,.1,.1,-10.1,3.1,z,0,0,.2],['b',0xffffff,5.5,.1,.1,-4.9,3.1,z,0,0,-.2]);
  }
  p.push(['b',0xffffff,.12,.12,8,-7.5,3.65,-6.5]);
 }
 // Tea hill: green steps rise behind the rows of tea. Glass shore: shells and sea grass. Flower garden: beds of tulips along the edge.
 if(id==='teahill'){
  for(const [x,z,a] of [[-11.6,-10,1],[-8.8,-10.4,.8],[-12.3,-7,.75]])for(let i=0;i<3;i++)p.push(['c',[0x6fae4c,0x82c258,0x9ad66a][i],(4.4-i*1.3)*a,.6,(3-i*.85)*a,x,.3+i*.55,z]);
  for(const [x,z] of [[-11.6,-10],[-8.8,-10.4]])p.push(['s',0x3f8f45,.7,.6,.7,x,2,z]);
 }
 if(id==='glassland'){
  for(let i=0;i<9;i++){const x=i%2?11.6-r()*1.2:-12.2+r()*.9,z=-9.5+i*2.3;if(Math.abs(z)<2)continue;for(let j=-1;j<=1;j++)p.push(['k',j?0x8fb85a:0xb4d06c,.14,.7+r()*.4,.14,x+j*.14,.4,z,0,0,-j*.35])}
  for(const [x,z,c] of [[-2.4,-9.9,0xffc4b0],[-11.4,9.8,0xffffff],[2.6,9.7,0xffe0b8],[11.2,-9.9,0xffc4b0]])p.push(['s',c,.5,.24,.42,x,.12,z,0,x,0],['s',0xffffff,.24,.16,.2,x,.22,z]);
 }
 if(id==='flowerland')for(let i=0;i<11;i++){const z=-9.9;for(const x of [-12.4+i*.95])p.push(['c',0x57ad5c,.07,.42,.07,x,.21,z-.4],['s',[0xffd23c,0xf4587a,0xffffff,0xff8f4a][i%4],.3,.36,.3,x,.52,z-.4])}
 // Workshop land: fallen leaves in the maple wood, toadstools under the birches, coloured flags in Toy town, sunflowers in the Sunny field.
 if(id==='mapleland')for(let i=0;i<34;i++)p.push(['b',[0xd9482b,0xf07a2c,0xf6a63a][i%3],.22,.03,.16,-12.3+r()*10.2,.05,-10.2+r()*8.4,0,r()*3,.1]);
 if(id==='birchland')for(let i=0;i<9;i++){const x=-12.3+r()*9.8,z=(i%2?1:-1)*(2.4+r()*7.4);p.push(['c',0xfff4dc,.13,.26,.13,x,.13,z],['d',0xe0483c,.4,.28,.4,x,.3,z])}
 if(id==='toyland')for(const [x,z] of [[-12,-10],[12,-10]]){p.push(['c',0xffffff,.13,2.6,.13,x,1.3,z]);for(let i=0;i<4;i++)p.push(['k',[0xe0483c,0xffc928,0x3f8fd0,0x57ad5c][i],.36,.5,.1,x+(x<0?1:-1)*(.35+i*.5),2.35-i*.14,z,Math.PI])}
 if(id==='solarland')for(let i=0;i<10;i++){const x=-12.3+i*1.15,z=-10.2;p.push(['c',0x57913f,.1,1.3,.1,x,.65,z],['s',0x7cc24a,.4,.08,.2,x+.16,.6,z,0,0,.4],['d',0xffc928,.62,.62,.16,x,1.4,z+.03,-.3],['d',0x6b3f24,.3,.3,.2,x,1.4,z+.08,-.3])}
 // Harbour land: salt heaps and nets, sea grass and shells, flags and palms, and stacks of containers beside a lighthouse.
 const palm=(x,z)=>p.push(...bigger(NODE_ART.palm,.9,x,0,z)),reed=(x,z)=>{for(let j=-1;j<=1;j++)p.push(['k',j?0x8fb85a:0xb4d06c,.14,.7+r()*.4,.14,x+j*.14,.4,z,0,0,-j*.35])};
 if(id==='saltland'){
  for(const [x,z,a] of [[-12.1,-10,1.5],[-10.4,-10.4,1.1],[-12.4,-8.3,1]])p.push(['k',0xffffff,1.5*a,1.05*a,1.5*a,x,.5*a,z],['k',0xe6f1f6,.8*a,.5*a,.8*a,x+.8*a,.24*a,z+.3]);
  for(const [x,z] of [[11.8,-1.9],[-2.2,9.8],[11.9,9.6]])reed(x,z);palm(11.6,8.4);
  p.push(...[2.6,5.4].map(x=>['c',0x8a5530,.13,1.5,.13,x,.75,9.9]),...Array.from({length:8},(_,i)=>['b',0x7a8f9a,.03,1,.03,2.9+i*.32,.85,9.9]),...[.5,.85,1.2].map(y=>['b',0x7a8f9a,2.7,.03,.03,4,y,9.9]));
 }
 if(id==='pearlbay'){
  for(let i=0;i<9;i++)reed(i%2?11.8-r():-12.4+r()*.6,-9.6+i*2.4+(Math.abs(-9.6+i*2.4)<2?2.4:0));palm(-11.8,9.2);
  for(const [x,z,c] of [[-2.4,-9.9,0xffa8b8],[2.5,9.6,0xffd0a8],[11.4,-9.9,0xffa8b8],[-2.3,2.4,0xffffff]])p.push(...SHELL(x,.12,z,1.5,c));
  p.push(['s',0xff8f5c,.24,.16,.24,2.6,.1,-9.8],...[0,1,2,3,4].map(i=>['b',0xff8f5c,.16,.12,.5,2.6+Math.sin(i*1.257)*.3,.08,-9.8+Math.cos(i*1.257)*.3,0,i*1.257]));
 }
 if(id==='pierland'){
  palm(-11.9,9.4);palm(-2.4,-9.9);
  for(const [x,z] of [[-12.2,-10.2],[2.2,-10.2],[2.2,10.2],[12.2,10.2]]){p.push(['c',0xffffff,.13,2.6,.13,x,1.3,z]);for(let i=0;i<3;i++)p.push(['k',[0xe0483c,0xffc928,0x3f8fd0][i],.36,.5,.1,x+(x>5?-1:1)*(.35+i*.5),2.35-i*.14,z,Math.PI])}
 }
 if(id==='cargoland'){
  for(const [x,y,z,c] of [[4.6,0,5.4,0x3f8fd0],[7,0,5.4,0xe8413c],[4.6,0,7.2,0xf2b61c],[7,0,7.2,0x3fae5a],[5.8,1.1,6.2,0xec6c9b]])p.push(['b',c,2.2,1.1,1.5,x,y+.55,z],...[-.85,-.43,0,.43,.85].map(a=>['b',0xffffff,.05,.94,1.53,x+a,y+.55,z]));
  p.push(...[0,1,2,3].map(i=>['c',i%2?0xe0563c:0xffffff,1.7-i*.2,1.6,1.7-i*.2,10.9,.8+i*1.55,8.6]),['c',0x3b4a63,1.4,.16,1.4,10.9,6.4,8.6],['c',0xffe27a,.85,.8,.85,10.9,6.85,8.6],['k',0xe0563c,1.3,.75,1.3,10.9,7.6,8.6]);
  for(let i=0;i<7;i++)p.push(['c',0x3b4a63,.34,.5,.34,12.5,.25,-9.6+i*3.1]);
 }
 // The company town: a lake with a jetty between fir trees, a ground full of flags, and a paved square with a fountain and statues.
 const fir=(x,z,k=1)=>p.push(...bigger(NODE_ART.pine,k,x,0,z));
 if(id==='campland'){
  p.push(['c',0xd9c08a,8.8,.05,6,-6.9,.025,-6.5],['c',0x4fb8dc,8.2,.06,5.4,-6.9,.035,-6.5],['c',0x7fd4ea,5.4,.05,3.2,-7.5,.05,-6.9],...JETTY(-4.6,-2.6,-5.4,1.1).map(q=>{const o=q.slice();o[6]+=.16;if(q[0]=='c'){o[3]=.5;o[6]=.1}return o}));
  for(const [x,z] of [[-9.6,-4.9],[-5.4,-8.6],[-8.4,-5]])p.push(['c',0x57a84c,.7,.04,.7,x,.08,z],['s',0xffb3cc,.24,.2,.24,x+.08,.15,z]);
  for(const [x,z] of [[-10.6,-6.4],[-10.3,-7.8],[-3.4,-7.7],[-6.2,-4.05]])for(let j=-1;j<=1;j++)p.push(['k',0x8fb85a,.12,.9,.12,x+j*.15,.45,z,0,0,-j*.25],['s',0x8a5530,.1,.26,.1,x+j*.28,.95,z]);
  for(const [x,z,k] of [[-12.2,-9.9,1.05],[-12.3,-3.2,.85],[-2.6,-10.1,.9],[12.2,-10.1,1],[2.4,-10.2,.8],[-12.2,9.8,1],[-2.4,9.9,.85],[-10.6,10.1,.75]])fir(x,z,k);
 }
 if(id==='festland'){
  const C=[0xe0483c,0xffc928,0x3f8fd0,0x57ad5c,0xec6c9b];
  for(const [x,z,n,q] of [[-12.2,-10.2,1,1],[12.2,-10.2,1,-1],[-12.2,10.2,-1,1],[12.2,10.2,-1,-1]]){p.push(['c',0xffffff,.14,3,.14,x,1.5,z],['s',0xffc928,.3,.3,.3,x,3.1,z]);
   for(let i=0;i<8;i++)p.push(['k',C[i%5],.3,.42,.06,x+q*(.4+i*.55),2.7-Math.sin((i+1)/9*Math.PI)*.45,z,Math.PI]);p.push(['c',0xffffff,.1,2.6,.1,x+q*4.8,1.3,z])}
  for(let i=0;i<34;i++){const x=(r()-.5)*24,z=(r()-.5)*20;if(Math.abs(x)>1.8&&Math.abs(z)>1.8)p.push(['b',C[i%5],.16,.02,.1,x,.03,z,0,r()*3])}
  for(const [x,z] of [[-2.3,9.8],[2.4,-10],[12,2.3],[-12,-2.4]])p.push(...bush(x,z,.8));
 }
 if(id==='hqland'){
  for(const a of [-1,1])for(const b of [-1,1]){p.push(['b',0xe9e0cc,10.6,.04,8.6,a*7.2,.02,b*6.2]);for(let i=0;i<5;i++)for(let j=0;j<4;j++)if((i+j)%2)p.push(['b',0xdccfb2,2.12,.05,2.15,a*7.2-4.24+i*2.12,.022,b*6.2-3.22+j*2.15])}
  p.push(['c',0xcfc8b6,5,.5,5,-7,.25,-6],['c',0x6fcbe8,4.5,.1,4.5,-7,.48,-6],['c',0xe4decf,.9,1.5,.9,-7,.9,-6],['c',0xcfc8b6,2.2,.24,2.2,-7,1.6,-6],['c',0x8fdcf2,1.9,.08,1.9,-7,1.71,-6],['c',0xe4decf,.4,.9,.4,-7,2.1,-6],['s',0xffc928,.5,.5,.5,-7,2.7,-6]);
  STATUES.forEach((it,i)=>{const x=-10.8+i%3*3.4,z=3.7+(i/3|0)*2.6;p.push(['b',0xcfc8b6,1.3,.2,1.3,x,.1,z],['b',0xe4decf,1,.7,1,x,.5,z],['b',0xffc928,.6,.16,.04,x,.55,z+.51],...bigger(ITEM_ART[it],1.7,x,.86,z).map(q=>[q[0],[0xd99a3c,0xe8b45a,0xc4822c][q[1]%3],...q.slice(2)]))});
  for(const [x,z] of [[4,4],[9.4,4],[4,8.6],[9.4,8.6]]){p.push(['b',0xcfc8b6,2.6,.36,1.8,x,.18,z],['b',0x7a5a3a,2.3,.1,1.5,x,.36,z]);for(let i=0;i<5;i++)p.push(['d',0x58b83e,.44,.4,.44,x-.9+i*.45,.5,z+(i%2-.5)*.7],['s',[0xff7c9c,0xffce2c,0xffffff,0xfb6887,0xa86fe0][i],.24,.2,.24,x-.9+i*.45,.74,z+(i%2-.5)*.7])}
  p.push(...bigger(NODE_ART.oak,.95,6.7,0,6.3),['b',0xb9824a,2,.12,.5,6.7,.48,8.4],...[5.9,7.5].map(x=>['b',0x55585f,.1,.45,.44,x,.24,8.4]),...lampPost(-2.3,-2.3),...lampPost(2.3,2.3),...lampPost(-2.3,2.3),...lampPost(-11.9,-9.8),...lampPost(12,9.8));
 }
 if(id==='tailors')p.push(...CLOTH_LINES,...CLOTH_LINES.map(q=>{const o=q.slice();o[5]-=13.8;return o}));
 // Lilies sit below the ground plane of any adjacent plot unlocked later.
 if(id==='home')for(const [x,z] of [[-9.6,13.4],[8.8,13]]){
  for(let j=0;j<5;j++){
   const a=j*1.27,rad=j?.55+r()*.65:0,w=j?.42+r()*.46:1.22;
   p.push(['c',j%2?0x479b4f:0x7dc34b,w,.045,w,x+Math.sin(a)*rad,-1.22,z+Math.cos(a)*rad]);
  }
  for(let i=0;i<6;i++){
   const a=i*Math.PI/3;
   p.push(['d',i%2?0xff7c9c:0xffbfc2,.3,.26,.3,x+.15*Math.sin(a),-1.1,z+.15*Math.cos(a)]);
  }
  p.push(['c',0xffcb3a,.2,.25,.2,x,-1.06,z]);
 }
 return p;
}

function seaTexture(matTex){
 const texture=matTex((c,w,h)=>{
  const rnd=randomStream(6843);
  c.fillStyle='#d7eaff';c.fillRect(0,0,w,h);
  c.lineCap='round';
  // A seamless pattern of underwater shoals with thin sunlit wavelets.
  for(let i=0;i<68;i++){
   const x=rnd()*w,y=rnd()*h,rx=14+rnd()*74,ry=rx*(.18+rnd()*.4);
   c.fillStyle=i%3?'#3894d213':'#ffffff36';
   for(const u of [-w,0,w])for(const v of [-h,0,h]){
    c.beginPath();c.ellipse(x+u,y+v,rx,ry,-.14,0,7);c.fill();
   }
  }
  for(let i=0;i<190;i++){
   const x=24+rnd()*(w-48),y=rnd()*h;
   c.strokeStyle=i%3?'#3485ba39':'#ffffffba';
   c.lineWidth=2+rnd()*4;
   c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+5,y+3,x+4+rnd()*19,y);c.stroke();
   if(i%5===0){
    c.beginPath();c.moveTo(x-5,y+8);c.lineTo(x+4,y+8);c.stroke();
   }
  }
 },512,512);
 texture.wrapS=texture.wrapT=T.RepeatWrapping;
 texture.repeat.set(36,36);
 return texture;
}
function contactShade(matTex){
 const map=matTex(c=>{
  const grad=c.createRadialGradient(32,32,0,32,32,32);
  grad.addColorStop(0,'rgba(57,34,30,.48)');
  grad.addColorStop(.6,'rgba(57,34,30,.25)');
  grad.addColorStop(1,'rgba(57,34,30,0)');
  c.fillStyle=grad;c.fillRect(0,0,64,64);
 },64,64);
 const m=new T.Mesh(new T.PlaneGeometry(2,1.6),new T.MeshBasicMaterial({map,transparent:true,depthWrite:false}));
 m.rotation.x=-H;
 return m;
}

