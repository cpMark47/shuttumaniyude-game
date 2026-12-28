// A fixed set of shoppers per stall. Those carrying purchases use a separate
// return lane so the next buyer can move forward without walking through them.
const SHOPPERS=[
  [0x18b99c,'straw',0xffc795,0x155079],
  [0xffb326,'beanie',0xc37e55,0x38548b],
  [0xa559d7,'cap',0xf7b88a,0x494676],
  [0x52a0ed,'chef',0x99553d,0x723d2c],
  [0xf57093,'straw',0x995539,0x59366a],
  [0x88c638,'beanie',0xffce96,0x234069],
  [0x0bb8cb,'cap',0xd28556,0x214266]
 ];
function shopper(no){
 const clothes=SHOPPERS[no],model=person(...clothes);
 if(clothes[1]==='cap'){
  model.hat.geometry.dispose();
  model.hat.geometry=build(HAT_ART.cap.map(p=>[p[0],p[1]===0xffebbc?p[1]:0x7433ad,...p.slice(2)]));
 }
 return model;
}
// Queue customers all have the same four hinge joints. Combine the six
// visible parts into one draw and update just the moving prefix of the
// buffer. A distant shop still trades, without a fully built crowd.
const queueTemplates=[];
function queueTemplate(no){
 if(queueTemplates[no])return queueTemplates[no];
 const body=shopper(no),p=body.p,parts=[p.L,p.R,p.A,p.B,p.body,body.hat];
 const count=parts.reduce((n,o)=>n+o.geometry.attributes.position.count,0);
 const shape=new T.BufferGeometry(),joints=[];
 for(const name of ['position','normal','color'])shape.setAttribute(name,new T.BufferAttribute(new Float32Array(count*3),3));
 let offset=0;
 for(const o of parts){
  o.updateMatrix();
  const geom=o.geometry.applyMatrix4(o.matrix),attr=geom.attributes;
  for(const key of ['position','normal','color'])shape.attributes[key].array.set(attr[key].array,offset);
  const end=offset+attr.position.array.length;
  if(joints.length<4)joints.push({start:offset,end,y:o.position.y});
  offset=end;geom.dispose();
 }
 shape.boundingSphere=new T.Sphere(new T.Vector3(0,1.06,0),1.58);
 return queueTemplates[no]={joints,shape};
}
function animateShopper(b){
 const {joints,shape}=queueTemplate(b.no);
 if(!b.skin){
  const skin=b.skin=new T.Mesh(shape.clone(),mat);
  skin.castShadow=skin.receiveShadow=true;
  for(const name of ['position','normal'])skin.geometry.attributes[name].setUsage(T.DynamicDrawUsage);
  b.model.add(skin);
 }
 const stride=b.stride||0,holds=!!b.item;
 const wave=holds&&b.age>.35&&b.age<.97?Math.sin(Math.PI*(b.age-.35)/.62):0;
 if(b.lastStride===stride&&holds===b.holds&&wave===b.wave)return;
 b.wave=wave;
 b.lastStride=stride;b.holds=holds;
 for(const name of ['position','normal']){
  const source=shape.attributes[name].array,attr=b.skin.geometry.attributes[name],target=attr.array;
  for(let i=0;i<4;i++){
   const angle=i===0?stride:i===1?-stride:holds?(i===3?-1.1-wave*(1.45+.25*Math.sin(24*b.age)):-1.1):i===2?-stride:stride;
   const a=Math.cos(angle),s=Math.sin(angle),joint=joints[i],pivot=name==='position'?joint.y:0;
   for(let v=joint.start;v<joint.end;v+=3){
    const y=source[v+1]-pivot,z=source[v+2];
    target[v+1]=pivot+y*a-z*s;target[v+2]=y*s+z*a;
   }
  }
  attr.clearUpdateRanges();attr.addUpdateRange(0,joints[3].end);attr.needsUpdate=true;
 }
}
function customerLine(parent,side,home) {
 const line=[],leaving=[],pool=[];
 const count=4,spacing=home?1.36:1.04;
 const spot=i=>[side*(2.58+i*spacing),2.5+.13*i];
 const heading=-side*H;
 for(let idx=0;idx<SHOPPERS.length;idx++){
  const model=new T.Group();
  model.visible=false;
  parent.add(model);
  pool.push({model,no:idx,phase:idx*2.3,size:.95+.07*(idx%3)});
 }
 function join(ready){
  const b=pool.shift();
  const [x,z]=spot(line.length);
  b.model.visible=true;b.model.rotation.y=heading;
  // New shoppers come up from the road.
  b.model.position.set(x+(ready?0:side*.5),0,ready?z:5.4);
  b.scale=ready?1:.01;
  b.model.scale.setScalar(b.scale*b.size);
  b.model.rotation.x=0;b.item=null;line.push(b);
 }
 for(let i=0;i<count;i++)join(true);
 function buy(item,n=1){
  const b=line.shift();
  b.heading=b.model.rotation.y;b.item=item;b.n=n;b.age=0;leaving.push(b);
  join(false);
  return b;
 }
 function pose(b,walk,t){
  b.phase+=walk*13;
  const stride=Math.sin(b.phase)*walk*.57;
  b.stride=stride;
  b.model.position.y=.022+.018*Math.sin(t*3+b.phase)+Math.abs(stride)*.16;
  b.model.scale.setScalar(b.size*b.scale);
 }
 function step(dt,t){
  line.forEach((b,i)=>{
   const [x,z]=spot(i),pos=b.model.position;
   const u=Math.min(1,dt*5.8);
   const d=Math.abs(x-pos.x);
   pos.x+=Math.sign(x-pos.x)*Math.min(d,dt*spacing*5.4);
   const e=z-pos.z,far=Math.abs(e)>.5;pos.z+=far?Math.sign(e)*Math.min(Math.abs(e),dt*4.2):e*u;
   b.scale=Math.min(1,b.scale+dt*6);
   b.model.rotation.y+=((far?-side*2.6:heading)+(i===0?-side*.63:0)-b.model.rotation.y)*u;
   pose(b,Math.min(1,d*10+(far?1:0)),t);
  });
  for(let i=leaving.length-1;i>=0;i--){
   const b=leaving[i],pos=b.model.position;
   // They step aside with their goods and are gone, right in front of the shop. They hurry when it is busy.
   b.age+=dt*(!pool.length&&i===0?12:1);
   const k=b.age/1.3;
   if(k>=1){
    b.model.visible=false;leaving.splice(i,1);pool.push(b);continue;
   }
   pos.z=2.5+Math.min(1,k*2.4)*1.25;
   pos.x=side*2.58;
   b.scale=Math.min(1,(1-k)*4);
   const turn=Math.min(1,b.age*6.8);
   b.model.rotation.y=b.heading*(1-turn*turn*(3-2*turn));
   pose(b,Math.max(0,1-k*2.4),t);
   // A quick hop when the parcel lands, then settle into the return lane.
   const lift=Math.min(1,Math.max(0,b.age-.075)/.32);
   pos.y+=4*lift*(1-lift)*.28;
   b.model.scale.y*=1+.085*Math.sin(lift*2*Math.PI);
   b.model.rotation.x=.16*Math.sin(lift*Math.PI);
  }
 }
 function draw(){
  for(const b of line)animateShopper(b);
  for(const b of leaving)animateShopper(b);
 }
 return {step,buy,line,leaving,draw,ready:()=>pool.length>0&&Math.abs(line[0].model.position.x-spot(0)[0])<.08};
}

