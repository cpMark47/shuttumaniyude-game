// ---------- shuttumaniyude game — rules, movement, crew, drawing ----------
{
const $=i=>document.getElementById(i),YAW=.22;
// Keep the same key as v1 so an app update can read existing farms.
const KEY='axe-to-acres-v1';
const watching=()=>!!(relax||photo||island);
const MAKERS=Object.keys(STATIONS).filter(k=>STATIONS[k].in);
const padById={};PADS.forEach(p=>padById[p[0]]={id:p[0],plot:p[1],lx:p[2],lz:p[3],cost:p[4],req:p[5]});
// Each kind of job has its own colour and gear, so nobody is taken for someone else.
const LOOK={cut:[0x2f9e44,'straw'],carry:[0x2f74c8,'cap'],shop:[0xe8791a,'cap'],make:[0x8d8f98,'beanie'],sell:[0xf2b61c,'beanie'],boss:[0x7a4fb0,'cap'],cook:[0xf4f1ea,'chef'],move:[0x1f9e9a,'cap'],road:[0xa8d83a,'hard'],bike:[0xe0457b,'cap'],clean:[0x6fc3df,'beanie'],feed:[0x9a7a3a,'straw'],van:[0x2b3f66,'cap'],truck:[0xb5651d,'cap'],load:[0x8c2f3b,'hard'],pump:[0x3d3d4a,'cap'],zoo:[0xffa8c4,'straw'],water:[0x3f9fe0,'straw'],spa:[0x2f9e84,'beanie'],train:[0x2c5f8f,'cap'],solar:[0xffa62a,'hard'],fisher:[0xf28a3c,'straw'],captain:[0x24407a,'cap'],host:[0x3f9fd8,'straw'],tour:[0x57a84c,'straw'],director:[0x2b3560,'cap']};
// With a brand of their own, everyone wears its colour and logo. The hat still shows the job.
const shirtOf=role=>S.brand?BRAND_COLORS[S.brand.c][0]:LOOK[role][0],markOf=()=>S.brand?logoArt(S.brand,0,1.02,-.25,.44,Math.PI,'d'):[];
const ROLE={eggcarry:'shop',cookh:'cook',mover:'move',roadb:'road',rider:'bike',roomh:'clean',feeder:'feed',vandr:'van',trucker:'truck',vanload:'load',pumph:'pump',zooh:'zoo',waterh:'water',spah:'spa',traindr:'train',trainload:'load',solarh:'solar',fisherh:'fisher',shipdr:'captain',shipload:'load',boath:'host',triph:'host',camph:'host',festh:'host',tourh:'tour',direch:'director'};
const roleOf=id=>{const c=CREW[id];return ROLE[id]?ROLE[id]:FIELDS[c]?'cut':id=='carryh'?'shop':id=='sellh'||c=='*keep'?'sell':c=='*fair'||c=='*rent'?'boss':STATIONS[c]?.in?'make':'carry'};
const RACK=[['b',0x9a6534,.62,.09,.5,0,.6,-.5],['b',0x7d4d26,.09,.85,.08,-.25,.98,-.27],['b',0x7d4d26,.09,.85,.08,.25,.98,-.27],['b',0xb9824a,.6,.08,.07,0,1.32,-.28]];
function dressed(role,hat,skin=0xf2b98c,cut){if(role=='van'||role=='truck'||role=='train'||role=='fisher'||role=='captain'||role=='tour')return driverBody(role,shirtOf(role),hat,skin,cut,S.brand);const o=person(shirtOf(role),hat,skin,0x46505e,hat=='cap'||hat=='beanie'||hat=='hard'?LOOK[role][0]:0,cut,markOf());if(role=='load')o.add(mesh(TROLLEY));if(role=='pump')o.p.B.add(mesh(NOZZLE));if(role=='zoo'||role=='water')o.p.B.add(mesh(BUCKET));if(role=='director')o.p.A.add(mesh(CLIPBOARD));if(role=='cut'){o.tool=mesh(TOOL_ART);o.p.B.add(o.tool)}if(role=='carry'||role=='shop'||role=='feed')o.add(mesh(RACK));if(role=='move'){const c=mesh(CART);c.position.z=-1.5;o.add(c)}if(role=='road'){o.tool=mesh(HAMMER);o.p.B.add(o.tool)}if(role=='clean'){o.tool=mesh(BROOM);o.p.B.add(o.tool)}if(role=='bike'){const c=mesh(BIKE);c.position.y=-.4;o.add(c)}return o}
const kind=id=>PLOTS[id]?'land':STATIONS[id]?'station':MARKETS[id]?'market':STORES[id]?'store':BUILDS[id]?'build':id=='pshop'?'shop':CREW[id]?'crew':id=='sail'?'sail':'veh';
const FNODE={corn:'Corn picker',rice:'Rice farmer',pine:'Lumberjack',wheat:'Field hand',oak:'Oak cutter',appletree:'Apple picker',rock:'Miner',carrot:'Gardener',palm:'Coconut picker',bamboo:'Bamboo cutter',cotton:'Cotton picker',vine:'Grape picker',crystal:'Crystal miner',frostpine:'Frost lumberjack',potato:'Potato grower',tomato:'Tomato grower',chilli:'Chilli picker',spice:'Spice picker',pumpkin:'Pumpkin grower',mushroom:'Mushroom picker',orangetree:'Orange picker',mangotree:'Mango picker',bananatree:'Banana picker',cocoatree:'Cocoa picker',cane:'Sugarcane cutter',strawberry:'Strawberry picker',teabush:'Tea picker',coffeebush:'Coffee picker',sandhill:'Sand digger',rosebush:'Rose gardener',lavenderbush:'Lavender picker',saltpan:'Salt raker',oysterbed:'Oyster picker',birch:'Birch cutter',maple:'Maple cutter',slab:'Stone cutter',clay:'Clay digger'};
const WORKER={jack1:'Tree cutter',millh:'Mill worker',sellh:'Shopkeeper',carryh:'Shop carrier',keeph:'Storage keeper',eggcarry:'Egg shop carrier',cookh:'Hotel cook',mover:'Transport worker',roadb:'Road builder',rider:'Bicycle rider',sell7:'Egg shopkeeper',sell8:'Hotel host',roomh:'Room cleaner',feeder:'Animal feeder',sell10:'Café host',millerh:'Miller',breadh:'Baker',bakeh:'Cake baker',pastah:'Pasta cook',popcornh:'Popcorn maker',ricebowlh:'Rice cook',feedh:'Feed mill worker',vandr:'Van driver',trucker:'Truck driver',vanload:'Garage loader',pumph:'Fuel attendant',zooh:'Petting zoo host',loomh:'Weaver',tailorh:'Tailor',sell13:'Ice cream seller',chipsh:'Chips maker',sauceh:'Sauce maker',pickleh:'Pickle maker',masalah:'Spice miller',curryh:'Curry cook',kilnh:'Brick maker',potteryh:'Potter',waterh:'Water keeper',sell17:'Vegetable seller',sell18:'Spice shopkeeper',sell19:'Pottery shopkeeper',ojuiceh:'Orange juice maker',sugarh:'Sugar miller',splith:'Dessert cook',bonbonh:'Bonbon maker',lassih:'Lassi maker',jamh:'Jam maker',oilh:'Oil maker',sell20:'Fruit seller',sell21:'Sweet seller',teafach:'Tea maker',spah:'Spa host',roasterh:'Coffee roaster',hiveh:'Bee keeper',candleh:'Candle maker',glassh:'Glass blower',perfumeh:'Perfume maker',soaph:'Soap maker',sell22:'Tea seller',sell23:'Flower seller',sell24:'Soap and perfume seller',sell25:'Furniture seller',sell26:'Gift seller',furnitureh:'Furniture maker',bookcaseh:'Bookcase maker',paperh:'Paper maker',toyh:'Toy maker',kiteh:'Kite maker',printh:'Book printer',giftwh:'Gift wrapper',traindr:'Train driver',trainload:'Train loader',solarh:'Solar keeper',sell28:'Seafood seller',sell29:'Pearl seller',sell30:'Restaurant host',fisherh:'Fisher',canneryh:'Cannery worker',pearlh:'Pearl maker',necklaceh:'Necklace maker',grillh:'Seafood cook',chowderh:'Chowder cook',boath:'Boat ride host',triph:'Fishing trip host',shipdr:'Ship captain',shipload:'Dock loader',camph:'Campsite host',marshh:'Marshmallow maker',tourh:'Tour driver',pieh:'Pie baker',lanternh:'Lantern maker',festh:'Festival host',sell32:'Festival seller',direch:'Company director'};
const marketOf=Object.fromEntries(Object.entries(KEEPERS).map(([m,k])=>[k,m]));
const padName=id=>WORKER[id]||({shop:()=>'Plank shop',land:()=>PLOTS[id].n,station:()=>STATIONS[id].n,market:()=>MARKETS[id].n,store:()=>STORES[id].n,build:()=>BUILDS[id].n,crew:()=>CREW[id]=='*haul'?PLOTS[HAULS[id][0]].n+' carrier':CREW[id]=='*keep'?MARKETS[marketOf[id]].n.replace(/ shop$/,'')+' shopkeeper':CREW[id]=='*fair'?'Fair manager':CREW[id]=='*rent'?'Rent collector':FIELDS[CREW[id]]?FNODE[FIELDS[CREW[id]].node]:ITEMS[STATIONS[CREW[id]].out].n+(STATIONS[CREW[id]].in?' maker':' carrier'),veh:()=>VEH.find(v=>v.id==id).n,sail:()=>'Sail to a new valley'})[kind(id)]();
const fresh=()=>({v:1,haven:Haven.defaults(),comfort:{mix:"custom",zoom:1,light:"auto",weather:"auto",still:0,power:0,quiet:0,buzz:0},pins:[],garden:0,album:[],decor:["pine","","maple","","pond","","","bench",""],endless:0,cash:0,own:{home:1},paid:{},up:{},st:{},cargo:{},markets:{},pickups:[],trails:{},bag:[],px:0,pz:1.5,ride:0,vx:0,vz:0,pets:{},hats:{cap:1},hat:'cap',goals:{},stat:{},pres:0,rate:0,at:0,snd:1,orders:[],store:{},given:{},part:12,awards:{},road:{},mk:{},mgr:{},rooms:[],vol:{music:.4,nature:.8,work:.8},inc:{},awayBy:{},ground:{},ppl:{},more:{},cars:{},deals:{on:null,offer:[]},spent:0,shop:0,home:0,wl:{},guide:0,co:freshCo()});
let S=fresh();
const fmt=n=>{n=Math.floor(n+1e-7);if(n<1e4)return'$'+n.toLocaleString('en-US');for(const[d,s]of[[1e12,'T'],[1e9,'B'],[1e6,'M'],[1e3,'K']])if(n>=d){const x=Math.floor(n/d*100)/100;return'$'+(x>=100?Math.floor(x):x>=10?Math.floor(x*10)/10:x)+s}};
const MASS='gmilk cloth corn rice flour feed bread popcorn pasta milk cheese icecream wheat fish wool juice ore honey candy choco sushi alpaca tea soup bamboo cotton gcheese grape soda chips sauce spice masala curry slab clay cane sugar ojuice lassi jam oil sand tealeaf lavender bean comb hilltea coffee soap perfume paper salt tuna tin grill chowder marsh pie lantern'.split(' '),PLURAL={potato:'potatoes',tomato:'tomatoes',chilli:'chillies',mango:'mangoes',strawberry:'strawberries'},many=(it,n=2)=>{const s=ITEMS[it].n.toLowerCase();return n==1||MASS.includes(it)?s:PLURAL[it]||s+'s'};
const clamp=(x,a,b)=>x<a?a:x>b?b:x,rnd=(a,b)=>a+Math.random()*(b-a),hyp=Math.hypot;
const up=k=>S.up[k]||0,stat=(k,n=1)=>{S.stat[k]=(S.stat[k]||0)+n};

// ---------- Scene ----------
const R=new T.WebGLRenderer({canvas:$('c'),antialias:true,alpha:true,powerPreference:'high-performance'});
R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
const scene=new T.Scene(),cam=new T.PerspectiveCamera(36,1,1,160);
const hemi=new T.HemisphereLight(0xffffff,0xf3c3ab,1.75),sun=new T.DirectionalLight(0xfff0d0,2.5);
sun.castShadow=true;sun.shadow.mapSize.set(1536,1536);Object.assign(sun.shadow.camera,{left:-24,right:24,top:24,bottom:-24,near:5,far:90});sun.shadow.bias=-.0006;sun.shadow.normalBias=.04;
scene.add(hemi,sun,sun.target);

// Picture of any model, used in menus and on the ground pads
const pics={},GRAND={manor:1,mansion:1,castle:1};
function snap(name,obj,tilt=.5){const s=new T.Scene();s.add(new T.HemisphereLight(0xffffff,0xc0a878,2.1));const l=new T.DirectionalLight(0xffffff,2.4);l.position.set(2,4,3);s.add(l,obj);
 const b=new T.Box3().setFromObject(obj),c=b.getCenter(new T.Vector3()),r=b.getSize(new T.Vector3()).length()/2*.92,k=new T.OrthographicCamera(-r,r,r,-r,.1,200);
 k.position.set(c.x+30*Math.sin(tilt),c.y+18,c.z+30*Math.cos(tilt));k.lookAt(c);R.render(s,k);
 const v=document.createElement('canvas');v.width=v.height=112;v.getContext('2d').drawImage(R.domElement,0,0,112,112);disposeModel(obj);pics[name]=v;Object.defineProperty(v,'url',{get(){return this._u||(this._u=this.toDataURL())}})}
function makePics(){R.setPixelRatio(1);R.setSize(112,112,false);R.setClearColor(0,0);R.shadowMap.enabled=false;guidePics();
 for(const k in ITEM_ART)if(!['log','chip','leaf','dust','conf','conf2','stone'].includes(k))snap(k,mesh(ITEM_ART[k]),k==='coin'?.1:.5);
 for(const k in NODE_ART)snap('n_'+k,mesh(NODE_ART[k]));for(const k in PETS)snap(k,mesh(ANIMAL_ART[k]));for(const k in HAT_ART)snap('h_'+k,mesh(HAT_ART[k]));
 for(const k of['hen','duck','cow','pig','sheep','bee','fish','llama','horse','goat','penguin'])snap('a_'+k,mesh(ANIMAL_ART[k]));
 for(const k of['carousel','ferris','swing','tower','ufo','zoo','spa','boat','trip','camp','tour','fest']){const o=ride(k);o.mv.forEach(f=>f(2));if(o.boat){o.boat.position.set(2.6,.5,3.4);o.boat.rotation.y=H}snap('r_'+k,o,.4)}snap('rocket',mesh(ROCKET));for(const k in STATIONS)if(STATIONS[k].ride=='house')snap('r_'+k,mesh(house(STATIONS[k],1,GRAND[k])),.4);for(let t=0;t<5;t++){snap('mill'+t,buildLook(millLook(t)));snap('shop'+t,buildLook(plankShopLook(t)));snap('store'+t,buildLook(storeLook(t)));snap('eggshop'+t,buildLook(eggShopLook(t)));snap('windmill'+t,buildLook(windmillLook(t)));snap('cafe'+t,buildLook(cafeLook(t)));snap('hotel'+t,buildLook(hotelLook(t)));for(const[k,f]of[['clothes',clothesLook],['farmshop',farmLook],['furniture',furnLook],['jewels',jewelLook],['icecart',cartLook],['garage',garageLook],['fuel',fuelLook],['homes',homesLook],['cold',coldLook],['vegmkt',vegLook],['spiceshop',spiceLook],['potshop',potLook],['yardstone',yardLook],['wtower',towerLook],['kiln',kilnLook],['fruitbar',fruitLook],['sweetshop',sweetLook],['teastall',teaLook],['flowershop',flowerLook],['scentshop',scentLook],['showroom',showroomLook],['giftshop',giftLook],['rail',railLook],['shed',shedLook],['solar',solarLook],['dock',dockLook],['seafood',seafoodLook],['pearlshop',pearlLook],['platter',platterLook],['port',portLook],['portstore',portStoreLook],['festive',festiveLook],['hq',hqLook]])snap(k+t,buildLook(f(t)))}snap('van',mesh(VAN),.8);snap('truck',mesh(TRUCK),.8);snap('train',mesh(ENGINE),.8);snap('cargo',mesh([...cargoShip(1),...[0,1,2,3].flatMap(i=>bigger(crateArt(CARGO[i]),1,i%2?.8:-.8,1.08,(i>>1)*2.1-.6))]),.9);snap('brand',mesh(logoArt({l:'Star',c:0},0,.6,0,1)),.1);snap('bikes',mesh(BIKE),1);snap('yard',mesh(YARD));snap('bridge',mesh(bridgeArt(7)),.9);snap('home0',buildLook(homeLook(0)));snap('home1',buildLook(homeLook(1)));snap('home2',buildLook(homeLook(2)));snap('home3',buildLook(homeLook(3)));snap('home4',buildLook(homeLook(4)));snap('award',mesh(bigger(cupStand(['farm']).slice(2),2,2.24,0,-.6)));snap('store',mesh([...STORE_ART,...ITEM_ART.log.flatMap(p=>[-1,0,1].flatMap(x=>[.3,.6,.9].map(y=>{const q=p.slice();q[2]*=1.8;q[3]*=1.8;q[4]*=1.8;q[5]=x*1.9;q[6]=y*1.7;return q})))]),.4);snap('pack',mesh(PACK_ART));
 const logs=campsite().slice(0,24);
 snap('log',mesh(logs),-.68);for(const v of VEH)snap(v.id,vehicle(v),.8);snap('crew',person(0xe8791a,'hard'));for(const k in LOOK)snap('crew_'+k,dressed(k,LOOK[k][1]));snap('you',person(0xd4382c,'cap'));snap('ship',mesh(ship()),.9);snap('axe',mesh(TOOL_ART.map(p=>p.slice())),1.3);
 R.shadowMap.enabled=true;R.setClearColor(0x37b6cf,1);}
const landPic={street:'farmshop0',goats:'a_goat',tailors:'cloth',depot:'van',millvil:'windmill0',maize:'corn',village:'hotel1',home:'n_pine',deep:'n_pine',chicken:'a_hen',wheat:'wheat',dairy:'cheese',cows:'a_cow',bakery:'cake',oak:'n_oak',sheep:'a_sheep',orchard:'n_appletree',quarry:'n_rock',honey:'a_bee',harbor:'ship',garden:'carrot',beach:'n_palm',fair:'r_ferris',jungle:'n_bamboo',cotton:'n_cotton',horses:'a_horse',vineyard:'grape',crystal:'n_crystal',snow:'n_frostpine',rocket:'rocket',town:'r_family',villas:'r_villa',veg:'tomato',stonehill:'n_slab',chillifarm:'n_chilli',spicegarden:'spice',pumpkinhill:'n_pumpkin',citrus:'n_orangetree',sugarland:'n_cane',cocoaland:'n_cocoatree',berryland:'strawberry',teahill:'n_teabush',coffeeland:'coffee',glassland:'glass',flowerland:'rose',mapleland:'n_maple',birchland:'n_birch',toyland:'toy',solarland:'train',saltland:'n_saltpan',pearlbay:'seapearl',pierland:'r_boat',cargoland:'cargo',campland:'r_camp',festland:'r_fest',hqland:'hq1'};
const stPic=d=>d.pen?'a_'+d.pen:d.ride=='house'?'r_'+Object.keys(STATIONS).find(k=>STATIONS[k]==d):d.ride?'r_'+d.ride:d.art||d.out;
const picOf=id=>id=='sawmill'?'mill0':id=='flourmill'?'windmill0':id=='st1'?'store0':id=='st7'?'cold0':id=='st8'?'yardstone0':id=='st9'?'shed0':id=='st10'?'portstore0':id=='boats'?'dock0':id=='fuel'||id=='homes'||id=='wtower'||id=='solar'||id=='kiln'||id=='hq'?id+'0':({shop:()=>'shop0',land:()=>landPic[id],station:()=>stPic(STATIONS[id]),market:()=>({m7:'eggshop0',m8:'hotel0',m9:'bikes',m10:'cafe0',m11:'clothes0',m14:'farmshop0',m15:'furniture0',m16:'jewels0',m12:'garage0',m13:'icecart0',m17:'vegmkt0',m18:'spiceshop0',m19:'potshop0',m20:'fruitbar0',m21:'sweetshop0',m22:'teastall0',m23:'flowershop0',m24:'scentshop0',m25:'showroom0',m26:'giftshop0',m27:'rail0',m28:'seafood0',m29:'pearlshop0',m30:'platter0',m31:'port0',m32:'festive0'})[id]||'shop0',store:()=>'store',build:()=>id,crew:()=>'crew_'+roleOf(id),veh:()=>id,sail:()=>'ship'})[kind(id)]();

// All loose goods, coins and chips are drawn in batches, one batch per model
const batch={};
const models={
 snowPrint:[['patch',0x97b8cd,.23,.1,.46]],
 sandPrint:[['patch',0xc59969,.22,.1,.43]],
 grassKick:[['d',0xa6db50,.36,.08,.14],['d',0x6ab852,.29,.08,.15,.16,.06,.12,0,1]],
 ...Object.fromEntries([0xff6958,0xffdc52,0xfffbe0,0xd19eff].map((color,i)=>['homeBloom'+i,[
  ['c',0x41884c,.054,.57,.054,0,.29,0],['s',0x70bc49,.33,.13,.15,-.12,.27,0,0,0,-.5],
  ['s',0x449e5e,.29,.14,.16,.1,.36,0,0,0,.49],
  ...Array.from({length:6},(_,j)=>['d',color,.22,.16,.27,Math.sin(j*1.047)*.19,.58,Math.cos(j*1.047)*.19,0,j*1.047]),
  ['s',0xf59c18,.28,.21,.28,0,.65,0]
 ]])) ,
 glint:[['d',0xfffbe0,.14,.56,.12],['d',0xffdf79,.49,.13,.11],['d',0xffffff,.18,.2,.14,0,0,.04]],
 shaving:[['b',0xfff3b7,.37,.067,.103]],
 ...ITEM_ART,...WILD_ART,...FOOD_ART,...SKY_ART,...LIFE_ART,...DRONE_ART};
const glow=new T.MeshBasicMaterial({vertexColors:true});
for(const k in models){const m=new T.InstancedMesh(build(models[k]),['glint','shaving','pollen','zz','spark','flare0','flare1','flare2','coin','heart'].includes(k)?glow:mat,k in ITEMS||k=='cash'?520:180);m.frustumCulled=false;m.castShadow=k in ITEMS||k in FOOD_ART;m.receiveShadow=false;m.count=0;batch[k]=m;scene.add(m)}
// Restrict dynamic items to the camera, with a margin for long shapes
// and shadows. Gameplay and timers continue across the whole valley.
const viewVolume=new T.Frustum(),viewBounds=new T.Sphere();
function inView(x,y,z,radius){
 viewBounds.center.set(x,y,z);viewBounds.radius=radius;
 return viewVolume.intersectsSphere(viewBounds);
}
const M4=new T.Matrix4(),Q=new T.Quaternion(),V3=new T.Vector3(),SC=new T.Vector3(),EU=new T.Euler();
function put(k,x,y,z,ry=0,s=1,rx=0,rz=0){const m=batch[k];if(m.count>=m.instanceMatrix.count)return;if(Math.abs(x-look.x)>34||Math.abs(z-look.z)>40)return;
 if(!photo&&k in ITEMS&&!inView(x,y,z,Math.max(3.2,Math.abs(s)*3.2)))return;
 m.setMatrixAt(m.count++,M4.compose(V3.set(x,y,z),Q.setFromEuler(EU.set(rx,ry,rz,WILD_ART[k]?'YXZ':'XYZ')),SC.set(s,s,s)))}
const look={x:0,z:0};

// ---------- Lands ----------
const pc=id=>[PLOTS[id].g[0]*PW,PLOTS[id].g[1]*PD];
const plotAt=(x,z)=>{const k=PLOT_AT[Math.round(x/PW)+','+Math.round(z/PD)];return k&&S.own[k]?k:null};
let camp=null,wilds={},works=[],focus=null,homeObj=null,stores={},builds={},world=new T.Group(),boxes={},fields={},stations={},markets={},crew=[],bosses=[],pads={},anims=[],hops={},pets=[],spinners=[],smokes=[],movers=[];
scene.add(world);
const shade=contactShade(matTex);scene.add(shade);
// Soft ground shadows and warm evening light. Each layer is a single batch
// shared by the whole valley, including moving workers and growing trees.
function groundLayer(color,opacity,blend,count){
 const texture=matTex(c=>{
  const g=c.createRadialGradient(64,64,0,64,64,64);
  g.addColorStop(0,'#ffffff');g.addColorStop(.47,'#ffffff95');g.addColorStop(1,'#ffffff00');
  c.fillStyle=g;c.fillRect(0,0,128,128);
 },128,128);
 const geometry=new T.PlaneGeometry(1,1);geometry.rotateX(-H);
 const material=new T.MeshBasicMaterial({map:texture,color,transparent:true,opacity,depthWrite:false,blending:blend});
 const layer=new T.InstancedMesh(geometry,material,count);
 layer.frustumCulled=false;layer.count=0;layer.renderOrder=blend===T.AdditiveBlending?-1:-2;scene.add(layer);
 return layer;
}
const shadowSpots=groundLayer(0x183344,.44,T.NormalBlending,500);
const lamplight=groundLayer(0xffa145,0,T.AdditiveBlending,100);
// A small halo faces the lens at the campfire and the open market stalls.
const halos=new T.InstancedMesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({
 map:lamplight.material.map,transparent:true,depthWrite:false,blending:T.AdditiveBlending,color:0xffaa42
}),64);
halos.frustumCulled=false;halos.count=0;halos.renderOrder=-1;scene.add(halos);
function halo(x,y,z,d){
 if(halos.count>=64||Math.abs(x-look.x)>26||Math.abs(z-look.z)>28)return;
 halos.setMatrixAt(halos.count++,M4.compose(V3.set(x,y,z),cam.quaternion,SC.setScalar(d)));
}
const flatMatrix=new T.Matrix4();
function contact(layer,x,z,w,d){
 if(layer.count>=layer.instanceMatrix.count||Math.abs(x-look.x)>31||Math.abs(z-look.z)>35)return;
 flatMatrix.makeScale(w,1,d).setPosition(x,layer===lamplight?.055:.037,z);
 layer.setMatrixAt(layer.count++,flatMatrix);
}
// Small discoveries on the way home. Every gathering or payout adds petals.
// Progress only goes forward and is independent of the speed of play.
const flowerCount=()=>Math.min(24,Math.floor((S.garden||0)/16));
const traces=[];
let nextStepSound=0,sideStep=1,blossomAt=-10;
function gardenStep(points){
 const before=flowerCount();
 S.garden=(S.garden||0)+points;S.haven.today+=points;
 if(flowerCount()===before)return;
 blossomAt=time;
 if(!reducedMotion.matches)burst('petal',P.x,1.9,P.z,q>1?5:13,2.2);
 sfx('bloom');
 if(!S.comfort.quiet)floater(flowerCount()===24?'Garden in full bloom':'+1 flower at home',P.x,4.1,P.z);
}
function footfall(distance,road){
 nextStepSound-=distance;if(nextStepSound>0)return;
 nextStepSound=clamp(P.sp*.235,1.34,2.3);
 const plot=plotAt(P.x,P.z),wet=sky.state.rain>.42;
 const board=road>1,snow=plot==='snow'||sky.state.snow>.4;
 const sand=['beach','saltland','glassland','harbor','pierland','pearlbay'].includes(plot);
 sideStep=-sideStep;
 sfx(board?'stepBoard':snow?'stepSnow':sand?'stepSand':'step',sideStep);
 if(reducedMotion.matches)return;
 const x=P.x+Math.cos(P.ry)*.19*sideStep,z=P.z-Math.sin(P.ry)*.19*sideStep;
 if(traces.length>=12)traces.shift();
 traces.push({t:time,x,z,a:P.ry,k:wet?'ripple':snow?'snowPrint':sand?'sandPrint':board?'':'grassKick'});
}
const shadeClouds=groundLayer(0x456282,.13,T.NormalBlending,14);
const pools=groundLayer(0x87dced,.32,T.NormalBlending,10);
const sunspots=groundLayer(0xffca69,.2,T.AdditiveBlending,20);
const mistView={snow:0,rain:0,mist:0};
function viewWeather(){
 const v=(relax||photo)&&S.comfort.weather;
 if(!v||v==='auto')return sky.state;
 mistView.rain=Number(v==='rain');mistView.snow=Number(v==='snow');mistView.mist=Number(v==='mist');
 return mistView;
}
function lightPhase(){
 if(relax||photo)switch(S.comfort.light){
  case 'sun':return .38;
  case 'dusk':return .644;
  case 'night':return .815;
 }
 return S.co.clock%300/300;
}
function drawMeadow(phase){
 const wet=viewWeather(),night=phase>.71&&phase<.94;
 const calm=reducedMotion.matches,drift=calm?0:time;
 const x0=Math.round(look.x/PW)*PW,z0=Math.round(look.z/PD)*PD;
 shadeClouds.count=pools.count=sunspots.count=0;
 const light=(1-wet.rain)*(1-wet.snow)*(1-wet.mist*.82);
 if(!night&&light>.04&&q<3){
  shadeClouds.material.opacity=.145*light;
  for(let i=0;i<6;i++){
   const x=look.x+((i*37+drift*.54-look.x+9900)%66)-33,z=look.z+((i*19-look.z+9000)%60)-30;
   contact(shadeClouds,x,z,22,13);contact(shadeClouds,x+6,z+3,14,9);
  }
  sunspots.material.opacity=(.175+Math.max(0,1-Math.abs(.64-phase)*15)*.23)*light;
  for(let i=0;i<14;i++){
   const x=x0+Math.sin(i*11.74)*12.5,z=z0+Math.cos(i*4.54)*10;
   contact(sunspots,x+Math.sin(i+drift*.58)*.53,z,1.7+Math.sin(i+drift*.77)*.4,3.8);
  }
 }
 if(wet.rain>.02){
  pools.material.opacity=wet.rain*.48;
  for(let i=0;i<8;i++){
   const x=x0+Math.cos(2.7*i)*9,z=z0+Math.sin(4.3*i)*7;
   contact(pools,x,z,2.9,1.5);
   if(!calm)put('ripple',x,.09,z,0,.1+.62*((time*1.4+i*.23)%1));
  }
 }
 for(const layer of [shadeClouds,pools,sunspots]){
  layer.visible=layer.count>0;
  if(layer.visible)layer.instanceMatrix.needsUpdate=true;
 }
 for(const f of traces){
  const t=(time-f.t)/(f.k==='grassKick'||f.k==='ripple'?.5:2.15);
  if(t>=1||!f.k)continue;
  if(f.k==='grassKick')put(f.k,f.x,.12+.21*Math.sin(t*Math.PI),f.z,f.a,t<.25?.9:1.2*(1-t),-.4+t);
  else put(f.k,f.x,.087,f.z,f.a,f.k==='ripple'?t*.95:Math.min(1,(1-t)*2.4));
 }
 if(Math.abs(look.x)>34||Math.abs(look.z)>34)return;
 const n=flowerCount();
 for(let i=0;i<n;i++){
  const x=-11.6+(i%12)*.74+(i>=12?.23:0),z=10.03+(i>=12?.55:0)+Math.sin(i*11)*.06;
  const grow=i===n-1?clamp((time-blossomAt)*1.9,0,1):1;
  put('homeBloom'+(i%4),x,.05,z,i*2.39,(.87+.13*Math.sin(i*28))*grow,0,.11*Math.sin(drift*1.6+i));
  if(night&&i%3===0){
   const u=drift+2*i;
   put('pollen',x+.4*Math.cos(u),1+.32*Math.sin(u),z+.3*Math.sin(u),0,1+.43*Math.cos(u*2));
   halo(x,1+.32*Math.sin(u),z,.73);
  }
 }
 if(n&&!night&&wet.rain<.35){
  for(let i=0;i<Math.ceil(n/8);i++){
   const t=drift+i*2.7,x=-11.6+Math.min(8,n*.72)*(.5+.45*Math.sin(t*.8)),land=.5+.5*Math.cos(t*1.35);
   for(const side of [-1,1])put((i%2?'blue':'gold')+side,x,.76+land*1.06,10.24+land*.48,t*.4,.89,0,side*(.58+Math.sin(t*16)*(.15+land*.58)));
  }
 }
}
function groundDetails(){
 const s=shadowSpots,l=lamplight;
 s.count=l.count=halos.count=0;
 const phase=lightPhase();
 drawMeadow(phase);
 const twilight=clamp(Math.min(phase-.60,.983-phase)*8,0,1);
 const pulse=Math.sin(time*7.3)*.06+Math.sin(time*11)*.04;
 l.material.opacity=twilight*.48;
 halos.material.opacity=twilight*.52;
 if(homeObj){
  contact(s,-10.3,4.45,5,5);
  if(twilight){contact(l,-8.75,5.4,5.15,4.8);halo(-8.75,.61,5.4,2.5+pulse);if(!S.home)halo(-11.62,.78,5.54,1.62)}
 }
 for(const k in markets){
  const {cx,cz}=markets[k];contact(s,cx,cz,8.3,6.7);
  if(twilight){
   for(const side of [-1,1])contact(l,cx+2.3*side,cz+1.42,4.9,4.2);
   if(k==='m1'&&markets[k].look===0)for(const side of [-1,1])halo(cx+side*2.53,2.23,cz-.55,1.8);
   if(k==='m1'&&markets[k].look<0)halo(cx+1.86,1.82,cz-.43,1.6);
  }
 }
 for(const k in stations){
  const {cx,cz,d}=stations[k];if(d.pen||d.ride)continue;
  contact(s,cx,cz,8.8,6.7);
  if(twilight){contact(l,cx+1.62,cz+1.9,4.9,3.7);if(k==='sawmill'&&!stations[k].look)halo(cx-2.18,1.79,cz+.35,1.9)}
 }
 for(const k in fields){
  const field=fields[k];if(CROP[field.d.node])continue;
  const [x,z]=pc(field.d.plot);
  if(Math.abs(x-look.x)>40||Math.abs(z-look.z)>46)continue;
  for(const n of field.ns)contact(s,n.x,n.z,n.hp>0?3*n.sc:.86,n.hp>0?2.8*n.sc:.8);
 }
 for(const w of crew)if(w.o.visible&&!w.in&&w.src!=='*boat'&&w.src!=='*ship')contact(s,w.x,w.z,1.65,1.23);
 for(const layer of [s,l,halos]){
  layer.visible=!!layer.count;
  if(layer.visible)layer.instanceMatrix.needsUpdate=true;
 }
}
const water=new T.Mesh(new T.PlaneGeometry(720,720),new T.MeshBasicMaterial({map:seaTexture(matTex),color:0x52d5e2}));water.rotation.x=-H;water.position.y=-1.3;scene.add(water);
const foamM=new T.MeshBasicMaterial({color:0xa9f4de}),shallows=new T.MeshBasicMaterial({color:0x63dfcf});
const foams=[];
// A scalloped waterline with separate curves for the shallows and foam.
// Share the strips between all plots and reuse them on purchase.
function waterline(width){
 const points=[];
 for(let i=0;i<4;i++){
  const axis=i%2,side=i<2?1:-1;
  const span=(axis?PD:PW)*.5,edge=(axis?PW:PD)*.5;
  const n=Math.ceil((span+width)*5);
  let prev=null;
  for(let j=0;j<=n;j++){
   const a=j/n,b=(a*2-1)*(span+width*1.35),u=j+i*3;
   const v=width*(.94+.16*Math.sin(u*.89)+.11*Math.cos(u*1.67)+.06*Math.sin(u*3.1));
   const pair=[edge-.32,edge+v].map(d=>axis?[d*side,0,b]:[b,0,d*side]);
   if(prev)points.push(...prev[0],...prev[1],...pair[1],...prev[0],...pair[1],...pair[0]);
   prev=pair;
  }
 }
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(points,3));
 return g;
}
const foamShape=waterline(.42),shallowShape=waterline(1.27);
foamM.side=shallows.side=T.DoubleSide;
function addWaterline(x,z){
 if(foams.some(f=>f.position.x===x&&f.position.z===z))return;
 const foam=new T.Mesh(foamShape,foamM);
 foam.position.set(x,-1.23,z);world.add(foam);foams.push(foam);
}
function pop(o,d=.55,from=.01){o.scale.setScalar(from);anims.push({t:0,d,f:k=>{const s=1+2.4*Math.pow(k-1,3)+1.4*Math.pow(k-1,2);o.scale.setScalar(Math.max(.01,s))}})}
function addWild(id){if(wilds[id]||S.own[id])return;const[x,z]=pc(id),g=wildLand(id);g.position.set(x,0,z);world.add(g);wilds[id]=g;addWaterline(x,z)}
function addLand(id,quick){if(wilds[id]){dropWild(wilds[id]);delete wilds[id]}const[x,z]=pc(id),g=new T.Group(),c=PLOTS[id].c;g.position.set(x,0,z);
 const land=mesh([['b',c,PW,.38,PD,0,-.19,0],['b',0xa95d3b,PW-.02,1.6,PD-.02,0,-1.2,0],['b',0xda9151,PW,.33,PD,0,-.55,0]],false);
 g.add(land,paintLand(id,c,matTex),mesh(landscape(id),false));world.add(g);boxes[id]=[];
 addWaterline(x,z);
 const rim=new T.Mesh(shallowShape,shallows);rim.position.set(x,-1.27,z);world.add(rim);
 for(const k in FIELDS)if(FIELDS[k].plot==id)addField(k);
 for(const k in MARKETS)if(MARKETS[k].plot==id&&(k=='m1'||S.own[k]))addMarket(k,g);
 for(const k in STATIONS)if(STATIONS[k].plot==id&&S.own[k])addStation(k,1);
 for(const k in STORES)if(STORES[k].plot==id&&S.own[k])addStore(k,1);
 for(const k in BUILDS)if(BUILDS[k].plot==id&&S.own[k])addBuild(k,1);
 if(id=='home')setHome();
 if(id=='home'&&!S.own.sawmill){camp=mesh(campsite());camp.position.set(10.3,0,7.9);camp.rotation.y=-.57;g.add(camp)}
 if(id=='harbor'){const s=mesh(ship());s.position.set(3,-.6,15.5);s.rotation.y=H;g.add(s);g.ship=s;spinners.push({o:s,bob:1})}
 if(id=='cargoland')boxes[id].push({x:x+5.8,z:z+6.3,hx:2.4,hz:1.7},{x:x+10.9,z:z+8.6,hx:.9,hz:.9});
 if(id=='campland'){boxes[id].push({x:x-6.9,z:z-6.5,hx:4.2,hz:2.7});for(let i=0;i<3;i++){const m=mesh(ANIMAL_ART.duck);m.scale.setScalar(.8-.14*i);g.add(m);movers.push({x:x-6.9,z:z-6.5,f:[t=>{const a=t*.16+i*.32+(i?.1:0);m.position.set(-6.9+Math.sin(a)*2.9,.02+Math.sin(t*2+i)*.02,-6.6+Math.cos(a)*1.5);m.rotation.y=a+H+Math.sin(t*.7+i)*.1}]})}}
 if(id=='hqland'){boxes[id].push({x:x-7,z:z-6,hx:2.5,hz:2.5});STATUES.forEach((_,i)=>boxes[id].push({x:x-10.8+i%3*3.4,z:z+3.7+(i/3|0)*2.6,hx:.65,hz:.65}));for(const[a,b]of[[4,4],[9.4,4],[4,8.6],[9.4,8.6]])boxes[id].push({x:x+a,z:z+b,hx:1.3,hz:.9})}
 hops={};nature.refresh();
 if(!quick){g.position.y=-3;anims.push({t:0,d:.9,f:k=>{g.position.y=-3*Math.pow(1-k,3)}});}}
// Buildings that are neither a shop nor a factory. Two of them have five looks.
const BUILD_LOOK={fuel:fuelLook,homes:homesLook,wtower:towerLook,solar:solarLook,hq:hqLook},BUILD_SIZE={yard:[1.8,1.5],fuel:[3,1.9],homes:[5,2.9],wtower:[2.3,1.7],solar:[2.3,1.7],hq:[3,1.8]};
function buildFront(o){o.look=lookOf(mkL(o.id));const L=BUILD_LOOK[o.id](o.look);if(o.id=='hq'&&S.brand)L.p.push(...logoArt(S.brand,0,o.look>1?L.top-.55:L.top+.45,L.front+(o.look>1?.12:.32),o.look>1?1.1:.8));o.mv=dress(o.body,L)}
function addBuild(k,quick){
 const d=BUILDS[k],[cx,cz]=pc(d.plot),g=new T.Group(),bridge=k=='bridge',x=cx+d.at[0],z=bridge?cz+PD/2:cz+d.at[1],size=BUILD_SIZE[k];
 g.position.set(x,0,z);world.add(g);if(size)boxes[d.plot].push({x,z,hx:size[0],hz:size[1]});
 if(BUILD_LOOK[k]){const o=builds[k]={id:k,g,x,z,body:new T.Group()};g.add(o.body);buildFront(o);if(k=='fuel')depotMat(g,3.3,'FUEL','#3b4a63');if(k=='wtower')depotMat(g,3.3,'WATER','#2f8fd0');if(k=='hq'){depotMat(g,3.5,'DESK','#2b3560');movers.push({x,z,f:[t=>o.mv.forEach(f=>f(t))]})}if(k=='solar'){depotMat(g,3.3,'POWER','#e08a1c');boxes[d.plot].push({x:x-13.4,z,hx:4.4,hz:2.7})}}
 else g.add(mesh(bridge?bridgeArt():YARD));
 if(!quick)startWork(g,{x,z:z-(bridge?1:0),w:size?size[0]*2:4,d:size?size[1]*2:3.4,h:2.6});
}
// ---------- Plank roads ----------
let roadMesh=null,roadSite=null,roadPart=0,siteT=-9;
const roadN=k=>S.own[k]?S.road[k]||0:0,PLOT_AT=Object.fromEntries(Object.entries(PLOTS).map(([k,p])=>[p.g.join(),k])),ROAD_BOARDS=4,BOARD_TINT=[0xffffff,0xeadfd6,0xfff6e6,0xdccfc4].map(c=>new T.Color(c));
// Board by board: the piece that is being laid shows how far it has come.
function drawRoads(){
 if(!roadMesh){roadMesh=new T.InstancedMesh(build(ROAD_BOARD),mat,Object.keys(PLOTS).length*ROAD.length*ROAD_BOARDS);roadMesh.frustumCulled=false;roadMesh.receiveShadow=true;world.add(roadMesh)}
 let n=0;for(const k in PLOTS){const[x,z]=pc(k),full=roadN(k),part=k==roadPlan.k&&full<ROAD.length?roadPart:0;
  for(let i=0;i<full+(part?1:0);i++){const[a,b]=ROAD[i];Q.setFromEuler(EU.set(0,b?H:0,0));
   for(let j=0;j<(i<full?ROAD_BOARDS:part);j++){const d=-.75+j*.5;roadMesh.setMatrixAt(n,M4.compose(V3.set(x+a*2+(b?0:d),0,z+b*2+(b?d:0)),Q,SC.setScalar(1)));roadMesh.setColorAt(n++,BOARD_TINT[(i+j)%4])}}}
 roadMesh.count=n;roadMesh.visible=n>0;roadMesh.instanceMatrix.needsUpdate=true;if(roadMesh.instanceColor)roadMesh.instanceColor.needsUpdate=true;
}
// Everyone walks faster where the road is laid.
function roadMul(x,z){
 const a=Math.round(x/PW),b=Math.round(z/PD),lx=x-a*PW,lz=z-b*PD,h=Math.abs(lz)<1.3,v=Math.abs(lx)<1.3;if(!h&&!v)return 1;
 const k=PLOT_AT[a+','+b],n=k?roadN(k):0;if(!n)return 1;
 const i=h?ROAD_AT[Math.round(lx/2)+',0']:ROAD_AT['0,'+Math.round(lz/2)];return i<n?1.25:1}
const CROP={corn:1,rice:1,wheat:1,carrot:1,cotton:1,vine:1,potato:1,tomato:1,chilli:1,spice:1,pumpkin:1,mushroom:1,cane:1,strawberry:1,teabush:1,coffeebush:1,saltpan:1,oysterbed:1,rosebush:1,lavenderbush:1};
function shapeFieldSpots(f){const o=[],[cx,cz]=pc(f.plot);let s=7;const r=()=>(s=(s*16807)%2147483647)/2147483647;
 for(const[a,b]of f.q)for(let x=2.9;x<=12;x+=f.step)for(let z=2.8;z<=9.9;z+=f.step){if(f.clear&&a>0&&z<8.6)continue;const j=CROP[f.node]?.1:.5;o.push({x:cx+a*x+(r()-.5)*j,z:cz+b*z+(r()-.5)*j,ry:CROP[f.node]?r()*(f.node=='rice'?0:.4):r()*6,sc:CROP[f.node]?1.15:.82+r()*.36})}
 return o}
function addField(k){const d=FIELDS[k],ns=shapeFieldSpots(d),g=build(NODE_ART[d.node]),im=new T.InstancedMesh(g,mat,ns.length),st=new T.InstancedMesh(build(STUMP[d.node]),mat,ns.length);
 im.castShadow=im.receiveShadow=true;st.receiveShadow=true;const F={id:k,d,ns,im};
 ns.forEach((n,i)=>{n.i=i;n.hp=d.hp;n.t=0;n.sh=0;n.f=F;if(d.node=='pine')im.setColorAt(i,new T.Color([0x97eeed,0xf5ffce,0x86e0eb,0xfff19d,0x94ebff][i%5]));setNode(n);st.setMatrixAt(i,M4.compose(V3.set(n.x,0,n.z),Q.setFromEuler(EU.set(0,n.ry,0)),SC.setScalar(n.sc)))});
 im.computeBoundingSphere();st.computeBoundingSphere();world.add(im,st);fields[k]=F}
function setNode(n){
 let s=n.sc*(n.reveal||1),rx=0,rz=0,squash=0;
 if(n.hp<=0){
  if(n.t<.19){
   const t=n.t/.19;
   if(n.cutAngle!==undefined&&!reducedMotion.matches){
    // The trunk yields away from the player and folds into the chips.
    const bend=.91*t*t;
    rx=bend*Math.cos(n.cutAngle);rz=-bend*Math.sin(n.cutAngle);
    squash=.17*Math.sin(Math.PI*Math.min(1,t*1.55));
    s*=1-t*t*(3-2*t);
   }else{rx=t*.82;s*=1-.99*t*t}
  }else if(n.t<n.re-.84)s=.0001;
  else{
   const k=clamp((n.t-n.re+.84)/.84,0,1);
   s*=reducedMotion.matches?k:1+(k-1)**2*(2.15*k-1);
  }
 }
 const k=n.sh>0?Math.sin(n.sh*40)*n.sh*.35:0;
 const width=Math.max(.0001,s*(1+n.sh*.3+squash));
 n.f.im.setMatrixAt(n.i,M4.compose(V3.set(n.x,0,n.z),Q.setFromEuler(EU.set(rx,n.ry,k+rz,'YXZ')),SC.set(width,Math.max(.0001,s*(1-n.sh*.3-squash)),width)));
 n.f.im.instanceMatrix.needsUpdate=true;
}
// Ground mat with a rounded border and pictures
function matTex(draw,w=256,h=192){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');draw(x,w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t}
const flat=(tex,w,h)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false}));m.rotation.x=-H;m.position.y=.07;return m};
function roundBox(c,x,y,w,h,r){
 c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);
 c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();
}
function rr(x,w,h,fill,line,lw=9){
 x.save();roundBox(x,lw,lw,w-2*lw,h-2*lw,35);
 x.fillStyle=fill;x.fill();
 const highlight=x.createLinearGradient(0,0,0,h);
 highlight.addColorStop(0,'#ffffff42');highlight.addColorStop(.4,'#ffffff04');highlight.addColorStop(1,'#0c214848');
 x.fillStyle=highlight;x.fill();x.lineWidth=lw*1.7;x.strokeStyle='#233b3eb8';x.stroke();
 x.lineWidth=lw*.91;x.strokeStyle=line;x.stroke();
 roundBox(x,lw*2,lw*2,w-4*lw,h-4*lw,26);
 x.setLineDash([9,8]);x.strokeStyle='#fff9da9c';x.lineWidth=2.5;x.stroke();x.restore();
}
function addMat(g,lx,lz,w,h,icons,fill){const m=flat(matTex((x,W,Hh)=>{rr(x,W,Hh,fill,'#fff');const s=Math.min(110,(W-50)/icons.length);icons.forEach((k,i)=>{x.globalAlpha=.9;x.drawImage(pics[k],W/2-s*icons.length/2+i*s,Hh/2-s/2,s,s)})},256,Math.round(256*h/w)),w,h);m.position.x=lx;m.position.z=lz;g.add(m)}
function depotMat(g,z,label,fill,lx=0){
 const m=flat(matTex((c,w,h)=>{
  rr(c,w,h,fill,'#fff6cc',10);
  c.font='800 78px Baloo';c.textAlign='center';c.lineJoin='round';
  c.lineWidth=9;c.strokeStyle='#29172275';c.strokeText(label,w/2,113);
  c.fillStyle='#fffbea';c.fillText(label,w/2,110);
  if(c.measureText(label).width<238)for(const x of [54,w-54]){
   c.save();c.translate(x,81);c.rotate(.785);c.fillStyle='#ffed9a';c.fillRect(-9,-9,18,18);c.restore();
  }
 },384,160),4.65,1.94);
 m.position.x=lx;m.position.z=z;g.add(m);
}
function sign(g,k,y,z){const m=new T.Mesh(new T.PlaneGeometry(1.5,1.5),new T.MeshBasicMaterial({map:matTex((x,w,h)=>{x.beginPath();x.arc(w/2,h/2,w/2-8,0,7);x.fillStyle='#ffedb8';x.fill();x.lineWidth=11;x.strokeStyle='#483124';x.stroke();x.beginPath();x.arc(w/2,h/2,w/2-20,0,7);x.fillStyle='#fff9e6';x.fill();x.lineWidth=5;x.strokeStyle='#d28b3c';x.stroke();x.drawImage(pics[k],24,24,w-48,h-48)},192,192),transparent:true}));m.position.set(0,y,z);m.rotation.x=-.45;g.add(m)}
function addMarket(k,land){const d=MARKETS[k],[cx,cz]=pc(d.plot),g=new T.Group(),[lx,lz]=d.at;g.position.set(lx,0,lz);const own=d.up;if(k!='m1'&&!own){const L=marketLook(SHOP_COLOR[k]),b=new T.Group();g.add(b);dress(b,flagged(L),'coin')}if(k=='m27'){const t=mesh(trackArt(-12.6,PW/2+RAIL.out));t.position.set(-lx,0,RAIL.z-lz);g.add(t);boxes[d.plot].push({x:cx,z:cz+RAIL.z,hx:PW/2,hz:.8})}if(k=='m8'){depotMat(g,3.2,'ROOMS','#3f8fd0',-3.75);const q=g.children[g.children.length-1];q.scale.set(.43,.75,1)}depotMat(g,3.2,k=='m31'?'SHIP':d.bikes?'TOWN':'SELL',d.bikes?'#d8457b':'#109867');land.add(g);

 const buyers=new T.Group();g.add(buyers);
 const goods=S.markets[k]||(S.markets[k]=[]);
 markets[k]={id:k,d,x:cx+lx,z:cz+lz+3.2,cx:cx+lx,cz:cz+lz,g,gy:1.22,
  buyers,customers:d.bikes?null:customerLine(buyers,Math.sign(lx),k==='m1'),goods,wait:0};
 if(k=='m1')shopFront();else if(own)marketFront(markets[k]);
 // The harbour crane swings only while someone loads the ship.
 if(k=='m31'){const m=markets[k];m.ct=0;m.last=0;movers.push({x:m.cx,z:m.cz,f:[t=>{if(time-(m.work??-9)<1.5)m.ct+=clamp(t-m.last,0,.1);m.last=t;m.mv.forEach(f=>f(m.ct))}]});boxes[d.plot].push({x:m.cx+4.75,z:m.cz+1.1,hx:.9,hz:.9})}
 boxes[d.plot].push({x:cx+lx,z:cz+lz,hx:2.7,hz:1.8})}
function addStation(k,quick){if(stations[k])return;const d=STATIONS[k],[cx,cz]=pc(d.plot),[lx,lz]=d.at,g=new T.Group();g.position.set(cx+lx,0,cz+lz);world.add(g);
 const s=S.st[k]=S.st[k]||{in:{},out:0,l:0},o=stations[k]={id:k,d,s,g,t:s.t||0,run:s.run||0,cx:cx+lx,cz:cz+lz,an:[]};
 if(d.pen){g.add(mesh(pen(d.pen)));addMat(g,0,4.75,3.4,1.9,[d.out],'#f2a62ecc');o.ox=o.cx;o.oz=o.cz+4.75;boxes[d.plot].push({x:o.cx,z:o.cz,hx:5,hz:3.6});if(FOOD.has(d.out))boxes[d.plot].push({x:o.ox,z:o.oz-.5,hx:.95,hz:.3});herd(o)}
 else if(d.ride){const m=d.ride=='house'?new T.Group():ride(d.ride);if(d.ride=='house'){m.mv=[];o.hm=m;houseTier(o);smokes.push({x:o.cx+1.5,y:4+(GRAND[k]?1.7:0),z:o.cz-1,o})}g.add(m);addMat(g,0,4.75,3.4,1.9,['cash'],'#3fae5acc');o.ox=o.cx;o.oz=o.cz+4.75;boxes[d.plot].push({x:o.cx,z:o.cz,hx:4.4,hz:3.3});movers.push({x:o.cx,z:o.cz,f:m.mv});if(m.kids)movers.push({x:o.cx,z:o.cz,f:[()=>m.kids.children.forEach((c,i)=>c.visible=time-(o.open??-9)<3&&i<(m.kids.many||1)*(2+lookOf(o.s.l)))]});if(m.boat){o.sail=0;movers.push({x:o.cx,z:o.cz,f:[()=>sailRide(o,m)]})}if(m.tiers)movers.push({x:o.cx,z:o.cz,f:[()=>m.tiers.forEach((c,i)=>c.visible=i<lookOf(o.s.l))]})}
 else if(d.boats){o.body=new T.Group();g.add(o.body);o.mv=[];stationLook(o);addMat(g,0,3.35,3,2,[d.out],'#f2a62ecc');o.ix=o.ox=o.cx;o.iz=o.oz=o.cz+3.35;boxes[d.plot].push({x:o.cx,z:o.cz,hx:2.8,hz:2.05})}
 else{if(d.art){g.add(mesh(ROCKET_PAD));const m=mesh(ROCKET);g.add(m);sign(g,d.out,1.6,2.55);o.fl=0;movers.push({x:o.cx,z:o.cz,f:[()=>{const k=time-(o.fl||-99);m.position.y=k<2.6?k*k*k*1.9:k<4?-6+(k-2.6)/1.4*6:0;if(k<2.2&&Math.random()<.5)burst('dust',o.cx,.4+m.position.y,o.cz,2,2)}]})}else{o.body=new T.Group();g.add(o.body);o.mv=[];stationLook(o);movers.push({x:o.cx,z:o.cz,f:[t=>o.mv.forEach(f=>f(t,o.busy))]})}const ins=Object.keys(d.in);addMat(g,-1.45,3.35,2.6,2,ins,'#3f8fd0cc');addMat(g,1.45,3.35,2.6,2,[d.out],'#f2a62ecc');
  o.ix=o.cx-1.45;o.iz=o.cz+3.35;o.ox=o.cx+1.45;o.oz=o.iz;boxes[d.plot].push({x:o.cx,z:o.cz,hx:2.8,hz:2.05});if(k=='sawmill')smokes.push({x:o.cx-1.7,y:6.3,z:o.cz-1.1,o,at:3},{x:o.cx+2.3,y:6.3,z:o.cz-1.5,o,at:4});else if(d.chim)smokes.push({x:o.cx-1.7,y:5,z:o.cz-.6,o})}
 // Two kites fly above the kite maker.
 if(k=='kite')for(const i of[0,1]){const m=mesh(bigger(ITEM_ART.kite,3.4,0,0,0)),y=6.4+i*1.5;m.rotation.order='YXZ';g.add(m);movers.push({x:o.cx,z:o.cz,f:[t=>{const a=t*(.32+i*.09)+i*2.5;m.position.set(-1+i*2.4+Math.sin(a)*1.5,y+Math.sin(a*2.3)*.45,-1+Math.cos(a*1.4)*.8);m.rotation.set(1.05+Math.sin(a*2)*.12,Math.sin(a)*.4,Math.sin(a*1.7)*.18)}]})}
 if(!quick)startWork(g,{x:o.cx,z:o.cz-.3,w:d.in?6:9,d:d.in?4:6.6,h:3.4})}
// ---------- Looks: swap a building's shape when it reaches a new level ----------
function dress(body,look,icon){body.children.slice().forEach(c=>{body.remove(c);disposeModel(c)});const m=buildLook(look);body.add(m);if(look.sign){sign(body,icon,look.sign[0],look.sign[1]);body.children[1].scale.setScalar(look.sign[2]||1)}return m.mv}
function stationLook(o){o.look=lookOf(o.s.l);o.mv=dress(o.body,o.id=='sawmill'?millLook(o.look):o.id=='flourmill'?windmillLook(o.look):makerLook(o.id,o.d,o.look),o.d.out)}
const shopLook=()=>S.own.pshop?lookOf(S.shop):-1;
function shopFront(){const m=markets.m1;if(!m)return;if(!m.body){m.body=new T.Group();m.g.add(m.body);m.mv=[]}m.look=shopLook();const L=plankShopLook(m.look);m.gy=L.gy;dress(m.body,flagged(L),S.own.pshop?'plank':'coin')}
// The egg shop and the hotel have five looks of their own. The bicycle station keeps one.
// The brand flag flies beside every shop.
const flagged=L=>S.brand?{...L,p:[...L.p,...flagArt(S.brand,-2.8,3.6,1.15)]}:L;
const mkL=k=>S.mk[k]||0,OWN_LOOK={m7:['eggshop',eggShopLook],m8:['hotel',hotelLook],m10:['cafe',cafeLook],m11:['clothes',clothesLook],m14:['farmshop',farmLook],m15:['furniture',furnLook],m16:['jewels',jewelLook],m12:['garage',garageLook],m13:['icecart',cartLook],m17:['vegmkt',vegLook],m18:['spiceshop',spiceLook],m19:['potshop',potLook],m20:['fruitbar',fruitLook],m21:['sweetshop',sweetLook],m22:['teastall',teaLook],m23:['flowershop',flowerLook],m24:['scentshop',scentLook],m25:['showroom',showroomLook],m26:['giftshop',giftLook],m27:['rail',railLook],m28:['seafood',seafoodLook],m29:['pearlshop',pearlLook],m30:['platter',platterLook],m31:['port',portLook],m32:['festive',festiveLook]},LOOK_PIC={boats:'dock',sawmill:'mill',flourmill:'windmill',kiln:'kiln'},OWN_STORE=['st1','st2','st6','st7','st8','st9','st10'],storePic=k=>k=='st10'?'portstore':k=='st7'?'cold':k=='st9'?'shed':k=='st8'?'yardstone':'store';
function marketFront(m){if(!m.body){m.body=new T.Group();m.g.add(m.body)}const q=OWN_LOOK[m.id];m.look=lookOf(mkL(m.id));m.mv=dress(m.body,flagged(q?q[1](m.look):bikeLook()),{m7:'egg',m8:'omelette',m9:'bikes',m10:'bread',m11:'coat',m12:'van',m14:'carrot',m15:'chair',m16:'ring',m17:'tomato',m18:'pickle',m19:'pot',m20:'orange',m21:'bonbon',m22:'hilltea',m23:'rose',m24:'perfume',m25:'table',m26:'gift',m27:'train',m28:'tuna',m29:'seapearl',m30:'grill',m31:'cargo',m32:'lantern'}[m.id]);m.gy=q?q[1](m.look).gy:1.22;if(m.id=='m8')fitRooms(m)}
function storeFront(o){o.look=OWN_STORE.includes(o.id)?lookOf(o.s.l):1;o.mv=dress(o.body,(o.id=='st7'?coldLook:o.id=='st8'?yardLook:o.id=='st9'?shedLook:o.id=='st10'?portStoreLook:storeLook)(o.look))}
function setHome(){if(!homeObj||!homeObj.parent){homeObj=new T.Group();homeObj.position.set(-10.2,0,4.3);world.add(homeObj);movers.push({x:-10.2,z:4.3,f:[t=>homeObj.mv.forEach(f=>f(t))]});boxes.home.push({x:-10.3,z:4.1,hx:1.6,hz:1.35})}const L=homeLook(S.home),won=awardsWon();
 if(won.length&&!homeObj.cups){homeObj.cups=1;boxes.home.push({x:-10.4,z:10.15,hx:1.5,hz:.5})}
 homeObj.mv=dress(homeObj,won.length?{...L,p:[...L.p,...bigger(cupStand(won),1.2,-.2,0,5.7)]}:L)}
// Awards come one at a time, with a while between two of them. The cups stand in front of the player's home.
const awardsWon=()=>Object.keys(AWARDS).filter(k=>S.awards[k]);
let awardT=20;
function awardStep(dt){
 if((awardT-=dt)>0)return;awardT=2;if(!S.own.citrus)return;
 const id=Object.keys(AWARDS).find(k=>{if(S.awards[k])return false;const[a,b]=AWARDS[k][3](S);return a>=b});if(!id)return;
 S.awards[id]=1;awardT=45;setHome();news.tell('award',{n:AWARDS[id][0],w:AWARDS[id][1],i:awardsWon().length});banner('Award: '+AWARDS[id][0]);confetti(P.x,P.z,26);sfx('up')}
// The upgrade moment: scaffolding rises, hammers tap, dust puffs, the new shape appears.
const WORK=1.9;
function startWork(g,box,swap,watch){
 const old=works.findIndex(w=>w.g===g);if(old>=0)endWork(works.splice(old,1)[0]);
 const sc=mesh(scaffold(box.w,box.d,box.h));sc.position.set(box.x,0,box.z);sc.scale.y=.01;world.add(sc);
 const w={g,...box,swap,sc,t:0,tap:.3,done:false};if(!swap)g.visible=false;works.push(w);
 if(watch){closeSheet();focus={x:box.x,z:box.z+1.5,t:WORK+1.5}}
}
function endWork(w){if(!w.done){w.done=true;if(w.swap)w.swap();else w.g.visible=true}w.sc.removeFromParent();w.sc.geometry.dispose()}
function workStep(dt){
 if(focus&&(focus.t-=dt)<=0)focus=null;
 for(let i=works.length;i--;){const w=works[i];w.t+=dt;
  if(!w.done){
   w.sc.scale.y=Math.min(1,w.t/.42);
   if((w.tap-=dt)<=0&&w.t<WORK-.12){w.tap=rnd(.15,.24);if(near(look.x,look.z,w.x,w.z,24,26))sfx('hammer');burst('dust',w.x+rnd(-.5,.5)*w.w,rnd(.4,w.h*.8),w.z+rnd(.2,.5)*w.d,2,1.1);burst('chip',w.x+rnd(-.5,.5)*w.w,rnd(.6,w.h*.8),w.z+w.d*.5,2,1.6)}
   if(!reducedMotion.matches&&w.t>.25&&w.t<1.57&&near(look.x,look.z,w.x,w.z,22,22)){
    const j=Math.floor((w.t-.25)*3.6);
    if(w.stage!==j){
     w.stage=j;
     for(const side of [-1,1]){
      const y=j<2?.42+w.h*j*.25:j===2?w.h*.58:w.h*.91;
      const x=w.x+side*w.w*(j<3?.32:.18),z=w.z+w.d*.39;
      fly(j===2?'glass':'plank',x+side*1.3,y+.9,z+1.7,()=>[x,y,z],null,.27,'unload',side*.21)
     }
    }
   }
   if(w.t>=WORK){w.done=true;if(w.swap)w.swap();else w.g.visible=true;pop(w.g,.5,.72);burst('dust',w.x,.6,w.z+w.d*.4,16,4.2);confetti(w.x,w.z,18);if(near(look.x,look.z,w.x,w.z,24,26))sfx('reveal')}
  }else{w.sc.scale.y=Math.max(.01,1-(w.t-WORK)/.3);if(w.t>WORK+.3){endWork(w);works.splice(i,1)}}
 }
}
// A level that brings a new look gets the full moment; any other level gets a small hop.
function levelUp(g,box,before,after,swap,name,pic){
 if(lookOf(before)===lookOf(after)){pop(g,.4,.9);confetti(box.x,box.z,10);sfx('hammer');return}
 startWork(g,box,swap,true);news.tell('look',{n:name,pic});
}
const tierOf=l=>l>=10?2:l>=5?1:0;
function houseTier(o){const t=tierOf(o.s.l);if(o.tier===t)return;o.tier=t;o.hm.children.slice().forEach(c=>{o.hm.remove(c);c.geometry.dispose()});o.hm.add(mesh(house(o.d,t,GRAND[o.id])))}
// ---------- Storage: goods stay here in piles ----------
function addStore(k,quick){if(stores[k])return;const d=STORES[k],[cx,cz]=pc(d.plot),[lx,lz]=d.at,g=new T.Group(),s=S.store[k]=S.store[k]||{l:0,it:{}};g.position.set(cx+lx,0,cz+lz);const body=new T.Group();g.add(body);depotMat(g,3.3,k=='st1'?'WOOD':k=='st2'?'EGGS':k=='st6'?'GRAIN':k=='st7'?'COLD':k=='st8'?'STONE':k=='st9'?'GOODS':k=='st10'?'CARGO':'STORE','#9352ca',-2.45);depotMat(g,3.3,'TAKE','#d98a1f',2.45);world.add(g);
 const o=stores[k]={id:k,d,s,g,body,mv:[],cx:cx+lx,cz:cz+lz,x:cx+lx-2.45,tx:cx+lx+2.45,z:cz+lz+3.3};storeFront(o);movers.push({x:o.cx,z:o.cz,f:[t=>o.mv.forEach(f=>f(t))]});boxes[d.plot].push({x:cx+lx,z:cz+lz,hx:4.05,hz:2.4});if(!quick)startWork(g,{x:o.cx,z:o.cz,w:8,d:4.6,h:2.8})}
const storeCap=o=>Math.round(o.d.base*(1+.5*o.s.l)),storeN=o=>{let n=0;for(const i in o.s.it)n+=o.s.it[i];return n};
const allCap=()=>{let n=0;for(const k in stores)n+=storeCap(stores[k]);return n},allN=()=>{let n=0;for(const k in stores)n+=storeN(stores[k]);return n};
const stockOf=it=>{let n=0;for(const k in stores)n+=stores[k].s.it[it]||0;return n};
function takeStock(it){for(const k in stores){const o=stores[k];if(o.s.it[it]>0){if(!--o.s.it[it])delete o.s.it[it];return o}}return null}
const takes=(o,it)=>!o.d.only||o.d.only.includes(it);
// Wood storage keeps some goods back for the next buildings; big needs go to the larger stores.
const keep=(it,o=stores.st1)=>Math.min(Math.max(0,wantC[it]||0),storeCap(o)*(it=='plank'?.4:.25));
const spareWood=it=>{const o=stores.st1;if(!o)return 0;wanted(it);return(o.s.it[it]||0)-Math.ceil(keep(it))};
function storeFor(x,z,it){let b=null,bd=1e9;const p=plotAt(x,z)||'home';for(const k in stores){const o=stores[k];if(storeN(o)>=storeCap(o)||!takes(o,it))continue;const d=plotDist(p,o.d.plot)*24+hyp(o.x-x,o.z-z)*.3+(k=='st1'&&(wantC[it]||0)>storeCap(o)*.4?500:0);if(d<bd){bd=d;b=o}}return b}
const needLeft=id=>{const o={},N=NEEDS[id]||{},v=S.given[id]||{};for(const i in N)if(N[i]>(v[i]||0))o[i]=N[i]-(v[i]||0);return o};
const bagN=it=>{let n=0;for(const i of S.bag)if(i==it)n++;return n};
const padsByPrice=()=>Object.values(pads).map(p=>({p,l:p.cost-(S.paid[p.id]||0)})).sort((a,b)=>a.l-b.l);
// How many of a good the next few buildings still need, after what is stored
let wantC={},wantT=-1;
// What the player should load from this storage for the building sites they can pay for.
function loadFor(o,sites=padsByPrice()){
 for(const q of sites){if(!NEEDS[q.p.id]||q.l>S.cash*1.3+1)continue;const n=needLeft(q.p.id);for(const i in n)if(o.s.it[i]>0&&bagN(i)<n[i])return i}
 return ''}
const hungryFor=i=>makersFor(i).some(q=>(q.s.in[i]||0)+bagN(i)<capIn(q,i)*.6);
// With nothing to load for a site, the orange mat hands out goods that a factory or a shop can use. What the next sites need stays.
const forSite=i=>padsByPrice().some(q=>q.l<=S.cash*1.3+1&&needLeft(q.p.id)[i]>0);
const inShops=i=>Object.values(markets).some(m=>m.d.only?.includes(i));
const loadGoods=o=>[...new Set(S.bag)].some(forSite)?'':Object.keys(o.s.it).find(i=>(o.id=='st1'?spareWood(i)>0:wanted(i)<0)&&(hungryFor(i)||inShops(i)))||'';
const loadNow=o=>loadFor(o)||o.id=='st6'&&Object.keys(o.s.it).find(hungryFor)||loadGoods(o);
function wanted(it){if(time-wantT>.5||time<wantT){wantT=time;wantC={};for(const q of padsByPrice().filter(q=>NEEDS[q.p.id]).slice(0,4)){const n=needLeft(q.p.id);for(const i in n)wantC[i]=(wantC[i]||0)+n[i]}}return(wantC[it]||0)-stockOf(it)}
const herdN=o=>Math.min(12,2+o.s.l);
function herd(o){if(!o.d.pen)return;while(o.an.length<herdN(o)){const m=mesh(ANIMAL_ART[o.d.pen]);m.rotation.order='YXZ';m.position.set(rnd(-3.5,3.5),0,rnd(-1,2.8));o.g.add(m);o.an.push({m,tx:m.position.x,tz:m.position.z,w:rnd(0,3),p:rnd(0,6)})}}
const capOut=o=>20+o.s.l*4+5*up('storage'),capIn=(o,i)=>o.d.in[i]*8+o.s.l*4+5*up('storage');
const tended=o=>near(P.x,P.z,o.ox,o.oz,3.6,2)||crew.some(w=>w.id==o.d.host&&near(w.x,w.z,o.ox,o.oz,3.6,2));
const rideVal=o=>o.d.cash*(1+.35*o.s.l)*(o.d.ride=='house'?1:1+.15*up('poster'))*priceMul(),MAXL=30;
const makerOf={};for(const k in STATIONS)if(STATIONS[k].out!='cash')(makerOf[STATIONS[k].out]=makerOf[STATIONS[k].out]||[]).push(k);
const stars=l=>Math.floor(l/10),worth=it=>ITEMS[it].v*(1+.5*Math.max(0,...(makerOf[it]||[]).map(k=>stars(stations[k]?.s.l||0))));
const makeTime=o=>o.d.ride?o.d.t:o.d.pen?o.d.t/herdN(o)/(1+Math.max(0,o.s.l-10)*.12)/(1+.08*up('feed'))/(o.s.fd>0?FEED_SPEED:1):o.d.t/(1+.25*o.s.l)/(1+.08*up('power'))/(S.pets.pengu?1.2:1)/mgrMul(o.d.plot);
const eats=o=>EATERS.includes(o.d.pen);
const giveFeed=(o,e)=>{e.bag.splice(e.bag.lastIndexOf('feed'),1);o.s.fd=(o.s.fd||0)+1;fly('feed',e.x,1.3,e.z,()=>[o.ox-2.6,.5,o.oz-.6],null,.28);if(!S.stat.fed)news.tell('feeder');stat('fed')};
// A manager keeps a land running faster.
const mgrMul=plot=>S.mgr[plot]?1.2:1;
// Materials for an upgrade come out of storage first, then out of the bag.
const hasMats=m=>{for(const i in m)if(stockOf(i)+bagN(i)<m[i])return false;return true};
function payMats(m){for(const i in m)for(let n=m[i];n--;)if(!takeStock(i)){const b=S.bag.lastIndexOf(i);if(b<0)break;S.bag.splice(b,1)}}

// ---------- Build pads ----------
// Credit the site immediately. The short delivery animation never owns inventory.
function supplySite(p,needs){
 let moved=false,stored=0;
 for(const it in needs){
  let left=needs[it],source;
  // Use the load the player brought first, then draw the balance from any stores.
  for(let i=S.bag.length-1;i>=0&&left;i--)if(S.bag[i]===it){S.bag.splice(i,1);left--}
  for(const k in stores){
   if(!left)break;
   const o=stores[k],stock=o.s.it,n=Math.min(left,stock[it]||0);
   if(!n)continue;
   stock[it]-=n;if(!stock[it])delete stock[it];
   stored+=n;left-=n;source=o;
  }
  const count=needs[it]-left;if(!count)continue;
  const given=S.given[p.id]||(S.given[p.id]={});
  given[it]=(given[it]||0)+count;
  moved=true;
  // Keep deliveries visible even from distant warehouses. Bound the effect on big sites.
  const dx=source?source.cx-p.x:P.x-p.x,dz=source?source.cz-p.z:P.z-p.z;
  const scale=Math.min(1,5/(hyp(dx,dz)||1));
  for(let j=0;j<Math.min(4,count);j++)
   fly(it,p.x+dx*scale+rnd(-.45,.45),1.4+j*.22,p.z+dz*scale,()=>[p.x,.1,p.z],null,.23+j*.05,'serve',rnd(-.7,.7));
 }
 if(stored)floater(stored+' from storage',P.x,2.7,P.z);
 if(moved){wantT=-1;sugT=0;needT=1;sfx('bundle')}
 return moved;
}
function padFace(p){const c=p.c.getContext('2d'),w=256,h=256,left=p.cost-(S.paid[p.id]||0),k=1-left/p.cost;c.clearRect(0,0,w,h);const K=kind(p.id),col={land:'#24875a',station:'#256eb0',market:'#cb4e39',crew:'#c76a21',shop:'#c14448',store:'#8a5cc4',veh:'#d8402f',build:'#b0702a',sail:'#5b3fb0'}[K];
 rr(c,w,h,col,'#fff9df',9);c.save();roundBox(c,14,14,w-28,h-28,24);c.clip();c.fillStyle='#ffffff66';c.fillRect(0,h-h*k,w,h*k);c.restore();
 {const z=NEEDS[p.id]&&Object.keys(needLeft(p.id)).length?84:120;c.drawImage(pics[picOf(p.id)],128-z/2,18,z,z)}c.fillStyle='#fff';c.textAlign='center';c.strokeStyle='#0006';c.lineWidth=6;c.lineJoin='round';
 const N=needLeft(p.id),K2=Object.keys(N),two=K2.length>0;let f=30;const n=padName(p.id),y=two?126:166;do{c.font='800 '+f+'px Baloo'}while(c.measureText(n).width>216&&--f>12);c.strokeText(n,128,y);c.fillText(n,128,y);
 c.fillStyle='#ffe893';c.font='800 '+(two?42:52)+'px Baloo';const cs=left>.01?fmt(left):'Paid';c.strokeText(cs,128,two?170:222);c.fillText(cs,128,two?170:222);
 if(two){c.fillStyle='#fffcec';const w2=228/K2.length;K2.forEach((k,i)=>{const x=14+w2*i+w2/2;let z=K2.length>2?26:32;c.font='800 '+z+'px Baloo';const tw=c.measureText(N[k]).width,iw=K2.length>2?36:48;c.drawImage(pics[k],x-(tw+iw)/2,212-iw/2,iw,iw);c.textAlign='left';c.strokeText(N[k],x-(tw+iw)/2+iw,222);c.fillText(N[k],x-(tw+iw)/2+iw,222);c.textAlign='center'})}
 p.tex.needsUpdate=true}
// An empty building site: stakes, a rope, and later the materials brought to it.
const SITE=[-1,1].flatMap(a=>[...[-1,1].map(b=>['b',0xb9824a,.2,.9,.2,a*2.25,.45,b*2.25]),['b',0xfff0c0,.06,.06,4.5,a*2.25,.72,0],['b',0xfff0c0,4.5,.06,.06,0,.72,a*2.25]]);
function refreshPads(anim=true){wantT=-1;for(const id in padById){const p=padById[id],on=!S.own[id]&&S.own[p.plot]&&(!p.req||p.req.split('+').every(q=>S.own[q]));
 if(on&&!pads[id]){const[x,z]=pc(p.plot);p.x=x+p.lx;p.z=z+p.lz;p.c=document.createElement('canvas');p.c.width=p.c.height=256;p.tex=new T.CanvasTexture(p.c);p.tex.colorSpace=T.SRGBColorSpace;p.tex.anisotropy=4;p.m=flat(p.tex,3.7,3.7);p.m.position.set(p.x,.09,p.z);world.add(p.m);if(['station','market','store','shop','build'].includes(kind(id))){p.s=mesh(SITE);p.s.position.set(p.x,0,p.z);world.add(p.s)}pads[id]=p;padFace(p);if(anim)pop(p.m,.4)}
 if(!on&&pads[id]){if(p.s){world.remove(p.s);p.s.geometry.dispose();p.s=null}world.remove(p.m);p.tex.dispose();p.m.material.dispose();p.m.geometry.dispose();p.m=p.tex=p.c=null;delete pads[id]}}}
function acquire(id){if(S.haven.project===id)S.haven.project='';S.own[id]=1;delete S.paid[id];delete S.given[id];const K=kind(id),p=padById[id];refreshPads();
 if(K!='land'&&K!='crew')news.tell({m11:'clothes',m12:'garage',m13:'cart',zoo:'zoo',fuel:'fuel',homes:'homes',m7:'eggshop',m8:'hotel',bridge:'bridge',flourmill:'windmill',m10:'cafe',m17:'vegmarket',m18:'spiceshop',m19:'potshop',kiln:'kiln',wtower:'watertower',curry:'curry',m20:'fruitbar',m21:'sweetshop',sugar:'sugar',split:'split',jam:'jam',m22:'teastall',m23:'flowershop',m24:'scentshop',spa:'spa',roastery:'roastery',hives:'hives',glass:'glass',perfume:'perfume',m25:'showroom',m26:'giftshop',m27:'train',solar:'solar',paper:'paper',toy:'toy',kite:'kite',print:'print',boats:'boats',m28:'seafood',cannery:'cannery',pearlroom:'pearls',m29:'pearlshop',necklace:'necklace',m30:'restaurant',boatride:'boatride',trip:'trip',m31:'ship',chowder:'chowder',camp:'camp',marsh:'marsh',tour:'tour',pie:'pie',m32:'festmarket',lantern:'lantern',stage:'stage',hq:'hq'}[id]||{crew:'crew',veh:'veh',store:'store',shop:'shop'}[K]||(id=='sawmill'?'mill':id=='sail'?'land':'build'),{n:padName(id),pic:picOf(id),c:crew.length+1});
 if(id=='sawmill'&&camp){camp.removeFromParent();camp.geometry.dispose();camp=null}
 if(K=='land'){addLand(id);stat('lands');news.tell('land',{n:PLOTS[id].n,pic:landPic[id]})}if(K=='shop')startWork(markets.m1.body,{x:markets.m1.cx,z:markets.m1.cz,w:5.8,d:3.8,h:3},shopFront);if(K=='station')addStation(id);if(K=='market'){const[x,z]=pc(p.plot),g=new T.Group();g.position.set(x,0,z);world.add(g);addMarket(id,g);const m=markets[id];boxes[p.plot]&&startWork(m.g,{x:m.cx,z:m.cz,w:6,d:4,h:3.4})}if(K=='store')addStore(id);if(K=='build')addBuild(id);if(K=='crew'){addCrew(id,p.x,p.z);stat('crew');const w=nameOf(crew[crew.length-1].who.n);news.tell('crew',{n:padName(id),pic:picOf(id),c:crew.length,w});if(id=='trucker')news.tell('truck')}
 if(K=='veh'){S.ride=0;S.vx=p.x;S.vz=p.z;setVehicle(true)}
 refreshPads();banner(padName(id)+(K=='crew'?' hired!':' unlocked!'));sfx('build');confetti(K=='land'?pc(id)[0]:p.x,K=='land'?pc(id)[1]:p.z,40);
 if(K=='sail')dialog('A new valley','Start again with everything sold for '+(S.pres+2)+'x. Pets and hats come with you.','Set sail',()=>{const o=S;S=fresh();Object.assign(S,{pres:o.pres+1,pets:o.pets,hats:o.hats,hat:o.hat,snd:o.snd,vol:o.vol,comfort:o.comfort,garden:o.garden,haven:o.haven,album:o.album,decor:o.decor,endless:o.endless,pins:o.pins,goals:o.goals,co:o.co,home:o.home,guide:99,stat:{...o.stat,lands:0,crew:0}});rebuild();save()},'Stay here',()=>{delete S.own.sail;S.paid.sail=padById.sail.cost-1;S.given.sail={...NEEDS.sail};P.z-=4.5;dwell=0;refreshPads();save()});
 save()}

// ---------- People ----------
const P={x:0,z:0,ry:.85,sp:0,r:.45,sw:0,hit:0,w:0,cool:0,get bag(){return S.bag}};
const goldAxe=mesh(TOOL_ART.map((p,i)=>[p[0],i===0?0x724522:i===1?0xdda01b:0xffe373,...p.slice(2)]));
const me=person(0xee4334,null);me.scale.setScalar(1.36);me.tool=mesh(TOOL_ART);me.p.B.add(me.tool,goldAxe);scene.add(me);
let hatMesh=null,veh=null;
function wear(){if(hatMesh){me.remove(hatMesh);hatMesh.geometry.dispose()}hatMesh=mesh(HAT_ART[S.hat]);hatMesh.scale.set(1.39,1.08,1.37);hatMesh.position.y=-.054;me.add(hatMesh)}
const vehDef=()=>{let r=null;for(const v of VEH)if(S.own[v.id])r=v;return r};
function setVehicle(anim){giveBack();if(veh){scene.remove(veh);disposeModel(veh)}veh=null;const d=vehDef();if(!d)return;veh=vehicle(d);veh.d=d;veh.position.set(S.vx,0,S.vz);scene.add(veh);if(anim)pop(veh);P.cool=1.2}
const cap=()=>20+8*up('bag')+(S.ride&&veh?veh.d.cap+12*up('veh'):0);
const harvestReach=()=>1.34+.065*up('axe')+(chopPet()-1)*.85;
const chopPet=()=>(S.pets.fox?1.25:1)*(S.pets.dragon?1.6:1);
const speed=()=>S.ride&&veh?veh.d.sp*1.32*(1+.03*up('veh')):9.2*(1+.06*up('boots'))*(S.pets.dog?1.1:1);
let lead=1;
const priceMul=()=>lead*(1+HOME_PRICE*S.home)*(S.brand?1+BRAND_PRICE:1)*(1+AWARD_PRICE*awardsWon().length)*(1+.1*up('price'))*(S.pets.cat?1.15:1)*(S.pets.unicorn?1.3:1)*(1+.03*(Object.keys(S.hats).length-1))*(1+S.pres)*(boost>0?2:1);
// People with a home of their own work up to 10% faster.
const housed=()=>S.own.homes?Math.min(1,BEDS(mkL('homes'))/Math.max(1,crew.length)):0;
const crewMul=()=>(S.pets.panda?1.25:1)*(1+.1*housed());
function disposeModel(root){
 root.traverse(o=>{
  if(o.isInstancedMesh)o.dispose();
  if(o.geometry!==foamShape&&o.geometry!==shallowShape)o.geometry?.dispose();
  if(o.material&&![mat,foamM,shallows].includes(o.material)){
   o.material.map?.dispose();
   o.material.dispose();
  }
 });
}
const teamOf=id=>S.own[id]?1+(S.more[id]||0):0;
function addCrew(id,x,z,no=0){const key=no?id+'#'+no:id;const src=CREW[id],f=FIELDS[src],who=S.ppl[key]||(S.ppl[key]=newPerson(S.ppl)),o=TRAIN[id]?workerBody(id,who):bodyOf(roleOf(id),LOOK[roleOf(id)][1],who);
 world.add(o);crew.push({id,no,who,src,f,o,x,z,ry:0,r:src=='*van'?.85:.35,bag:S.cargo[key]||(S.cargo[key]=[]),t:0,wait:0,w:0,sw:0,sp:0,mode:'get',n:null});if(no<(S.cars[id]||0))addCar(crew[crew.length-1])}
// A tree cutter's own buggy.
function addCar(w){const d=VEH[0],m=vehicle(d,false);m.d=d;m.position.set(w.x,0,w.z);world.add(m);w.car=m;w.in=true}
// Land managers walk round their own land with a clipboard.
const CLIPBOARD=[['b',0x9a6534,.42,.52,.05,0,-.5,.34,-.5],['b',0xffffff,.34,.4,.05,0,-.48,.37,-.5]];
function addBoss(plot){const[x,z]=pc(plot),o=dressed('boss','cap',[0xf2b98c,0x8f5a3a,0xc98a5e][bosses.length%3]);o.p.A.add(mesh(CLIPBOARD));world.add(o);bosses.push({id:'boss',name:PLOTS[plot].n+' manager',plot,o,x:x+1.4,z:z+1.4,ry:0,r:.35,bag:[],w:0,sw:0,sp:0,wait:0})}
function bossStep(w,dt){
 w.sp=0;w.wait-=dt;const[x,z]=pc(w.plot);
 if(w.go){if(walk(w,...w.go,2.6,dt)<.7){w.go=null;w.sp=0;w.wait=rnd(2,5)}}
 else if(w.wait<0){const mine=crew.filter(q=>plotAt(q.x,q.z)==w.plot),q=mine[Math.random()*mine.length|0];w.go=q&&Math.random()<.7?[clamp(q.x+1.6,x-12,x+12),clamp(q.z+1,z-10,z+10)]:[x+rnd(-1.5,1.5),z+rnd(-9,9)];w.till=12}
 if(w.go&&(w.till-=dt)<0)w.go=null;
}
function hireBoss(plot){S.mgr[plot]=1;addBoss(plot);news.tell('manager',{n:PLOTS[plot].n});const w=bosses[bosses.length-1];confetti(w.x,w.z,20);banner(w.name+' hired!')}
function hireMore(id){const w=crew.find(w=>w.id==id),n=S.more[id]=(S.more[id]||0)+1;addCrew(id,w.x+rnd(-1,1),w.z+rnd(-1,1),n);stat('crew');news.tell('crew',{n:padName(id),pic:picOf(id),c:crew.length,w:nameOf(crew[crew.length-1].who.n)});confetti(w.x,w.z,20);banner(padName(id)+' '+(n+1)+' hired!')}
function buyCar(id){const w=crew.find(w=>w.id==id&&!(w.car&&w.car!=veh));if(!w)return;if(w.car)giveBack();S.cars[id]=(S.cars[id]||0)+1;addCar(w);confetti(w.x,w.z,20);banner(padName(id)+' got a '+VEH[0].n+'!')}
// Wood land workers dress better as they are trained.
const OUTFIT={jack1:['straw','cap','hard'],millh:['beanie','cap','hard'],sellh:['beanie','cap','chef'],carryh:['cap','beanie','hard'],keeph:['cap','beanie','hard']};
const outfitOf=id=>{const l=S.wl[id]||0;return l>=8?2:l>=4?1:0};
function bodyOf(role,hat,who){const[skin,c,cut]=FACES[who.f];return dressed(role,hat,skin,{c,s:cut})}
function workerBody(id,who){return bodyOf(roleOf(id),OUTFIT[id][outfitOf(id)],who)}
const hatOf=id=>TRAIN[id]?OUTFIT[id][outfitOf(id)]:LOOK[roleOf(id)][1];
// The job title floats above the workers closest to the player.
// Reserve screen space for shop signs, the player and the task arrow
// before placing conversations and optional name tags.
const labelAreas=[],screenPoint=new T.Vector3();
function reserveLabel(x,y,hw,hh){labelAreas.push({x,y,hw,hh})}
function screenBox(v,w,h,place){
 const q=screenPoint.copy(v).applyMatrix4(cam.matrixWorldInverse);
 if(q.z>=-1)return false;
 const scale=-.5*Hh*cam.projectionMatrix.elements[5]/q.z;
 q.applyMatrix4(cam.projectionMatrix);
 const x=(1+q.x)*W*.5,y=(1-q.y)*Hh*.5,hw=w*scale*.5,hh=h*scale*.5;
 if(x+hw<0||x-hw>W||y+hh<0||y-hh>Hh)return false;
 if(place){
  const bottom=W<=800&&Hh>480?167:82;
  if(x-hw<2||x+hw>W-2||y-hh<60||y+hh>Hh-bottom)return false;
  for(const p of labelAreas)if(Math.abs(x-p.x)<hw+p.hw+3&&Math.abs(y-p.y)<hh+p.hh+3)return false;
 }
 reserveLabel(x,y,hw,hh);return true;
}
function startLabels(){
 labelAreas.length=0;
 if(photo||relax)return;
 screenBox(V3.set(P.x,1.2,P.z),1.55,2.3,false);
 for(const a of accents)if(a.kind==='sold')screenBox(V3.set(a.x,2.65,a.z),2.1,1.42,false);
 for(const k in markets){
  const m=markets[k],sign=(m.body||m.g.children[0])?.children[1];
  if(!sign?.isMesh||Math.abs(m.cx-look.x)>23||Math.abs(m.cz-look.z)>28)continue;
  screenBox(V3.set(m.cx,sign.position.y,m.cz+sign.position.z),1.36*sign.scale.x,1.36*sign.scale.y,false);
 }
}
function placeLabel(sprite,speech){
 if(relax)return true;
 const v=sprite.position;
 const w=sprite.labelWidth||3.3,h=sprite.labelHeight||1;
 if(screenBox(v,w,h,true))return true;
 if(speech){
  v.y+=1.16;
  if(screenBox(v,w,h,true))return true;
  v.y+=.86;
  if(screenBox(v,w,h,true))return true;
 }
 return false;
}
const tags=[];
function drawTags(){
 const near=(relax||photo||S.comfort.quiet?[]:[...crew,...bosses]).filter(w=>w.o.visible&&hyp(w.x-P.x,w.z-P.z)<6.5).sort((a,b)=>hyp(a.x-P.x,a.z-P.z)-hyp(b.x-P.x,b.z-P.z)).filter((w,i,l)=>l.findIndex(q=>q.id==w.id&&q.name==w.name)==i).slice(0,4);
 for(let i=0;i<4;i++){
  let t=tags[i];const w=near[i];if(!w){if(t)t.visible=false;continue}
  const name=w.name||nameOf(w.who.n)+'|'+(w.note||padName(w.id));
  if(!t){const c=document.createElement('canvas');c.width=320;c.height=100;const x=new T.CanvasTexture(c);x.colorSpace=T.SRGBColorSpace;t=tags[i]=new T.Sprite(new T.SpriteMaterial({map:x,transparent:true,depthTest:false}));t.scale.set(3.4,1.06,1);t.renderOrder=9;t.c=c;scene.add(t)}
  if(t.name!==name){t.name=name;const c=t.c.getContext('2d');c.clearRect(0,0,320,100);const L=name.split('|'),size=(t,f)=>{do{c.font='800 '+f+'px Baloo'}while(c.measureText(t).width>280&&--f>13);return c.measureText(t).width};
   const two=L.length>1,W=Math.max(size(L[0],34),two?size(L[1],25):0)+32,h=two?82:52;roundBox(c,160-W/2,92-h,W,h,24);c.fillStyle='#fffbeaef';c.fill();c.strokeStyle='#275b55aa';c.lineWidth=3;c.stroke();c.fillStyle='#163f3b';t.labelWidth=W*3.4/320;c.textAlign='center';c.textBaseline='middle';size(L[0],34);c.fillText(L[0],160,two?35:67);if(two){size(L[1],25);c.fillStyle='#8a5a34';c.fillText(L[1],160,69)}t.material.map.needsUpdate=true}
  const m=markets[marketOf[w.id]];t.visible=!life.talking(w);
  // A shopkeeper's title hangs on the counter, so it never covers the shelves.
  if(m&&inShop(m,w))t.position.set(m.cx,.7,m.cz+1.75);
  else t.position.set(w.x,(w.src=='*van'?3.3:2.85)+(w.in?.62*w.car.big:0)+(w.bag.length>14?.4:0),w.z);
  if(t.visible)t.visible=placeLabel(t,false);
 }
}
function train(id){const a=outfitOf(id);S.wl[id]=(S.wl[id]||0)+1;for(const w of crew)if(w.id==id){if(outfitOf(id)!=a){w.o.removeFromParent();disposeModel(w.o);w.o=workerBody(id,w.who);world.add(w.o)}confetti(w.x,w.z,14)}}
function pose(o,e,dt,carry){e.w+=dt*e.sp*1.9;const a=Math.min(1,e.sp/3)*.75,s=Math.sin(e.w)*a,p=o.p;p.L.rotation.x=s;p.R.rotation.x=-s;p.A.rotation.x=e.arm?.[0]??(carry?-.5:-s);p.B.rotation.x=e.arm?.[1]??(e.sw>0?-2.3+Math.pow(1-e.sw,2)*2.1:o.tool&&e.sp<.2?-.15:s);o.position.set(e.x,Math.abs(Math.cos(e.w))*a*.12,e.z);o.rotation.y=e.ry}
function turn(e,a,dt,k=12){let d=(a-e.ry)%(2*Math.PI);if(d>Math.PI)d-=2*Math.PI;if(d<-Math.PI)d+=2*Math.PI;e.ry+=d*Math.min(1,dt*k)}

// ---------- Finding the way ----------
function hop(a,b){const k=a+b;if(hops[k])return hops[k];const prev={[b]:b},q=[b];while(q.length){const c=q.shift();if(c==a)break;const g=PLOTS[c].g;for(const n in PLOTS)if(S.own[n]&&!prev[n]&&Math.abs(PLOTS[n].g[0]-g[0])+Math.abs(PLOTS[n].g[1]-g[1])==1){prev[n]=c;q.push(n)}}return hops[k]=prev[a]||a}
function plotDist(a,b){let n=0;while(a!=b&&n<20){const h=hop(a,b);if(h==a)return 99;a=h;n++}return n}
function hitsBox(x,z,tx,tz,b,m){let t0=0,t1=1;const dx=tx-x,dz=tz-z;for(const[p,d,c,h]of[[x,dx,b.x,b.hx+m],[z,dz,b.z,b.hz+m]]){if(Math.abs(d)<1e-6){if(p<=c-h||p>=c+h)return false}else{let a=(c-h-p)/d,e=(c+h-p)/d;if(a>e)[a,e]=[e,a];t0=Math.max(t0,a);t1=Math.min(t1,e);if(t0>=t1)return false}}return true}
// Shortest way round one building: try its four corners in every useful order
// Room to leave beside a building; less when the goal itself is close to the wall
const gap=(gx,gz,b,r)=>{const c=Math.max(Math.abs(gx-b.x)-b.hx,Math.abs(gz-b.z)-b.hz);return Math.max(.02,Math.min(r-.02,c-.05))};
function around(x,z,gx,gz,b,r){const m=r+.3,h=gap(gx,gz,b,r),C=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([i,j])=>[b.x+i*(b.hx+m),b.z+j*(b.hz+m)]);
 const D=C.map(c=>hitsBox(c[0],c[1],gx,gz,b,h)?1e6:hyp(c[0]-gx,c[1]-gz)),E=C.map((c,i)=>hyp(c[0]-C[(i+1)%4][0],c[1]-C[(i+1)%4][1]));
 for(let n=0;n<3;n++)for(let i=0;i<4;i++){const a=(i+1)%4,l=(i+3)%4;D[i]=Math.min(D[i],D[a]+E[i],D[l]+E[l])}
 let best=1e5,o=null;C.forEach((c,i)=>{const d=hyp(c[0]-x,c[1]-z);if(d<.06||hitsBox(x,z,c[0],c[1],b,h))return;if(d+D[i]<best){best=d+D[i];o=c}});return o}
function aim(e,tx,tz){const p=plotAt(e.x,e.z)||'home',q=plotAt(tx,tz)||p;let gx=tx,gz=tz;if(p!=q){const h=hop(p,q),a=PLOTS[p].g,b=PLOTS[h].g,dx=b[0]-a[0],dz=b[1]-a[1];gx=a[0]*PW+dx*(PW/2+.8);gz=a[1]*PD+dz*(PD/2+.8)}
 for(let k=0;k<3;k++){let hit=false;for(const b of boxes[p]||[])if(hitsBox(e.x,e.z,gx,gz,b,gap(gx,gz,b,e.r))){const c=around(e.x,e.z,gx,gz,b,e.r);if(c){gx=c[0];gz=c[1];hit=true;break}}if(!hit)break}
 return[gx,gz]}
function push(e){for(const p in boxes)for(const b of boxes[p]){const dx=e.x-b.x,dz=e.z-b.z,ox=b.hx+e.r-Math.abs(dx),oz=b.hz+e.r-Math.abs(dz);if(ox>0&&oz>0){if(ox<oz)e.x+=dx<0?-ox:ox;else e.z+=dz<0?-oz:oz}}}
function walk(e,tx,tz,sp,dt){sp*=roadMul(e.x,e.z);const d=hyp(tx-e.x,tz-e.z);if(d<.12){e.sp=0;return 0}const[gx,gz]=aim(e,tx,tz),k=hyp(gx-e.x,gz-e.z)||1,s=Math.min(sp*dt,k);e.x+=(gx-e.x)/k*s;e.z+=(gz-e.z)/k*s;push(e);turn(e,Math.atan2(gx-e.x,gz-e.z),dt);e.sp=sp;return d}

// ---------- Goods ----------
const flyers=[],bits=[];
// Visuals are disposable. Inventory and paid sales keep their own clocks,
// even if a frame is skipped, a burst is capped or the player saves.
const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
const accents=[];
let bagBounce=0,nearTill=-1;
function accent(kind,x,y,z){
 if(reducedMotion.matches||accents.length>=(q>=2?8:18))return;
 accents.push({kind,x,y,z,at:time,phase:Math.random()*6.28});
}
function drawAccents(){
 for(let i=accents.length-1;i>=0;i--){
  const a=accents[i],cut=a.kind==='cut',sold=a.kind==='sold';
  const p=(time-a.at)/(cut?.247:sold?.37:.245);
  if(p>=1){accents.splice(i,1);continue}
  const lift=1-(1-p)**3;
  // Two tapering curls mark the cut without interrupting the runner.
  // They reuse the splinter batch and disappear as the logs settle.
  if(cut&&p<.84&&q<2){
   const rad=.47+1.08*lift;
   for(let n=0;n<14;n++){
    const j=n%7,angle=.15+(n>=7?Math.PI:0)+j*.247+lift*1.88;
    const size=rad*(.34+.62*Math.sin(Math.PI*(j+.5)/7))*Math.min(1,(.84-p)*4);
    put('shaving',a.x+rad*Math.sin(angle),a.y+.4+(j-3)*.055,a.z+rad*Math.cos(angle),angle,size,-.04);
   }
  }
  const count=cut?6:sold?6:4;
  for(let j=0;j<count;j++){
   const r=a.phase+j*2*Math.PI/count+p*.33,dx=Math.cos(r),dz=Math.sin(r);
   const d=(cut?1.66:sold?1.03:.73)*lift+.19;
   const y=cut?a.y+.15+Math.sin(p*Math.PI)*.63:a.y+dz*d+lift*.53;
   const s=Math.sin(Math.PI*p)**.63*(j%2?.72:1);
   if(cut)put('shaving',a.x+dx*d,y,a.z+dz*d,-r,s*1.28,-.25+p*.72);
   else put('glint',a.x+d*dx,y,a.z-.42*dz*d,.2,s*(sold?1.02:.78),-.67,.14+p*.67);
  }
 }
}
function bagTarget(){
 const d=S.ride&&veh?1.55*veh.big:.65;
 return [P.x-Math.sin(P.ry)*d,S.ride?1.6:1.28+Math.min(1.9,S.bag.length*.18),P.z-Math.cos(P.ry)*d];
}
function caught(){
 if(!S.bag.length)return;
 bagBounce=.17;sfx('catch');
 $('bag').classList.add('loaded');
}
function drawFlight(f){
 const [x,y,z]=f.to(),t=f.t,coin=f.it==='coin';
 if(!f.fx||reducedMotion.matches){
  put(f.it,f.x+(x-f.x)*t,f.y+(y-f.y)*t+Math.sin(t*Math.PI)*(coin?2.1:1.15),f.z+(z-f.z)*t,t*5,coin?1.72:1);
  return;
 }
 // A quick lift and a curved, accelerating return. Sample the destination
 // at render time so even a sprinting ranger can catch the last coin.
 const grab=f.fx==='gather',serve=f.fx==='serve',trail=f.fx==='trail';
 const k=coin?t*(.31+.69*t):t*t*(3-2*t);
 const arc=4*t*(1-t),bend=f.bend*arc;
 const bounce=coin&&t<.32?.32*Math.sin(t/.32*Math.PI):grab&&t>.66?.13*Math.sin((t-.66)*18):0;
 const X=f.x+(x-f.x)*k+bend,Y=f.y+(y-f.y)*k+bounce+arc*(trail?.93:coin?1.74+f.bend*.42:grab?1.14:.55),Z=f.z+(z-f.z)*k-bend*.27;
 if(coin){
  const size=(1.42+arc*.49)*Math.min(1,(1-t)*5);
  put('coin',X,Y,Z,.22+Math.PI*2*t,size,-.54);
  if(q===0&&t>.24&&t<.93)for(let i=1;i<=2;i++)put('pollen',X+(f.x-x)*i*.053,Y+.16*i,Z+(f.z-z)*i*.053,0,(1-.24*i)*arc);
  if(q<2)put('glint',X+(f.x-x)*.08,Y+.25,Z+(f.z-z)*.08,.23,.64*arc,-.72,t*3);
 }else{
  put(f.it,X,Y,Z,grab?P.ry+(1-k)*2.2:serve?1.8*k:arc*1.4,1+arc*(grab?.31:.12),arc*.38,bend*.55);
 }
}
function scatterTree(n){
 const count=q>=2?5:9;
 for(let i=0;i<count&&bits.length<166;i++){
  const a=i*2.4+n.ry,r=rnd(1.2,3.65),wood=i%3!==2;
  bits.push({k:wood?'chip':'leaf',x:n.x,y:wood?.58:1.62,z:n.z,
   vx:Math.sin(a)*r,vy:wood?rnd(1.7,3.6):rnd(.5,1.8),vz:Math.cos(a)*r,
   t:wood?rnd(.36,.58):rnd(.74,1.16),r:a,cut:true});
 }
 accent('cut',n.x,.24,n.z);
}
function drawBits(dt){
 for(let i=bits.length-1;i>=0;i--){
  const b=bits[i];b.t-=dt;
  if(b.t<=0){bits.splice(i,1);continue}
  b.vy-=(b.cut&&b.k==='leaf'?6.8:14)*dt;
  if(b.cut&&b.k==='leaf'){b.vx+=Math.sin(10*b.t+b.r)*dt*3;b.vz*=1-dt*1.6}
  b.x+=b.vx*dt;b.y+=b.vy*dt;b.z+=b.vz*dt;
  if(b.y<.05){
   b.y=.05;
   if(b.cut){b.vy=Math.abs(b.vy)*.32;b.vx*=.63;b.vz*=.63}
  }
  const size=b.cut?1.72*Math.min(1,b.t*5):Math.min(1,b.t*3);
  put(b.k,b.x,b.y,b.z,b.r,size,b.t*(b.cut?13:6),b.cut?b.r+b.t*7:0);
 }
}

function fly(it,x,y,z,to,cb,d=.32,fx='',bend=0){flyers.push({it,x,y,z,to,cb,t:0,d,fx,bend})}
function burst(k,x,y,z,n,v=3){for(let i=0;i<n&&bits.length<260;i++)bits.push({k,x,y,z,vx:rnd(-v,v),vy:rnd(2,5),vz:rnd(-v,v),t:rnd(.45,.8),r:rnd(0,6)})}
function confetti(x,z,n){burst('conf',x,2,z,n/2,6);burst('conf2',x,2,z,n/2,6)}
const makersFor=it=>MAKERS.filter(k=>stations[k]&&STATIONS[k].in[it]).map(k=>stations[k]);
function bestDrop(it,x,z,crewJob){if(wanted(it)>0&&(!crewJob||Math.random()<.55)){const o=storeFor(x,z,it);if(o)return{x:o.x,z:o.z,y:o}}let b=null,bs=.75;for(const o of makersFor(it)){const need=o.d.in[it],have=o.s.in[it]||0;
  // Crew count whole batches and take turns, so a factory holding half a batch is not passed over forever.
  const r=(crewJob?Math.floor(have/need)*need:have)/capIn(o,it);if(r<bs||crewJob&&b&&r===bs&&(o.fed||0)<(b.fed||0)){bs=r;b=o}}if(b)return{x:b.ix,z:b.iz,o:b};const m=market(x,z,crewJob,it);if(m)return m;
 // No shop for it yet: fill up a factory, or keep it in a storage.
 for(const o of makersFor(it))if((o.s.in[it]||0)<capIn(o,it))return{x:o.ix,z:o.iz,o};const y=storeFor(x,z,it);return y?{x:y.x,z:y.z,y}:null}
// The table in front of the tent takes logs as well. Once the plank shop stands there, it sells planks only.
const sellsHere=(d,it)=>!d.only||!it||d.only.includes(it)||it=='log'&&d==MARKETS.m1&&!S.own.pshop;
// Is there any place for this: a shop, a factory that uses it, or room in a storage?
const outlet=it=>{for(const k in markets){const d=markets[k].d;if(!d.bikes&&sellsHere(d,it))return true}return makersFor(it).some(o=>(o.s.in[it]||0)<capIn(o,it))||Object.values(stores).some(o=>takes(o,it)&&storeN(o)<storeCap(o))};
// Shops for one kind of goods get their share from every carrier, however far away they are made.
const TASTE=[['m8',.12,30],['m17',.25,24],['m13',.45,24]];
function market(x,z,crewJob,it){
 if(crewJob&&it&&COLD.includes(it)&&S.own.vandr&&!S.own.vanload&&onCounter(markets.m12)<40&&Math.random()<.15)return{x:markets.m12.x,z:markets.m12.z,m:markets.m12};
 if(crewJob&&it&&RAILGOODS.includes(it)&&!RAIL_KEEP.includes(it)&&S.own.traindr&&!S.own.trainload&&onCounter(markets.m27)<60&&Math.random()<.2)return{x:markets.m27.x,z:markets.m27.z,m:markets.m27};
 if(crewJob&&it&&SHIPGOODS.includes(it)&&S.own.shipdr&&!S.own.shipload&&onCounter(markets.m31)<80&&Math.random()<.2)return{x:markets.m31.x,z:markets.m31.z,m:markets.m31};
 // Carriers from every land bring the hotel a taste of what they make.
 if(crewJob&&it)for(const[k,share,max]of TASTE){const q=markets[k];if(q&&hasKeeper(q)&&sellsHere(q.d,it)&&onCounter(q)<max&&Math.random()<share)return{x:q.x,z:q.z,m:q}}
 let m=null,md=1e9;const p=plotAt(x,z)||'home';for(const k in markets){const q=markets[k];if(q.d.bikes||!sellsHere(q.d,it))continue;const d=plotDist(p,q.d.plot)*24+hyp(q.x-x,q.z-z)*.3-(q.d.x-1)*25+(crewJob&&!hasKeeper(q)?500:0);if(d<md){md=d;m=q}}return m&&{x:m.x,z:m.z,m}}
let boost=0,earnShow=0,earnT=0,crewEarn=0,crewT=0;
// Which land a good comes from, for the page that shows what each land earned.
const ORIGIN={};for(const L of[FIELDS,STATIONS])for(const k in L){const it=L[k].item||L[k].out;if(it!='cash'&&!ORIGIN[it])ORIGIN[it]=L[k].plot}
// Coconuts grow on two lands: the one the player owns gets the credit.
const originOf=it=>{const p=ORIGIN[it]||'home';return S.own[p]?p:Object.values(FIELDS).find(f=>f.item==it&&S.own[f.plot])?.plot||p};
let landEarn={};const credit=(plot,v)=>{landEarn[plot]=(landEarn[plot]||0)+v};
function earn(v,byCrew){S.cash+=v;stat('earned',v);if(byCrew)crewEarn+=v;else earnShow+=v}
// A delivery is inventory until the shopper at the counter takes it.
// The locked price and remaining quantity survive a pause or app restart.
const shopMul=it=>S.own.pshop&&it=='plank'?1+.12*S.shop+.03*(S.wl.sellh||0):1;
function deliverMarket(m,bag,byCrew,x,z){
 if(m.d.only){const ok=bag.filter(i=>sellsHere(m.d,i)),rest=bag.filter(i=>!sellsHere(m.d,i));if(!ok.length)return;bag.length=0;bag.push(...rest);bag=ok}
 const empty=!m.goods.length;
 const batchSize=Math.max(1,Math.ceil(bag.length/4));
 const visible=near(P.x,P.z,m.x,m.z,22,24);
 let i=0;
 while(bag.length){
  const it=bag.pop();
  const jackpot=Math.random()<.02*up('gold');
  const price=worth(it)*priceMul()*m.d.x*hot(it)*visitorBonus(it)*(m.id=='m1'?shopMul(it):OWN_LOOK[m.id]?1+.12*mkL(m.id):1)*(jackpot?5:1);
  const prev=m.goods[m.goods.length-1];
  if(prev&&prev.it===it&&prev.crew===byCrew&&prev.price===price&&prev.n<batchSize)prev.n++;
  else{
   // An unattended counter keeps everything, in a few big lots.
   const same=m.goods.length>24&&m.goods.find(g=>g.it===it&&g.crew===byCrew&&g.price===price);
   if(same)same.n++;else m.goods.push({it,n:1,price,crew:byCrew});
  }
  if(visible&&i<12){
   const dest=m.x+(i%4-1.5)*.76,h=m.gy-.2+Math.floor(i/4)*.21;
   fly(it,x,1.1+i*.09,z,()=>[dest,h,m.cz+1.1],null,.101+.008*i,'unload',(i%4-1.5)*.22);
  }
  i++;
 }
 if(empty)m.wait=.14;
 if(!byCrew){sfx('bundle');sugT=0}
}
const SERVE=1.15;
function updateMarket(m,dt){
 if(m.d.bikes)return; // Riders empty this counter.
 const q=m.customers;
 q.step(dt,time);
 m.wait-=dt;
 if(!m.goods.length)m.act=null;
 if(!m.goods.length||m.wait>0||!q.ready())return;
 if(!serves(m)){if((shopT-=dt)<0&&hyp(P.x-m.x,P.z-m.z)<9){shopT=7;floater('Stand here to serve customers',m.x,3.2,m.z,1)}m.act=null;return}
 // Spread a bag across a few shoppers even when it contains mixed goods.
 const count=Math.max(1,Math.ceil(m.goods.length/4));let n=0;for(let i=0;i<count;i++)n+=m.goods[i].n;
 // A shopkeeper takes the goods from the shelf, turns round and hands them over. The player hands them out straight from the mat.
 if(atShop(m))m.act=null;
 else{if(!m.act){m.act={t:0};life.order(m,m.goods[0].it,n)}m.act.it=m.goods[0].it;if((m.act.t+=dt*crewMul()/SERVE)<1)return;m.act=null}
 const buyer=q.buy(m.goods[0].it,n);life.thanks(m,buyer);S.haven.buyers++;
 if(!buyer.favourite)buyer.favourite=buyer.item;
 if(buyer.favourite===buyer.item&&near(look.x,look.z,m.x,m.z,13,15))burst('heart',m.cx+buyer.model.position.x,2,m.cz+buyer.model.position.z,1,1.4);
 let cash=0,crewCash=0;
 for(let i=0;i<count;i++){
  const lot=m.goods.shift(),value=lot.price*lot.n;
  recordSale(lot.it,lot.n);
  if(lot.crew){crewCash+=value;credit(originOf(lot.it),value)}else cash+=value;
 }
 m.wait=.21;
 if(crewCash)earn(crewCash,1);
 const pos=buyer.model.position;
 if(near(P.x,P.z,m.x,m.z,24,24)){
  fly(buyer.item,m.cx,1.6,m.cz+1.45,()=>[m.cx+pos.x,1.15,m.cz+pos.z],null,.12,'serve',.19);
  const bx=m.cx+pos.x,bz=m.cz+pos.z;
  if(cash||near(look.x,look.z,bx,bz,8,9)&&time-nearTill>.75){
   sfx('till',(bx-look.x)*.25,cash?1:.34);nearTill=time;
   accent('sold',bx,1.59,bz);
  }
  if(cash){
   // A handful of coins arcs out of the customer's hand, then follows
   // the ranger even if they have already left the counter.
   for(let i=-1;i<=1;i++)fly('coin',bx+i*.23,1.38,bz,()=>[P.x,1.48,P.z],null,.23+.038*i,'sale',i*.83);
  }
 }
 if(cash)S.pickups.push({value:cash,left:.23,sale:true,finish:!m.goods.length});
}
function drawMarket(m){
 const visible=near(look.x,look.z,m.x,m.z,34,38)&&inView(m.cx,1.6,m.cz,11);
 m.buyers.visible=visible;
 if(!visible)return;
 const q=m.customers;
 if(q)q.draw();
 if(q)for(const b of q.leaving){
  if(viewWeather().rain>.25)life.umbrella(m.x+b.model.position.x,m.cz+b.model.position.z,b.no,b.scale);
  if(b.age<.11)continue;
  const a=b.model.rotation.y,p=b.model.position;
  for(let i=0;i<Math.min(3,b.n);i++)put(b.item,m.x+p.x+Math.sin(a)*.59,1.05*b.scale+p.y+i*ITEMS[b.item].h,m.cz+p.z+Math.cos(a)*.59,a,b.scale);
  const k=Math.min(1,(b.age-.11)/.8);
  put('heart',m.x+p.x,2.08+k,m.cz+p.z,.22,Math.sin(k*Math.PI)*1.1,-.65);
 }
 if(q&&viewWeather().rain>.25)for(const b of q.line)life.umbrella(m.x+b.model.position.x,m.cz+b.model.position.z,b.no,b.scale);
 let j=0;
 for(const lot of m.goods){
  for(let i=0;i<lot.n&&j<8;i++,j++)
   put(lot.it,m.cx+(j%4-1.5)*.95,m.gy-.02+Math.floor(j/4)*.29,m.cz+1.1,0,.92);
  if(j===8)break;
 }
 drawShelves(m);
}
// What a shop has on its shelves: goods waiting to be sold first, then what the lands around it make.
function shopKinds(m){
 const all=new Set(m.goods.map(l=>l.it));
 if(m.id=='m1'){if(S.own.pshop)all.add('plank')}
 else{
  const made=new Set();
  for(const k in fields){const p=pc(fields[k].d.plot);const it=fields[k].d.item;if(m.d.only&&sellsHere(m.d,it))made.add(it)}
  for(const k in stations){const o=stations[k];if(o.d.out!='cash'&&(m.d.only&&sellsHere(m.d,o.d.out)))made.add(o.d.out)}
  if(m.d.bikes)all.add(m.id=='m31'?'tin':m.id=='m27'?'book':'egg');
  for(const it of [...made].sort((a,b)=>worth(b)-worth(a)))if(all.size<5)all.add(it);
 }
 return [...all].slice(0,5);
}
// One of each stays on show. The stacks behind it are the real stock: they rise with a delivery and sink as people buy.
function drawShelves(m){
 if(m.id=='m1'&&!S.own.pshop||m.d.bare)return;
 const now=time;
 if(!m.kinds||now-m.kindT>1||now<m.kindT||m.goods.some(l=>!m.kinds.includes(l.it))&&m.kinds.length<5){m.kinds=shopKinds(m);m.kindT=now}
 const dt=Math.min(.1,Math.max(0,now-(m.shelfT||0))),stock={};m.shelfT=now;m.shelf=m.shelf||{};
 for(const l of m.goods)stock[l.it]=(stock[l.it]||0)+l.n;
 for(const it of m.kinds){const a=m.shelf[it]||0,b=Math.min(20,stock[it]||0);m.shelf[it]=b>a?Math.min(b,a+dt*30):Math.max(b,a-dt*5)}
 const n=m.kinds.length;if(!n)return;
 for(let i=0;i<10;i++){
  const k=Math.floor(i*n/10),it=m.kinds[k],first=Math.ceil(k*10/n),slots=Math.ceil((k+1)*10/n)-first,at=i-first,[y,z]=SHELF[i<5?0:1];
  const c=Math.min(3,1+Math.floor((Math.round(m.shelf[it]||0)+slots-1-at)/slots)),h=Math.min(ITEMS[it].h,.6/c);
  for(let q=0;q<c;q++)put(it,m.cx+SHELF_X[i%5],y+q*h,m.cz+z,0,.86);
 }
}
function recordSale(it,n){
 if(['apple','mango','orange','coconut'].includes(it))S.haven.fruit+=n;
 {const a=S.stat.sold||0;stat('sold',n);for(const c of[100,1000,10000,100000])if(a<c&&S.stat.sold>=c)news.tell('sold',{c:c.toLocaleString('en-US')})}
 if(it=='plank')stat('planks',n);
 for(const o of S.orders)if(o.it===it)o.got=Math.min(o.n,o.got+n);
 if(S.deals.on)for(const o of S.deals.on.g)if(o.it===it)o.got=Math.min(o.n,o.got+n);
}
$('bag').addEventListener('animationend',e=>e.currentTarget.classList.remove('loaded'));
$('cash').parentElement.addEventListener('animationend',e=>e.currentTarget.classList.remove('collect'));

// A drone pays the current item value, including global and seasonal bonuses.
// Quote once per visit so production, the clock and boosts never change a tapped price.
let airTrip=null;
let lastAuto=0;
const visitorBonus=it=>S.haven.daily===Haven.date()&&S.haven.stamp===S.haven.daily&&it===['apple','log','plank','fish'][S.haven.merchant]?1.2:1;
function autoPlan(execute){
 const h=S.haven,id=h.project,need=id&&pads[id]?needLeft(id):{},reserve={},remaining=[],toSell=[],loaded={},rooms={},toStore=[];
 const allow=new Set(h.allow);
 for(const k in need)reserve[k]=Math.max(0,need[k]-stockOf(k));
 for(const it of S.bag){
  if(reserve[it]>0){reserve[it]--;remaining.push(it);continue}
  if(!allow.has(it)){remaining.push(it);continue}
  let kept=false;
  if(h.auto==='store'||h.auto==='both'){
   for(const k in stores){
    const o=stores[k];if(!takes(o,it))continue;
    if(rooms[k]===undefined)rooms[k]=storeCap(o)-storeN(o);
    if(rooms[k]>0){
     rooms[k]--;kept=true;toStore.push(it);
     if(execute)o.s.it[it]=(o.s.it[it]||0)+1;
     break
    }
   }
  }
  if(!kept){
   if(h.auto==='sell'||h.auto==='both'){toSell.push(it);loaded[it]=(loaded[it]||0)+1}
   else remaining.push(it)
  }
 }
 const mult=priceMul(),value=Object.keys(loaded).reduce((a,k)=>a+Math.round(loaded[k]*worth(k)*mult*hot(k)*visitorBonus(k)),0);
 return {remaining,toSell,toStore,loaded,value}
}
function autoDrone(){
 const {remaining,toSell,toStore,loaded,value}=autoPlan(true),load=toStore.concat(toSell);
 if(!load.length)return;
 airTrip={t:0,load,before:S.bag,storing:!toSell.length};S.bag=remaining;
 for(const it in loaded)recordSale(it,loaded[it]);
 if(toSell.length)S.pickups.push({sale:true,value,left:1.12,finish:true});
 S.haven.autoCount+=load.length;
 if(toStore.length&&!S.comfort.quiet)floater(toStore.length+' stored',P.x,2.6,P.z);
 setDroneBusy(true);unloading=false;sugT=0;sfx('air');save()
}
function droneRules(box,note){
 const h=S.haven,refresh=()=>{save();drawValley()};
 note('Choose what to send when your bag fills. Manual selling stays available.');
 box.append(Haven.select('Full bag',h.auto,[['off','Manual only'],['store','Store only'],['both','Store, sell rest'],['sell','Sell surplus']],v=>{h.auto=v;refresh()},'autoMode'));
 const ids=Object.keys(pads).sort((a,b)=>pads[a].cost-pads[b].cost);
 box.append(Haven.select('Protect project',pads[h.project]?h.project:'',[['','None'],...ids.map(id=>[id,padName(id)])],id=>{h.project=id;sugT=0;refresh()},'project'));
 if(pads[h.project]){
  const n=needLeft(h.project);note(Object.keys(n).map(k=>ITEMS[k].n+' · '+stockOf(k)+' stored, '+bagN(k)+' in bag, '+n[k]+' needed').join(' / ')||'All materials supplied');
  note('Your guide points to this project or its missing supplies. The drone reserves the shortfall at pickup.')
 }
 const summary=Haven.elem('p','','valleyNote'),list=Haven.elem('div',undefined,'allowList');
 const preview=()=>{const a=autoPlan(false);summary.textContent='Current bag · '+a.remaining.length+' kept · '+a.toStore.length+' stored · '+a.toSell.length+' sold for '+fmt(a.value)};
 const items=[...new Set([...S.bag,...h.allow,...Object.values(fields).map(o=>o.d.item),...Object.values(stations).map(o=>o.d.out)])].filter(k=>ITEMS[k]&&k!=='cash');
 box.append(summary,Haven.group(Haven.button('Select shown',()=>{h.allow=items;refresh()}),Haven.button('Clear all',()=>{h.allow=[];refresh()})),list);
 for(const k of items){
  const b=Haven.button(ITEMS[k].n,()=>{h.allow=h.allow.includes(k)?h.allow.filter(i=>i!==k):[...h.allow,k];b.setAttribute('aria-pressed',h.allow.includes(k));preview();save()});
  b.setAttribute('aria-pressed',h.allow.includes(k));b.dataset.good=k;list.append(b)
 }
 preview()
}
function startCalm(theme,scene){
 const h=S.haven,c=S.comfort;
 let dest=h.place;
 if(theme){
  const [,mix,light,weather,place]=Haven.themes[theme];Object.assign(c,{mix,light,weather,still:1});
  if(S.own[place])dest=place;
  const levels=MIXES[mix]||[.13,.82,.37];
  Object.keys(SOUNDS).forEach((k,i)=>S.vol[k]=levels[i])
 }else if(scene){
  dest=scene.place;Object.assign(c,{light:scene.light,weather:scene.weather,mix:scene.mix,still:+scene.still});h.drift=+scene.drift;
  Object.keys(SOUNDS).forEach((k,i)=>S.vol[k]=scene.vol[i])
 }
 applyComfort();sndIcon();relaxOn();
 if(dest&&S.own[dest]){const [x,z]=pc(dest);Object.assign(look,{x,z});Object.assign(relax,{x,z,t:Infinity})}
 relax.theme=theme||'';relax.pan=!!h.drift&&!reducedMotion.matches
}
let layerClock=0,toneNext={},soundTick=0;
function atmosphere(dt,type){
 const h=S.haven;
 if((soundTick-=dt)>0)return;soundTick=.16;layerClock+=.16;
 const g=type==='garden'||type==='sail'||type==='train',m=relax?.theme;
 let stream=type==='fish'||type==='clean'||type==='tank'?.54:0;
 function layer(k,level,side,period){
  if(!level)return;
  if(k==='falls'||k==='fountain')stream=Math.max(stream,level);
  if(layerClock<(toneNext[k]||0))return;
  audio.gardenSound(k,level,side);toneNext[k]=layerClock+period*(.74+Math.random()*.68)
 }
 if(g||h.garden||m==='midnight'){
  const loop=type==='sail'||type==='train';
  S.decor.forEach((k,i)=>{
   if(!Haven.sounds[k])return;
   const x=i%3-1,z=(i/3|0)-1,a=island?.bearing||0;
   const close=loop?.42+.24*(x*Math.sin(a)+z*Math.cos(a)):.76;
   layer(k,(h.volumes[k]??.75)*close,x*.41,({firepit:.7,hive:3,falls:5,pond:4,moon:6})[k]||3.7)
  })
 }
 if(type==='room'||m==='cottage'){layer('firepit',.83,-.22,.63);if(m==='cottage')layer('roof',.38,.38,1.2)}
 if(m==='midnight')layer('cricket',.29,-.31,2.1);
 if(type==='harvest'&&island?.stream)stream=.66;
 audio.brook(stream)
}

function showPickup(){
 const counts=new Map(),list=$('airItems'),send=$('airSend'),all=$('airAll');
 for(const it of S.bag)counts.set(it,(counts.get(it)||0)+1);
 const lots=[],mult=priceMul();
 list.replaceChildren();
 function update(){
  let n=0,cash=0;
  for(const lot of lots)if(lot.selected){n+=lot.qty;cash+=lot.price}
  set($('airCount'),n+' of '+S.bag.length+' selected');
  set(all,n===S.bag.length?'Clear all':'Select all');
  send.disabled=!n;set($('airTotal'),fmt(cash));
 }
 for(const [it,qty] of counts){
  const row=document.createElement('button'),icon=new Image(),name=document.createElement('span'),value=document.createElement('b');
  const price=Math.round(qty*worth(it)*mult*hot(it)*visitorBonus(it));
  const lot={it,qty,price,selected:true,row};lots.push(lot);
  row.className='airLot';row.dataset.item=it;row.setAttribute('aria-pressed','true');
  icon.alt='';icon.src=(pics[it]||pics.pack).url;
  name.textContent=ITEMS[it].n+' × '+qty;value.textContent=fmt(price);
  row.append(icon,name,value,document.createElement('i'));
  row.onclick=()=>{lot.selected=!lot.selected;row.setAttribute('aria-pressed',lot.selected);update()};
  list.append(row);
 }
 const empty=!lots.length;
 all.parentElement.hidden=send.parentElement.hidden=empty;
 if(empty){
  const msg=document.createElement('p');msg.textContent='Your backpack is empty.';list.append(msg);
 }
 all.onclick=()=>{
  const select=lots.some(l=>!l.selected);
  for(const lot of lots){lot.selected=select;lot.row.setAttribute('aria-pressed',select)}
  update();
 };
 send.onclick=()=>{
  if(airTrip||send.disabled||tab!=='drone'||$('sheet').hidden)return;
  const sold=lots.filter(l=>l.selected);
  if(sold.some(l=>bagN(l.it)!==l.qty))return showPickup();
  const types=new Set(sold.map(l=>l.it)),load=S.bag.filter(it=>types.has(it));
  if(!load.length)return;
  send.disabled=true;
  // Reserve only the quoted goods. A normal saved coin pickup owns the payment,
  // so backgrounding or reloading during the flight cannot lose or repeat a sale.
  airTrip={t:0,load,before:S.bag};
  S.bag=S.bag.filter(it=>!types.has(it));
  for(const l of sold)recordSale(l.it,l.qty);
  S.pickups.push({sale:true,value:sold.reduce((v,l)=>v+l.price,0),left:1.12});
  setDroneBusy(true);unloading=false;sugT=0;closeSheet();sfx('air');
 };
 list.scrollTop=0;update();
}
function setDroneBusy(busy){
 const b=$('bag');b.disabled=busy;b.classList.toggle('inFlight',busy);
 set(b.querySelector('small'),busy?'Flying':'Sell');
}
// Approach from the right, hover beside the moving player, lift the parcel and bank away.
function airPosition(t){
 const enter=Math.max(0,1-t/.52)**2,exit=Math.max(0,(t-1.04)/.65)**2;
 const dx=2.4+(reducedMotion.matches?0:enter*15-exit*19);
 return [P.x+dx*Math.cos(YAW),3.62+.09*Math.sin(t*10)+2*enter+5*exit,P.z-dx*Math.sin(YAW)-.65-exit*5];
}
function stepDrone(dt){
 const trip=airTrip,prev=trip.t,t=trip.t+=dt;
 if(prev<.46&&t>=.46){
  const [x,y,z]=bagTarget(),load=trip.load,n=Math.min(load.length,8);
  const dest=()=>{const at=airPosition(trip.t);at[1]-=.88;return at};
  for(let i=0;i<n;i++)fly(load[Math.floor(i*load.length/n)],x+rnd(-.22,.22),y+i*.08,z,dest,null,.22+.023*i,'serve',.3-i*.09);
  sfx('bundle');
 }
 if(!trip.storing&&prev<.86&&t>=.86){
  const [x,y,z]=airPosition(t);
  for(let i=-1;i<=1;i++)fly('coin',x+i*.2,y-.7,z,()=>[P.x,1.6,P.z],null,.26+i*.035,'sale',i*.65);
  sfx('till',.45,.65);
 }
 if(t>=1.69){airTrip=null;setDroneBusy(false)}
}
function drawDrone(t){
 const [x,y,z]=airPosition(t),c=Math.cos(YAW),s=Math.sin(YAW);
 const size=reducedMotion.matches?clamp(Math.min(t,1.69-t)*7,0,1):1;
 put('airBody',x,y,z,YAW,size);
 for(const i of [-1,1])for(const j of [-1,1]){
  const a=i*1.09*size,b=j*.79*size;
  put('airRotor',x+c*a+s*b,y+.44*size,z-s*a+c*b,YAW+(reducedMotion.matches?0:t*24*i*j),size);
 }
 if(t>.67)put('airParcel',x,y,z,YAW,size*Math.min(1,(t-.67)/.15));
}
// A short trail leads along the main path. Nearby coins lift into the
// backpack on their own. Collected coins and payouts have independent timers.
function sweepCoins(dt){
 for(const id in S.trails){
  const trail=S.trails[id];
  for(let i=0;i<3;i++)if(trail[i]>0)trail[i]=Math.max(0,trail[i]-dt);
 }
 for(const id in PLOTS){
  if(!S.own[id])continue;
  const [x,z]=pc(id);
  if(Math.abs(P.x-x)>14||Math.abs(P.z-z)>3)continue;
  const trail=S.trails[id]||(S.trails[id]=[0,0,0]);
  for(let i=0;i<3;i++){
   const X=x+3.3+i*1.35;
   if(trail[i]||hyp(X-P.x,z-P.z)>1.21||!P.sp||trailBlocked(X,z))continue;
   trail[i]=24;
   const value=id==='home'?1:Math.max(1,Math.round(padById[id].cost*.0005));
   fly('coin',X,.44,z,()=>[P.x,1.36,P.z],null,.14,'trail',i%2?.3:-.3);
   S.pickups.push({value,left:.14,side:Math.sign(X-P.x)});
  }
 }
}
function trailBlocked(x,z){
 for(const k in pads)if(near(pads[k].x,pads[k].z,x,z,2.18,2.18))return true;
 return false;
}
function drawTrail(){
 for(const id in PLOTS){
  if(!S.own[id])continue;
  const [x,z]=pc(id);
  if(Math.abs(x-look.x)>28||Math.abs(z-look.z)>30)continue;
  for(let i=0;i<3;i++){
   const X=x+3.3+i*1.35;
   if(S.trails[id]?.[i]||trailBlocked(X,z))continue;
   const phase=time*3.7+i*.94,y=.26+.108*Math.sin(phase);
   put('coin',X,y,z,.24+.83*Math.sin(time*2.45+i),1.63,-.46);
   const glint=Math.max(0,Math.sin(phase*.71))**7;
   if(glint>.04&&!reducedMotion.matches)put('glint',X+.22,y+.68,z+.06,.22,glint*.84,-.75,phase*.38);
  }
 }
}
function collectCoins(dt){
 for(let i=S.pickups.length-1;i>=0;i--){
  const coin=S.pickups[i];coin.left-=dt;
  if(coin.left>0)continue;
  S.pickups.splice(i,1);earn(coin.value,false);
  sfx(coin.finish?'finish':coin.sale?'payout':'coin',coin.side||0);sugT=0;
  if(!watching()){touchPulse(coin.sale?11:5);gardenStep(coin.sale?3:1)}
  accent('coin',P.x,1.43,P.z);
  $('cash').parentElement.classList.add('collect');
 }
}
// Orders: sell a certain good, by hand or by crew, for a bonus
function fillOrders(){const a=[];for(const k in fields)a.push(fields[k].d.item);for(const k in stations)if(!stations[k].d.ride)a.push(stations[k].d.out);const top=[...new Set(a)].sort((x,y)=>ITEMS[y].v-ITEMS[x].v).slice(0,12);
 while(S.orders.length<3&&S.orders.length<top.length){const f=top.filter(i=>!S.orders.some(o=>o.it==i));S.orders.push({it:f[Math.random()*f.length|0],n:20+10*(Math.random()*Math.min(9,2+top.length)|0),got:0})}}
// Big contracts: two offers to choose from, one at a time, and all the time in the world. Everything the company sells counts.
const dealValue=q=>q.g.reduce((a,o)=>a+worth(o.it)*o.n,0)*priceMul()/(boost>0?2:1)*DEAL_BONUS,dealDone=q=>q.g.every(o=>o.got>=o.n);
function fillDeals(){
 const D=S.deals;if(!S.own.veg||D.on)return;
 const made=[...new Set([...Object.values(fields).map(f=>f.d.item),...Object.values(stations).filter(o=>!o.d.ride).map(o=>o.d.out)])].filter(it=>Object.values(markets).some(m=>!m.d.bikes&&sellsHere(m.d,it)));
 while(D.offer.length<2){
  const c=Math.random()*DEALS.length|0;if(D.offer.some(q=>q.c==c))continue;
  const build=DEALS[c][2]=='build',L=made.filter(it=>build?BUILDERS.includes(it):FOOD.has(it)&&!['feed','flour'].includes(it)&&!D.offer.some(q=>q.g.some(o=>o.it==it)));
  if(L.length<2){if(build)continue;break}
  const top=L.sort((a,b)=>ITEMS[b].v-ITEMS[a].v).slice(0,14),g=[];
  while(g.length<2){const it=top[Math.random()*top.length|0];if(!g.some(o=>o.it==it))g.push({it,n:100+50*(Math.random()*3|0),got:0})}
  D.offer.push({c,g})}}
// What gatherers cut stays beside its tree, food in a basket and the rest on the ground, until someone carries it away.
const PILE=8,GROUND=40;
const groundCap=k=>GROUND+15*crew.reduce((a,w)=>a+(w.src==k),-1);
const groundOf=k=>S.ground[k]||(S.ground[k]=[]),groundN=k=>(S.ground[k]||[]).reduce((a,n)=>a+(n||0),0);
const lay=(k,i,n)=>{const g=groundOf(k);g[i]=(g[i]||0)+n},lift=(k,i)=>{const g=groundOf(k);if(!(g[i]>0))return false;g[i]--;return true};
const pileAt=n=>[n.x+.8,n.z+.6];
function nearPile(k,x,z,not){let b=null,bd=1e9;const g=S.ground[k]||[];for(const n of fields[k].ns)if(g[n.i]>0&&!not?.has(n.i)){const[a,c]=pileAt(n),e=hyp(a-x,c-z);if(e<bd){bd=e;b={k,i:n.i,x:a,z:c,d:e,n:g[n.i]}}}return b}
function harvest(n,dmg){if(n.hp<=0)return 0;n.hp-=dmg;n.sh=.25;if(n.hp<=0){n.t=0;n.re=n.f.d.re*.46/(1+.12*up('grow'))/(S.pets.bunny?1.2:1)*rnd(.85,1.2);stat('cut');return n.f.d.y*(Math.random()<.04*up('luck')?2:1)}return 0}
const chipOf={pine:'chip',oak:'chip',wheat:'leaf',appletree:'leaf',rock:'stone',crystal:'stone',frostpine:'chip',palm:'chip',slab:'stone',clay:'stone',orangetree:'leaf',mangotree:'leaf',bananatree:'leaf',cocoatree:'leaf',cane:'leaf',strawberry:'leaf',teabush:'leaf',coffeebush:'leaf',rosebush:'leaf',lavenderbush:'leaf',sandhill:'dust',birch:'chip',maple:'chip',saltpan:'dust',oysterbed:'dust'};
const near=(x,z,X,Z,a,b)=>Math.abs(x-X)<a&&Math.abs(z-Z)<b;

// ---------- Sound ----------
const audio=valleySound(),sfx=audio.sfx;
const news=newsroom(()=>S,{sky:()=>sky.season().n+'. '+sky.name()+' today. '+sky.season().t+' sell for 15% more',fmt,value:()=>S.cash+S.spent,many,banner:(t,small)=>small?ticker(t):banner(t),
 products:()=>{const a=[];for(const k in fields)a.push(fields[k].d.item);for(const k in stations)if(!stations[k].d.ride)a.push(stations[k].d.out);return S.stat.sold?[...new Set(a)]:[]}});
const nature=wildlife(put,pc,plotAt,look,audio);
const madeHere=i=>[...Object.values(fields).map(f=>f.d.item),...Object.values(stations).map(o=>o.d.out)].includes(i);
const sky=skyline(()=>S.co.clock,put,look,(what,d)=>{
 if(what=='season'){const g=d.goods.find(i=>madeHere(i))||d.goods[0];news.tell('season',{n:d.n,t:d.t,pic:g});ticker(d.n+' is here. '+d.t+' sell for 15% more')}
 else if(d.k=='rain')ticker('Soft rain. Everything grows 30% faster')});
const fog=scene.fog=new T.Fog(0xdfeef0,300,700),fogC=new T.Color();
// The sky colours the light after the time of day has set it.
function weatherLight(){const q=viewWeather(),w=Math.max(q.rain,q.snow*.6);sun.intensity*=1-.42*w-.18*q.mist;hemi.color.multiply(c1.setHex(sky.season().tint));hemi.intensity*=1+.05*q.mist;
 const m=clamp(q.mist+.35*w,0,1);
 fog.color.copy(water.material.color).lerp(fogC.setHex(0xfff6dc),.39+.32*m);
 fog.near=camD*(.97-.31*m);fog.far=camD+45-18*m;
 foamM.color.copy(water.material.color).lerp(fogC.setHex(0xfffbea),.74);
 shallows.color.copy(water.material.color).lerp(fogC.setHex(0x89ffbe),.44);
}
const hot=it=>news.trendMul(it)*sky.priceMul(it);

// ---------- Player input ----------
const keys={},joy={on:false,x:0,y:0,dx:0,dy:0};let bot=null;
addEventListener('keydown',e=>{if(e.key=='Escape')return self.gameBack?.();if(photo)return photoKey(e);if(relax)return relaxOff();if(!$('sheet').hidden||!$('dlg').hidden)return;keys[e.key.toLowerCase()]=1;if(e.key.startsWith('Arrow'))e.preventDefault()});
addEventListener('keyup',e=>{delete keys[e.key.toLowerCase()]});addEventListener('blur',()=>{for(const k in keys)delete keys[k];joyEnd()});
const cv=$('c'),wake=audio.wake;
addEventListener('pointerdown',wake);addEventListener('keydown',wake);
cv.addEventListener('pointerdown',e=>{if(island&&island.type!=='harvest'){
 if(island.tap?.(e.clientX,e.clientY))save();return
}if(photo)return photoDown(e);if(joy.on||e.button>0)return;if(relax){if(relax.id===undefined)Object.assign(relax,{id:e.pointerId,px:e.clientX,py:e.clientY,far:0});return}joy.on=true;joy.id=e.pointerId;joy.x=e.clientX;joy.y=e.clientY;joy.dx=joy.dy=0;try{cv.setPointerCapture(e.pointerId)}catch(_){}$('stick').hidden=false;$('stick').style.left=joy.x+'px';$('stick').style.top=joy.y+'px';$('stick').firstChild.style.transform=''});
cv.addEventListener('pointermove',e=>{if(photo)return photoMove(e);if(relax){if(e.pointerId!==relax.id)return;const x=e.clientX-relax.px,y=e.clientY-relax.py;relax.far+=hyp(x,y);relax.px=e.clientX;relax.py=e.clientY;if(relax.far>8)relaxDrag(x,y);return}if(!joy.on||e.pointerId!=joy.id)return;let x=e.clientX-joy.x,y=e.clientY-joy.y;const d=hyp(x,y);if(d>48){x*=48/d;y*=48/d}$('stick').firstChild.style.transform=`translate(${x}px,${y}px)`;joy.dx=d<7?0:x/48;joy.dy=d<7?0:y/48});
const joyEnd=e=>{if(e&&e.pointerId!=joy.id)return;joy.on=false;joy.dx=joy.dy=0;$('stick').hidden=true};
cv.addEventListener('pointerup',e=>{if(photo)return photo.f.delete(e.pointerId);if(!relax)return joyEnd(e);if(e.pointerId!==relax.id)return;if(relax.far<=8)relaxOff();else relax.id=undefined});cv.addEventListener('pointercancel',e=>{if(photo)return photo.f.delete(e.pointerId);if(relax){if(e.pointerId===relax.id)relax.id=undefined}else joyEnd(e)});cv.addEventListener('lostpointercapture',joyEnd);cv.addEventListener('contextmenu',e=>e.preventDefault());
function inputDir(){let x=joy.dx,y=joy.dy;const k=keys;if(k.arrowleft||k.a)x-=1;if(k.arrowright||k.d)x+=1;if(k.arrowup||k.w)y-=1;if(k.arrowdown||k.s)y+=1;const l=hyp(x,y);if(l>1){x/=l;y/=l}const c=Math.cos(YAW),s=Math.sin(YAW);return[x*c+y*s,y*c-x*s]}

// ---------- Every job needs someone there: the player, or the worker hired for that very job ----------
const atMill=(o,e=P)=>(e!==P||!watching())&&near(e.x,e.z,o.cx,o.iz,3.6,1.9);
const opsOf={};for(const k of MAKERS)opsOf[k]=Object.keys(CREW).filter(c=>CREW[c]==k);
const staffed=o=>opsOf[o.id].some(c=>S.own[c]);
// The player works twice as fast as a hired hand. Lessons make the mill worker faster.
const handsAt=o=>crew.reduce((a,w)=>w.src==o.id&&atMill(o,w)?a+1+.1*lessons(w):a,atMill(o)?2:0),runs=o=>o.d.host?tended(o):o.d.boats?atMill(o):!o.d.in||handsAt(o)>0;
const ready=o=>o.run||Object.keys(o.d.in).every(i=>(o.s.in[i]||0)>=o.d.in[i]);
const waits=o=>!!(o&&o.d.in&&!staffed(o)&&o.s.out<capOut(o)&&ready(o));
const brings=o=>Object.keys(o.d.in).find(i=>bagN(i));
function standAt(o){const mill=o.id=='sawmill',it=mill?bagN('log')&&'log':brings(o),hint='Stay on the mats. '+(mill?'The saw runs':'It works')+' while you are there',t=mill?'Cut '+(it?'logs':'planks')+' at the mill':'Make '+many(o.d.out)+' at the '+o.d.n.toLowerCase();
 return it?{x:o.ix,z:o.iz,put:1,need:1,icon:it,t,hint}:{x:o.ox,z:o.oz,need:1,icon:o.d.out,t,hint}}
let millT=0,shopT=0;
const atShop=(m,e=P)=>(e!==P||!watching())&&near(e.x,e.z,m.x,m.z,3.4,2.4),hasKeeper=m=>!!S.own[KEEPERS[m.id]],inShop=(m,w)=>near(w.x,w.z,m.cx,m.cz-.1,2.3,.6),keeper=m=>crew.some(w=>w.id==KEEPERS[m.id]&&inShop(m,w)),serves=m=>atShop(m)||keeper(m);
const onCounter=m=>m.goods.reduce((a,g)=>a+g.n,0);
// ---------- Guide: what to do next ----------
let unloading=false,sug=null,sugT=0;
const nextPad=()=>{let b=null;for(const id in pads){const p=pads[id],l=p.cost-(S.paid[id]||0);if(!b||l<b.l)b={p,l}}return b};
const have=it=>stockOf(it)+bagN(it);
function sourceOf(it){let b=null,bd=1e9;for(const k in fields)if(fields[k].d.item==it){const q=nearPile(k,P.x,P.z);if(q&&q.d<bd){bd=q.d;b={x:q.x,z:q.z}}}for(const k in fields)if(fields[k].d.item==it)for(const q of fields[k].ns)if(q.hp>0){const e=hyp(q.x-P.x,q.z-P.z);if(e<bd){bd=e;b={x:q.x,z:q.z,node:q}}}for(const k in stations){const o=stations[k];if(o.d.out==it&&o.s.out>0){const e=hyp(o.ox-P.x,o.oz-P.z);if(e<bd){bd=e;b={x:o.ox,z:o.oz}}}}return b}
// Follow the supply chain: find the good, or feed the factory that makes it
function chase(it,n,why,depth){for(const k of makerOf[it]||[]){const o=stations[k];if(waits(o)&&(S.bag.length<cap()||brings(o)))return standAt(o)}const s=sourceOf(it);if(s)return{...s,need:1,icon:it,t:'Get '+n+' '+many(it,n)+' for '+why};if(it=='tuna'&&stations.boats&&!S.own.fisherh)return{x:stations.boats.ox,z:stations.boats.oz,need:1,icon:it,t:'Catch tuna at the harbour',hint:'Stay on the mat to fish'};if(depth>4)return null;
 for(const k of makerOf[it]||[]){const o=stations[k];if(!o||!o.d.in||o.run)continue;for(const i in o.d.in){const w=o.d.in[i]*6,h=o.s.in[i]||0;if(h>=o.d.in[i])continue;if(bagN(i)>=Math.min(w,cap()*.5))return{x:o.ix,z:o.iz,put:1,need:1,icon:i,t:'Bring '+many(i)+' to the '+o.d.n.toLowerCase()};const c=chase(i,w,o.d.n,depth+1);if(c)return c}}return null}
// First steps for a new player. Each step waits for the player, never the clock.
const GUIDE=[
 {t:'Cut your first tree',ok:()=>S.stat.cut>0},
 {t:'Fill your bag with logs',ok:()=>S.bag.length>=20||S.stat.sold>0||S.own.sawmill},
 {t:'Sell your logs',h:'Stand on SELL to serve customers',ok:()=>S.stat.sold>0||S.own.sawmill,at:()=>S.bag.length?{x:markets.m1.x,z:markets.m1.z,drop:1,icon:'coin'}:null},
 {t:'Build the mill',ok:()=>S.own.sawmill},
 {t:'Bring logs to the mill',h:'Step onto the blue mat',ok:()=>{const s=stations.sawmill?.s;return s&&(s.in.log>0||s.run||s.out>0)||S.stat.planks>0},at:()=>{const o=stations.sawmill;return o&&bagN('log')?{x:o.ix,z:o.iz,put:1,need:1,icon:'log'}:null}},
 {t:'Cut your first planks',h:'Stay on the orange mat. The saw runs while you are there',ok:()=>bagN('plank')>0||S.stat.planks>0,at:()=>{const o=stations.sawmill;return o?{x:o.ox,z:o.oz,icon:'plank'}:null}},
 {t:'Sell your first plank',h:'Stand on SELL',ok:()=>S.stat.planks>0,at:()=>bagN('plank')?{x:markets.m1.x,z:markets.m1.z,drop:1,icon:'plank'}:null}];
function suggest(){
 const proj=S.haven.project,site=proj&&pads[proj];
 if(site&&!S.own[proj]){
  const need=needLeft(proj);
  const it=Object.keys(need).find(k=>need[k]>have(k));
  if(it){const q=chase(it,need[it]-have(it),padName(proj),0);if(q)return q}
  return {x:site.x,z:site.z,t:padName(proj),id:proj,pad:1}
 }
 while(S.guide<GUIDE.length&&GUIDE[S.guide].ok()){S.guide++;if(S.guide==GUIDE.length)banner('You are in business!')}
 const g=GUIDE[S.guide],s=g?.at?.()||nextStep();
 if(!g||!s)return s;
 const own=g.at?s.drop||s.put||s.icon=='plank':S.guide!=3||s.pad;
 return own?{...s,t:g.t,hint:g.h,step:S.guide+1}:{...s,step:S.guide+1};
}
// Go straight to a ready site. A full load can also make a partial delivery.
function buildTarget(p){
 const n=needLeft(p.id);
 if(!hasMats(n)){
  const held=Object.keys(n).reduce((a,i)=>a+Math.min(n[i],bagN(i)),0);
  const usefulLoad=held>=cap()*.7||S.bag.length>=cap()||near(P.x,P.z,p.x,p.z,1.85,1.85);
  if(!held||!usefulLoad)return null;
 }
 return{x:p.x,z:p.z,t:'Stand on the pad: '+padName(p.id),pad:1,id:p.id};
}
function nextStep(){const L=padsByPrice(),c=cap();
 for(const q of L){if(q.l>S.cash+.000001)break;const h=buildTarget(q.p);if(h)return h}
 let get=null;for(const q of L.slice(0,3)){if(q.l>S.cash*1.3||get)break;const n=needLeft(q.p.id);for(const i in n)if(have(i)<n[i]&&(get=chase(i,n[i]-have(i),padName(q.p.id),0)))break}
 if(get?.put)return get;
 for(const k in markets){const m=markets[k];if(!m.d.bikes&&m.goods.length&&!hasKeeper(m)&&(atShop(m)||!S.bag.length&&onCounter(m)>=15&&plotDist(plotAt(P.x,P.z)||'home',m.d.plot)<2))return{x:m.x,z:m.z,drop:1,icon:'coin',t:'Serve your customers',hint:'Stay on the green mat until they have paid'}}
 {const m=markets.m8;if(m&&plotDist(plotAt(P.x,P.z)||'home','village')<1){const[x,z]=deskAt(m),free=S.rooms.some(q=>!q.s);
  if(!S.own.sell8&&free&&guests.some(g=>g.mode=='come'))return{x,z,drop:1,icon:'hotel0',t:'Welcome the hotel guest',hint:'Stand on the blue mat'};
  if(!S.own.roomh&&S.rooms.filter(q=>q.s==2).length>(free?S.rooms.length/2:0))return{x,z,drop:1,icon:'hotel0',t:'Get the hotel rooms ready',hint:'Stay on the blue mat to clean'}}}
 // Wood set aside for a building must not end up in the saw.
 if(!get)for(const k in stations){const o=stations[k];if(waits(o)&&atMill(o)&&(S.bag.length<c||brings(o)))return standAt(o)}
 if(logJam()){const o=stations.sawmill;return waits(o)&&!o.s.out?standAt(o):{x:o.ox,z:o.oz,need:1,icon:'plank',t:'Collect the planks',hint:'There is no room for more logs right now'}}
 if(!S.bag.length)unloading=false;if(S.bag.length>=c)unloading=true;
 if(unloading){const cnt={};let it=S.bag[0];for(const i of S.bag){cnt[i]=(cnt[i]||0)+1;if(cnt[i]>cnt[it])it=i}let d=bestDrop(it,P.x,P.z);for(const i in cnt)if(!d)d=bestDrop(it=i,P.x,P.z);if(!d)unloading=false;else return{x:d.x,z:d.z,drop:1,icon:d.y?'store':d.o?it:'coin',
   t:d.y?'Store your goods':d.o?'Supply the '+d.o.d.n.toLowerCase():d.m?.id=='m1'?S.own.pshop?'Sell at the plank shop':'Sell at the table':'Sell at the '+d.m.d.n.toLowerCase(),
   hint:d.y?'Step onto the purple mat':d.o?'Bring '+many(it)+' to the blue mat':d.m&&!hasKeeper(d.m)?'Stay on the green mat to serve customers':'Cross the green mat to serve customers'}}
 if(get)return get;
 let b=null,bs=0;for(const k in stations){const o=stations[k],R=o.d.ride;if(!R&&!outlet(o.d.out))continue;const q=R?o.s.out:Math.min(o.s.out,c-S.bag.length);if(q<Math.min(6,c*.5))continue;const s=q*(R?rideVal(o)/priceMul():worth(o.d.out))/(2+hyp(o.ox-P.x,o.oz-P.z)/5);if(s>bs){bs=s;b={x:o.ox,z:o.oz,icon:R?'coin':o.d.out,t:'Collect '+(R?'cash':many(o.d.out))}}}
 for(const k in fields){const n=Math.min(groundN(k),c-S.bag.length);if(n<Math.min(4,c*.5))continue;const q=nearPile(k,P.x,P.z),s=n*ITEMS[fields[k].d.item].v/(2+q.d/5+n*.1);if(s>bs){bs=s;b={x:q.x,z:q.z,icon:fields[k].d.item,t:'Pick up the '+many(fields[k].d.item)+(FOOD.has(fields[k].d.item)?' from the baskets':' on the ground')}}}
 for(const k in fields){const F=fields[k],d=F.d,hits=.02;let m=null,md=1e9;for(const q of F.ns)if(q.hp>0){const e=hyp(q.x-P.x,q.z-P.z);if(e<md){md=e;m=q}}
  if(m){const N=c-S.bag.length,s=N*ITEMS[d.item].v/(2+md/5+N/d.y*(hits+.3));if(s>bs){bs=s;b={x:m.x,z:m.z,t:'Run through to collect '+many(d.item),node:m}}}}
 if(b)return b;if(S.bag.length&&S.bag.some(outlet)&&!unloading){unloading=true;return nextStep()}return null}

// ---------- One step of the game ----------
let time=0,padT=0,xferT=0,chest=null,chestT=45,goose=0,saveT=0,dwell=0,needT=0,notifiedPad='',stT=0,stO=null,putT=0,took=null,onlyT=0;
// A bag full of logs that nobody has room for: at the planks, a few logs go back to the forest floor. Nothing is lost.
const logJam=()=>S.bag.length>=cap()&&S.bag.every(i=>i=='log')&&!outlet('log')&&!!stations.sawmill;
function logsBack(e,n){
 const F=fields.pines,g=groundOf('pines');
 for(let j=0;j<n;j++){const b=e.bag.lastIndexOf('log');if(b<0)break;e.bag.splice(b,1);const i=Math.random()*F.ns.length|0;g[i]=(g[i]||0)+1;if(j<6)fly('log',e.x,1.3,e.z,()=>[F.ns[i].x,.3,F.ns[i].z],null,.5)}}
function backToForest(){logsBack(P,10);floater('Extra logs go back to the forest',P.x,2.9,P.z,1)}
function takeFrom(o,e,limit){if(e==P&&o.id=='sawmill'&&o.s.out>0&&logJam())backToForest();if(o.d.ride){if(o.s.out<=0)return false;o.s.out--;earn(rideVal(o),0);sfx('coin');fly('cash',o.ox+rnd(-1,1),.5,o.oz,()=>[P.x,1.3,P.z]);return true}if(o.s.out<=0||e.bag.length>=limit)return false;const it=o.d.out;if(e==P&&!outlet(it)){if((onlyT-=.05)<=0){onlyT=2.4;floater('No shop for '+many(it)+' yet',P.x,2.7,P.z,1)}return false}o.s.out--;e.bag.push(it);fly(it,o.ox+rnd(-.6,.6),.8,o.oz,()=>[e.x,1.2,e.z]);return true}
const onlyText=m=>m.id=='m8'?'The hotel takes dishes only':m.id=='m10'?'The café takes bread, cakes and warm dishes':'The '+m.d.n.toLowerCase()+' takes only '+(m.d.only.length>4?m.d.only.slice(0,3).map(i=>many(i)).join(', ')+' and the like':m.d.only.map(i=>many(i)).join(', ').replace(/, ([^,]*)$/,' and $1')).toLowerCase();
let moment=0,checkAwards=0;
function step(dt){
 moment+=dt;
 if((checkAwards-=dt)<=0){
  checkAwards=1.5;Haven.day(S);Haven.earn(S,S.comfort.quiet||relax||photo?null:status45);
 }
 if(island){island.step(dt,island.type==='harvest'?inputDir():null);if(S.haven.crew!=='work')return}
 if(relax&&S.haven.crew==='rest')return;
 time+=dt;bagBounce=Math.max(0,bagBounce-dt);if(boost>0)boost-=dt;workStep(dt);news.step(dt);sky.step(dt);
 // Keep production running while menus are open, without spending on pads.
 if($('sheet').hidden&&!watching()){
 let[dx,dz]=inputDir();if(bot){const t=bot();if(t){const d=hyp(t.x-P.x,t.z-P.z),[gx,gz]=aim(P,t.x,t.z),k=hyp(gx-P.x,gz-P.z)||1;const lim=t.node?1.1:.35;if(d>lim){const q=Math.min(1,k/(speed()*dt));dx=(gx-P.x)/k*q;dz=(gz-P.z)/k*q;if(q<.06){P.x=gx;P.z=gz}}else dx=dz=0}}
 const rm=roadMul(P.x,P.z),mag=hyp(dx,dz),sp=speed()*mag;P.r=S.ride?.95:.45;P.sp=sp;
 if(mag>.05){focus=null;const nx=P.x+dx*speed()*rm*dt,nz=P.z+dz*speed()*rm*dt;if(plotAt(nx+Math.sign(dx)*P.r,P.z))P.x=nx;if(plotAt(P.x,nz+Math.sign(dz)*P.r))P.z=nz;turn(P,Math.atan2(dx,dz),dt,S.ride?9:14);dwell=0}else dwell+=dt;
 push(P);if(mag>.05&&!S.ride)footfall(sp*rm*dt,rm);if(P.cool>0)P.cool-=dt;
 if(veh){if(S.ride){veh.position.set(P.x,0,P.z);veh.rotation.y=P.ry;S.vx=P.x;S.vz=P.z;veh.drum.rotation.x+=dt*(mag>.05?16:6);veh.drum.scale.x=1+.03*up('veh')}else if(P.cool<=0&&hyp(P.x-S.vx,P.z-S.vz)<1.7){giveBack();S.ride=1;P.cool=.5;sfx('up')}}
 const C=cap();
 if(S.haven.auto!=='off'&&S.bag.length>=C&&time>=lastAuto&&!airTrip){lastAuto=time+.36;autoDrone()}
 sweepCoins(dt);
 // Pick up on contact. There is no swing, hold timer or turn towards the tree.
 if(S.bag.length<C){
  const reach=harvestReach();
  if(S.ride&&veh){
   const w=veh.d.w*(1+.03*up('veh'))+reach-.9;
   const fx=Math.sin(P.ry),fz=Math.cos(P.ry),d=1.9*veh.big;
   for(const q of nodesNear(P.x+fx*d*.5,P.z+fz*d*.5,w+d)){
    const x=q.x-P.x,z=q.z-P.z,f=x*fx+z*fz,s=x*fz-z*fx;
    if(Math.abs(s)<w&&f>-.8&&f<d+reach)gain(q);
   }
  }else for(const q of nodesNear(P.x,P.z,reach))gain(q);
 }
 for(const key in markets){
  const m=markets[key];
  if(S.bag.length&&near(P.x,P.z,m.x,m.z,2.68,1.52)){
   if(m.d.only&&!S.bag.some(i=>sellsHere(m.d,i))){if((onlyT-=dt)<=0){onlyT=2.4;floater(onlyText(m),P.x,2.7,P.z,1)}break}
   deliverMarket(m,S.bag,false,P.x,P.z);
   break;
  }
 }
 // moving goods
 xferT-=dt;if(xferT<=0){xferT=S.bag.length>30?.022:.05;let did=false;const R2=S.ride?.9:.35;
  if(!did)for(const k in stations){const o=stations[k],s=o.s;
   if(o.d.in&&near(P.x,P.z,o.ix,o.iz,1.3+R2,1+R2)){for(let i=S.bag.length-1;i>=0;i--){const it=S.bag[i];if(o.d.in[it]&&(s.in[it]||0)<capIn(o,it)){S.bag.splice(i,1);s.in[it]=(s.in[it]||0)+1;fly(it,P.x,1.4,P.z,()=>[o.ix,.6,o.iz],()=>sfx('drop'),.25);did=true;break}}}
   if(!did&&eats(o)&&bagN('feed')&&(s.fd||0)<=FEED_CAP-1&&near(P.x,P.z,o.ox,o.oz,2.6+R2,1.2+R2)){giveFeed(o,P);sfx('drop');did=true}
   if(!did&&near(P.x,P.z,o.ox,o.oz,(o.d.in?1.3:1.7)+R2,1+R2)&&takeFrom(o,P,C)){sfx('pick');did=true}
   if(did)break}
  if(!did&&S.bag.length<C)for(const k in S.ground){if(!fields[k])continue;const q=nearPile(k,P.x,P.z);if(q&&q.d<1.5+R2&&lift(k,q.i)){const it=fields[k].d.item;S.bag.push(it);fly(it,q.x,.4,q.z,()=>[P.x,1.2,P.z]);sfx('pick');break}}}
 // Warn once per visit. A small movement within a pad isn't another visit.
 if(notifiedPad){
  const p=pads[notifiedPad];
  if(!p||!near(P.x,P.z,p.x,p.z,1.85,1.85)){notifiedPad='';needT=0}
 }
 // paying for pads: stand still on one. Money and goods go in together
 if(dwell>.22)for(const id in pads){const p=pads[id];if(near(P.x,P.z,p.x,p.z,1.85,1.85)){const left=p.cost-(S.paid[id]||0),a=Math.min(S.cash,left,Math.max(p.cost*dt/1.1,1));let moved=a>.001;if(moved){S.cash-=a;S.spent+=a;S.paid[id]=(S.paid[id]||0)+a}
  padT-=dt;if(padT<=0){
   padT=.05;
   const supplied=supplySite(p,needLeft(id));
   if(moved){fly('cash',P.x,1.4,P.z,()=>[p.x,.1,p.z],null,.25);sfx('pay')}
   if(moved||supplied)padFace(p);
  }
  const n=needLeft(id),k=Object.keys(n);if(p.cost-(S.paid[id]||0)<.01&&!k.length)acquire(id);else if(!moved&&k.length&&notifiedPad!==id&&(needT-=dt)<=0){notifiedPad=id;floater('Needs '+k.map(i=>n[i]+' '+many(i,n[i])).join(', '),P.x,2.7,P.z,1);sfx('no')}break}}
 // the orange mat hands out materials for the next building site
 if(dwell>.1)for(const k in stores){const o=stores[k];if(near(P.x,P.z,o.tx,o.z,2.3+(S.ride?.9:.2),1.1+(S.ride?.6:.3))){
  if(stO!=o){stO=o;stT=0}if((stT-=dt)>0)break;
  const it=S.bag.length<C&&loadNow(o);if(!it){stT=2.4;floater(S.bag.length>=C?'Your bag is full':storeN(o)?'Nobody needs these goods right now':'This storage is empty',P.x,2.7,P.z,1);break}
  stT=.03;for(let q=Math.max(1,Math.ceil(C/60));q--&&S.bag.length<C&&loadNow(o)==it;){if(!--o.s.it[it])delete o.s.it[it];S.bag.push(it);fly(it,o.cx+rnd(-2,2),1,o.cz+.8,()=>[P.x,1.3,P.z],null,.26)}took=o;sfx('pick');break}}
 // storage: everything that belongs there goes in the moment you step on the purple mat.
 // Someone who has just loaded goods from the orange mat next to it can walk across without losing them.
 putT-=dt;if(took&&!near(P.x,P.z,(took.x+took.tx)/2,took.z,6,3))took=null;
 for(const k in stores){const o=stores[k];if(S.bag.length&&(took!=o||dwell>.3)&&near(P.x,P.z,o.x,o.z,2.3+(S.ride?.9:.35),1.1+(S.ride?.6:.3))){
   let room=storeCap(o)-storeN(o),n=0,fits=0;const rest=[];
   for(const it of S.bag)if(!takes(o,it))rest.push(it);else if(room<=0){fits++;rest.push(it)}else{room--;o.s.it[it]=(o.s.it[it]||0)+1;if(n++<14)fly(it,P.x+rnd(-.3,.3),1.2+n*.07,P.z,()=>[o.cx+rnd(-2.5,2.5),1.2,o.cz],null,.24+n*.012)}
   if(n){S.bag.length=0;S.bag.push(...rest);sugT=0;sfx('drop')}
   if(rest.length&&(n&&fits||putT<=0)){putT=2.4;floater(fits?'Storage full. Upgrade it or build another':o.id=='st2'?'Only eggs go here':o.id=='st6'?'Only grain and flour go here':o.id=='st7'?'Only cold food for the vans goes here':o.id=='st8'?'Only stone, clay and bricks go here':o.id=='st9'?'Only goods for the train go here':o.id=='st10'?'Only goods for the ship go here':o.d.only?'Only logs and planks go here':'This cannot be stored here',P.x,2.7,P.z,1);if(!n)sfx('no')}
   break}}
 }else{P.sp=0;dwell=0}
 for(const k in markets)updateMarket(markets[k],dt);
 if(airTrip)stepDrone(dt);
 collectCoins(dt);
 // fields
 const wet=watering();
 for(const k in fields){const gm=sky.growMul(fields[k].d.item)*(wet&&WATERED.includes(fields[k].d.plot)?WATER_GROW(mkL('wtower')):1);for(const n of fields[k].ns){let ch=false;
  // Lower tree crowns as the ranger goes behind them.
  if(!CROP[n.f.d.node]&&n.hp>0){
   const x=n.x-P.x,z=n.z-P.z;
   const dest=Math.abs(x-.22*z)<1.35&&z>-.52&&z<3.5?.31:1;
   const prev=n.reveal||1;
   if(prev!==dest){n.reveal=Math.abs(dest-prev)<.01?dest:prev+(dest-prev)*dt*10;ch=true}
  }if(n.sh>0){n.sh=Math.max(0,n.sh-dt);ch=true}if(n.hp<=0){const a=n.t;n.t+=dt*gm;if(a<.35||n.t>n.re-.84)ch=true;if(n.t>=n.re){n.hp=n.f.d.hp;n.cl=null;n.cutAngle=undefined}}if(ch)setNode(n)}}
 // stations
 awardStep(dt);millT-=dt;
 if(millT<0&&builds.wtower&&!S.own.waterh&&!wet&&hyp(P.x-builds.wtower.x,P.z-builds.wtower.z)<8){millT=7;floater('Stand here to run the sprinklers',builds.wtower.x,3,builds.wtower.z+2,1)}
 lead=leading()?LEAD(mkL('hq')):1;townStep(dt);
 if(millT<0&&builds.hq&&!S.own.direch&&lead==1&&hyp(P.x-builds.hq.x,P.z-builds.hq.z)<9){millT=7;floater('Stand here to lead the company',builds.hq.x,3,builds.hq.z+2.4,1)}
 const sunny=powered()?POWER(mkL('solar')):1;
 if(millT<0&&builds.solar&&!S.own.solarh&&sunny==1&&hyp(P.x-builds.solar.x,P.z-builds.solar.z)<8){millT=7;floater('Stand here to run the solar field',builds.solar.x,3,builds.solar.z+2,1)}
 for(const k in stations){const o=stations[k],s=o.s,d=o.d;o.busy=false;if(s.out<capOut(o)&&runs(o)){if(d.in&&!o.run){let ok=true;for(const i in d.in)if((s.in[i]||0)<d.in[i])ok=false;if(ok){for(const i in d.in)s.in[i]-=d.in[i];o.run=1;o.t=0}}
   if(d.pen||d.ride||d.boats||o.run){o.busy=true;if(s.fd>0)s.fd=Math.max(0,s.fd-dt/FEED_SECONDS);o.t+=d.in?dt*handsAt(o)*sunny:dt;const T0=makeTime(o);let g=0;while(o.t>=T0&&s.out<capOut(o)&&g++<6){o.t-=T0;s.out++;o.run=0;if(d.art)o.fl=time;if(d.boats)rodCatch(o);if(d.in){o.t=0;break}}}}
  s.t=o.t;s.run=o.run||0;
  if(millT<0&&waits(o)&&!atMill(o)&&hyp(P.x-o.cx,P.z-o.iz)<9){millT=7;floater(k=='sawmill'?'Stand here to run the saw':'Stand here to work',o.cx,3.4,o.iz,1)}
  if(o.busy&&d.in&&!o.pop){const q=1+Math.sin(time*18)*.012;o.g.children[0].scale.set(1/q,q,1/q)}
  if(d.boats&&millT<0&&!S.own.fisherh&&!atMill(o)&&hyp(P.x-o.ox,P.z-o.oz)<9){millT=7;floater('Stand here to fish',o.ox,2.6,o.oz,1)}
  if(d.sea){if(o.sail>0){if((o.sail+=dt/d.sea)>=1){o.sail=0;o.rest=3}}else if(o.busy&&(o.rest=(o.rest||0)-dt)<=0)o.sail=1e-4}
  if(d.host&&o.busy)o.open=time;if(d.host&&!o.busy&&millT<0&&!S.own[d.host]&&hyp(P.x-o.ox,P.z-o.oz)<8){millT=7;floater('Stand here to welcome visitors',o.ox,2.6,o.oz,1)}
  if(d.ride&&(d.host?S.own[d.host]:d.ride=='house'?S.own.renth:S.own.fairh)&&s.out>0){const v=rideVal(o)*s.out;earn(v,1);credit(d.plot,v);s.out=0}
  if(o.an.length)life.animals(o,dt)}
 lendVehicle();for(const w of crew){
  // Batch distant movement, leaving shared queues, inventory and the clock live.
  const far=crew.length>48&&!w.chat&&!w.car&&w!==driver&&w.src[0]!=='*'&&(Math.abs(w.x-look.x)>42||Math.abs(w.z-look.z)>47);
  const tick=(w.pendingDt||0)+dt;
  if(far&&tick<.049){w.pendingDt=tick;continue}
  w.pendingDt=0;crewStep(w,tick)
 }if(roadSite)roadSite.visible=time-siteT<2&&time>=siteT;for(const w of bosses)bossStep(w,dt);guestStep(dt);taleStep(dt);life.step(dt);
 // extras
 crewT+=dt;if(crewT>=10){S.rate=S.rate*.7+crewEarn/crewT*.3;for(const k in PLOTS)if(S.inc[k]||landEarn[k])S.inc[k]=(S.inc[k]||0)*.7+(landEarn[k]||0)/crewT*.3;landEarn={};crewEarn=0;crewT=0}
 if(S.pets.goose&&(goose+=dt)>10){goose=0;const g=pets.find(p=>p.id=='goose'),v=Math.max(400,S.rate*3)*(1+S.pres);if(g){earn(v,0);fly('coin',g.x,.8,g.z,()=>[P.x,1.2,P.z],()=>sfx('coin'),.5)}}
 if(!watching()&&S.own.sawmill&&!chest&&(chestT-=dt)<0){const o=Object.keys(PLOTS).filter(k=>S.own[k]),[x,z]=pc(o[Math.random()*o.length|0]);chest={x:x+rnd(-1,1)*2,z:z+rnd(-1,1)*1.2,t:75}}
 if(chest&&!watching()){chest.t-=dt;if(hyp(chest.x-P.x,chest.z-P.z)<1.8){stat('chests');confetti(chest.x,chest.z,30);sfx('build');if(Math.random()<.5){boost=60+10*up('party');banner('Double prices for '+boost+' s')}else{const n=nextPad(),v=Math.max(60,n?n.p.cost*.15:S.rate*120)*(1+.15*up('map'))*(S.pets.owl?1.5:1);earn(v,0);banner('Chest: '+fmt(v))}chest=null}else if(chest.t<0)chest=null;if(!chest)chestT=rnd(80,140)/(1+.08*up('map'))}
 for(let i=flyers.length;i--;){const f=flyers[i];f.t+=dt/f.d;if(f.t>=1){flyers.splice(i,1);f.cb&&f.cb()}}
 for(let i=anims.length;i--;){const a=anims[i];a.t+=dt/a.d;a.f(Math.min(1,a.t));if(a.t>=1)anims.splice(i,1)}
 S.px=P.x;S.pz=P.z}
function nodesNear(x,z,r){const o=[];for(const k in fields){const F=fields[k],[cx,cz]=pc(F.d.plot);if(Math.abs(x-cx)>PW/2+r||Math.abs(z-cz)>PD/2+r)continue;for(const n of F.ns)if(n.hp>0){const d=hyp(n.x-x,n.z-z);if(d<r){n.d=d;o.push(n)}}}return o.sort((a,b)=>a.d-b.d)}
// Every harvest stays in the bag, in a compatible store or in the persistent pile at its source.
function saveSurplus(n,it,count){
 let sent=0;
 for(const k in stores){
  const o=stores[k];if(!takes(o,it))continue;
  const fit=Math.min(count,storeCap(o)-storeN(o));if(fit<=0)continue;
  o.s.it[it]=(o.s.it[it]||0)+fit;count-=fit;sent+=fit;
  if(!count)break;
 }
 if(sent)floater(sent+' to storage',n.x,2.2,n.z);
 if(count)lay(n.f.id,n.i,count);
}
function gain(n){
 if(S.bag.length>=cap())return;
 const it=n.f.d.item,y=harvest(n,n.hp);
 if(!y)return;
 const surplus=y-(cap()-S.bag.length);
 if(surplus>0)saveSurplus(n,it,surplus);
 touchPulse(7);gardenStep(1);
 const chip=chipOf[n.f.d.node]||'leaf';
 const wood=chip==='chip',side=n.x-P.x;
 if(wood){
  n.cutAngle=(P.sp>.4?P.ry:Math.atan2(side,n.z-P.z))-n.ry;
  scatterTree(n);sfx(n.f.d.node==='frostpine'?'frost':n.f.d.node==='bamboo'?'bamboo':'wood',side);
 }else{burst(chip,n.x,.7,n.z,q>=2?4:7,2.75);sfx(n.f.d.node==='wheat'?'wheat':n.f.d.node==='bamboo'?'bamboo':chip==='stone'?(n.f.d.node==='crystal'?'gem':'stone'):chip==='dust'?'sand':FOOD.has(it)?'fruit':'leaf',side)}
 for(let i=0;i<y&&S.bag.length<cap();i++){
  S.bag.push(it);
  if(wood)fly(it,n.x+rnd(-.24,.24),.68+i*.24,n.z,bagTarget,i===0?caught:null,.15+i*.027,'gather',i%2?-.4:.4);
  else fly(it,n.x+rnd(-.45,.45),.65+i*.28,n.z,()=>[P.x,1.25,P.z],null,.145+i*.029);
 }
 sugT=0;
}
// ---------- Wood land team ----------
const lessons=w=>S.wl[w.id]||0,loadOf=w=>5+2*up('crewbag')+lessons(w),paceOf=w=>3.4*(1+.08*up('crewsp'))*(1+.09*lessons(w))*crewMul()*mgrMul(padById[w.id].plot);
const roomIn=o=>storeCap(o)-storeN(o);
// Wood goes to the mill or to a storage. With no room anywhere the storage keeper waits.
function logDrop(w){
 const o=stations.sawmill,s=stores.st1;
 if(o&&(o.s.in.log||0)<capIn(o,'log')*.75)return{x:o.ix,z:o.iz,o};
 if(wanted('log')>0&&Math.random()<.4){const q=storeFor(w.x,w.z,'log');if(q&&q!=s)return{x:q.x,z:q.z,y:q}}
 return s&&roomIn(s)>0&&(s.s.it.log||0)<storeCap(s)*.42?{x:s.x,z:s.z,y:s}:null}
// Logs never crowd the planks out: a quarter of the wood storage always takes planks.
const fitsIn=(o,it)=>storeN(o)<storeCap(o)||o.id=='st1'&&it=='plank'&&(o.s.it.plank||0)<storeCap(o)*.25;
function plankDrop(w){const s=stores.st1;
 if(wanted('plank')>0&&Math.random()<.4){const o=storeFor(w.x,w.z,'plank');if(o)return{x:o.x,z:o.z,y:o}}
 return s&&fitsIn(s,'plank')?{x:s.x,z:s.z,y:s}:null}
// With an egg shop carrier at work, most eggs go to the egg storage first.
function eggDrop(w,it){const o=stores.st2;const hungry=makersFor(it).some(q=>q.id!='kitchen'&&(q.s.in[it]||0)<q.d.in[it]*3);if(!hungry&&Math.random()<.15){const c=coldDrop(w,it);if(c?.y&&c.y==stores.st7)return c}return o&&S.own.eggcarry&&storeN(o)<storeCap(o)*.8&&Math.random()<(hungry?.4:.85)?{x:o.x,z:o.z,y:o}:bestDrop(it,w.x,w.z,1)}
// Grain no kitchen or mill has room for is kept in the barn, up to a share for each kind.
function grainDrop(w,it){const o=stores.st6,d=bestDrop(it,w.x,w.z,1);return d?.m&&o&&storeN(o)<storeCap(o)&&(o.s.it[it]||0)<storeCap(o)*.35?{x:o.x,z:o.z,y:o}:d}
// Once vans are loaded from the cold storage, a good part of the cold food waits there instead of at a counter.
function coldDrop(w,it){const o=stores.st7,d=bestDrop(it,w.x,w.z,1);return d?.m&&d.m.id!='m8'&&d.m.id!='m13'&&o&&S.own.vanload&&storeN(o)<storeCap(o)&&(o.s.it[it]||0)<storeCap(o)*.4&&Math.random()<.45?{x:o.x,z:o.z,y:o}:d}
// The stone yard is filled first, up to a share for each kind. The rest goes to the kiln, the pottery and the shop.
function stoneDrop(w,it){const o=stores.st8,d=bestDrop(it,w.x,w.z,1);if(d?.y&&d.y==o&&!w.bag.length&&(o.s.it[it]||0)>=storeCap(o)*STONE_MOST)return null;return o&&d?.y!=o&&storeN(o)<storeCap(o)&&(o.s.it[it]||0)<storeCap(o)*(it=='clay'?.15:STONE_KEEP)&&(!d||!d.o||Math.random()<.5)?{x:o.x,z:o.z,y:o}:d}
// Part of what the kitchens could use goes to the shop for fresh goods, so its shelves are never bare.
// Goods for the train wait in the shed. A little wood and glass stays there for building.
function railDrop(w,it){
 // A workshop that has almost run out is served first, the emptiest one before the others.
 const low=makersFor(it).filter(q=>(q.s.in[it]||0)<q.d.in[it]*2).sort((p,q)=>(p.s.in[it]||0)-(q.s.in[it]||0)||(p.fed||0)-(q.fed||0))[0];if(low&&Math.random()<.7)return{x:low.ix,z:low.iz,o:low};
 const o=stores.st9,d=bestDrop(it,w.x,w.z,1);if(!o||storeN(o)>=storeCap(o))return d;const n=o.s.it[it]||0,c=storeCap(o);
 return (RAIL_KEEP.includes(it)?n<c*.12&&Math.random()<.3:d?.m&&S.own.trainload&&n<c*.3&&Math.random()<.4)?{x:o.x,z:o.z,y:o}:d}
// The same for the cargo ship. Goods from far lands come only now and then, so their own shops never go without.
function portDrop(w,it){
 const low=makersFor(it).filter(q=>(q.s.in[it]||0)<q.d.in[it]*2)[0];if(low&&Math.random()<.7)return{x:low.ix,z:low.iz,o:low};
 const o=stores.st10,d=bestDrop(it,w.x,w.z,1);if(!o||!d?.m||!S.own.shipload||storeN(o)>=storeCap(o))return d;const near=PLOTS[padById[w.id].plot].g[0]>7;
 return (o.s.it[it]||0)<storeCap(o)*.3&&Math.random()<(near?.45:.12)?{x:o.x,z:o.z,y:o}:d}
const FRESH_TO=[['m17',VEGETABLES],['m18',['spice']],['m19',['slab','clay','sand']],['m20',FRUIT],['m21',['sugar']],['m22',['tealeaf','bean']],['m23',FLOWERS],['m25',['maple','birch']],['m26',['paper'],.18],['m26',['book'],.35],['m26',['toy'],.5],['m28',['tuna','salt','oyster'],.3],['m29',['seapearl'],.4],['m32',['marsh'],.5],['m8',['comb']]];
function freshDrop(it){for(const[k,L,share=.22]of FRESH_TO){const m=markets[k];if(m&&L.includes(it)&&hasKeeper(m)&&Math.random()<share&&m.goods.reduce((a,l)=>a+(l.it==it?l.n:0),0)<8)return{x:m.x,z:m.z,m}}return null}
const dropFor=(w,it)=>freshDrop(it)||pickDrop(w,it),pickDrop=(w,it)=>SHIPGOODS.includes(it)?portDrop(w,it):RAILGOODS.includes(it)?railDrop(w,it):STORES.st8.only.includes(it)?stoneDrop(w,it):COLD.includes(it)&&!(it=='egg'||it=='duckegg')?coldDrop(w,it):GRAIN.includes(it)?grainDrop(w,it):it=='egg'||it=='duckegg'?eggDrop(w,it):it=='log'?logDrop(w):it=='plank'?plankDrop(w):bestDrop(it,w.x,w.z,1);
// Walk to a place and move one piece at a time. True once there is nothing left to do.
function visit(w,x,z,dt,every,move){if(walk(w,x,z,paceOf(w),dt)>=.6)return false;w.sp=0;if((w.t-=dt)>0)return false;w.t=every;return !move()}
const takeWood=(w,it,n)=>()=>{const o=stores.st1;if(w.bag.length>=n||!(o.s.it[it]>0))return false;if(!--o.s.it[it])delete o.s.it[it];w.bag.push(it);fly(it,o.cx+rnd(-2,2),1,o.cz+.8,()=>[w.x,1.2,w.z],null,.26);return true};
// What the home counter should get next from the wood storage.
function restock(m,s,low){return onCounter(m)>=low?'':spareWood('plank')>0?'plank':''}
const fromStore=(w,s)=>visit(w,s.tx-.9+w.no*.6,s.z+.3,w.dt,.09,()=>spareWood(w.it)>0&&takeWood(w,w.it,loadOf(w)+3)());
const toCounter=(w,m)=>visit(w,m.x+1.4,m.z+.3,w.dt,.1,()=>{deliverMarket(m,w.bag,true,w.x,w.z);return true});
// A shopkeeper only sells. They go in by the side door and stay behind the counter, facing the customers.
function sellStep(w,dt){
 const m=markets[marketOf[w.id]],side=m&&m.d.at[0]>0?-1:1;w.sp=0;if(!m)return;w.dt=dt;
 const z=m.cz-.1,door=m.cx+3.4*side,v=paceOf(w);
 if(Math.abs(w.x-m.cx)<3.65&&Math.abs(w.z-z)<.5){
  // Inside, or in the doorway: straight to the place behind the counter.
  const dx=m.cx-w.x,dz=z-w.z,d=hyp(dx,dz);
  if(d>.05){const s=Math.min(d,v*dt);w.x+=dx/d*s;w.z+=dz/d*s;if(d>.15){w.sp=v;turn(w,Math.atan2(dx,dz),dt)}}
  w.sw=0;if(d<.15){const a=m.act?.t;turn(w,a<.42?Math.PI:-.35*side,dt,14);if(w.bag.length)deliverMarket(m,w.bag,true,w.x,w.z);if(a!==undefined)w.arm=a<.42?[-2.2*Math.sin(a/.42*Math.PI)-.3,-2.2*Math.sin(a/.42*Math.PI)-.3]:[-1.15-.3*a,-1.15-.3*a]}
 }else{w.sw=0;walk(w,door,z,v,dt)}
}
// The shop carrier keeps the counter stocked from the storage.
function carryStep(w,dt){
 const m=markets.m1,s=stores.st1;w.sp=0;if(!m||!s)return;w.dt=dt;
 if(w.job=='fetch'){if(fromStore(w,s))w.job=''}
 // The plank shop takes no logs: a carrier who still holds some from before brings them back.
 else if(w.bag.some(i=>i=='log')){if(w.bag[w.bag.length-1]!='log')w.bag.sort((a,b)=>a=='log'?1:b=='log'?-1:0);visit(w,s.x+.8,s.z+.3,dt,.09,()=>w.bag[w.bag.length-1]=='log'&&putIn(s,w))}
 else if(w.bag.length)toCounter(w,m);
 else{const it=restock(m,s,12);
  if(it){w.job='fetch';w.it=it}
  else if(walk(w,s.x-2.6-w.no*1.1,s.z+.7,paceOf(w),dt)<.6){w.sp=0;turn(w,-.4,dt)}}
}
// While the player walks, a tree cutter on the same land may drive the player's vehicle. The player gets it back by walking up to it.
let driver=null;
function giveBack(){if(!driver)return;driver.car=null;driver.in=false;driver=null}
function lendVehicle(){
 if(driver||!veh||S.ride||P.cool>0||hyp(P.x-S.vx,P.z-S.vz)<4)return;
 const at=plotAt(S.vx,S.vz);let b=null,bd=1e9;
 for(const w of crew)if(cutsTrees(w.id)&&!w.car&&fields[w.src]?.d.plot==at){const d=hyp(w.x-S.vx,w.z-S.vz);if(d<bd){bd=d;b=w}}
 if(b){driver=b;b.car=veh;b.in=false}
}
function driveStep(w,dt){
 const m=w.car,F=fields[w.src],shared=w==driver;w.sp=0;w.sw=0;
 if(!w.in){if(walk(w,m.position.x,m.position.z,paceOf(w),dt)<1.6){w.in=true;w.x=m.position.x;w.z=m.position.z}return}
 // Stop for the player, who may want to get in.
 if(shared&&hyp(P.x-w.x,P.z-w.z)<3.2)return;
 const n=nextTree(w,F);
 if(w.wait>0)w.wait-=dt;
 else if(n)walk(w,n.x,n.z,4.6*(1+.05*up('crewsp'))*crewMul(),dt);
 if(n)for(const q of F.ns)if(q.hp>0&&hyp(q.x-w.x,q.z-w.z)<1.2+m.d.w*.35&&!(groundOf(w.src)[q.i]>=PILE)){w.wait=.3;dropCut(w,q,harvest(q,q.hp))}
 m.position.set(w.x,0,w.z);m.rotation.y=w.ry;if(n)m.drum.rotation.x+=dt*12;
 if(shared){S.vx=w.x;S.vz=w.z}
}
function nextTree(w,F){
 if(w.n&&w.n.hp>0)return w.n;
 if(w.n&&w.n.cl==w)w.n.cl=null;w.n=null;
 if(groundN(w.src)>=groundCap(w.src))return null;
 let b=null,bd=1e9;const g=groundOf(w.src);
 for(const n of F.ns)if(n.hp>0&&(!n.cl||n.cl==w)&&!(g[n.i]>=PILE)){const d=hyp(n.x-w.x,n.z-w.z);if(d<bd){bd=d;b=n}}
 if(b)b.cl=w;return w.n=b}
function dropCut(w,n,y){if(!y)return;n.cl=null;lay(w.src,n.i,y);const[x,z]=pileAt(n);for(let i=0;i<y;i++)fly(n.f.d.item,n.x,1,n.z,()=>[x,FOOD.has(n.f.d.item)?.45:.2,z],null,.3)}
// A gatherer only cuts and picks. Wood and stone stay on the ground, food goes into baskets.
function gatherStep(w,dt){
 const F=fields[w.src];w.sp=0;if(!F)return;if(w.sw>0)w.sw-=dt*2.2;
 while(w.bag.length){w.bag.pop();lay(w.src,0,1)}
 if(w.car)return driveStep(w,dt);
 const n=nextTree(w,F);if(!n)return;
 if(hyp(n.x-w.x,n.z-w.z)>1.25)return void walk(w,n.x,n.z,paceOf(w),dt);
 turn(w,Math.atan2(n.x-w.x,n.z-w.z),dt);
 if(w.sw<=0){w.sw=1;dropCut(w,n,harvest(n,F.d.hp/3.5*(1+.2*up('crewaxe'))*(1+.1*lessons(w))*crewMul()))}
}
// A maker only runs the machine.
function makeStep(w,dt){
 const o=stations[w.src];w.sp=0;if(!o)return;
 while(w.bag.length){const it=w.bag.pop();if(it==o.d.out)o.s.out++;else o.s.in[it]=(o.s.in[it]||0)+1}
 if(walk(w,o.cx,o.cz+2.5,paceOf(w),dt)<.6){w.sp=0;turn(w,Math.PI,dt);w.sw=o.busy?w.sw>0?w.sw-dt*1.6:1:0}else w.sw=0;
}
// A carrier looks for the best pile in their own land: beside a plant, at a machine, or logs the mill can use.
const haulLoad=w=>2*loadOf(w)+4;
// Grain that a mill or kitchen is short of goes first; grain nobody needs waits.
// The same goes for anything a machine has run out of, and for stone and bricks a building waits for. Now and then the other piles get a turn.
const grainPull=it=>!GRAIN.includes(it)?wanted(it)>0?2.2:makersFor(it).some(q=>(q.s.in[it]||0)<q.d.in[it]*2)&&Math.random()<.75?1.6:1:makersFor(it).some(q=>(q.s.in[it]||0)<capIn(q,it)*.4)?2.5:.4;
function findLoad(w){
 const C=haulLoad(w)-w.bag.length,only=w.bag[0];let b=null,bs=0;
 const mates=crew.filter(q=>q!=w&&q.job&&q.job.x!==undefined),busy=k=>new Set(mates.filter(q=>q.job.k==k).map(q=>q.job.i));
 const offer=(it,n,x,z,take,bonus=1,k,i)=>{if(mates.some(q=>q.job.x==x&&q.job.z==z))bonus*=.3;if(only&&(only!=it||hyp(x-w.x,z-w.z)>7))return;const s=Math.min(n,C)*bonus/(2+hyp(x-w.x,z-w.z)/4);if(s>bs&&(it!='log'&&it!='plank'&&!STORES.st8.only.includes(it)?outlet(it):dropFor(w,it))){bs=s;b={it,x,z,take,k,i}}};
 for(const k in fields)if(HAULS[w.id].includes(fields[k].d.plot)){const q=nearPile(k,w.x,w.z,busy(k))||nearPile(k,w.x,w.z);if(q)offer(fields[k].d.item,groundN(k),q.x,q.z,()=>lift(k,q.i)&&[q.x,.4,q.z],grainPull(fields[k].d.item),k,q.i)}
 for(const k in stations){const o=stations[k];if(!o.d.in&&!o.d.boats||!HAULS[w.id].includes(o.d.plot)||o.s.out<1||o.s.out<3&&o.busy||o.d.out=='feed'&&S.own.feeder&&o.s.out<capOut(o))continue;if(!(o.took<=time))o.took=time;
  // A small load is not passed over forever: the longer it waits, the sooner somebody comes.
  offer(o.d.out,o.s.out,o.ox+.9,o.oz+.3,()=>o.s.out>0&&(o.took=time,o.s.out--,[o.ox,.8,o.oz]),(1+o.s.out/capOut(o))*(1+Math.min(5,Math.max(0,time-o.took-20)/20)))}
 const m=stations.sawmill,s=stores.st1;
 if(w.id=='keeph'&&m&&s&&w.bag.length<capIn(m,'log')&&(m.s.in.log||0)<capIn(m,'log')*.4&&spareWood('log')>0)offer('log',spareWood('log'),s.tx-.6,s.z+.3,()=>w.bag.length<capIn(m,'log')&&spareWood('log')>0&&(--s.s.it.log||delete s.s.it.log,[s.cx,1,s.cz+.8]),2);
 // Grain kept in the barn goes to a mill or kitchen that runs low.
 const g=stores.st6;
 // A wood storage filling up with logs would leave no room for planks, so the storage keeper takes some to the mill.
 {const y=stores.st1,q=stations.sawmill;if(w.id=='keeph'&&y&&q&&(y.s.it.log||0)>storeCap(y)*.55&&(q.s.in.log||0)<capIn(q,'log')*.6)offer('log',y.s.it.log,y.tx-.6,y.z+.2,()=>y.s.it.log>0&&(--y.s.it.log||delete y.s.it.log,[y.cx,1,y.cz+.8]),3)}
 // What nobody needs for building leaves the big warehouses. Wood stays there for the transport workers.
 const h=stores[EMPTIES[w.id]];
 const left=it=>Math.min(h.s.it[it]||0,-wanted(it))-(h.id=='st8'&&it!='clay'?Math.floor(storeCap(h)*STONE_KEEP):0);
 if(h)for(const it in h.s.it)if(it!='log'&&it!='plank'&&left(it)>0&&(inShops(it)||makersFor(it).some(q=>(q.s.in[it]||0)<capIn(q,it)*.6)))offer(it,left(it),h.tx-.6,h.z+.2,()=>left(it)>0&&(--h.s.it[it]||delete h.s.it[it],[h.cx,1,h.cz+.8]),.8);
 if(g&&HAULS[w.id].includes('wheat'))for(const it in g.s.it)if(makersFor(it).some(q=>(q.s.in[it]||0)<q.d.in[it]*2))offer(it,g.s.it[it],g.tx-.6,g.z+.2,()=>g.s.it[it]>0&&(--g.s.it[it]||delete g.s.it[it],[g.cx,1,g.cz+.8]),1.3);
 return b}
function haulStep(w,dt){
 const v=paceOf(w)*1.35;w.sp=0;w.sw=0;
 if(w.mode=='put')return deliver(w,v,dt);
 if(w.bag.length>=haulLoad(w)){w.mode='put';w.to=w.job=null;return}
 if(!w.job){if((w.wait-=dt)>0)return;w.job=findLoad(w);if(!w.job){if(w.bag.length){w.mode='put';w.to=null}else w.wait=.5;return}}
 const j=w.job;
 if(walk(w,j.x,j.z,v,dt)<.6){w.sp=0;if((w.t-=dt)<=0){w.t=.09;const at=j.take();if(at){w.bag.push(j.it);fly(j.it,...at,()=>[w.x,1.2,w.z],null,.26)}else w.job=null}}
}
// Put the load down piece by piece at a factory, a storage or a counter.
function deliver(w,v,dt){
 if(!w.bag.length){w.mode='get';w.job=null;w.wait=0;return}
 const it=w.bag[w.bag.length-1];if(!w.to)w.to=dropFor(w,it);if(!w.to){if(it=='log'&&(w.stay=(w.stay||0)+dt)>3){w.stay=0;logsBack(w,w.bag.filter(i=>i=='log').length)}return}w.stay=0;const o=w.to.o,y=w.to.y;
 if(walk(w,w.to.x+(w.to.m?1.4:-.6),w.to.z+.3,v,dt)>=.6)return;
 w.sp=0;if((w.t-=dt)>0)return;w.t=.1;
 if(y){if(fitsIn(y,it)&&takes(y,it)){w.bag.pop();y.s.it[it]=(y.s.it[it]||0)+1;fly(it,w.x,1.2,w.z,()=>[y.cx,1,y.cz],null,.28)}else w.to=null}
 else if(o){if((o.s.in[it]||0)<capIn(o,it)&&o.d.in[it]){w.bag.pop();o.fed=time;o.s.in[it]=(o.s.in[it]||0)+1;fly(it,w.x,1.2,w.z,()=>[o.ix,.6,o.iz],null,.25)}else w.to=null}
 else deliverMarket(w.to.m,w.bag,true,w.x,w.z);
}
// An animal keeper carries what the animals make.
function penStep(w,dt){
 const o=stations[w.src],C=loadOf(w),v=paceOf(w);w.sp=0;if(!o)return;
 if(w.mode=='put')return deliver(w,v,dt);
 if(w.bag.length>=C){w.mode='put';w.to=null;return}
 if(walk(w,o.ox+.9+w.no*.8,o.oz+.3,v,dt)>=.6)return;
 w.sp=0;if((w.t-=dt)>0)return;w.t=.14;
 if(takeFrom(o,w,C))w.wait=0;else if((w.wait+=.14)>3.5&&w.bag.length){w.mode='put';w.to=null;w.wait=0}
}
// Managers and rent collectors walk from place to place.
function roundStep(w,dt){w.sp=0;w.wait-=dt;if(!w.go||hyp(w.go[0]-w.x,w.go[1]-w.z)<.6){if(w.wait<0){const a=Object.keys(stations).filter(k=>STATIONS[k].ride&&(STATIONS[k].ride=='house')==(w.src=='*rent')&&k!='ufo'&&!STATIONS[k].host),o=stations[a[Math.random()*a.length|0]];if(o)w.go=[o.ox+2.4,o.oz];w.wait=6}}else walk(w,w.go[0],w.go[1],3,dt)}
// ---------- Egg village team ----------
const takeOut=(o,it,w)=>{if(!(o.s.it[it]>0))return false;if(!--o.s.it[it])delete o.s.it[it];w.bag.push(it);fly(it,o.cx+rnd(-2,2),1,o.cz+.8,()=>[w.x,1.2,w.z],null,.26);return true};
const putIn=(o,w)=>{const it=w.bag.pop();o.s.it[it]=(o.s.it[it]||0)+1;fly(it,w.x,1.2,w.z,()=>[o.cx,1,o.cz],null,.28);return true};
const idleAt=(w,x,z,dt)=>{if(walk(w,x,z,paceOf(w),dt)<.6){w.sp=0;turn(w,.3,dt)}};
// The egg shop carrier takes eggs out of the egg storage to the hotel kitchen, the egg shop and the bicycles.
function eggNeed(w,only){
 const o=stores.st2.s.it,k=stations.kitchen,m=markets.m7,b=markets.m9,mate=t=>crew.some(q=>q!=w&&q.src=='*eggs'&&q.job&&q.job.t==t),has=i=>only?i==only:o[i]>0;
 const L=[],any=only||((o.egg||0)>=(o.duckegg||0)?'egg':'duckegg');
 if(k&&!mate('k')){const i=Object.keys(k.d.in).filter(i=>has(i)&&(k.s.in[i]||0)<capIn(k,i)*.6).sort((a,b)=>(k.s.in[a]||0)/k.d.in[a]-(k.s.in[b]||0)/k.d.in[b])[0];if(i)L.push({t:'k',it:i})}
 if(has(any)){if(m&&hasKeeper(m)&&onCounter(m)<18&&!mate('m'))L.push({t:'m',it:any});if(b&&S.own.rider&&onCounter(b)<14&&!mate('b'))L.push({t:'b',it:any})}
 // The kitchen, the shop and the bicycles take turns, so nobody goes without.
 const n=L.find(q=>'kmb'.indexOf(q.t)>'kmb'.indexOf(w.last))||L[0];if(n){w.last=n.t;return n}
 const i=any;if(!has(i))return null;
 if(b&&S.own.rider&&onCounter(b)<40&&(only||o[i]>6))return{t:'b',it:i};
 return only&&m&&hasKeeper(m)?{t:'m',it:i}:null}
function eggStep(w,dt){
 const o=stores.st2;w.sp=0;if(!o)return;w.dt=dt;const every=.09,v=2*loadOf(w);
 if(w.mode!='put'){
  if(!w.job){if((w.wait-=dt)>0)return;w.job=eggNeed(w,w.bag[0]);if(!w.job){w.wait=.6;return}if(w.bag.length){w.mode='put';return}}
  if(!w.job.ok){if(visit(w,o.tx-.6,o.z+.2,dt,every,()=>w.bag.length<v&&takeOut(o,w.job.it,w)))w.job.ok=1;return}
  if(w.bag.length)w.mode='put';else w.job=null;return}
 const k=stations.kitchen,t=w.job?.t;
 const done=!w.bag.length||(t=='k'?visit(w,k.ix-.4,k.iz+.3,dt,every,()=>{const it=w.bag[w.bag.length-1];if(!it||!((k.s.in[it]||0)<capIn(k,it)))return false;w.bag.pop();k.fed=time;k.s.in[it]=(k.s.in[it]||0)+1;fly(it,w.x,1.2,w.z,()=>[k.ix,.6,k.iz],null,.25);return true}):
  t?visit(w,markets[t=='m'?'m7':'m9'].x+1.4,markets.m7&&t=='m'?markets.m7.z+.3:markets.m9.z+.3,dt,every,()=>{if(!w.bag.length)return false;deliverMarket(markets[t=='m'?'m7':'m9'],w.bag,true,w.x,w.z);return true}):true);
 if(done){w.mode='get';w.job=null;w.wait=.2}
}
// A transport worker pulls a cart with materials from the storages to the next building sites.
const sitesToFill=()=>padsByPrice().filter(q=>NEEDS[q.p.id]).slice(0,4).map(q=>q.p.id);
const onTheWay=(id,it,w)=>crew.reduce((a,q)=>q!=w&&q.src=='*move'&&q.job&&q.job.id==id&&q.job.it==it?a+Math.max(q.bag.length,q.job.n):a,0);
function moveJob(w,it){
 for(const id of sitesToFill()){const n=needLeft(id);for(const i in n){if(it&&i!=it)continue;const left=n[i]-onTheWay(id,i,w);if(left<=0)continue;if(it)return{id,it:i,n:left};
  let b=null,bd=1e9;for(const k in stores){const o=stores[k];if(!(o.s.it[i]>0))continue;const d=hyp(o.x-w.x,o.z-w.z);if(d<bd){bd=d;b=o}}
  if(b)return{id,it:i,n:Math.min(left,2*haulLoad(w)),o:b}}}
 return null}
function moveStep(w,dt){
 w.sp=0;const v=paceOf(w)*1.3;
 if(w.mode=='put'){
  if(!w.bag.length){w.mode='get';w.job=null;w.wait=.2;return}
  const it=w.bag[w.bag.length-1],p=w.job&&pads[w.job.id];
  if(!p||!needLeft(w.job.id)[it]){w.job=null;if((w.wait-=dt)>0)return;w.wait=.6;w.job=moveJob(w,it);
   if(!w.job){const o=storeFor(w.x,w.z,it);if(o)w.job={back:o};else return}if(!w.job.back)return}
  if(w.job.back){const o=w.job.back;w.wait=0;if(walk(w,o.x,o.z+.3,v,dt)<.6){w.sp=0;if((w.t-=dt)<=0){w.t=.08;if(storeN(o)<storeCap(o)&&takes(o,it))putIn(o,w);else w.job=null}}return}
  if(walk(w,p.x+1.2,p.z+2.3,v,dt)<.8){w.sp=0;if((w.t-=dt)<=0){w.t=.08;const id=p.id;w.bag.pop();(S.given[id]=S.given[id]||{})[it]=(S.given[id][it]||0)+1;fly(it,w.x,1.1,w.z,()=>[p.x,.1,p.z],null,.28);
   const left=needLeft(id);if(!left[it]||!w.bag.length||w.bag.length%5==0)padFace(p);
   if(!Object.keys(left).length&&p.cost-(S.paid[id]||0)<.01)acquire(id)}}
  return}
 if(!w.job){
  if((w.wait-=dt)<=0){w.wait=.7;w.job=w.bag.length?null:moveJob(w);if(w.bag.length)w.mode='put'}
  if(!w.job){const s=stores.st1;if(s)idleAt(w,s.tx+2.6,s.z+.4-w.no*1.3,dt);return}}
 const j=w.job,o=j.o;
 // The player may have supplied this site while the cart was walking to storage.
 if(!pads[j.id]||!needLeft(j.id)[j.it]){w.job=null;if(w.bag.length)w.mode='put';return}
 if(walk(w,o.tx+.7,o.z+.2,v,dt)<.6){w.sp=0;if((w.t-=dt)<=0){w.t=.08;if(!(w.bag.length<j.n&&takeOut(o,j.it,w))){if(w.bag.length)w.mode='put';else w.job=null}}}
}
// Road builders lay planks from the wood storage, land after land.
let roadPlan={k:null};
// They finish one land before they start the next: the one you are in, or the closest to you.
function nextRoad(){
 if(roadPlan.k&&S.own[roadPlan.k]&&roadN(roadPlan.k)<ROAD.length)return roadPlan.k;
 const here=plotAt(P.x,P.z)||'village',L=Object.keys(PLOTS).filter(k=>S.own[k]&&roadN(k)<ROAD.length).map(k=>[plotDist(here,k),k]).filter(q=>q[0]<99).sort((a,b)=>a[0]-b[0]);
 roadPlan={k:L.length?L[0][1]:null};roadPart=0;return roadPlan.k}
// A building site comes first, but road builders may always take a few planks from a storage that has some.
const roadWood=()=>{const n=stores.st1?.s.it.plank||0;return Math.max(Math.min(n,spareWood('plank')),n>=10?10:0)};
const swing=(w,dt)=>{w.sp=0;if((w.sw||0)<=0)w.sw=1};
// With every road laid they walk the roads near you and nail down loose boards.
function mendStep(w,dt){
 const k=plotAt(P.x,P.z)||'village',[x,z]=pc(k);w.note='Mending the road';
 if(!w.fix||w.fix.k!=k)w.fix={k,i:(w.no*7+3)%ROAD.length,t:0};const[a,b]=ROAD[w.fix.i];
 if(walk(w,x+a*2+.5,z+b*2+.5,paceOf(w)*.8,dt)>1.2&&(w.wait+=dt)<14)return;w.wait=w.wait>=14?0:w.wait;swing(w,dt);
 if((w.t-=dt)<=0){w.t=.7;burst('dust',w.x,.2,w.z,3,1);if(near(look.x,look.z,w.x,w.z,9,9))sfx('hammer')}
 if((w.fix.t+=dt)>5){w.fix={k,i:(w.fix.i+5)%ROAD.length,t:0};w.wait=0}
}
function roadStep(w,dt){
 const s=stores.st1,k=nextRoad(),[yx,yz]=pc('village');w.sp=0;w.dt=dt;w.note='';if(w.sw>0)w.sw-=dt*2.4;
 if(!k)return mendStep(w,dt);
 if(!s||!w.bag.length&&w.mode!='load'&&roadWood()<1){w.note='Waiting for planks';return idleAt(w,yx-8+w.no*1.2,yz+1.9,dt)}
 if(!w.bag.length&&w.mode!='load'){w.mode='load';w.want=Math.min(2*loadOf(w)+4,Math.max(roadWood(),1))}
 if(w.mode=='load'){w.note='Fetching planks';if(visit(w,s.tx-.9,s.z+.4,dt,.08,()=>w.bag.length<w.want&&takeOut(s,'plank',w)))w.mode='';return}
 const[x,z]=pc(k),[a,b]=ROAD[roadN(k)],X=x+a*2,Z=z+b*2,side=w.no%2?-1:1,sx=b?.95*side:0,sz=b?0:1.05*side;w.note='On the way to the road';
 // They work from beside the piece. A board behind a building is laid from as close as they can get.
 const spot=k+roadN(k);if((w.spot!=spot||hyp(X-w.x,Z-w.z)>5.5)&&hyp(X+sx-w.x,Z+sz-w.z)>.5&&walk(w,X+sx,Z+sz,paceOf(w)*1.2,dt)>.5&&!(hyp(X-w.x,Z-w.z)<5.5&&(w.wait+=dt)>2))return;w.wait=0;w.spot=spot;
 w.note='Building the road';turn(w,Math.atan2(X-w.x,Z-w.z),dt);swing(w,dt);
 if(!roadSite){roadSite=mesh(ROAD_SITE);world.add(roadSite)}roadSite.position.set(X,0,Z);roadSite.rotation.y=b?H:0;siteT=time;
 if((w.t-=dt)>0)return;w.t=.5/(1+.12*mkL('yard'));
 // One plank makes two boards.
 const d=-.75+roadPart*.5,bx=X+(b?0:d),bz=Z+(b?d:0);if(roadPart%2==0){w.bag.pop();fly('plank',w.x,1.1,w.z,()=>[bx,.1,bz],null,.25)}
 burst('dust',bx,.2,bz,4,1.4);if(near(look.x,look.z,X,Z,14,14))sfx('hammer');
 if(++roadPart>=ROAD_BOARDS){roadPart=0;S.road[k]=roadN(k)+1}drawRoads();
 if(roadN(k)>=ROAD.length){news.tell('road',{n:PLOTS[k].n});ticker('The road in '+PLOTS[k].n+' is ready. Everyone walks faster')}
}
// ---------- Hotel guests ----------
// A guest checks in with the host or the player, stays in a room behind a lit window, then pays and goes home.
// After each stay the room must be cleaned, by the room cleaner or by the player.
const GUEST_WEAR=[[0xd8573f,'straw',0xf2b98c,0x46505e],[0x57a773,'cap',0x8f5a3a,0x155079],[0x9a6bd0,'beanie',0xc98a5e,0x38548b],[0xf2b61c,'straw',0xe6a878,0x723d2c],[0x3f8fd0,'cap',0x99553d,0x494676]];
let guests=[],guestT=4,cleanT=0;
const roomPrice=()=>NIGHT*(1+.12*mkL('m8'))*priceMul();
const deskAt=m=>[m.cx-3.75,m.z],doorAt=m=>[m.cx-3.15,m.cz-.1];
const atRooms=(m,e=P)=>(e!==P||!watching())&&near(e.x,e.z,...deskAt(m),1.35,1.2);
function fitRooms(m){
 const n=ROOMS[m.look];while(S.rooms.length<n)S.rooms.push({s:0,t:0});S.rooms.length=n;
 m.lights=hotelWindows(m.look).map(([x,y,z,w,h])=>{const q=new T.Mesh(new T.BoxGeometry(w*.86,h*.86,.05),new T.MeshBasicMaterial({color:0xffcf4a}));q.position.set(x,y,z+.12);m.body.add(q);return q});
}
function addGuest(x,z,mode){
 const c=GUEST_WEAR[Math.random()*GUEST_WEAR.length|0],o=person(...c);o.add(mesh(SUITCASE));world.add(o);
 const w={o,x,z,ry:0,r:.3,w:rnd(0,6),sw:0,sp:0,mode,wait:0,k:mode=='leave'?.05:1,bag:[]};guests.push(w);return w}
// They come over the bridge once it is there, and along the path from the farm before that.
const guestGate=()=>{const[x,z]=pc('village');return S.own.bridge?[x+.9,z+PD/2-.7,1]:[x+.7,z-PD/2+.7,0]};
function guestStep(dt){
 const m=markets.m8;if(!m)return;
 const[gx,gz,over]=guestGate(),[dx,dz]=doorAt(m),[mx,mz]=deskAt(m),far=pc('village')[1]+TOWN;
 S.rooms.forEach((q,i)=>{if(q.s==1&&(q.t-=dt)<=0){
   q.s=2;q.t=0;const g=addGuest(dx,dz,'leave'),v=roomPrice(),mine=!hasKeeper(m);
   // Breakfast comes with the room, if there is a meal on the counter.
   const lot=m.goods.length&&m.goods[0];let sum=v;if(lot){sum+=lot.price;recordSale(lot.it,1);if(!--lot.n)m.goods.shift();g.happy=1.6}
   stat('guests');earn(sum,!mine);if(!mine)credit('village',sum);
   if(near(P.x,P.z,m.x,m.z,16,16)){floater('+'+fmt(sum)+' for the room',dx,3,dz);sfx('coin');fly('coin',dx,1.4,dz,()=>[mine?P.x:m.cx,1.4,mine?P.z:m.cz],null,.4)}
   if([1,100,1000,10000].includes(S.stat.guests))news.tell('guest',{c:S.stat.guests})}
  if(m.lights?.[i])m.lights[i].visible=q.s==1});
 const coming=guests.filter(g=>g.mode!='leave'&&g.mode!='off').length;
 if((guestT-=dt)<0){guestT=rnd(5,10);if(coming<2&&S.rooms.filter(q=>!q.s).length>coming)addGuest(gx,over?gz+17:gz,over?'bridge':'come')}
 // The player makes a room ready while standing on the mat.
 if(atRooms(m)&&S.rooms.some(q=>q.s==2)&&$('sheet').hidden){if((cleanT+=dt)>2){cleanT=0;S.rooms.find(q=>q.s==2).s=0;floater('Room ready',P.x,2.8,P.z);sfx('drop');burst('dust',dx,.8,dz,6,1.6)}}else cleanT=0;
 let line=0;
 for(let i=0;i<guests.length;i++){const g=guests[i];g.sp=0;if(g.happy>0)g.happy-=dt;
  if(g.mode=='bridge'||g.mode=='off'){const to=g.mode=='off'?far:gz,d=to-g.z;g.z+=Math.sign(d)*Math.min(Math.abs(d),3.4*dt);g.sp=3.4;turn(g,d>0?0:Math.PI,dt);if(Math.abs(d)<.1||g.mode=='off'&&g.z>gz+20){if(g.mode=='off')g.gone=1;else g.mode='come'}}
  else if(g.mode=='come'){const n=line++;if(walk(g,mx-n*1.1,mz+.2+n*.5,3.2,dt)<.5){g.sp=0;turn(g,Math.PI*.8,dt);
    if(n==0){const free=S.rooms.find(q=>!q.s);if(free&&(keeper(m)||atRooms(m)||atShop(m))){if((g.wait+=dt)>1.2){g.mode='enter';g.room=free;free.s=3}}else if(!keeper(m)&&(g.ask=(g.ask||0)-dt)<=0&&near(P.x,P.z,mx,mz,9,9)){g.ask=7;floater('Stand here to welcome guests',mx,3.1,mz,1)}}}}
  else if(g.mode=='enter'){if(walk(g,dx,dz,3,dt)<.5||(g.wait+=dt)>9){g.k-=dt*4;if(g.k<=0){g.room.s=1;g.room.t=rnd(...STAY);g.gone=1}}}
  else if(g.mode=='leave'){g.k=Math.min(1,g.k+dt*4);if(walk(g,gx,gz,3.2,dt)<.6){if(over)g.mode='off';else if((g.k-=dt*8)<=0)g.gone=1}}}
 for(let i=guests.length;i--;)if(guests[i].gone){guests[i].o.removeFromParent();disposeModel(guests[i].o);guests.splice(i,1)}
}
function drawGuests(dt){for(const g of guests){g.o.visible=near(look.x,look.z,g.x,g.z,30,34);if(!g.o.visible)continue;pose(g.o,g,dt,0);g.o.scale.setScalar(Math.max(.01,g.k));if(g.happy>0)put('heart',g.x,2.1+(1.6-g.happy)*.5,g.z,.22,1,-.65)}}
// The room cleaner only cleans rooms.
function cleanStep(w,dt){
 const m=markets.m8;w.sp=0;w.sw=0;if(!m)return;const[dx,dz]=doorAt(m);
 if(w.away){if((w.wait-=dt)>0)return;w.away=false;const q=S.rooms.find(q=>q.s==2);if(q){q.s=0;if(near(P.x,P.z,dx,dz,9,9))sfx('drop')}return}
 if(!S.rooms.some(q=>q.s==2))return idleAt(w,dx-1.7,dz+1.2,dt);
 if(walk(w,dx,dz,paceOf(w),dt)<.5){w.sp=0;w.away=true;w.wait=4/(1+.05*up('crewsp'))}
}
// A bicycle rider fills the box at the station, rides over the bridge to the main town, sells there and comes back.
const TOWN=38;
function bikeStep(w,dt){
 const m=markets.m9,[vx,vz]=pc('village'),v=7*(1+.08*up('crewsp'))*crewMul()*mgrMul('village'),gate=vz+PD/2-.7,lane=w.no*.7-.6,full=12+2*up('crewbag')+2*mkL('m9');w.sp=0;w.sw=0;if(!m)return;
 const along=(to)=>{const d=to-w.z,s=Math.min(Math.abs(d),v*dt);w.x+=(vx+lane-w.x)*Math.min(1,dt*6);w.z+=Math.sign(d)*s;w.sp=v;turn(w,d>0?0:Math.PI,dt);return Math.abs(d)<.1};
 if(w.mode=='town'){if((w.wait-=dt)>0)return;
  if(w.bag.length){let sum=0;for(const it of w.bag){const q=worth(it)*priceMul()*m.d.x*hot(it);sum+=q;credit(ORIGIN[it]||'home',q);recordSale(it,1)}w.bag.length=0;earn(sum,1);w.won=sum}w.mode='home';w.away=false;return}
 if(w.mode=='home'){if(!along(gate))return;w.mode='get';if(w.won&&near(P.x,P.z,w.x,w.z,16,18)){floater('+'+fmt(w.won)+' from town',w.x,2.9,w.z);sfx('coin')}w.won=0;return}
 if(w.mode=='over'){if(along(vz+TOWN)){w.mode='town';w.away=true;w.wait=5}return}
 if(w.mode=='go'){if(walk(w,vx+lane,gate,v,dt)<.5)w.mode='over';return}
 if(walk(w,m.x+1.9+w.no*.9,m.z+.5,v,dt)>=.6)return;
 w.sp=0;turn(w,.4,dt);if((w.t-=dt)>0)return;w.t=.12;
 const lot=m.goods[0];if(lot&&w.bag.length<full){w.bag.push(lot.it);if(!--lot.n)m.goods.shift();fly(lot.it,m.cx,1.4,m.cz+1.1,()=>[w.x,1.1,w.z],null,.24);w.wait=0;return}
 w.wait+=.12;if(w.bag.length>=full||w.bag.length&&w.wait>4){w.mode='go';w.wait=0}
}
// ---------- Grain land team ----------
// The animal feeder takes feed from the feed mill to the troughs, the emptiest one first.
function feedStep(w,dt){
 const o=stations.feedmill,v=haulLoad(w),pace=paceOf(w)*1.3;w.sp=0;w.sw=0;if(!o)return;
 const mates=new Set(crew.filter(q=>q!=w&&q.src=='*feed'&&q.job).map(q=>q.job.pen));
 const next=()=>{let b=null,bs=FEED_CAP*.7;for(const k in stations){const q=stations[k];if(!eats(q)||mates.has(k))continue;const f=q.s.fd||0;if(f<bs-.5||b&&Math.abs(f-bs)<=.5&&hyp(q.ox-w.x,q.oz-w.z)<hyp(b.ox-w.x,b.oz-w.z)){bs=f;b=q}}return b};
 if(w.mode!='put'){
  if(!w.bag.length&&!next())return idleAt(w,o.ox+2.4,o.oz+.6,dt);
  if(walk(w,o.ox+1.2+w.no*.8,o.oz+.4,pace,dt)>=.6)return;w.sp=0;if((w.t-=dt)>0)return;w.t=.12;
  if(takeFrom(o,w,v))w.wait=0;else if(w.bag.length&&(w.bag.length>=v||(w.wait+=.12)>2)){w.mode='put';w.job=null}
  return}
 if(!w.bag.length){w.mode='get';w.job=null;w.wait=0;return}
 if(!w.job){const q=next();if(!q)return idleAt(w,o.ox+2.4,o.oz+.6,dt);w.job={pen:q.id}}
 const q=stations[w.job.pen];if(!q||(q.s.fd||0)>FEED_CAP-1){w.job=null;return}
 if(walk(w,q.ox-1.9,q.oz+.4,pace,dt)>=.6)return;w.sp=0;turn(w,Math.PI,dt);if((w.t-=dt)>0)return;w.t=.14;giveFeed(q,w);
}
// ---------- Transport yard ----------
// The garage loader wheels cold food from the storage next door to the garage counter.
function loadStep(w,dt){
 const rail=w.id=='trainload',sea=w.id=='shipload',o=stores[sea?'st10':rail?'st9':'st7'],m=markets[sea?'m31':rail?'m27':'m12'];w.sp=0;w.sw=0;if(!o||!m)return;
 if(w.bag.length&&w.mode=='put'){if(visit(w,m.x+1.5+w.no*.8,m.z+.3,dt,.1,()=>{deliverMarket(m,w.bag,true,w.x,w.z);return true})&&!w.bag.length)w.mode='get';return}
 const best=onCounter(m)<(sea?260:140)&&Object.keys(o.s.it).filter(i=>o.s.it[i]>0&&!(rail&&RAIL_KEEP.includes(i))).sort((a,b)=>o.s.it[b]-o.s.it[a])[0];
 if(!best&&!w.bag.length)return idleAt(w,o.tx+2.2,o.z+.6+w.no,dt);
 w.mode='get';if(visit(w,o.tx-.5+w.no*.8,o.z+.2,dt,.08,()=>w.bag.length<haulLoad(w)&&!!best&&takeOut(o,best,w)))w.mode='put';
}
// The fuel attendant stays at the pumps. Vehicles stop only while someone is there to help them.
const atPumps=e=>{const o=builds.fuel;return !!o&&near(e.x,e.z,o.x,o.z+2.9,3.6,1.8)},fuelOpen=()=>atPumps(P)||crew.some(w=>w.src=='*pump'&&atPumps(w));
const pumping=()=>crew.find(w=>w.src=='*van'&&w.mode=='fuel'&&w.at);
function pumpStep(w,dt){const o=builds.fuel;w.sp=0;w.sw=0;if(!o)return;const v=pumping();if(walk(w,v?clamp(v.x+1.3,o.x-3,o.x+3):o.x+2.6,o.z+2.3,paceOf(w),dt)<.5){w.sp=0;turn(w,v?Math.atan2(v.x-w.x,v.z-w.z):.3,dt)}}
// The water keeper stays at the tower. The sprinklers run only while someone is there.
const atTower=e=>{const o=builds.wtower;return !!o&&near(e.x,e.z,o.x,o.z+3,3.2,1.8)},watering=()=>!!builds.wtower&&(atTower(P)||crew.some(w=>w.src=='*water'&&atTower(w)));
function waterStep(w,dt){const o=builds.wtower;if(w.sw>0)w.sw-=dt*1.2;w.sp=0;if(o&&walk(w,o.x+.5,o.z+2.4,paceOf(w),dt)<.5){w.sp=0;turn(w,Math.PI,dt);if(w.sw<=0)w.sw=1}}
// The solar keeper stays at the batteries. Every factory works faster while someone is there.
const atSolar=e=>{const o=builds.solar;return !!o&&near(e.x,e.z,o.x,o.z+3,3.2,1.8)},powered=()=>!!builds.solar&&(atSolar(P)||crew.some(w=>w.src=='*solar'&&atSolar(w)));
function solarStep(w,dt){const o=builds.solar;w.sw=0;w.sp=0;if(o&&walk(w,o.x+.7,o.z+2.4,paceOf(w),dt)<.5){w.sp=0;turn(w,Math.PI,dt)}}
// ---------- The company town ----------
// The headquarters: while the player or the director is at the desk, everything sells for more.
const atDesk=e=>{const o=builds.hq;return !!o&&near(e.x,e.z,o.x,o.z+3,3,1.7)},leading=()=>!!builds.hq&&(atDesk(P)||crew.some(w=>w.src=='*desk'&&atDesk(w)));
function deskStep(w,dt){const o=builds.hq;w.sw=0;w.sp=0;if(o&&walk(w,o.x+.75,o.z+2.5,paceOf(w),dt)<.5){w.sp=0;turn(w,-.25,dt)}}
// The farm tour waits for its guests, drives through a few lands, stops at each one and comes home. The wagon hangs on the tractor.
const HITCH=3.1,tourStops=()=>TOUR.stops[lookOf(stations.tour?.s.l||0)];
function tourPlan(){
 const out=[];let at='campland';const open=Object.keys(PLOTS).filter(k=>S.own[k]&&k!='campland');
 for(let i=0;i<tourStops();i++){const l=open.filter(k=>!out.includes(k)&&plotDist(at,k)<=2&&plotDist('campland',k)<=4);if(!l.length)break;out.push(at=l[Math.random()*l.length|0])}
 return out}
function tourStep(w,dt){
 const o=stations.tour;w.sp=0;w.sw=0;w.note='';if(!o)return;const[cx,cz]=pc('campland'),px=o.ox+2.2,pz=o.oz+1.75,v=5*(1+.05*up('crewsp'))*crewMul()*mgrMul('campland'),go=(x,z,k=.9)=>walk(w,x,z,v,dt)<k;
 if(!w.on){w.on=1;w.r=.8;w.x=px;w.z=pz;w.ry=H;w.tx=px-HITCH;w.tz=pz;w.mode='get';w.wait=0}
 if(w.mode=='get'){w.note='Guests are getting on';if(go(px,pz,.3)||hyp(w.x-px,w.z-pz)<.3){w.sp=0;turn(w,H,dt,4);if((w.wait+=dt)>9){w.stops=tourPlan();w.seen=0;w.wait=0;if(w.stops.length){w.mode='out';w.leg=0}}}}
 else if(w.mode=='out'){w.note='Leaving the camp';const q=[[cx+12.1,pz],[cx+12.1,cz-1.5],[cx+8,cz-1.5]][w.leg];if(go(...q))if(++w.leg>2){w.mode='tour';w.wait=0}}
 else if(w.mode=='tour'){const k=w.stops[w.seen];
  if(!k){w.mode='home';w.leg=0}
  else{const[x,z]=pc(k);w.note='Showing '+PLOTS[k].n;if(w.wait>0||go(x+.6,z+.6,1.2)){w.sp=0;if((w.wait+=dt)>TOUR.wait){w.wait=0;w.seen++}}}}
 else{w.note='Driving home';const q=[[cx+.4,cz+.4],[cx+.4,cz+PD/2-1.6],[px,pz]][w.leg];if(go(...q,w.leg>1?.35:.9))if(++w.leg>2){w.mode='get';w.wait=0;
   const sum=rideVal(o)*TOUR.pay*w.seen;earn(sum,1);credit('campland',sum);stat('tours');if(near(P.x,P.z,w.x,w.z,14,14)){floater('+'+fmt(sum)+' from the tour',w.x,3.2,w.z);sfx('coin')}}}
 const dx=w.x-w.tx,dz=w.z-w.tz,d=hyp(dx,dz);if(d>9||d<.01){w.tx=w.x-Math.sin(w.ry)*HITCH;w.tz=w.z-Math.cos(w.ry)*HITCH}else{w.tx=w.x-dx/d*HITCH;w.tz=w.z-dz/d*HITCH}
}
function drawTour(w){
 const o=w.o,g=o.wagon,l=lookOf(stations.tour?.s.l||0),s=Math.sin(w.ry),c=Math.cos(w.ry),dx=w.tx-w.x,dz=w.tz-w.z,on=w.mode=='get'?w.wait>2?(w.wait-2)*1.1|0:0:9,a=Math.atan2(-dx,-dz),bump=w.sp?Math.abs(Math.sin(time*11))*.03:0;
 o.position.set(w.x,bump,w.z);o.rotation.y=w.ry;g.position.set(dx*c-dz*s,-bump+(w.sp?Math.abs(Math.sin(time*9+1))*.03:0),dx*s+dz*c);g.rotation.y=a-w.ry;g.extra.forEach((m,i)=>m.visible=i<l);g.crowd.forEach((m,i)=>m.visible=i<on&&i<2+l);
 if(w.sp>2)for(let i=0;i<2;i++){const f=(time*1.6+i/2)%1;put('dust',w.tx-Math.sin(a)*(1.8+f*1.4),.2+f*.5,w.tz-Math.cos(a)*(1.8+f*1.4),f*4,(1-f)*.8)}
 if(w.mode=='tour'&&w.wait>0)for(let i=0;i<3;i++){const f=(w.wait/TOUR.wait+i/3)%1;put('heart',w.tx+(i-1)*.5,2.4+f*1.3,w.tz+(i%2-.5)*.6,0,.9*(1-f))}
}
// The camp fire crackles while guests sit around it. After dark there are fireworks behind the festival stage.
let emberT=0,boomN=-1;
const isDark=()=>{const f=(S.co.clock%300)/300;return f>.715&&f<.937},SHOW=2.6,isOpen=o=>!!o&&time-(o.open??-9)<3;
function townStep(dt){
 if((emberT-=dt)<0){emberT=rnd(.12,.7);const o=stations.camp;if(isOpen(o)&&near(look.x,look.z,o.cx,o.cz,9,9))sfx('ember')}
 const o=stations.stage;if(isOpen(o)&&isDark()){const n=Math.floor(time/SHOW-.42);if(n!=boomN){if(boomN>=0&&near(look.x,look.z,o.cx,o.cz,22,24))sfx('firework');boomN=n}}else boomN=-1;
 if(!island&&news.finale&&$('dlg').hidden&&$('sheet').hidden&&!relax&&!photo){news.finale=0;confetti(P.x,P.z,60);sfx('reveal');save();dialog('A business empire',(S.co.name||'Your company')+' is worth a billion. It all began with one axe and one tree. The whole valley is on the front page today.','Read the paper',()=>{tab='news';openSheet()},'Later',()=>{})}
}
function drawTown(){
 const o=stations.stage;
 if(isOpen(o)&&isDark()&&Math.abs(o.cx-look.x)<34&&Math.abs(o.cz-look.z)<34)for(let j=0;j<2;j++){const q=time/SHOW+j*.5,n=Math.floor(q),f=q-n,x=o.cx+Math.sin(n*2.4+j*3)*4.6,z=o.cz+.4,top=4.9+Math.sin(n*1.7+j)*.6;
  if(f<.42){const k=f/.42;put('spark',x,1+(top-1)*(1-(1-k)*(1-k)),z,0,.9)}
  else{const k=(f-.42)/.58,R=2.3*(1-Math.pow(1-k,3)),kind='flare'+(n+j)%3;for(let i=0;i<30;i++){const y=1-2*(i+.5)/30,a=i*2.4,r=Math.sqrt(1-y*y);put(kind,x+Math.cos(a)*r*R,top+y*R-k*k*1.3,z+Math.sin(a)*r*R,0,1.5*(1-k*k))}}}
 // The fountain on Company square.
 if(S.own.hqland){const[x,z]=pc('hqland');if(Math.abs(x-7-look.x)<30&&Math.abs(z-6-look.z)<32)for(let i=0;i<24;i++){const f=(time*.75+i*.37)%1,a=i*Math.PI/6+(i>11?.26:0),k=i>11?.62:1;put('bead',x-7+Math.cos(a)*1.9*f*k,2.5+f*2.1*k-f*f*4.1,z-6+Math.sin(a)*1.9*f*k,0,.55*(1-f*.4))}}
}
// Small sparks run along the cable, and dance above every factory that gets the power.
function drawPower(){
 if(!powered())return;const o=builds.solar;
 if(Math.abs(o.x-look.x)<34&&Math.abs(o.z-look.z)<34)for(let i=0;i<5;i++){const f=(time*.35+i/5)%1;put('spark',o.x-9.4+f*8,.35+Math.sin(f*9)*.08,o.z-1.2,time*3)}
 for(const k in stations){const q=stations[k];if(!q.d.in||!q.busy||Math.abs(q.cx-look.x)>24||Math.abs(q.cz-look.z)>26)continue;for(let i=0;i<2;i++){const a=time*2+i*Math.PI;put('spark',q.cx+Math.sin(a)*.5+1.9,4.1+Math.sin(time*3+i)*.12,q.cz+Math.cos(a)*.5,a)}}
}
// The train waits at the platform until it is loaded, rolls out over the sea to the main town, and comes back.
const trainCap=()=>Math.round((RAIL.cap+60*(WAGONS[lookOf(mkL('m27'))]-2))*(1+.1*up('crewbag')+.08*mkL('m27')));
function trainStep(w,dt){
 const m=markets.m27;w.sp=0;w.sw=0;if(!m)return;const[cx,cz]=pc('solarland'),stop=cx+RAIL.stop,far=cx+PW/2+RAIL.out-2;w.z=cz+RAIL.z;w.ry=H;
 if(!w.on){w.on=1;w.x=far;w.mode='home'}
 if(w.mode=='town'){if((w.wait-=dt)>0)return;
  let sum=0;for(const it of w.bag){const q=worth(it)*priceMul()*m.d.x*hot(it);sum+=q;credit(ORIGIN[it]||'home',q);recordSale(it,1)}w.bag.length=0;if(sum){earn(sum,1);stat('trips');w.won=sum}w.mode='home';w.away=false;w.v=0;return}
 if(w.mode=='go'||w.mode=='home'){
  // It starts and stops softly.
  const to=w.mode=='go'?far:stop,left=Math.abs(to-w.x),top=8*(1+.03*up('crewsp'))*crewMul()*mgrMul('solarland');w.v=w.mode=='go'?Math.min(top,(w.v||0)+dt*1.8):Math.min(top,Math.max(.5,left*.7));w.sp=w.v;
  const s=Math.min(left,w.v*dt);w.x+=Math.sign(to-w.x)*s;w.roll=(w.roll||0)+s;if(left-s>.05)return;w.v=0;w.sp=0;w.wait=w.mode=='go'?7:0;
  if(w.mode=='go'){w.mode='town';w.away=true;return}
  w.mode='get';if(w.won&&near(P.x,P.z,w.x-4,w.z,16,18)){floater('+'+fmt(w.won)+' from town',w.x-3,3.4,w.z);sfx('coin')}w.won=0;return}
 w.mode='get';w.x=stop;if((w.t-=dt)>0)return;w.t=.06;const cap=trainCap(),lot=m.goods[0];
 if(lot&&w.bag.length<cap){w.bag.push(lot.it);if(!--lot.n)m.goods.shift();fly(lot.it,m.cx,1.4,m.cz+1.1,()=>[w.x-.35-WAGON_STEP*(1+w.bag.length%2),1.2,w.z],null,.3);w.wait=0;return}
 w.wait+=.06;if(w.bag.length>=cap||w.bag.length>=cap*.4&&w.wait>6||w.bag.length&&w.wait>25){w.wait=0;w.v=0;w.mode='go';if(near(P.x,P.z,w.x,w.z,24,24))sfx('whistle')}
}
function drawTrain(w,dt){
 const n=WAGONS[lookOf(mkL('m27'))],o=w.o;o.position.set(w.x,.06+(w.sp?Math.abs(Math.sin((w.roll||0)*2.6))*.03:0),w.z);o.rotation.y=H;o.wagons.forEach((c,i)=>c.visible=i<n);
 const show=Math.min(w.bag.length,n*16);for(let i=0;i<show;i++){const it=w.bag[i],c=i%n,j=i/n|0,l=j/8|0,q=j%8;put(it,w.x-.35-WAGON_STEP*(c+1)+((q>>1)-1.5)*.62,.82+l*Math.min(.34,ITEMS[it].h*.85),w.z+(q%2-.5)*.66,H,.85)}
 if(w.sp>.4)for(let i=0;i<4;i++){const f=(time*.8+i/4)%1;put('dust',w.x+1.35-(w.mode=='go'?1:-1)*f*2.2,2.9+f*1.9,w.z+Math.sin(i*2+time)*.15,f*4,.6+f*1.5*(1-f)*2)}
}
// ---------- Boats and ships ----------
// Boats turn into their course, start softly and slow down before they arrive.
function sailTo(w,x,z,top,dt){
 const dx=x-w.x,dz=z-w.z,d=hyp(dx,dz);if(d<.12){w.x=x;w.z=z;w.v=0;w.sp=0;return true}
 const a=Math.atan2(dx,dz);turn(w,a,dt,2.4);w.v=Math.min(top,(w.v||0)+dt*2.6,Math.max(.6,d*.9))*(.35+.65*Math.max(0,Math.cos(a-w.ry)));
 const s=Math.min(d,Math.max(.25,w.v)*dt);w.x+=dx/d*s;w.z+=dz/d*s;w.sp=w.v;return false}
// A fisher sails out, fills the boat with tuna, sails home and puts the catch on the stall. Then the carrier takes over.
const boatCap=()=>BOATS.cap+2*up('crewbag');
function boatStep(w,dt){
 const o=stations.boats;w.sp=0;w.sw=0;w.note='';if(!o)return;const[cx,cz]=pc('saltland'),B=BOATS.berth[w.no%3],bx=cx+B[0],bz=cz+B[1],top=5*(1+.05*up('crewsp'))*crewMul()*mgrMul('saltland');
 if(!w.on){w.on=1;w.x=bx;w.z=bz;w.ry=H;w.v=0;w.mode='get'}
 if(w.mode=='go'){w.note='Sailing out';if(sailTo(w,...w.spot,top,dt)){w.mode='fish';w.t=.6}return}
 if(w.mode=='fish'){w.note='Fishing';if((w.t-=dt)>0)return;w.t=makeTime(o)*(1-.02*up('crewaxe'));w.bag.push('tuna');w.hit=time;if(near(look.x,look.z,w.x,w.z,16,18))sfx('splash');if(w.bag.length>=boatCap())w.mode='home';return}
 if(w.mode=='home'){w.note='Sailing home';if(sailTo(w,bx,bz,top,dt)){w.mode='get';w.t=.3}return}
 w.mode='get';turn(w,H,dt,2);if((w.t-=dt)>0)return;w.t=.14;
 if(o.s.out>=capOut(o)){w.note='The stall is full';return}
 if(w.bag.length){w.note='Bringing the catch ashore';const it=w.bag.pop();o.s.out++;fly(it,w.x,.4,w.z,()=>[o.ox,.8,o.oz-.5],null,.5);return}
 w.spot=[cx+24.5+rnd(0,4),cz+[-9.2,-1.2,4.6][w.no%3]+rnd(-1.2,1.2)];w.mode='go';
}
// The player fishes from the shore: a tuna jumps out of the water onto the stall.
function rodCatch(o){fly('tuna',o.cx+9.4,-1,o.cz+rnd(1.4,3),()=>[o.ox,.8,o.oz-.5],null,.55);sfx('rod')}
function drawBoat(w){
 const o=w.o,q=time*1.3+w.no*2,fish=w.mode=='fish';seaHull(o,lookOf(stations.boats?.s.l||0));o.position.set(w.x,-1.02+Math.sin(q)*.06,w.z);o.rotation.set(Math.sin(q*.8)*.03,w.ry,Math.sin(q)*.04,'YXZ');
 o.rod.visible=fish;o.rod.rotation.z=fish?Math.max(0,.4-(time-(w.hit||-9)))*.7:0;const s=Math.sin(w.ry),c=Math.cos(w.ry);
 for(let i=0;i<Math.min(6,w.bag.length);i++){const a=(i%2-.5)*.34,b=-1.2+((i>>1)%3-1)*.2;put('tuna',w.x+s*b+c*a,-.4+(i>>1)*.1,w.z+c*b-s*a,w.ry+H,.75)}
 if(w.sp>1)for(let i=0;i<4;i++){const f=(time*1.1+i/4)%1;for(const e of[-1,1]){const b=-1.6-f*2.2,a=e*(.5+f*.7);put('foam',w.x+s*b+c*a,-1.24,w.z+c*b-s*a,0,1.5*(1-f))}}
 if(fish)put('ripple',w.x+c*1.85-s*.1,-1.25,w.z-s*1.85-c*.1,0,.5+((time*.7)%1)*.9);
}
// The boats of the pier make a round trip. Guests are on board only while they sail. The fishing boat rests half way.
function sailRide(o,m){
 const trip=o.d.ride=='trip',p=o.sail||0,soft=x=>x*x*(3-2*x),e=trip?p<.34?soft(p/.34)*.5:p<.68?.5:.5+soft((p-.68)/.32)*.5:soft(p),a=e*Math.PI*2,rx=trip?6.2:6.6,rz=trip?2.6:4.6,b=m.boat,q=time*1.2+(trip?2:0);
 b.position.set(11.4+rx-rx*Math.cos(a),-1.02+Math.sin(q)*.06,.6+rz*Math.sin(a));b.rotation.set(Math.sin(q*.8)*.03,Math.atan2(rx*Math.sin(a),rz*Math.cos(a)),Math.sin(q)*.05,'YXZ');
 m.crowd.visible=p>0;m.rods.visible=trip&&p>.34&&p<.68;
}
// The cargo ship lies at the quay until it is loaded, turns, sails out of sight to the world market, and comes back.
const shipCap=()=>Math.round((SHIP.cap+4*lookOf(mkL('m31')))*(1+.03*up('crewbag')+.02*mkL('m31'))),SHIP_TURN=Math.PI*SHIP.turn;
function shipPlace(w,s,out){
 const[cx,cz]=pc('cargoland'),x=cx+SHIP.x,z=cz+SHIP.z,R=SHIP.turn;
 if(!out)Object.assign(w,{x,z:z-s,ry:0});else if(s<SHIP_TURN){const a=s/R;Object.assign(w,{x:x+R-R*Math.cos(a),z:z+R*Math.sin(a),ry:a})}else Object.assign(w,{x:x+2*R,z:z-(s-SHIP_TURN),ry:Math.PI})}
function shipStep(w,dt){
 const m=markets.m31;w.sp=0;w.sw=0;w.note='';if(!m)return;
 if(!w.on){w.on=1;w.mode='home';w.go=SHIP.out;w.v=2}
 if(w.mode=='town'){if((w.wait-=dt)>0)return;
  let sum=0;for(const it of w.bag){const q=worth(it)*priceMul()*m.d.x*(1+.03*mkL('m31'))*hot(it);sum+=q;credit(ORIGIN[it]||'home',q);recordSale(it,1)}w.bag.length=0;if(sum){earn(sum,1);stat('trips');w.won=sum;if(!S.stat.exports)news.tell('export',{v:fmt(sum)});stat('exports')}w.mode='home';w.go=SHIP.out;w.away=false;w.v=2;return}
 const top=5.4*(1+.03*up('crewsp'))*crewMul()*mgrMul('cargoland');
 if(w.mode=='go'){w.note='Sailing to the world market';const all=SHIP_TURN+SHIP.out;w.v=Math.min(top,w.v+dt*1.1);w.sp=w.v;w.go=Math.min(all,w.go+w.v*dt);shipPlace(w,w.go,1);if(w.go>=all){w.mode='town';w.away=true;w.wait=8}return}
 if(w.mode=='home'){w.note='Coming home';w.v=Math.min(top,w.v+dt*1.1,Math.max(.4,w.go*.45));w.sp=w.v;w.go=Math.max(0,w.go-w.v*dt);shipPlace(w,w.go);if(w.go>.02)return;w.mode='get';w.wait=0;w.v=0;if(w.won&&near(P.x,P.z,w.x-6,w.z,18,20)){floater('+'+fmt(w.won)+' from overseas',w.x-3,4.6,w.z);sfx('coin')}w.won=0;return}
 w.mode='get';shipPlace(w,0);const cap=shipCap(),lot=m.goods[0];w.note='Loading: '+Math.floor(w.bag.length/cap*20)*5+'% full';if((w.t-=dt)>0)return;w.t=.05;
 if(lot&&w.bag.length<cap){w.bag.push(lot.it);if(!--lot.n)m.goods.shift();m.work=time;if(w.bag.length%2)fly(lot.it,m.cx+2,1.4,m.cz+1.1,()=>[w.x-1.2,1.4,w.z-1.6+w.bag.length%5],null,.5);w.wait=0;return}
 w.wait+=.05;// It sails when it is full. Only if no goods come for a long time does it leave with what it has.
 if(w.bag.length>=cap||w.bag.length>=cap*.5&&w.wait>SHIP.wait||w.bag.length&&w.wait>SHIP.wait*2){w.wait=0;w.v=0;w.go=0;w.mode='go';if(near(P.x,P.z,w.x,w.z,26,28))sfx('horn')}
}
function drawShip(w){
 const l=lookOf(mkL('m31')),o=w.o,q=time*.8;seaHull(o,l);o.position.set(w.x,-.64-.2*Math.min(1,w.bag.length/shipCap())+Math.sin(q)*.06,w.z);o.rotation.set(Math.sin(q*.7)*.008,w.ry,Math.sin(q)*.012,'YXZ');
 const n=SHIPS[l],full=Math.ceil(Math.min(1,w.bag.length/shipCap())*n);o.boxes.forEach((b,i)=>b.visible=i<full);
 const s=Math.sin(w.ry),c=Math.cos(w.ry);if(w.sp>.6)for(let i=0;i<10;i++){const f=(time*.7+i/10)%1,e=i%2?1:-1,b=-4.6-f*3.4,a=e*(1.2+f*1.3);put('foam',w.x+s*b+c*a,-1.2,w.z+c*b-s*a,0,3.2*(1-f))}
 for(let i=0;i<4;i++){const f=(time*.35+i/4)%1;put('dust',w.x-s*4.4+c+Math.sin(i+time)*.1-(w.sp?s*f*1.6:0),3.9+f*1.9,w.z-c*4.4-s-(w.sp?c*f*1.6:0),f*4,(w.mode=='get'?.35:.9)*(.6+f*1.4)*(1-f)*2)}
}
function drawWater(){
 if(!builds.wtower)return;const wet=watering();
 for(const k in fields){const d=fields[k].d;if(!WATERED.includes(d.plot))continue;const[cx,cz]=pc(d.plot);
  for(const[a,b]of d.q){const x=cx+a*7.4,z=cz+b*6.4;if(Math.abs(x-look.x)>24||Math.abs(z-look.z)>26)continue;put('sprinkler',x,.05,z,wet?time*2.2:0);
   if(wet)for(let i=0;i<14;i++){const f=(time*.9+i/7)%1,q=time*2.2+(i%2)*Math.PI-f*1.1,R=f*3.6;put('bead',x+Math.sin(q)*R,2+Math.sin(f*Math.PI)*.9-f*1.7,z+Math.cos(q)*R,0,1.2-f*.5)}}}}
const hostStep=k=>(w,dt)=>{const o=stations[k];if(o)idleAt(w,o.ox-2.4,o.oz-.5,dt)},zooStep=hostStep('zoo'),spaStep=hostStep('spa'),rideStep=hostStep('boatride'),tripStep=hostStep('trip'),campStep=hostStep('camp'),festStep=hostStep('stage');
// Vans and trucks: fill up at the garage, take fuel if somebody is at the pumps, drive over the bridge, sell in the main town and come back.
const parkAt=(w,m)=>{const i=crew.filter(q=>q.src=='*van').indexOf(w);return[m.x-3.4+4.6*(i%3),m.z+2.05+2.35*(i/3|0),i]};
const vanCap=w=>Math.round(VANS[w.id].cap*(1+.1*up('crewbag')+.08*mkL('m12')));
function vanStep(w,dt){
 const m=markets.m12,[vx,vz]=pc('village'),gate=vz+PD/2-.7;w.sp=0;w.sw=0;w.at=0;if(!m)return;
 const v=VANS[w.id].sp*(1+.05*up('crewsp'))*crewMul()*mgrMul('depot')*(w.full?1.35+.02*mkL('fuel'):1),[px,pz,i]=parkAt(w,m),out=w.mode=='go'||w.mode=='over',lane=out?-.6:.6;
 const along=to=>{const d=to-w.z;w.x+=(vx+lane-w.x)*Math.min(1,dt*5);w.z+=Math.sign(d)*Math.min(Math.abs(d),v*dt);w.sp=v;turn(w,d>0?0:Math.PI,dt,6);return Math.abs(d)<.1};
 if(w.mode=='town'){if((w.wait-=dt)>0)return;
  let sum=0;for(const it of w.bag){const q=worth(it)*priceMul()*m.d.x*hot(it);sum+=q;credit(ORIGIN[it]||'home',q);recordSale(it,1)}w.bag.length=0;if(sum){earn(sum,1);stat('trips');w.won=sum}w.mode='home';w.away=false;return}
 if(w.mode=='over'){if(along(vz+TOWN)){w.mode='town';w.away=true;w.wait=5}return}
 if(w.mode=='home'){if(!along(gate))return;w.mode='back';if(w.won&&near(P.x,P.z,w.x,w.z,16,18)){floater('+'+fmt(w.won)+' from town',w.x,3.4,w.z);sfx('coin')}w.won=0;return}
 if(w.mode=='go'){if(!S.own.bridge)return;if(walk(w,vx+lane,gate,v,dt)<.8)w.mode='over';return}
 if(w.mode=='back'){if(walk(w,px,pz,v,dt)<.8){w.mode='get';w.wait=0;w.full=0}return}
 if(w.mode=='fuel'){const o=builds.fuel;if(!o||!fuelOpen()){w.mode='go';return}
  if(walk(w,o.x+(i%3-1)*2.3,o.z+3.6,v,dt)>=.7)return;w.sp=0;w.at=1;turn(w,H,dt,6);if((w.wait+=dt)>1.8/(1+.1*mkL('fuel'))){w.mode='go';w.wait=0;w.full=1;if(near(P.x,P.z,w.x,w.z,12,12)){floater('Full tank',w.x,3.3,w.z);sfx('drop')}}return}
 if(w.bag.length&&w.mode!='get')w.mode='get';
 if(walk(w,px,pz,v,dt)>=.7)return;w.sp=0;turn(w,H,dt,6);
 if((w.t-=dt)>0)return;w.t=.1;const cap=vanCap(w),lot=m.goods[0];
 if(lot&&w.bag.length<cap){w.bag.push(lot.it);if(!--lot.n)m.goods.shift();fly(lot.it,m.cx,1.4,m.cz+1.1,()=>[w.x-1,1.1,w.z],null,.26);w.wait=0;return}
 w.wait+=.1;if(w.bag.length>=cap||w.bag.length>=cap*.4&&w.wait>5||w.bag.length&&w.wait>25){w.wait=0;w.mode=builds.fuel&&fuelOpen()?'fuel':'go'}
}
// Talk, walks, animals at play and boats: life.js draws them, and asks here for what it needs to know.
const life=farmLife({put,placeLabel,pc,plotAt,look,P,PW,PD,walk,turn,push,hyp,rnd,pose,mesh,scene,sfx,time:()=>time,isDark,rain:()=>sky.state.rain,crew:()=>crew,stations:()=>stations,many,hasWork:(w,dt)=>hasWork(w,dt),shopOf:w=>markets[marketOf[w.id]],high:it=>ITEMS[it].h,
 home:id=>id=='town'?!!stations.cottage:!!S.own.homes});
// ---------- Everyone has a story ----------
let taleT=0,taleGap=20;
function taleStep(dt){
 if((taleT+=dt)<1)return;const n=taleT;taleT=0;taleGap-=n;let due=null,late=0;
 for(const w of crew){const p=w.who;p.t+=n;const l=p.c<3?p.t-TALE_AT[p.c+1]:-1;if(l>late){late=l;due=w}}
 if(!due||taleGap>0)return;taleGap=TALE_GAP;const p=due.who,c=++p.c,t=TALES[p.s];
 news.tell(c==3?'dream':'life',{w:nameOf(p.n),n:padName(due.id),t:t[c],h:t[4],g:t[5],pic:picOf(due.id)});
 if(c==3)ticker(nameOf(p.n)+' '+t[4]);
}
const teamList=()=>crew.map(w=>({p:w.who,job:padName(w.id)+' in '+PLOTS[padById[w.id].plot].n,hat:hatOf(w.id),colour:shirtOf(roleOf(w.id))}));
const homesText=()=>S.own.homes?Math.min(crew.length,BEDS(mkL('homes')))+' of '+crew.length+' have a home in the worker houses':'';
const JOBS={'*van':vanStep,'*load':loadStep,'*pump':pumpStep,'*zoo':zooStep,'*spa':spaStep,'*water':waterStep,'*train':trainStep,'*boat':boatStep,'*ship':shipStep,'*boatride':rideStep,'*trip':tripStep,'*camp':campStep,'*fest':festStep,'*tour':tourStep,'*desk':deskStep,'*solar':solarStep,'*feed':feedStep,'*rooms':cleanStep,'*eggs':eggStep,'*move':moveStep,'*road':roadStep,'*bike':bikeStep,'*keep':sellStep,'*shop':carryStep,'*haul':haulStep,'*fair':roundStep,'*rent':roundStep};
const working=(w,dt)=>(w.id=='sellh'?sellStep:JOBS[w.src]||(w.f?gatherStep:STATIONS[w.src].in?makeStep:penStep))(w,dt);
// Free time is only what is left when there is nothing to do.
const hasWork=(w,dt)=>{if((w.wait-=dt)>0)return false;w.wait=.5;return w.f?!!nextTree(w,fields[w.src]):!!(w.job=findLoad(w))};
const crewStep=(w,dt)=>{w.arm=null;w.tea=0;if(w.chat&&life.goOver(w,dt)){if(w.chat){w.idle=9;life.rest(w,w.ry,dt)}return}
 const ry=w.ry;working(w,dt);w.idle=w.sp||w.bag.length||w.sw>0||w.away||w.job||w.arm?0:(w.idle||0)+dt;life.rest(w,ry,dt)};

// ---------- Drawing ----------
function stack(bag,x,y,z,ry,sp,max,wide){const n=Math.min(bag.length,max),top=wide?2.3:3.4,s=Math.sin(ry),c=Math.cos(ry);let h=0,k=0;for(let i=0;i<n;i++){if(h>top){h=0;k++}if(k>(wide?9:4))break;const lean=wide?0:h*h*.018*Math.min(1,sp/6),b=wide?0:k*.55,sx=wide?((k%2)*1-.5):0,sz=wide?(k>>1)*.6:0,bz=-(lean+b+sz);
 put(bag[bag.length-n+i],x+s*bz+c*sx,y+h,z+c*bz-s*sx,ry);h+=ITEMS[bag[bag.length-n+i]].h*.96}}
// Goods on a van or truck: side by side on the open bed, a few layers high.
function cargoBed(w,big){const rows=big?5:3,s=Math.sin(w.ry),c=Math.cos(w.ry),n=Math.min(w.bag.length,rows*(big?10:8));for(let i=0;i<n;i++){const it=w.bag[i],l=i/(2*rows)|0,q=i%(2*rows),a=(q%2-.5)*(big?.92:.72),b=(big?.42:-.35)-(q>>1)*(big?.64:.55);put(it,w.x+s*b+c*a,(big?.86:.79)+l*Math.min(.3,ITEMS[it].h*.8),w.z+c*b-s*a,w.ry,.8)}}
function pile(it,n,x,z,w=2,d=2){const h=it=='cash'?.13:ITEMS[it].h;for(let i=0;i<n&&i<60;i++){const l=i/(w*d)|0;if(l*h>1.7)break;const j=i%(w*d);put(it,x+(j%w-(w-1)/2)*.95,.08+l*h,z+((j/w|0)-(d-1)/2)*.6)}}
// Food on its stall or table at the back of the mat, two rows deep. The player and the crew stand in front.
const stallAt=o=>o.d.in?-.72:-.5;
function foodPile(it,n,x,z,stand){put(stand,x,0,z);const cols=stand=='smalltable'?1:2,h=ITEMS[it].h;for(let i=0;i<n&&i<24;i++){const l=i/(cols*2)|0;if(l*h>1.1)break;const j=i%(cols*2);put(it,x+(j%cols-(cols-1)/2)*.95,.66+l*h,z+((j/cols|0)?-.22:.22),0,.8)}}
// Six bays; a big pile spreads over several of them
function storePiles(o){if(Math.abs(o.cx-look.x)>32||Math.abs(o.cz-look.z)>36||!inView(o.cx,1,o.cz,7))return;const L=Object.entries(o.s.it).filter(e=>e[1]>0).sort((a,b)=>b[1]-a[1]);if(!L.length)return;const per=i=>6*Math.max(1,Math.floor(2.5/ITEMS[i].h)),tot=L.reduce((a,[i,n])=>a+Math.ceil(n/per(i)),0),k=Math.min(1,6/tot);let bay=0;
 for(const[i,n]of L){let m=Math.max(1,Math.round(n*k)),B=L.length>=6?1:Math.max(1,Math.min(6-bay-0,Math.ceil(m/per(i))));for(;B--&&m>0&&bay<6;bay++){const q=Math.min(m,per(i));m-=q;const x=o.cx+(bay%3-1)*2.5,z=o.cz+(bay<3?-1.05:1.05),h=ITEMS[i].h,food=FOOD.has(i);if(food)put('crate',x,.2,z);for(let j=0;j<q;j++){const l=j/6|0,s=j%6;put(i,x+(s%2-.5)*1.02,(food?.62:.24)+l*h,z+((s>>1)-1)*.6)}}}}
const crate=mesh([['b',0xffc928,1.1,.6,.8,0,.35,0],['b',0xd4382c,.2,.95,.84,0,.5,0],['b',0xffdf70,1.16,.3,.86,0,.8,0],['b',0xffffff,.24,.24,.1,0,.65,.44]]);crate.visible=false;scene.add(crate);
let camD=30,W=1,Hh=1;
// A slow day: morning, noon, sunset, bright moonlit night
const SKY=[[0,0xffeed5,2.22,0xe7f8ff,1.86,0x3cd7db],[.5,0xffeed5,2.22,0xe7f8ff,1.86,0x3cd7db],[.64,0xffa860,2.14,0xffdcdb,1.53,0x479cb6],[.76,0x9db8ff,1.25,0xaabafa,1.46,0x14618b],[.9,0x9db8ff,1.25,0xaabafa,1.46,0x14618b],[1,0xffeed5,2.22,0xe7f8ff,1.86,0x3cd7db]],c1=new T.Color();
function day(){water.material.map.offset.set(time*.001,time*.0007);const t=lightPhase();let i=0;while(SKY[i+1][0]<t)i++;const a=SKY[i],b=SKY[i+1],k=(t-a[0])/(b[0]-a[0]),m=(c,x,y)=>c.setHex(x).lerp(c1.setHex(y),k);m(sun.color,a[1],b[1]);sun.intensity=a[2]+(b[2]-a[2])*k;m(hemi.color,a[3],b[3]);hemi.intensity=a[4]+(b[4]-a[4])*k;m(water.material.color,a[5],b[5]);R.setClearColor(water.material.color,1)}
// A WebView can briefly report a zero size. Wait for the real one: 0/0 would break the camera for good.
// The canvas has its own pixel budget. The HTML controls always stay at
// native resolution and the photo shutter still requests a full-size render.
const mobileView=matchMedia('(pointer: coarse)').matches||/Android/i.test(navigator.userAgent);
const frameBudget={seconds:0,samples:0,slow:0,fast:0,cool:1};
let shadowAge=1,shadowX=0,shadowZ=0,coveredTime=0;
function graphics(){
 const density=devicePixelRatio||1;
 const budget=[1250000,880000,630000,390000][q];
 const ceiling=mobileView?[1.7,1.35,1.08,.86][q]:[2,1.5,1,.8][q];
 const desired=Math.min(S.comfort.power&&!photo?1.05:density,density,ceiling,mobileView?Math.sqrt(budget/Math.max(1,W*Hh)):Infinity);
 const ratio=Math.max(.65,Math.floor(desired*20)/20);
 if(Math.abs(ratio-R.getPixelRatio())>.01)R.setPixelRatio(ratio);
 const mapSize=q<2&&!S.comfort.power?(mobileView?1024:1536):768;
 if(sun.shadow.mapSize.x!==mapSize){
  sun.shadow.mapSize.set(mapSize,mapSize);
  if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null}
 }
 shadowAge=1;
}
function tuneFrames(seconds){
 const b=frameBudget;
 if(b.cool>0){b.cool-=seconds;return}
 b.seconds+=seconds;b.samples++;
 if(seconds>.023)b.slow++;
 if(b.seconds<.84)return;
 const fps=b.samples/b.seconds;
 // Held: only a clear further drop means that the phone itself has become too slow.
 if(b.held){if(fps<b.held*.85)b.held=b.before=0;b.seconds=b.samples=b.slow=0;return}
 // One large hitch should not demote a fast phone. Require several
 // stable seconds of headroom to increase quality again.
 if(q<3&&b.slow>=4&&fps<43){
  if(b.before&&fps<b.before*1.12){q=b.from;b.held=fps;graphics();b.cool=.7;b.seconds=b.samples=b.slow=0;return}
  if(!b.before)b.from=q;
  b.before=fps;q++;graphics();b.fast=0;b.cool=.7;
 }else if(q&&fps>55&&b.slow<2){
  b.before=0;
  if(++b.fast>=7){q--;graphics();b.fast=0;b.cool=1.7}
 }else b.fast=0;
 b.seconds=b.samples=b.slow=0;
}
const SUN=new T.Vector3(-16,32,11),sunX=new T.Vector3(0,1,0).cross(SUN).normalize(),sunY=SUN.clone().normalize().cross(sunX);
function placeSun(){
 const t=48/sun.shadow.mapSize.x,a=look.x*sunX.x+look.z*sunX.z,b=look.x*sunY.x+look.z*sunY.z;
 sun.target.position.set(look.x,0,look.z).addScaledVector(sunX,Math.round(a/t)*t-a).addScaledVector(sunY,Math.round(b/t)*t-b);
 sun.position.copy(sun.target.position).add(SUN);
}
function updateShadow(dt){
 shadowAge+=dt;
 const interval=photo?0:S.comfort.power?1/15:q<2?0:q===2?1/30:1/22;
 const jump=Math.abs(look.x-shadowX)+Math.abs(look.z-shadowZ)>1;
 R.shadowMap.autoUpdate=false;
 R.shadowMap.needsUpdate=shadowAge>=interval-.001||jump||!sun.shadow.map;
 if(R.shadowMap.needsUpdate){shadowAge=0;shadowX=look.x;shadowZ=look.z}
}
function size(){if(!innerWidth||!innerHeight||W===innerWidth&&Hh===innerHeight&&R.getPixelRatio()===sizedAt)return;W=innerWidth;Hh=innerHeight;graphics();R.setSize(W,Hh,false);cam.aspect=W/Hh;cam.fov=W<Hh?46:36;cam.updateProjectionMatrix();sizedAt=R.getPixelRatio()}
let sizedAt=0;
function draw(dt){if(island)return visitFrame(dt);for(const k in batch)batch[k].count=0;const big=S.ride&&veh?1.22:1;const D=(W<Hh?clamp(20*Hh/W,28,46):clamp(52*Hh/W,28,32))*big*(S.comfort.zoom||1);camD+=((photo?photo.d:D)-camD)*Math.min(1,dt*(photo?9:2.5));const f=1-Math.exp(-dt*10);const eye=focus||P,ease=focus?f*.45:f;if(relax)relaxStep(dt);else if(photo)photoStep(dt);else{look.x+=(eye.x-look.x)*ease;look.z+=(eye.z-look.z)*ease}
 const yw=photo?photo.yaw:YAW,cf=photo?Math.cos(photo.el)*1.015:.69,ch=photo?Math.sin(photo.el)*1.015:.745;cam.position.set(look.x+Math.sin(yw)*camD*cf,camD*ch,look.z+Math.cos(yw)*camD*cf);cam.lookAt(look.x,.6,look.z);placeSun();
 cam.updateMatrixWorld();viewVolume.setFromProjectionMatrix(M4.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse));
 updateShadow(dt);day(dt);weatherLight();const ride=S.ride&&veh;shade.position.set(P.x,.105,P.z);shade.scale.setScalar(ride?2.1:1);me.scale.setScalar(ride?1.08:1.36);pose(me,P,dt,false);if(ride){me.position.set(P.x-Math.sin(P.ry)*.15*veh.big,.62*veh.big,P.z-Math.cos(P.ry)*.15*veh.big);me.p.L.rotation.x=me.p.R.rotation.x=-1.4;me.p.A.rotation.x=me.p.B.rotation.x=-1.1}const gilt=S.haven.skin&&S.haven.gifts.includes('gold');goldAxe.visible=!ride&&!!gilt;me.tool.visible=!ride&&!gilt;me.tool.scale.setScalar(.88);
 if(airTrip)drawDrone(airTrip.t);
 const carried=airTrip&&airTrip.t<.46?airTrip.before:S.bag;
 if(ride){const b=1.55*veh.big;stack(carried,P.x-Math.sin(P.ry)*b,.68*veh.big,P.z-Math.cos(P.ry)*b,P.ry,0,96,true)}else stack(carried,P.x-Math.sin(P.ry)*.65,1+(reducedMotion.matches?0:.16*Math.sin(bagBounce*Math.PI/.17)),P.z-Math.cos(P.ry)*.65,P.ry,P.sp,64);
 for(const w of bosses)if(w.o.visible=Math.abs(w.x-look.x)<30&&Math.abs(w.z-look.z)<34){pose(w.o,w,dt,0);w.o.p.A.rotation.x=-.7}
 for(const w of crew){w.o.visible=!w.away&&Math.abs(w.x-look.x)<30&&Math.abs(w.z-look.z)<(w.src=='*ship'?54:34);if(w.car&&w.car!=veh)w.car.visible=w.o.visible;if(!w.o.visible)continue;if(w.src=='*train'){drawTrain(w,dt);continue}if(w.src=='*boat'){drawBoat(w);continue}if(w.src=='*ship'){drawShip(w);continue}if(w.src=='*tour'){drawTour(w);continue}pose(w.o,w,dt,w.bag.length);if(w.tea)put('tea',w.x+Math.sin(w.ry)*.5-Math.cos(w.ry)*.36,1.02-w.arm[0]*.12-.05,w.z+Math.cos(w.ry)*.5+Math.sin(w.ry)*.36,w.ry,.62);{const m=markets[marketOf[w.id]]?.act;if(m&&m.t>.24&&w.arm)put(m.it,w.x+Math.sin(w.ry)*.6,1.2,w.z+Math.cos(w.ry)*.6,w.ry,.9)}if(w.src=='*bike'){w.o.position.y=.4;w.o.p.A.rotation.x=w.o.p.B.rotation.x=-1.05;stack(w.bag,w.x-Math.sin(w.ry)*.86,1,w.z-Math.cos(w.ry)*.86,w.ry,0,5);continue}if(w.src=='*van'){const b=w.o.big;w.o.p.L.rotation.x=w.o.p.R.rotation.x=-1.4;w.o.p.A.rotation.x=w.o.p.B.rotation.x=-1.1;w.o.position.y=w.sp?Math.abs(Math.sin(time*14+w.no))*.035:0;cargoBed(w,b);if(w.sp>3)for(let i=0;i<2;i++){const f=(time*1.8+i/2+w.no*.3)%1,q=(b?2.7:1.9)+f*1.6;put('dust',w.x-Math.sin(w.ry)*q,.25+f*.5,w.z-Math.cos(w.ry)*q,f*4,(1-f)*.9)}continue}if(w.src=='*load'){w.o.p.A.rotation.x=w.o.p.B.rotation.x=-.9;stack(w.bag,w.x+Math.sin(w.ry)*1.05,.3,w.z+Math.cos(w.ry)*1.05,w.ry,0,24);continue}if(w.src=='*move'){w.o.p.A.rotation.x=w.o.p.B.rotation.x=.5;stack(w.bag,w.x-Math.sin(w.ry)*1.45,.58,w.z-Math.cos(w.ry)*1.45,w.ry,0,40,true);continue}if(w.o.tool)w.o.tool.visible=!w.in;if(w.in){const g=w.car.big;w.o.position.set(w.x-Math.sin(w.ry)*.15*g,.62*g,w.z-Math.cos(w.ry)*.15*g);w.o.p.L.rotation.x=w.o.p.R.rotation.x=-1.4;w.o.p.A.rotation.x=w.o.p.B.rotation.x=-1.1}stack(w.bag,w.x-Math.sin(w.ry)*.45,.72,w.z-Math.cos(w.ry)*.45,w.ry,w.sp,32)}
 drawGuests(dt);groundDetails();
 for(const k in stations){const o=stations[k];if(Math.abs(o.cx-look.x)>32||Math.abs(o.cz-look.z)>36)continue;const dz=stallAt(o);if(FOOD.has(o.d.out))foodPile(o.d.out,Math.ceil(o.s.out),o.ox,o.oz+dz,'stall');else pile(o.d.out,Math.ceil(o.s.out),o.ox,o.oz,o.d.pen?3:2,2);if(eats(o)&&(S.own.feedmill||o.s.fd>0)){put('trough',o.ox-2.6,0,o.oz-.6);for(let i=0;i<Math.ceil((o.s.fd||0)/3);i++)put('feed',o.ox-3.05+i*.3,.4,o.oz-.6,i,.62)}if(o.d.in){const ks=Object.keys(o.d.in);ks.forEach((i,j)=>{const x=o.ix+(ks.length>1?j*1.1-.55:0),n=o.s.in[i]||0;if(FOOD.has(i))foodPile(i,n,x,o.iz+dz,ks.length>1?'smalltable':'table');else pile(i,n,x,o.iz,ks.length>1?1:2,2)})}}
 for(const k in S.ground)if(fields[k])for(const n of fields[k].ns){const c=S.ground[k][n.i];if(c>0){const[x,z]=pileAt(n),it=fields[k].d.item,food=FOOD.has(it);if(food)put('basket',x,0,z);for(let i=0;i<c&&i<6;i++)put(it,x+(i%2)*.12,(food?.33:.12)+(i>>1)*ITEMS[it].h,z+(i%2?1:-1)*(food?.22:.3),i*.35,food?.85:1)}}
 for(const id in pads){const v=S.given[id],p=pads[id];if(v&&Math.abs(p.x-look.x)<30&&Math.abs(p.z-look.z)<34){let j=0;for(const it in v)pile(it,Math.ceil(24*v[it]/Math.max(24,NEEDS[id]?.[it]||24)),p.x-1.2+2.4*j++,p.z-3.2,2,2)}}
 for(const k in stores)storePiles(stores[k]);
 for(const k in markets)drawMarket(markets[k]);
 pets.forEach((p,i)=>{const t=i?pets[i-1]:P,d=hyp(t.x-p.x,t.z-p.z),g=i?.95:ride?2.8*veh.big:1.3;if(d>12){p.x=t.x;p.z=t.z}if(d>g){const v=Math.min(d-g,(4+d*2.2)*dt);p.x+=(t.x-p.x)/d*v;p.z+=(t.z-p.z)/d*v;turn(p,Math.atan2(t.x-p.x,t.z-p.z),dt);p.w+=dt*13;p.still=0}else p.w+=dt*3;let up=d>g?.22:.04;p.still=(p.still||0)+dt;if(p.still>2){const k=(p.still+i*2.3)%9;if(k<1.1)p.ry+=dt*11;else if(k>4&&k<5.2){up=.6;p.w+=dt*4}else if(k>6&&k<8)turn(p,Math.atan2(P.x-p.x,P.z-p.z),dt,5)}p.m.position.set(p.x,Math.abs(Math.sin(p.w))*up,p.z);p.m.rotation.y=p.ry});
 for(const f of flyers)drawFlight(f);
 drawBits(dt);drawAccents();
 for(const s of smokes)if(s.o.busy&&(s.at===undefined||s.o.look===s.at)){for(let i=0;i<3;i++){const k=(time*.5+i/3)%1;put('dust',s.x+Math.sin(k*4+i)*.3,s.y+k*2.6,s.z,k*3,(1-k)*2.2*Math.min(1,k*6)+.01)}}
 for(const m of movers)if(Math.abs(m.x-look.x)<32&&Math.abs(m.z-look.z)<36)m.f.forEach(f=>f(time));
 for(const s of spinners)if(s.bob){s.o.position.y=-.6+Math.sin(time*1.2)*.1;s.o.rotation.z=Math.sin(time*.9)*.015}else s.o.rotation[s.a]-=dt*s.s;
 for(const f of foams){
  const {x,z}=f.position;if(!near(look.x,look.z,x,z,44,48))continue;
  const fs=.42*Math.sin(time*1.24+x*.08+z*.12)+.16*Math.cos(time*2.7-z*.09);
  f.scale.set(1+fs/PW,1,1+fs/PD);
 }
 crate.visible=!!chest;if(chest){crate.position.set(chest.x,Math.abs(Math.sin(time*3))*.35,chest.z);crate.rotation.y=time}
 sugT-=dt;if(sugT<=0){sugT=.16;sug=suggest();goalText()}
 startLabels();drawGuidance();
 const vt=relax&&S.haven.crew==='rest'?moment:time;
 nature.draw(vt,lightPhase());
 Habitat.visitors(put,S,look,pc,vt,lightPhase(),viewWeather().rain,sky.seasonNo(),markets.m1,reducedMotion.matches,homeObj);life.draw(dt,!!photo);drawTags();sky.draw(vt,viewWeather());drawTrail();drawWater();drawPower();drawTown();
 const place=relax||photo?plotAt(look.x,look.z):plotAt(P.x,P.z),phase=lightPhase();
 atmosphere(dt,'farm');audio.outdoors(vt,['beach','harbor','villas','glassland','saltland','pearlbay','pierland','cargoland'].includes(place),phase>.715&&phase<.937,viewWeather().rain);
 for(const k in batch){const m=batch[k],n=m.count;m.visible=n>0;if(n){m.instanceMatrix.clearUpdateRanges();m.instanceMatrix.addUpdateRange(0,n*16);m.instanceMatrix.needsUpdate=true}}
 R.render(scene,cam)}

// ---------- Screen text ----------
const fls=[];
function floater(t,x,y,z,red){let f=fls.find(f=>f.t<=0);if(!f){if(fls.length>10)return;f={e:document.createElement('div')};document.body.append(f.e);fls.push(f)}Object.assign(f,{t:1,x,y,z});f.e.className='fl'+(red?' r':'');f.e.textContent=t;f.e.style.opacity=0;f.e.hidden=false}
function drawFl(dt){for(const f of fls)if(f.t>0){f.t-=dt*1.05;if(f.t<=0){f.e.hidden=true;continue}V3.set(f.x,f.y+(1-f.t)*1.8,f.z).project(cam);f.e.style.transform=`translate(${(V3.x+1)/2*W}px,${(1-V3.y)/2*Hh}px) translate(-50%,-50%) scale(${Math.min(1,(1-f.t)*8+.4)})`;f.e.style.opacity=Math.min(1,f.t*3)}}
// An achievement takes priority. Keep only the most recent news item.
let pendingNews='';
function notifyPlayer(id,text){
 const el=$(id);el.firstChild.textContent=text;
 el.className='';void el.offsetWidth;el.className='on';
}
function banner(t){
 const small=$('ticker');
 if(small.className){pendingNews=small.firstChild.textContent;small.className=''}
 notifyPlayer('ban',t);
}
function ticker(t){
 if(S.comfort.quiet)return;
 if($('ban').className){pendingNews=t;return}
 notifyPlayer('ticker',t);
}
$('ban').onanimationend=()=>{
 $('ban').className='';
 if(pendingNews){const t=pendingNews;pendingNews='';ticker(t)}
};
$('ticker').onanimationend=()=>{$('ticker').className=''};
let shown=0;const set=(e,t)=>{if(e.textContent!==t)e.textContent=t};
// An in-view marker sits just above the relevant tree or mat. If the
// destination is off screen, point to the next walkable corner instead.
// Relax mode: no buttons. The camera drifts from one busy person to the next, and a drag moves it by hand.
// ---------- Valley visits ----------
let island=null,visitTime=0,sectionPage='main';
const snapshotsKey=KEY+'-before-transfer';
function guidePics(){
 for(const [id] of Object.entries(GUIDE_BOOK)){
  let parts=WILD_ART[id];
  if(id==='gold1'||id==='blue1')parts=[...parts,...WILD_ART[id.slice(0,-1)+'-1']];
  if(id==='gull'||id==='robin')parts=[...parts,...WILD_ART[id+1],...WILD_ART[id+'-1']];
  snap('guide_'+id,mesh(parts),.81)
 }
 for(const k in ORNAMENTS)snap('decor_'+k,mesh(ORNAMENTS[k][1]),.48)
}
function logWildlife(img){
 const fresh=[];let closest=null,best=1.18;
 for(const [key,[name]] of Object.entries(GUIDE_BOOK)){
  const b=batch[key];
  for(let i=0;i<b.count;i++){
   b.getMatrixAt(i,M4);V3.setFromMatrixPosition(M4).project(cam);
   const d=hyp(V3.x,V3.y*1.16);
   if(V3.z<1&&V3.z>0&&Math.abs(V3.x)<.92&&Math.abs(V3.y)<.76&&d<best){
    closest={key,name};best=d
   }
  }
 }
 if(closest){
  const {key,name}=closest;
  if(!S.album.includes(key)){S.album.push(key);fresh.push(name)}
  const thumb=document.createElement('canvas');thumb.width=132;thumb.height=132;
  const m=Math.min(img.width,img.height);thumb.getContext('2d').drawImage(img,(img.width-m)/2,(img.height-m)/2,m,m,0,0,132,132);
  const data=thumb.toDataURL('image/jpeg',.62);
  if(data.length<24000){S.haven.photos.unshift(data);S.haven.photos.length=Math.min(6,S.haven.photos.length)}
  Haven.earn(S);save();
  if(!fresh.length)return 'Postcard saved · '+name
 }
 return fresh.length>2?fresh.length+' new animals in your field guide':fresh.length?'New in your field guide · '+fresh.join(', '):''
}
function leaveVisit(){
 if(!island)return;
 island.dispose();island=null;Haven.earn(S,status45);joyEnd();for(const k in keys)delete keys[k];
 document.body.classList.remove('visiting');$('visit').hidden=true;
 $('palette').replaceChildren();$('changeView').onclick=null;
 R.shadowMap.needsUpdate=true;prev=0;save();draw(.1);hud(0)
}
$('leave').onclick=leaveVisit;
function startIslandVisit(type,theme){
 closeSheet();
 const a=island=Haven.tasks[type]?createPastime(type,S,audio,touchPulse,save,status45,reducedMotion.matches):
  littleIsland(R,type,theme,S,models,pose,turn,sfx,touchPulse,reducedMotion.matches);
 document.body.classList.add('visiting');$('visit').hidden=false;
 const title=$('visitTitle'),tool=$('changeView'),hint=$('visitHint'),bar=$('palette');
 bar.hidden=true;tool.hidden=false;hint.hidden=false;visitTime=0;
 if(Haven.tasks[type]){prev=0;a.draw(0);return}
 if(type==='garden'){
  title.textContent='My garden';tool.textContent='View';
  hint.textContent='Choose a decoration, then tap a circle';
  bar.hidden=false;bar.replaceChildren();
  for(const k of [...Object.keys(ORNAMENTS),'']){
   if(Haven.locked(S,k))continue;
   const b=document.createElement('button'),img=new Image();
   if(k){img.src=pics['decor_'+k].url;img.alt='';b.append(img)}
   else b.append('×');
   b.append(k?ORNAMENTS[k][0]:'Clear');
   b.setAttribute('aria-pressed',k==='blooms');
   b.onclick=()=>{
    a.select(k);for(const m of bar.children)m.setAttribute('aria-pressed',m===b);
    hint.textContent=k?'Tap a circle to plant or replace':'Tap a decoration to clear it';
   };
   bar.append(b)
  }
  bar.scrollLeft=0;
  tool.onclick=()=>{
   const edit=a.toggle();bar.hidden=hint.hidden=!edit;tool.textContent=edit?'View':'Edit'
  }
 }else if(type==='harvest'){
  title.textContent='Endless harvest';tool.textContent='Switch';
  tool.onclick=()=>{const modes=['pine','fruit','gems','mix','trail'];a.change(modes[(modes.indexOf(a.theme)+1)%modes.length]);visitTime=0;hint.textContent=a.label};
  hint.textContent='Drag to run · No bag limit';
 }else{
  title.textContent=type==='train'?'Garden railway':'Sunset sail';
  hint.hidden=true;
  const pace=()=>tool.textContent=a.moving===0?'Play':a.moving===1?'Slower':'Pause';
  tool.onclick=()=>{a.setPace(a.moving===1?.5:a.moving===.5?0:1);pace()};pace()
 }
 prev=0;a.draw(0)
}
function visitFrame(dt){
 const a=island;visitTime+=dt;
 if(a.type==='harvest'){
  set($('visitTitle'),a.count+' harvested');
  if(a.theme==='trail')set($('visitHint'),a.label+' · follow the stream');
  else if(visitTime>4)set($('visitHint'),flowerCount()===24?'Home is in full bloom':(16-S.garden%16)+' to the next flower at home');
 }
 atmosphere(dt,a.type);audio.outdoors(time+visitTime,['sail','train','fish','clean'].includes(a.type),a.type==='room',a.type==='room'?.6:0);
 a.draw(dt)
}
function reviewFarm(data){
 const plots=Object.keys(PLOTS).filter(k=>data.own[k]).length;
 dialog('Bring this farm here?',(data.co.name||'Your farm')+' · '+fmt(data.cash)+' · '+plots+' land'+(plots===1?'':'s')+' · '+data.bag.length+' in the bag. Your current farm will become the local backup.','Replace farm',()=>{
  save();
  const old=S,prior=JSON.stringify(S);
  try{
   localStorage.setItem(snapshotsKey,FarmTransfer.encode(old));
   load(data);if(S===old)throw Error();
   S.at=Date.now();rebuild();draw(.1);hud(0);
   localStorage.setItem(KEY,JSON.stringify(S));
   closeSheet();banner('Farm restored')
  }catch(e){
   S=old;rebuild();draw(.1);hud(0);
   try{localStorage.setItem(KEY,prior)}catch(_){}
   dialog('Could not import','Your farm is unchanged. Check the save file and available storage.','Back',()=>{})
  }
 },'Cancel',()=>{})
}
function valleyPage(page){
 sectionPage=page;tab='valley';openSheet()
}
$('valley').onclick=()=>valleyPage('main');$('droneRules').onclick=()=>valleyPage('auto');
function drawValley(){
 const page=sectionPage,box=$('list');
 $('tabs').hidden=true;box.replaceChildren();$('sheet').dataset.valley=page;
 set($('heading'),({main:'Valley',harvest:'Endless harvest',scenic:'Journeys',book:'Field guide',transfer:'Saves',calm:'Relax',gardenMix:'Sound garden',auto:'Smart drone',play:'Pastimes',rewards:'Keepsakes',ambience:'Scenes'})[page]);
 const el=(tag,txt)=>{const e=document.createElement(tag);if(txt)e.textContent=txt;return e};
 const card=(id,pic,title,info,fn)=>{
  const b=el('button'),image=new Image(),d=el('span');
  b.id='valley_'+id;b.className='valleyCard';image.src=pics[pic].url;image.alt='';
  d.append(el('b',title),el('small',info));b.append(image,d,el('i','›'));b.onclick=fn;box.append(b)
 };
 if(page!=='main'){
  const back=el('button','‹ Valley');back.className='valleyBack';back.onclick=()=>valleyPage('main');box.append(back)
 }
 const note=t=>{const p=el('p',t);p.className='valleyNote';box.append(p)};
 Haven.day(S);Haven.earn(S);
 if(page==='main'){
  card('harvest','n_pine','Endless harvest','Keep gathering without filling your bag',()=>valleyPage('harvest'));
  card('play','a_fish','Pastimes & home','Fishing, mowing, snow, aquarium and more',()=>valleyPage('play'));
  card('garden','decor_arch','My garden',S.decor.filter(Boolean).length+' of 9 spots planted · Decorate freely',()=>startIslandVisit('garden'));
  card('gardenMix','decor_chime','Sound garden','Mix nature sounds and save layouts',()=>valleyPage('gardenMix'));
  card('scenic','train','Scenic journeys','Ride the railway or sail at sunset',()=>valleyPage('scenic'));
  card('book','guide_rabbit','Wildlife field guide',S.album.length+' of '+Object.keys(GUIDE_BOOK).length+' photographed',()=>valleyPage('book'));
  card('calm','decor_pond','Relax','Choose a spot, light and soundscape',()=>valleyPage('calm'));
  card('auto','v1','Smart drone','Protect building supplies and send surplus',()=>valleyPage('auto'));
  card('rewards','award','Keepsakes','Daily visitor, collections and cosmetic rewards',()=>valleyPage('rewards'));
  card('transfer','pack','Saves & transfer','Save Now, restore or move your farm',()=>valleyPage('transfer'))
 }else if(page==='book'){
  card('photo','guide_robin','Take a photo','Capture animals in the frame to add them here',photoOn);
  if(S.haven.photos.length){
   const strip=el('div');strip.className='photoStrip';for(const src of S.haven.photos){const img=new Image();img.src=src;img.alt='Saved wildlife photo';strip.append(img)}box.append(strip)
  }
  note('Photograph a subject near the centre. Your six latest wildlife postcards travel with your save.');
  const wall=el('section');wall.className='guideCards';box.append(wall);
  for(const [id,[name,where]] of Object.entries(GUIDE_BOOK)){
   const got=S.album.includes(id),cell=el('div'),icon=new Image();
   icon.src=pics['guide_'+id].url;icon.alt='';cell.className=got?'seen':'';
   cell.append(icon,el('b',(got?'✓ ':'')+name),el('small',where));wall.append(cell)
  }
 }else if(page==='scenic'){
  note('Ride as long as you like. Your decorations travel with you. The farm pauses while you’re away.');
  card('flyover','n_maple','Valley flyover','Glide over the lands you own',()=>{
   relaxOn();
   const route=[],keys=Object.keys(PLOTS).filter(k=>S.own[k]);
   let x=P.x,z=P.z;
   while(keys.length){
    const dist=k=>{const [a,b]=pc(k);return hyp(x-a,z-b)};
    keys.sort((a,b)=>dist(a)-dist(b));
    [x,z]=pc(keys.shift());route.push([x+4,z-3],[x-5,z+5])
   }
   relax.pan=false;relax.tour=route;relax.x=look.x;relax.z=look.z;relax.seq=0;relax.d=0
  });
  card('train','train','Garden railway','A flower train circles your garden',()=>startIslandVisit('train'));
  card('sail','r_boat','Sunset sail','Watch for dolphins on the lagoon',()=>startIslandVisit('sail'))
 }else if(page==='harvest'){
  note('Run through the grove. Everything grows back in seconds. Grow flowers at home without changing your cash or bag.');
  card('trail','bridge','Woodland trail','Follow a stream from pine to crystals',()=>startIslandVisit('harvest','trail'));
  card('pine','n_pine','Pine grove','Soft cracks and falling needles',()=>startIslandVisit('harvest','pine'));
  card('fruit','n_appletree','Apple orchard','Soft pops and rustling leaves',()=>startIslandVisit('harvest','fruit'));
  card('gems','n_crystal','Crystal garden','Gentle chimes and glints',()=>startIslandVisit('harvest','gems'));
  card('mix','decor_maple','Mixed woods','Pines, apples and crystals',()=>startIslandVisit('harvest','mix'));
  note(S.endless.toLocaleString()+' gathered · '+flowerCount()+' of 24 flowers at home')
 }else if(page==='calm'){
  card('watch','decor_pond','Start Relax','Drag to stay in one place. Tap to come back.',()=>{
   startCalm()
  });
  const place=el('label','Starting view'),sel=el('select');place.className='pref';sel.id='relaxPlace';
  sel.add(new Option('Here',''));
  for(const k in PLOTS)if(S.own[k])sel.add(new Option(PLOTS[k].n,k));
  sel.value=S.own[S.haven.place]?S.haven.place:'';sel.onchange=()=>{S.haven.place=sel.value;save()};place.append(sel);
  card('ambience','decor_moon','Saved scenes','Rainy cottage, ocean sunset and more',()=>valleyPage('ambience'));
  box.append(place,preference('mix','Soundscape'),preference('still','Camera'),preference('light','Light'),preference('weather','Weather'),preference('zoom','View'));
  const h=S.haven;
  box.append(Haven.select('Slow pan',h.drift,[[0,'Off'],[1,'On']],v=>{h.drift=+v;save()},'drift'),
    Haven.select('Session',h.minutes,[[0,'No timer'],[5,'5 min'],[10,'10 min'],[20,'20 min']],v=>{h.minutes=+v;save()},'minutes'),
    Haven.select('Farm progress',h.crew,[['normal','Work in Relax'],['work','Always work'],['rest','Rest on visits']],v=>{h.crew=v;save()},'visitWork'));
  note('Always work keeps your crew busy in every activity. Rest on visits pauses the farm in Relax and on the island.');
  card('settings','h_cap','All settings','Fine-tune volumes, controls and performance',()=>{tab='sound';openSheet()})
 }else if(page==='auto')droneRules(box,note);
 else if(page==='transfer'){
  let backup;try{backup=localStorage.getItem(snapshotsKey)}catch(_){}
  save();FarmTransfer.view(box,FarmTransfer.encode(S),padById,backup,reviewFarm);
  Haven.stamp(box,{S,KEY,save:saveNow,review:reviewFarm,toast:status45})
 }else Haven.page(page,box,card,note,{S,open:valleyPage,save,toast:status45,audio,calm:startCalm,go:k=>startIslandVisit(k)})
 box.scrollTop=0
}

let relax=null;
function relaxOn(){if(relax||!$('dlg').hidden)return;closeSheet();focus=null;relax={remaining:S.haven.minutes*60,elapsed:0,pan:!!S.haven.drift&&!reducedMotion.matches,x:look.x,z:look.z,t:S.comfort.still||reducedMotion.matches?Infinity:0,v:0,w:null};document.body.classList.add('relax');joyEnd()}
function relaxOff(){if(!relax)return;relax=null;audio.fade();document.body.classList.remove('relax');look.x=P.x;look.z=P.z;joyEnd();for(const k in keys)delete keys[k]}
function relaxStep(dt){
 relax.elapsed+=dt;
 if(relax.remaining>0){
  relax.remaining-=dt;
  if(relax.remaining<=0){relaxOff();status45('Relax session complete');return}
  if(relax.remaining<6)audio.fade(relax.remaining/6)
 }
 if(relax.tour){
  const [x,z]=relax.tour[relax.seq],dx=x-relax.x,dz=z-relax.z;
  relax.d=Math.min(1,relax.d+dt/Math.max(7,hyp(dx,dz)*.51));
  const k=relax.d*relax.d*(3-2*relax.d);
  look.x=relax.x+dx*k;look.z=relax.z+dz*k;
  if(relax.d>=1){relax.x=x;relax.z=z;relax.d=0;relax.seq=(relax.seq+1)%relax.tour.length}
  return
 }
 if(relax.pan){
  const a=relax.elapsed*.145;look.x=relax.x+Math.sin(a)*3.25;look.z=relax.z+(Math.cos(a)-1)*1.76;return
 }
 if((relax.t-=dt)<=0){
  relax.t=rnd(14,22);relax.v=0;
  // Someone nearby who is at work, so the view never races over the whole map.
  const all=crew.filter(w=>!w.away&&w!=relax.w&&plotAt(w.x,w.z)),near=all.filter(w=>hyp(w.x-look.x,w.z-look.z)<32),L=near.length?near:all;
  relax.w=L[Math.random()*L.length|0]||null;
 }
 const w=relax.w;if(!w||w.away||!plotAt(w.x,w.z)){if(w)relax.t=Math.min(relax.t,.5);return}
 const x=w.x-look.x,z=w.z-look.z,d=hyp(x,z);if(d<.05)return;
 relax.v=Math.min(relax.v+dt*1.2,3.4,d*.6);look.x+=x/d*Math.min(d,relax.v*dt);look.z+=z/d*Math.min(d,relax.v*dt);
}
function relaxDrag(px,py){
 relax.pan=false;relax.tour=null;
 const k=camD/Hh*.85,c=Math.cos(YAW),s=Math.sin(YAW),a=-px*k,b=-py*k*1.35,x=look.x+a*c+b*s,z=look.z+b*c-a*s;
 if(plotAt(x,look.z))look.x=x;if(plotAt(look.x,z))look.z=z;relax.w=null;relax.t=Infinity;
}
// Photo mode: the camera is free. One finger moves it, two fingers zoom and turn it, and the buttons do the same.
let photo=null,shotUrl='';
const LOW=.42,HIGH=1.35;
function photoOn(){
 if(photo||!$('dlg').hidden)return;closeSheet();focus=null;joyEnd();const el=Math.atan2(.745,.69);photo={yaw:YAW,el,d:camD,to:{yaw:YAW,el,d:camD},f:new Map()};
 document.body.classList.add('photo');$('photo').hidden=false}
function photoOff(){if(!photo)return;closeShot();photo=null;document.body.classList.remove('photo');$('photo').hidden=true;look.x=P.x;look.z=P.z;for(const k in keys)delete keys[k]}
// The view may leave the shore a little, for the boats, but never the farm.
const onFarm=(x,z)=>Object.keys(PLOTS).some(k=>{if(!S.own[k])return false;const[a,b]=pc(k);return near(x,z,a,b,PW/2+16,PD/2+16)});
function photoPan(px,py){const k=camD/Hh*.85,c=Math.cos(photo.yaw),s=Math.sin(photo.yaw),a=-px*k,b=-py*k*(1/Math.max(.45,Math.sin(photo.el))),x=look.x+a*c+b*s,z=look.z+b*c-a*s;if(onFarm(x,look.z))look.x=x;if(onFarm(look.x,z))look.z=z}
function photoSet(a){const t=photo.to;t.yaw+=a.yaw||0;t.el=clamp(t.el+(a.el||0),LOW,HIGH);t.d=clamp(t.d*(a.d||1),11,58)}
function photoStep(dt){const k=Math.min(1,dt*9),t=photo.to;photo.yaw+=(t.yaw-photo.yaw)*k;photo.el+=(t.el-photo.el)*k;photo.d=t.d}
function photoDown(e){if(e.button>0||photo.f.size>1)return;photo.f.set(e.pointerId,[e.clientX,e.clientY]);try{cv.setPointerCapture(e.pointerId)}catch(_){}$('phint').hidden=true}
function photoMove(e){
 const f=photo.f,p=f.get(e.pointerId);if(!p)return;const x=e.clientX,y=e.clientY;
 if(f.size==1)photoPan(x-p[0],y-p[1]);
 else{const o=[...f].find(q=>q[0]!=e.pointerId)[1],d0=hyp(p[0]-o[0],p[1]-o[1])||1,d1=hyp(x-o[0],y-o[1])||1;let a=Math.atan2(y-o[1],x-o[0])-Math.atan2(p[1]-o[1],p[0]-o[0]);if(a>Math.PI)a-=2*Math.PI;if(a<-Math.PI)a+=2*Math.PI;photoSet({d:d0/d1,yaw:a});photoPan((x-p[0])/2,(y-p[1])/2)}
 p[0]=x;p[1]=y}
const PHOTO_ACTS={left:{yaw:-.4},right:{yaw:.4},low:{el:-.16},high:{el:.16},in:{d:.8},out:{d:1.25}};
function photoKey(e){const m={ArrowLeft:[40,0],ArrowRight:[-40,0],ArrowUp:[0,40],ArrowDown:[0,-40]}[e.key],a={q:'left',e:'right','+':'in','=':'in','-':'out',r:'high',f:'low'}[e.key];if(m){e.preventDefault();photoPan(...m)}else if(a)photoSet(PHOTO_ACTS[a])}
for(const b of $('ptools').children)b.onclick=()=>photo&&photoSet(PHOTO_ACTS[b.dataset.p]);
$('pclose').onclick=photoOff;$('psnap').onclick=()=>takePhoto();
cv.addEventListener('wheel',e=>{if(photo)photoSet({d:e.deltaY>0?1.12:.89})},{passive:true});
// The picture is drawn once more in high quality, and gets a white edge with the names of the land and the company.
function takePhoto(){
 if(!photo||!$('shot').hidden)return;const old=R.getPixelRatio(),k=Math.min(2.5,2000/Math.max(W,Hh));R.setPixelRatio(k);R.setSize(W,Hh,false);draw(0);
 const src=R.domElement,sw=src.width,sh=src.height,c=document.createElement('canvas'),x=c.getContext('2d'),m=Math.round(Math.min(sw,sh)*.035),foot=m*3;c.width=sw+2*m;c.height=sh+m+foot;x.fillStyle='#fffaf0';x.fillRect(0,0,c.width,c.height);x.drawImage(src,m,m);
 R.setPixelRatio(old);R.setSize(W,Hh,false);draw(0);
 const land=PLOTS[Object.keys(PLOTS).filter(k=>S.own[k]).sort((a,b)=>{const d=q=>{const[u,v]=pc(q);return hyp((u-look.x)/PW,(v-look.z)/PD)};return d(a)-d(b)})[0]].n,name=S.co.name||document.title;
 x.fillStyle='#4a2c17';x.textBaseline='middle';const y=sh+m+foot/2;let f=Math.round(m*1.5);do x.font='800 '+f+'px Baloo';while(x.measureText(land+'     '+name).width>sw-(S.brand?foot:0)&&--f>10);x.fillText(land,m,y);x.textAlign='right';x.fillStyle='#8a6a50';x.fillText(name,c.width-m-(S.brand?foot:0),y);
 if(S.brand)x.drawImage(logoCanvas(S.brand,256),c.width-m-foot*.86,sh+m+foot*.07,foot*.86,foot*.86);
 shotUrl=c.toDataURL('image/jpeg',.92);const s=$('shot');s.querySelector('img').src=shotUrl;s.querySelector('p').textContent=logWildlife(c);$('ssave').disabled=false;s.hidden=false;sfx('shutter');stat('photos');if(S.stat.photos==1)news.tell('photo',{l:land});$('ssave').focus()}
function closeShot(){$('shot').hidden=true;shotUrl='';$('shot').querySelector('img').removeAttribute('src')}
const shotName=()=>'shuttumaniyude-'+new Date().toISOString().slice(0,19).replace(/[T:]/g,'-')+'.jpg';
// On the phone the app saves to the gallery and opens the share list. In a browser the picture is downloaded.
self.gamePhoto=(what,ok)=>{const p=$('shot').querySelector('p');p.textContent=ok?what=='save'?'Saved in your pictures':'':what=='save'?'The picture was not saved':'Sharing is not possible here';if(what=='save')$('ssave').disabled=ok};
function savePhoto(){if(self.AndroidPhoto)return AndroidPhoto.save(shotUrl.split(',')[1],shotName());const a=document.createElement('a');a.href=shotUrl;a.download=shotName();a.click();gamePhoto('save',true)}
async function sharePhoto(){
 if(self.AndroidPhoto)return AndroidPhoto.share(shotUrl.split(',')[1]);
 try{const file=new File([await(await fetch(shotUrl)).blob()],shotName(),{type:'image/jpeg'});if(!navigator.canShare?.({files:[file]}))return gamePhoto('share',false);await navigator.share({files:[file]})}catch(e){if(e.name!='AbortError')gamePhoto('share',false)}}
$('ssave').onclick=savePhoto;$('sshare').onclick=sharePhoto;$('sback').onclick=closeShot;
function drawGuidance(){
 const el=$('target');
 el.hidden=!sug;
 if(!sug)return;
 const y=sug.node?4.3*sug.node.sc*(sug.node.reveal||1):.95;
 const point=V3.set(sug.x,y,sug.z).project(cam);
 let x=(1+point.x)*W/2,z=(1-point.y)*Hh/2-18,angle=0;
 const top=W<=800&&Hh>480?148:92,bottom=Hh-(W<=800&&Hh>480?182:103);
 if(x<26||x>W-26||z<top||z>bottom||point.z>1){
  const [gx,gz]=aim(P,sug.x,sug.z);
  const dx=gx-P.x,dz=gz-P.z;
  const u=dx*Math.cos(YAW)-dz*Math.sin(YAW),v=(dz*Math.cos(YAW)+dx*Math.sin(YAW))*.73;
  angle=Math.atan2(-u,v);
  const dist=Math.min(W*.32,Hh*.22);
  x=W*.5-Math.sin(angle)*dist;z=Hh*.5+Math.cos(angle)*dist;
 }
 reserveLabel(x,z,18,18);
 const bounce=Math.sin(time*4)*3;
 el.style.transform='translate('+x+'px,'+z+'px) translate(-50%,-50%) rotate('+angle+'rad) translateY('+bounce+'px)';
}
let nextBadgeTime=0;
function goalText(){
 const n=nextPad();
 let title='Valley complete',hint='Keep upgrading your farm',icon='coin';
 if(sug){
  title=sug.t;icon=sug.icon||'axe';
  if(sug.pad){
   const type=kind(sug.id);
   title=({crew:'Hire ',land:'Unlock ',shop:'Open the ',veh:'Buy ',build:'Build ',station:'Build ',market:'Build ',store:'Build ',sail:''})[type]+padName(sug.id);
   hint=NEEDS[sug.id]&&S.own.st1?'Stand on the pad to use your bag and storage':'Stand still on the pad to pay';
   icon=picOf(sug.id);
  }else if(sug.node&&!sug.need){
   const item=sug.node.f.d.item;
   title='Gather '+many(item);
   icon=item;
   hint=S.ride?'Drive through to collect':S.stat.cut?'Run through to collect':matchMedia('(pointer:coarse)').matches?'Drag to run through the trees':'Drag or use WASD to run through trees';
  }else if(sug.drop){
   hint=sug.hint;
  }else{
   hint=sug.put?'Step onto the blue mat':sug.node?'Run through to collect':'Walk to the marker';
  }
 }else if(n){
  title=padName(n.p.id);
  hint=fmt(n.l)+' in '+PLOTS[n.p.plot].n;icon=picOf(n.p.id);
 }
 
 const progress=$('step');
 progress.hidden=!sug?.step;
 if(sug?.step){
  hint=sug.hint||hint;if(sug.t&&!sug.pad)title=sug.t;
  set(progress,sug.step+' / '+GUIDE.length);
  progress.setAttribute('aria-label','Step '+sug.step+' of '+GUIDE.length);
  $('goal').style.setProperty('--progress',100*sug.step/GUIDE.length+'%');
 }else $('goal').style.removeProperty('--progress');
 $('unread').hidden=!S.co.unread;set($('unread'),String(S.co.unread));
 set($('task'),title);set($('hint'),hint);
 const img=$('taskIcon');
 if(img.dataset.pic!==icon){img.dataset.pic=icon;img.src=pics[icon].url}
 if(time<nextBadgeTime)return;
 nextBadgeTime=time+.44;
 const c=countAfford(),rewards=rowsFor('goals').filter(can).length;
 $('n').hidden=!c;set($('n'),String(c));
 $('rewards').hidden=!rewards;set($('rewards'),String(rewards));
}
function updateMeter(id,n,max){
 const e=$(id);
 e.classList.toggle('full',n>=max);
 const width=Math.min(100,100*n/max)+'%';
 if(e.style.getPropertyValue('--fill')!==width)e.style.setProperty('--fill',width);
}
let lastSky='';
function hud(dt){if(island)return;
 const weather=sky.kind(),skyIcon=weather==='sun'?(isDark()?'moon':'sunny'):weather;
 const season=sky.season().n,day=Math.floor(S.co.clock/DAY)+1,key=season+day+skyIcon;
 if(lastSky!==key){
  lastSky=key;
  $('skyIcon').setAttribute('href','#'+skyIcon);
  set($('season'),season+' · '+day);
  $('mapb').title='Day '+day+' of your valley · '+season+' · '+sky.name();
 }
 set($('place'),PLOTS[plotAt(P.x,P.z)||'home'].n);shown+=(S.cash-shown)*Math.min(1,dt*12);if(Math.abs(S.cash-shown)<1)shown=S.cash;set($('cash'),fmt(shown));const c=cap(),n=S.bag.length;set($('bagt'),n+'/'+c);updateMeter('bag',n,c);{const a=allN(),b=allCap();$('sto').hidden=!b;set($('stt'),a+'/'+b);updateMeter('sto',a,b)}$('hop').hidden=!S.ride;const b=boost>0;$('boost').hidden=!b;if(b)set($('boost'),'2x prices '+Math.ceil(boost)+' s');
 earnT-=dt;if(earnShow>0&&earnT<=0){earnT=.45;floater('+'+fmt(earnShow),P.x,2.8,P.z);earnShow=0}}

// ---------- Upgrades screen ----------
let tab='you';
const TABS={you:'You',farm:'Farm',stock:'Stock',shop:'Shop',goals:'Goals',map:'Map'},PAPERS={news:'Newspaper',social:'Social',people:'People',report:'Company'};
const upCost=k=>Math.ceil(UPS[k][2]*Math.pow(UPS[k][3],up(k)));
const nextLook=l=>{const n=LOOK_LEVELS.find(v=>v>l+1);return n?'. New look at Lv. '+n:''};
const stCost=k=>{return Math.ceil((PRICE0[k]||padById[k].cost)*.3*Math.pow(1.55,stations[k].s.l))};
// A building upgrade costs money and materials.
const needs=(id,l,r)=>{r.land=padById[id]?.plot||'home';if(r.c===null)return r;const m=matsFor(id,l),f=r.f;return{...r,m,f:()=>{payMats(m);f()}}};
function marketRow(k){const m=markets[k],l=mkL(k),d=MARKETS[k],q=OWN_LOOK[k];if(!m)return null;
 return needs(k,l,{pic:q?q[0]+lookOf(l):'bikes',n:d.n,d:k=='m9'?'Riders carry 2 more to the main town':k=='m12'?'Vans and trucks carry 8% more to the main town'+nextLook(l):k=='m27'?'The train carries '+trainCap()+' goods to the main town. Adds 8%'+nextLook(l):k=='m31'?'The ship carries '+shipCap()+' goods to the world market and sails when it is full. Goods sell for 3% more overseas'+nextLook(l):(k=='m8'?S.rooms.filter(q=>q.s==1).length+' of '+S.rooms.length+' rooms taken. Meals and rooms earn 12% more':k=='m10'?'Bread, cakes and warm dishes sell for 12% more':k=='m11'?'Clothes sell for 12% more':k=='m14'?'Grain, flour, fruit and vegetables sell for 12% more':k=='m15'?'Furniture and baskets sell for 12% more':k=='m16'?'Gold, rings and crystals sell for 12% more':k=='m13'?'Ice cream sells for 12% more here':k=='m17'?'Fresh vegetables sell for 12% more':k=='m18'?'Pickles, sauces, chips and spices sell for 12% more':k=='m19'?'Stone, sand, bricks and pots sell for 12% more':k=='m20'?'Fresh fruit and juices sell for 12% more':k=='m21'?'Sweets, sugar and jam sell for 12% more':k=='m22'?'Tea and coffee sell for 12% more':k=='m23'?'Roses and lavender sell for 12% more':k=='m24'?'Soap, perfume, candles and glass sell for 12% more':k=='m25'?'Furniture, maple and birch sell for 12% more':k=='m26'?'Gifts, books, toys, kites and paper sell for 12% more':k=='m28'?'Tuna, oysters, salt and canned tuna sell for 12% more':k=='m29'?'Pearls and necklaces sell for 12% more':k=='m30'?'Seafood dishes sell for 12% more':k=='m32'?'Marshmallows, pies and lanterns sell for 12% more':'Eggs sell for 12% more')+nextLook(l)+(k=='m8'&&ROOMS[lookOf(l)+1]>ROOMS[lookOf(l)]?' and '+ROOMS[lookOf(l)+1]+' rooms':''),l,c:l>=MAXL?null:Math.ceil(d.up*Math.pow(1.5,l)),f:()=>{S.mk[k]=l+1;stat('ups');if(q)levelUp(m.body,{x:m.cx,z:m.cz,w:6,d:4,h:3.8},l,l+1,()=>marketFront(m),d.n,q[0]+lookOf(l+1));else{pop(m.body,.4,.9);confetti(m.cx,m.cz,12)}}})}
function buildRow(k){const o=builds[k],l=mkL(k),d=BUILDS[k];if(!o)return null;
 return needs(k,l,{pic:k+lookOf(l),n:d.n,d:(k=='fuel'?'Tanks fill faster, and vans and trucks drive 2% faster':k=='wtower'?'Vegetables, fruit, tea, coffee and flowers grow '+Math.round(100*(WATER_GROW(l)-1))+'% faster while the sprinklers run. Adds 5%':k=='solar'?'All factories work '+Math.round(100*(POWER(l)-1))+'% faster while someone is at the batteries. Adds 2%':k=='hq'?'Everything sells for '+Math.round(100*(LEAD(l)-1))+'% more while someone is at the desk. Adds 1%':homesText()+'. They work up to 10% faster. Adds 12 beds')+nextLook(l),l,c:l>=MAXL?null:Math.ceil(d.up*Math.pow(1.5,l)),f:()=>{S.mk[k]=l+1;stat('ups');levelUp(o.body,{x:o.x,z:o.z,w:BUILD_SIZE[k][0]*2,d:BUILD_SIZE[k][1]*2,h:3.4},l,l+1,()=>buildFront(o),d.n,k+lookOf(l+1))}})}
const roadNote=()=>{const w=crew.find(w=>w.src=='*road');return!w?'':w.note=='Waiting for planks'?'. The road builders wait for planks in the wood storage':roadPlan.k?'. Now building in '+PLOTS[roadPlan.k].n:''};
function yardRow(){const l=mkL('yard'),done=Object.keys(PLOTS).filter(k=>roadN(k)>=ROAD.length).length;return S.own.yard?needs('yard',l,{pic:'yard',n:BUILDS.yard.n,d:done+' of '+S.stat.lands+' lands have a road'+roadNote()+'. Lays planks 12% faster',l,c:l>=MAXL?null:Math.ceil(BUILDS.yard.up*Math.pow(1.5,l)),f:()=>{S.mk.yard=l+1;stat('ups');const[x,z]=pc('village');confetti(x-10.3,z,12)}}):null}
// The villa is built of stone and bricks, so it is offered from the fruit land on.
const homeNext=()=>S.home+1<HOMES.length&&(S.home<2||!!S.own[S.home<3?'citrus':'toyland']);
function rowsFor(t){const o=[];const U=(k,pic)=>{const l=up(k),m=UPS[k][4];o.push({pic,n:UPS[k][0],d:UPS[k][1],l,c:l>=m?null:upCost(k),f:()=>{S.up[k]=l+1;stat('ups')}})};
 if(t=='you'){U('axe','axe');U('bag','pack');U('boots','you');U('price','cash');U('grow','n_pine');U('luck','coin');U('gold','bar');U('party','cake');U('map','ring');const d=vehDef();if(d)U('veh',d.id)}
 if(t=='farm'){if(crew.length){o.push({h:'Crew'});U('crewsp','crew');U('crewbag','plank');U('crewaxe','axe');U('night','r_ufo')}
  {const m=markets.m1;
   const next=homeNext();o.unshift({h:'Your home'},needs('home',S.home*10,{pic:'home'+S.home,n:HOMES[S.home][0],d:(next?'Move into a '+HOMES[S.home+1][0].toLowerCase()+'. ':'')+'+'+Math.round(100*HOME_PRICE*(next?S.home+1:S.home))+'% on everything sold',l:S.home,c:next?HOMES[S.home+1][1]:null,f:()=>{startWork(homeObj,{x:-10.2,z:4.2,w:3.8,d:3.1,h:2.6+S.home},()=>{setHome()},true);S.home++;news.tell('home',{l:S.home})}}),
    {h:'Wood land'},S.own.pshop?needs('pshop',S.shop,{pic:'shop'+shopLook(),n:'Plank shop',d:'Planks sell for 12% more'+nextLook(S.shop),l:S.shop,c:S.shop>=MAXL?null:Math.ceil(40*Math.pow(1.5,S.shop)),f:()=>{const a=S.shop++;stat('ups');levelUp(m.body,{x:m.cx,z:m.cz,w:5.8,d:3.8,h:3.6},a,S.shop,shopFront,'Plank shop','shop'+lookOf(S.shop))}}):null,
    ...Object.keys(TRAIN).map(k=>{const l=S.wl[k]||0;return S.own[k]?{pic:picOf(k),n:WORKER[k],d:({jack1:'Only cuts trees. Cuts and walks faster',millh:'Only runs the mill. Works 10% faster',sellh:'Only sells. Planks sell for 3% more',carryh:'Takes planks from storage to the shop. Faster, carries 1 more',keeph:'Takes wood and planks to storage and logs to the mill. Faster, carries 1 more'})[k]+(l<4?'. New clothes at Lv. 5':l<8?'. New clothes at Lv. 9':''),l,c:l>=TRAIN_MAX?null:Math.ceil(TRAIN[k][0]*Math.pow(TRAIN[k][1],l)),f:()=>{train(k);stat('ups')}}:null}))}
  if(S.own.village)o.push({h:'Egg village'},marketRow('m7'),marketRow('m8'),marketRow('m9'),yardRow());
  if(S.own.bakery)o.push({h:'Grain land'},marketRow('m10'));
  if(S.own.street)o.push({h:'Market street'},...['m14','m11','m15','m16'].map(marketRow));
  if(S.own.goats)o.push({h:'Animal land'},marketRow('m13'));
  if(S.own.depot)o.push({h:'Van yard'},marketRow('m12'),buildRow('fuel'),buildRow('homes'));
  if(S.own.veg)o.push({h:'Vegetable and stone land'},...['m18','m17','m19'].map(marketRow),buildRow('wtower'));
  if(S.own.citrus)o.push({h:'Fruit land'},...['m20','m21'].map(marketRow));
  if(S.own.mapleland)o.unshift({h:'Your brand'},{pic:'brand',n:S.brand?'Your logo and colour':'Design your own logo',d:'On your shops, vans, trucks, the train and all work clothes. '+(S.brand?'Everything sells for 5% more':'Then everything sells for 5% more'),pick:S.brand?'Change':'Design',f:()=>{tab='brand'}});
  if(S.own.festland)o.push({h:'Company town'},buildRow('hq'),marketRow('m32'));
  if(S.own.saltland)o.push({h:'Harbour land'},...['m28','m29','m30','m31'].filter(k=>S.own[k]).map(marketRow));
  if(S.own.mapleland)o.push({h:'Workshop land'},...['m25','m26','m27'].filter(k=>S.own[k]).map(marketRow),buildRow('solar'));
  if(S.own.teahill)o.push({h:'Hill land'},...['m22','m23','m24'].filter(k=>S.own[k]).map(marketRow));
  const team=Object.keys(TEAM).filter(k=>S.own[k]);
  if(team.length)o.push({h:'Hire more people'});
  for(const k of team){const n=teamOf(k),name=padName(k);o.push({pic:picOf(k),n:'Another '+name[0].toLowerCase()+name.slice(1),d:'You have '+n+' of '+TEAM[k],c:n>=TEAM[k]?null:+(padById[k].cost*Math.pow(2.2,n)).toPrecision(2),f:()=>hireMore(k)});
   if(cutsTrees(k)&&S.own.v1){const m=S.cars[k]||0;o.push({pic:'v1',n:'Buggy for '+name[0].toLowerCase()+name.slice(1),d:m<n?'Cuts much faster. '+m+' of '+n+' have one':n<TEAM[k]?'Everyone has one. Hire another first':'Everyone has one',c:m>=n?null:+(Math.max(1500,padById[k].cost*1.5)*Math.pow(1.6,m)).toPrecision(2),f:()=>buyCar(k)})}}
  if(S.own.village){o.push({h:'Land managers'});for(const k of MANAGED)if(S.own[k]&&crew.some(w=>padById[w.id].plot==k))o.push({pic:'crew_boss',n:PLOTS[k].n+' manager',d:'Everyone there works 20% faster, and the land earns twice as much while you are away',c:managerCost(k),own:S.mgr[k],f:()=>hireBoss(k)})}
  o.push({h:'Whole farm'});const D=Object.values(stations).map(q=>q.d);if(D.length)U('storage','basket');if(D.some(d=>d.in))U('power','robot');if(D.some(d=>d.pen))U('feed','carrot');if(S.own.fair)U('poster','r_carousel');
  o.push({h:'Animals and factories'});for(const k in STATIONS){const s=stations[k],d=STATIONS[k],pic=stPic(d);if(s)o.push(needs(k,s.s.l,{pic:LOOK_PIC[k]?LOOK_PIC[k]+lookOf(s.s.l):pic,n:d.n,d:(k=='tour'?'A tour of '+tourStops()+' lands earns '+fmt(rideVal(s)*TOUR.pay*tourStops())+'. Adds 35%':d.ride?'Earns '+fmt(rideVal(s))+' every '+d.t+' s. Adds 35%':d.pen?(s.s.l<10?herdN(s)+' animals'+(s.s.fd>0?', fed and 50% faster':'')+'. Adds 1 more':'12 animals. Makes goods 12% faster'):d.boats?'Boats catch 25% faster, and the stall holds more':'Works 25% faster, stores more')+(d.ride?'':s.s.l<MAXL?'. Level '+((stars(s.s.l)+1)*10+1)+': '+many(d.out)+' sell for 50% more':'')+((d.in||d.boats||d.sea)&&!d.art?nextLook(s.s.l):''),l:s.s.l,c:s.s.l>=MAXL?null:stCost(k),f:()=>{const a=s.s.l++;herd(s);if(s.hm)houseTier(s);stat('ups');if(s.body)levelUp(s.g,{x:s.cx,z:s.cz-.3,w:6.2,d:4,h:4},a,s.s.l,()=>stationLook(s),d.n,LOOK_PIC[k]?LOOK_PIC[k]+lookOf(s.s.l):pic);else{pop(s.g,.4,.8);confetti(s.cx,s.cz,16)}}}));}}
 if(t=='stock'){for(const k in STORES){const d=STORES[k],q=stores[k];if(q){const l=q.s.l,add=Math.round(d.base*.5);o.push(needs(k,l,{pic:OWN_STORE.includes(k)?storePic(k)+lookOf(l):'store',n:d.n,d:storeN(q)+' of '+storeCap(q)+' filled. Adds room for '+add+(OWN_STORE.includes(k)?nextLook(l):''),l,c:l>=(d.max||25)?null:Math.ceil((d.up||padById[k].cost*.4)*Math.pow(d.grow||1.6,l)),f:()=>{q.s.l++;stat('ups');if(OWN_STORE.includes(k))levelUp(q.g,{x:q.cx,z:q.cz-.4,w:8.4,d:4.8,h:3.8},l,q.s.l,()=>storeFront(q),d.n,storePic(k)+lookOf(q.s.l));else{pop(q.g,.4,.8);confetti(q.cx,q.cz,16)}}}))}}
  const all={};for(const k in stores)for(const i in stores[k].s.it)all[i]=(all[i]||0)+stores[k].s.it[i];const ks=Object.keys(all).sort((a,b)=>ITEMS[a].v-ITEMS[b].v);
  o.push({h:ks.length?'Building pads and upgrades use stored goods automatically. Use the orange mat to carry goods yourself.':Object.keys(stores).length?'Storage is empty. Step on a purple mat to fill it':'No storage yet. You can build one in Pine camp'});
  for(const i of ks)o.push({pic:i,n:ITEMS[i].n,d:all[i]+' stored'+(wanted(i)+all[i]>0?', next buildings need '+(wanted(i)+all[i]):''),info:1})}
 if(t=='shop'){o.push({h:'Pets, they follow you'});for(const k in PETS){const p=PETS[k];o.push({pic:k,n:p[0],d:p[1],own:S.pets[k],c:p[2],f:()=>{S.pets[k]=1;addPets()}})}
  o.push({h:'Hats, each new one adds 3% to all sales'});for(const k in HATS){const h=HATS[k];if(S.hats[k])o.push({pic:'h_'+k,n:h[0],d:S.hat==k?'You are wearing it':'In your wardrobe',wear:k});else o.push({pic:'h_'+k,n:h[0],d:'+3% sales',c:h[1],f:()=>{S.hats[k]=1;S.hat=k;wear()}})}}
 if(t=='goals'){fillOrders();o.push({h:'Orders, sell these for a bonus'});S.orders.forEach((q,i)=>{const v=worth(q.it)*priceMul()/(boost>0?2:1)*q.n*.8;o.push({pic:q.it,n:'Sell '+q.n+' '+many(q.it),d:q.got+' of '+q.n+' sold',bar:q.got/q.n,claim:q.got>=q.n?v:0,rew:v,f:()=>{S.cash+=v;stat('orders');news.tell('order');S.orders.splice(i,1);fillOrders()}})});if(S.own.veg){fillDeals();const D=S.deals,on=D.on,row=q=>({pic:q.g[0].it,n:DEALS[q.c][0],d:(on?q.g.map(o=>o.got+' of '+o.n+' '+many(o.it)):q.g.map(o=>o.n+' '+many(o.it))).join(' and ')+' '+DEALS[q.c][1]});
   o.push({h:on?'Big contract. No deadline: everything you sell counts':'Big contracts. Choose one, there is no deadline'});
   if(on){const v=dealValue(on),ok=dealDone(on);o.push({...row(on),bar:on.g.reduce((a,o)=>a+o.got/o.n,0)/on.g.length,claim:ok?v:0,rew:v,f:()=>{S.cash+=v;stat('deals');news.tell('deal',{w:DEALS[on.c][0],f:DEALS[on.c][1],g:on.g.map(o=>o.n+' '+many(o.it)).join(' and '),pic:on.g[0].it});S.deals={on:null,offer:[]};fillDeals()}})}
   else for(const q of D.offer)o.push({...row(q),d:row(q).d+'. Pays '+fmt(dealValue(q)),pick:1,f:()=>{S.deals={on:q,offer:[]}}})}
  if(S.own.citrus){const won=awardsWon(),left=Object.keys(AWARDS).filter(k=>!won.includes(k)).map(k=>{const[a,b]=AWARDS[k][3](S);return{k,a,b,f:Math.min(1,a/b)}}).sort((x,y)=>y.f-x.f)[0];
   o.push({h:'Awards. Each one adds 1% to everything sold'});
   if(left)o.push({pic:'award',n:'Next: '+AWARDS[left.k][0],d:AWARDS[left.k][2]+'. '+(left.k=='million'?fmt(Math.min(left.a,left.b)):Math.min(left.a,left.b).toLocaleString('en-US'))+' so far',bar:left.f,info:1});
   for(const k of won)o.push({pic:'award',n:AWARDS[k][0],d:'From '+AWARDS[k][1][0].toLowerCase()+AWARDS[k][1].slice(1)+': '+AWARDS[k][2][0].toLowerCase()+AWARDS[k][2].slice(1),info:1})}
  o.push({h:'Wildflowers at home'},{pic:'rose',n:flowerCount()+' of 24 flowers',info:1,
   d:flowerCount()===24?'Your seaside garden is in full bloom.':(16-(S.garden||0)%16)+' petals to the next flower. Gather crops, collect coins or sell goods.',
   bar:Math.min(1,(S.garden||0)/(24*16))});
  o.push({h:'Goals'});for(const[n,s,a,r]of GOALS){if(s=='deals'&&!S.own.veg)continue;const i=S.goals[s]||0,v=S.stat[s]||0;if(i>=a.length)o.push({pic:'coin',n,d:'All done',own:1});else o.push({pic:'coin',n,d:Math.min(v,a[i]).toLocaleString('en-US')+' of '+a[i].toLocaleString('en-US'),bar:Math.min(1,v/a[i]),claim:v>=a[i]?r[i]:0,rew:r[i],f:()=>{S.goals[s]=i+1;S.cash+=r[i]}})}
  if(S.pres)o.push({h:'Valley '+(S.pres+1)+', everything sells for '+(S.pres+1)+'x'});o.push({h:document.title},{pic:'you',n:'Start over',d:'Deletes all progress on this device',reset:1})}
 const L=o.filter(Boolean);return L.filter((q,i)=>!q.h||t=='stock'||i+1<L.length&&!L[i+1].h)}
const can=r=>r.claim>0||r.f&&r.c&&!r.own&&r.c<=S.cash&&r.rew===undefined&&(!r.m||hasMats(r.m));
const countAfford=()=>['you','farm','stock','shop'].reduce((a,t)=>a+rowsFor(t).filter(can).length,0);
let sure=0,pressing=false;
addEventListener('pointerdown',()=>{pressing=true},true);
for(const type of ['pointerup','pointercancel'])addEventListener(type,()=>{pressing=false},true);
addEventListener('blur',()=>{pressing=false});
// What the headquarters knows about the company.
const reportData=()=>({minute:Object.values(S.inc).reduce((a,b)=>a+b,0)*60,lands:Object.keys(S.inc).filter(k=>S.own[k]&&S.inc[k]>0).map(k=>({n:PLOTS[k].n,pic:landPic[k],v:S.inc[k]*60})).sort((a,b)=>b.v-a.v).slice(0,5),
 facts:[[crew.length,'people in the team'],[S.stat.lands+' of '+Object.keys(PLOTS).length,'lands'],[(S.stat.sold||0).toLocaleString('en-US'),'goods sold'],[(S.stat.ups||0).toLocaleString('en-US'),'upgrades'],[(S.stat.tours||0).toLocaleString('en-US'),'farm tours'],[(S.stat.exports||0).toLocaleString('en-US'),'ships sent out']],
 lead:lead>1?Math.round(100*(lead-1)):0});
function uiIcon(id){
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
 const use=document.createElementNS(svg.namespaceURI,'use');
 use.setAttribute('href','#'+id);svg.setAttribute('aria-hidden','true');svg.append(use);
 return svg;
}
function tabIcon(k){
 const key={you:'you',farm:'home2',shop:'h_crown',social:'heart',people:'crew',report:'hq0'}[k];
 if(key&&pics[key]){const i=new Image();i.alt='';i.src=pics[key].url;return i}
 return uiIcon(({stock:'box',shop:'coin',goals:'scroll',map:'map',news:'paper',social:'leaf'})[k]||'paper');
}
// Filter the model before creating cards. Preserve the controls on timed
// refreshes so an open Android select menu stays usable.
let currentSection='',readyOnly=false;
function filterRows(rows){
 const selector=$('section'),ready=$('readyOnly');
 const sections=rows.filter(r=>r.h).map(r=>r.h);
 const split=sections.length>1,filterable=['farm','you','goals','shop'].includes(tab);
 if(!filterable)return rows;
 const search=tab==='farm'||tab==='you';
 $('findTools').hidden=!search;
 const query=search?$('findUpgrade').value.trim().toLowerCase():'',mode=search?$('priority').value:'';
 if(search){
  let section='';
  for(const r of rows){
   if(r.h){section=r.h;continue}
   if(r.f&&!r.reset)r.pin=[tab,section,r.n].join('|');
  }
 }
 const labels=sections.map(n=>n===document.title?'Game settings':n.split(/[,.]/)[0]);
 if(!sections.includes(currentSection))currentSection='';
 const signature=JSON.stringify(sections);
 if(selector.dataset.options!==signature){
  selector.dataset.options=signature;
  selector.replaceChildren(new Option('All sections',''),...sections.map((n,i)=>new Option(labels[i],n)));
 }
 selector.value=currentSection;
 selector.hidden=!split;
 $('filterTitle').hidden=split;set($('filterTitle'),tab==='you'?'Personal upgrades':'Farm upgrades');
 $('filters').hidden=rows.length<5&&!readyOnly;
 let group='',pending=null,count=0;
 const result=[];
 for(const row of rows){
  if(row.h){group=row.h;pending=row;continue}
  if(currentSection&&group!==currentSection)continue;
  if(query&&!(row.n+' '+group+' '+row.d).toLowerCase().includes(query))continue;
  if(mode==='star'&&!S.pins.includes(row.pin))continue;
  if(mode==='near'&&tab==='farm'&&(row.land||'home')!==(plotAt(P.x,P.z)||'home'))continue;
  const available=can(row);
  if(mode==='next'&&!available)continue;
  if(available)count++;
  if(readyOnly&&!available)continue;
  if(pending){result.push(pending);pending=null}
  result.push(row);
 }
 ready.setAttribute('aria-pressed',String(readyOnly));
 set(ready,(tab==='goals'?'Claimable':'Can buy')+' · '+count);
 if(mode==='next'&&result.length){
  const next=result.filter(r=>!r.h).sort((a,b)=>Number(S.pins.includes(b.pin))-Number(S.pins.includes(a.pin))||a.c-b.c);
  return [{h:'Ready now, favourites first'},...next.slice(0,5)];
 }
 if(!result.length)result.push({h:query?'No matches in this section.':mode==='star'?'Tap a star on an upgrade to save it here.':tab==='goals'?'No rewards to claim here yet.':'Nothing here fits your budget and supplies yet.'});
 return result;
}
function refreshFilters(){
 sure=0;renderSheet();$('list').scrollTop=0;
}
$('findUpgrade').oninput=refreshFilters;
$('priority').onchange=refreshFilters;
$('section').onchange=e=>{currentSection=e.target.value;refreshFilters()};
$('readyOnly').onclick=()=>{readyOnly=!readyOnly;refreshFilters()};
function renderSheet(){
 const sheet=$('sheet');
 $('findTools').hidden=true;
 if(sheet.dataset.tab!==tab){$('findUpgrade').value='';$('priority').value='';sheet.dataset.tab=tab;currentSection='';readyOnly=false;sure=0;$('list').scrollTop=0}
 $('filters').hidden=true;
 $('droneSheet').hidden=tab!=='drone';
 if(tab==='valley')return drawValley();
 if(tab==='drone'){$('tabs').hidden=true;set($('heading'),'Drone Sell');return showPickup()}
 const paper=tab in PAPERS,shownTabs=paper?Object.fromEntries(Object.entries(PAPERS).filter(([k])=>k!='report'||S.own.hq)):TABS;set($('heading'),({news:'News',social:'News',people:'People',report:'Company report',map:'Map',sound:'Settings',brand:'Your brand',stock:'Storage',shop:'Shop',goals:'Goals'})[tab]||'Upgrades');const T0=$('tabs');T0.hidden=tab=='sound'||tab=='brand';T0.replaceChildren(...Object.keys(shownTabs).map(k=>{const b=document.createElement('button');b.setAttribute('role','tab');b.setAttribute('aria-selected',k==tab);b.append(tabIcon(k),shownTabs[k]);if(!paper&&k!=tab&&rowsFor(k).some(can))b.append(document.createElement('i'));b.onclick=()=>{tab=k;sure=0;renderSheet();$('list').scrollTop=0};return b}));
 set($('scash'),fmt(S.cash));if(tab=='map')return drawMap();if(tab=='sound')return drawSound();if(tab=='brand')return drawBrand();if(tab=='news')return news.drawPaper($('list'),pics,save);if(tab=='report')return news.drawReport($('list'),pics,reportData());if(tab=='social')return news.drawSocial($('list'),pics);if(tab=='people')return drawPeople($('list'),teamList(),homesText());$('list').replaceChildren(...filterRows(rowsFor(tab)).map(r=>{if(r.h){const h=document.createElement('h3');h.textContent=r.h;
   if(['farm','you'].includes(tab)){h.tabIndex=0;h.className='fold';h.setAttribute('role','button');h.setAttribute('aria-expanded','true');
    h.onclick=()=>{const fold=h.getAttribute('aria-expanded')==='true';h.setAttribute('aria-expanded',!fold);
     for(let e=h.nextElementSibling;e&&e.tagName!=='H3';e=e.nextElementSibling)e.hidden=fold};
    h.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();h.click()}}}
   return h}
  const e=document.createElement('div');e.className=can(r)?'row available':'row';const i=new Image;i.src=pics[r.pic].url;i.alt='';const d=document.createElement('div'),b=document.createElement('b'),s=document.createElement('span');b.textContent=r.n;if(r.l!==undefined){const level=document.createElement('small');level.textContent='Lv. '+(r.l+1);b.append(level)}s.textContent=r.d;d.append(b,s);
  if(r.bar!==undefined){const q=document.createElement('div');q.className='bar';q.innerHTML='<i style="width:'+r.bar*100+'%"></i>';d.append(q)}
  if(r.m){const q=document.createElement('div');q.className='mats';for(const k in r.m){const c=document.createElement('em'),p=new Image,h=stockOf(k)+bagN(k);p.src=pics[k].url;p.alt='';if(h<r.m[k])c.className='lack';c.append(p,Math.min(h,r.m[k])+' / '+r.m[k]+' '+many(k));q.append(c)}d.append(q)}e.append(i,d);if(r.info)return e;
  const B=document.createElement('button');let act=null;
  if(r.reset){B.className='warn';B.textContent=sure?'Tap again':'Reset';act=()=>{if(!sure){sure=1;return}const{snd,vol,comfort}=S;S=fresh();S.snd=snd;S.vol=vol;S.comfort=comfort;rebuild();closeSheet()}}
  else if(r.wear){B.className='alt';B.textContent=S.hat==r.wear?'Wearing':'Wear';B.disabled=S.hat==r.wear;act=()=>{S.hat=r.wear;wear()}}
  else if(r.pick){B.textContent=r.pick===1?'Accept':r.pick;act=()=>{r.f();sfx('pick')}}
  else if(r.own){B.textContent=r.rew===undefined&&tab=='goals'?'Done':'Yours';B.disabled=true}
  else if(r.rew!==undefined){B.textContent=r.claim?'Claim '+fmt(r.rew):fmt(r.rew);B.disabled=!r.claim;act=()=>{r.f();sfx('coin')}}
  else if(r.c===null){B.textContent='Max';B.disabled=true}else{B.textContent=fmt(r.c);B.disabled=r.c>S.cash||!!r.m&&!hasMats(r.m);act=()=>{if(S.cash<r.c||r.m&&!hasMats(r.m))return;S.cash-=r.c;if(tab!='shop')S.spent+=r.c;r.f();sfx('up')}}
  B.setAttribute('aria-label',r.n+', '+B.textContent);if(act)B.onclick=()=>{if(!B.isConnected||B.disabled)return;act();if(!$('sheet').hidden)renderSheet();save()};e.append(B);
  if(r.pin){
   const star=document.createElement('button'),pinned=S.pins.includes(r.pin);
   star.className='pin';star.textContent=pinned?'\u2605':'\u2606';
   star.setAttribute('aria-label','Favourite '+r.n);star.setAttribute('aria-pressed',pinned);
   star.onclick=()=>{S.pins=pinned?S.pins.filter(k=>k!==r.pin):[...S.pins,r.pin];renderSheet();save()};
   e.classList.add('pinnable');e.append(star);
  }
  return e}))}
// Sound: one switch, and a slider for each kind of sound.
const SOUNDS={music:['Music','Slow, soft notes'],nature:['Nature','Birds, wind, rain and sea'],work:['Work','Chopping, coins and building']};
// Soundscapes and view choices are local to this farm. The clock and economy
// keep running normally when the player chooses a different view in Relax.
const MIXES={pure:[0,.65,.85],rain:[.15,.85,.55],ocean:[.1,.95,.55],sleep:[0,.45,0],bright:[.25,.55,.9]};
const COMFORT={
 mix:[['custom','My mix'],['pure','Pure ASMR'],['rain','Rainy evening'],['ocean','Ocean breeze'],['sleep','Sleep'],['bright','Satisfying']],
 quiet:[[0,'Show all'],[1,'Minimal']],
 zoom:[[1,'Standard'],[.86,'Closer'],[1.14,'Wider']],
 still:[[0,'Follow workers'],[1,'Stay put']],
 light:[['auto','Day & night'],['sun','Sunny'],['dusk','Sunset'],['night','Moonlight']],
 weather:[['auto','Natural'],['sun','Clear'],['rain','Rain'],['mist','Mist'],['snow','Snow']],
 power:[[0,'Adaptive'],[1,'Battery saver']],
 buzz:[[0,'Off'],[1,'Gentle'],[2,'Frequent']]
};
function applyComfort(){
 audio.settings(S.haven);
 const c=S.comfort;
 audio.preset(c.mix||'custom');
 document.body.classList.toggle('minimal',!!c.quiet);
 if(c.quiet){pendingNews='';$('ticker').className=''}
}
let lastPulse=-1;
function touchPulse(ms){
 const level=S.comfort.buzz;
 const now=performance.now()/1000;
 if(!level||watching()||now-lastPulse<(level===2?.12:.32))return;
 lastPulse=now;
 if(self.AndroidPhoto?.pulse)AndroidPhoto.pulse();
 else if(navigator.vibrate)navigator.vibrate(ms);
}
function preference(k,label){
 const row=document.createElement('label'),sel=document.createElement('select');
 row.className='pref';sel.id='pref_'+k;sel.setAttribute('aria-label',label);
 for(const [value,name] of COMFORT[k])sel.append(new Option(name,String(value)));
 sel.value=String(S.comfort[k]??COMFORT[k][0][0]);
 sel.onchange=()=>{
  const c=S.comfort;
  if(k==='mix'&&(!c.mix||c.mix==='custom'))c.manual=Object.values(S.vol);
  c[k]=COMFORT[k][sel.selectedIndex][0];
  if(k==='mix'){
   const mix=MIXES[c.mix]||c.manual||[.4,.8,.8];
   Object.keys(SOUNDS).forEach((s,i)=>S.vol[s]=mix[i]);
   sndIcon();if(tab==='sound')drawSound();
  }
  if(k==='power'){frameBudget.held=frameBudget.before=0;rhythm.last.length=rhythm.beat=rhythm.debt=0;graphics()}
  if(k==='buzz'){lastPulse=-1;touchPulse(9)}
  applyComfort();save();
 };
 row.append(label,sel);return row;
}
function viewSettings(){
 const box=document.createElement('section');
 box.className='prefs';
 function group(name,...rows){
  const h=document.createElement('h3');h.textContent=name;box.append(h,...rows);
 }
 const game=[preference('quiet','Interface'),preference('zoom','Camera zoom'),preference('power','Graphics')];
 if(self.AndroidPhoto?.pulse||navigator.vibrate)game.push(preference('buzz','Touch feedback'));
 group('Play',...game);
 group('Relax & photo',preference('still','Relax camera'),preference('light','Light'),preference('weather','Weather'));
 box.append(Haven.select('While moving',S.haven.hide,[[0,'Show controls'],[1,'Hide clutter']],v=>{S.haven.hide=+v;save()}));
 Haven.audioPanel(box,S,audio,save);return box;
}
function drawSound(){
 const top=document.createElement('div'),t=document.createElement('div'),n=document.createElement('b'),h=document.createElement('span'),b=document.createElement('button');
 top.className='row';n.textContent='All sound';h.textContent=S.snd?'Sound is on':'Sound is off';t.append(n,h);b.textContent=S.snd?'Turn off':'Turn on';b.id='mute';b.className=S.snd?'alt':'';b.onclick=()=>{S.snd=S.snd?0:1;sndIcon();if(S.snd)sfx('pick');save();drawSound()};top.append(t,b);
 const calm=top.cloneNode(true),go=calm.lastChild;calm.querySelector('b').textContent='Relax mode';calm.querySelector('span').textContent='Watch the valley at your own pace';go.id='relaxb';go.className='';go.textContent='Start';go.onclick=relaxOn;
 const cam=calm.cloneNode(true),shoot=cam.lastChild;cam.querySelector('b').textContent='Photo mode';cam.querySelector('span').textContent='Frame, save or share a picture';shoot.id='photob';shoot.textContent='Open';shoot.onclick=photoOn;
 for(const [e,id] of [[calm,'leaf'],[cam,'camera'],[top,'speaker']])e.prepend(uiIcon(id));
 $('list').replaceChildren(calm,cam,preference('mix','Soundscape'),top,...Object.keys(SOUNDS).map(k=>{const e=document.createElement('div'),l=document.createElement('label'),v=document.createElement('output'),i=document.createElement('input'),d=document.createElement('span'),show=()=>{v.textContent=Math.round(S.vol[k]*100)+'%';i.style.setProperty('--value',v.textContent)};
  e.className='row sound';l.textContent=SOUNDS[k][0];l.append(v);l.htmlFor=i.id='vol_'+k;d.textContent=SOUNDS[k][1];i.type='range';i.min=0;i.max=100;i.step=5;i.value=S.vol[k]*100;show();
  i.oninput=()=>{S.comfort.mix='custom';$('pref_mix').value='custom';audio.preset('custom');S.vol[k]=i.value/100;audio.setVolume(k,S.vol[k]);show()};i.onchange=()=>{if(k=='work')sfx('coin');save()};e.append(l,d,i);return e}),viewSettings())}
// The brand: choose a colour and a logo, see them on a flag, then put them on everything.
function logoCanvas(b,size,flag){
 const c=document.createElement('canvas'),x=c.getContext('2d'),hex=n=>'#'+n.toString(16).padStart(6,'0'),[a,e]=BRAND_COLORS[b.c];c.width=flag?size*1.5:size;c.height=size;
 if(flag){x.fillStyle=hex(a);roundBox(x,4,4,c.width-8,size-8,size*.08);x.fill();x.fillStyle=hex(e);x.fillRect(4,size*.86,c.width-8,size*.07)}
 const k=size*(flag?.7:.94);x.translate(c.width/2,size*(flag?.45:.5));x.fillStyle='#fffaf0';x.beginPath();x.arc(0,0,k/2,0,7);x.fill();
 for(const[t,i,w,h,u,v,r]of LOGOS[b.l]){x.save();x.translate(u*k,-v*k);x.rotate(-r);x.fillStyle=hex(i?e:a);x.beginPath();if(t=='b')x.rect(-w*k/2,-h*k/2,w*k,h*k);else if(t=='s')x.ellipse(0,0,w*k/2,h*k/2,0,0,7);else{x.moveTo(-w*k/2,0);x.lineTo(w*k/2,0);x.lineTo(0,-h*k)}x.fill();x.restore()}
 return c}
let sketch=null;
function drawBrand(){
 sketch=sketch||{...(S.brand||{c:5,l:'Star'})};const box=document.createElement('div'),big=logoCanvas(sketch,240,true),row=(name,list,on,draw,label,set)=>{const h=document.createElement('h3'),p=document.createElement('div');h.textContent=name;p.className='pick';for(const q of list){const b=document.createElement('button');b.append(draw(q));b.setAttribute('aria-label',label(q));b.setAttribute('aria-pressed',on(q));b.onclick=()=>{set(q);sfx('pick');drawBrand()};p.append(b)}return[h,p]};
 box.id='brand';big.className='flagpic';big.setAttribute('role','img');big.setAttribute('aria-label',BRAND_COLORS[sketch.c][2]+' flag with a '+sketch.l.toLowerCase());
 const use=document.createElement('button'),same=S.brand&&S.brand.c==sketch.c&&S.brand.l==sketch.l;use.className='use';use.textContent=same?'This is your brand':'Use this design';use.disabled=!!same;use.onclick=()=>{setBrand(sketch);sketch=null;closeSheet()};
 box.append(big,...row('Colour',BRAND_COLORS.map((_,i)=>i),i=>i==sketch.c,i=>logoCanvas({c:i,l:sketch.l},64,true),i=>BRAND_COLORS[i][2],i=>sketch.c=i),...row('Logo',Object.keys(LOGOS),l=>l==sketch.l,l=>logoCanvas({c:sketch.c,l},64),l=>l,l=>sketch.l=l),use);
 $('list').replaceChildren(box)}
function setBrand(b){
 const first=!S.brand;S.brand={c:b.c,l:b.l};
 for(const w of crew){const o=TRAIN[w.id]?workerBody(w.id,w.who):bodyOf(roleOf(w.id),LOOK[roleOf(w.id)][1],w.who);w.o.removeFromParent();disposeModel(w.o);w.o=o;world.add(o)}
 for(const w of bosses.splice(0)){w.o.removeFromParent();disposeModel(w.o);addBoss(w.plot);Object.assign(bosses[bosses.length-1],{x:w.x,z:w.z})}
 if(builds.hq)buildFront(builds.hq);
 for(const k in markets){const m=markets[k];if(k=='m1')shopFront();else if(m.d.up)marketFront(m);else dress(m.g.children[0],flagged(marketLook(SHOP_COLOR[k])),'coin')}
 if(first)news.tell('brand',{l:b.l.toLowerCase(),c:BRAND_COLORS[b.c][2].toLowerCase()});confetti(P.x,P.z,30);sfx('up');banner('Your brand is everywhere now!');save()}
// Map: tap a land you own to go there
function drawMap(){
 const l=$('list'),h=document.createElement('h3'),m=document.createElement('div');
 const here=plotAt(P.x,P.z),plots=Object.keys(PLOTS);
 const total=document.createElement('b');
 total.textContent=plots.filter(k=>S.own[k]).length+' / '+plots.length+' lands';
 h.append('Tap a land to travel',total);h.className='mapTitle';m.className='map';
 for(const id of plots){
  const p=PLOTS[id],b=document.createElement('button'),own=S.own[id];
  b.style.gridColumn=p.g[0]+4;b.style.gridRow=p.g[1]+4;
  if(own)b.style.setProperty('--land','#'+new T.Color(p.c).getHexString());
  const i=new Image(),n=document.createElement('span');
  i.src=pics[landPic[id]].url;i.alt='';n.textContent=p.n;b.append(i,n);
  b.disabled=!own||id===here;b.title=p.n;
  if(!own){
   b.className='locked';
   const cost=document.createElement('small');
   cost.textContent=fmt(padById[id].cost-(S.paid[id]||0));
   b.append(uiIcon('lock'),cost);b.setAttribute('aria-label',p.n+', locked, '+cost.textContent);
  }else if(id===here){
   b.className='here';b.setAttribute('aria-current','location');
   b.setAttribute('aria-label',p.n+', current location');
  }else b.setAttribute('aria-label','Travel to '+p.n);
  b.onclick=()=>{const[x,z]=pc(id);P.x=S.px=x;P.z=S.pz=z;P.sw=0;look.x=x;look.z=z;if(S.ride){S.vx=x;S.vz=z}dwell=0;confetti(x,z,14);sfx('up');closeSheet()};
  m.append(b);
 }
 const box=document.createElement('div');box.className='mapbox';box.append(m);
 const ways=document.createElement('div'),filter=document.createElement('select'),jump=document.createElement('select');
 ways.id='mapWays';filter.setAttribute('aria-label','Land type');jump.setAttribute('aria-label','Quick travel');
 const fav=S.haven.fav;
 for(const label of ['All lands','Favourites','Forests','Waterfront','Farms','Town'])filter.add(new Option(label,label));
 const category=id=>['home','oak','orchard','deep','jungle','mapleland','birchland','snow'].includes(id)?'Forests':
 ['beach','villas','pierland','harbor','saltland','pearlbay','cargoland','glassland'].includes(id)?'Waterfront':
 Object.values(FIELDS).some(d=>d.plot===id)?'Farms':'Town';
 const update=()=>{
  jump.replaceChildren(new Option('Quick travel',''));
  plots.forEach((id,i)=>{
   const match=filter.value==='All lands'||(filter.value==='Favourites'?fav.includes(id):filter.value===category(id));
   m.children[i].style.opacity=match?'1':'.32';
   if(match&&S.own[id]&&id!==here)jump.add(new Option((fav.includes(id)?'★ ':'')+PLOTS[id].n,id))
  })
 };
 filter.onchange=update;jump.onchange=()=>{if(jump.value)m.children[plots.indexOf(jump.value)].click()};update();
 const star=Haven.button(fav.includes(here)?'★':'☆',()=>{if(!here)return;
  const i=fav.indexOf(here);if(i>=0)fav.splice(i,1);else fav.push(here);star.textContent=fav.includes(here)?'★':'☆';save();update()
 });star.setAttribute('aria-label','Favourite current land');
 ways.append(filter,jump,star);l.replaceChildren(h,ways,box);
 centerMap();
}
function centerMap(){
 const q=document.querySelector('.map .here'),box=q?.closest('.mapbox');
 if(!box)return;
 box.scrollLeft=q.offsetLeft+(q.offsetWidth-box.clientWidth)/2;
 box.scrollTop=q.offsetTop+(q.offsetHeight-box.clientHeight)/2;
}
$('goals').onclick=()=>{tab='goals';openSheet()};
$('bag').onclick=()=>{if(!airTrip){tab='drone';openSheet()}};
$('sto').onclick=()=>{tab='stock';openSheet()};
$('mapb').onclick=()=>{tab='map';openSheet()};
$('newsb').onclick=()=>{tab='news';openSheet()};
function openSheet(){$('savedToast').hidden=true;if(!$('dlg').hidden)return;$('findUpgrade').value='';$('priority').value='';currentSection='';readyOnly=false;$('sheet').hidden=false;joyEnd();for(const k in keys)delete keys[k];renderSheet();$('list').scrollTop=0;$('list').focus({preventScroll:true})}
function closeSheet(){if(tab=='brand'){tab='farm';sketch=null}$('sheet').hidden=true;sure=0;sugT=nextBadgeTime=0;save()}
$('up').onclick=()=>{if(tab!='farm'&&tab!='you')tab='you';openSheet()};$('x').onclick=closeSheet;$('sheet').onclick=e=>{if(e.target==$('sheet'))closeSheet()};
$('hop').onclick=()=>{if(!S.ride)return;S.ride=0;const a=P.ry+H;S.vx=P.x;S.vz=P.z;P.x+=Math.sin(a)*2.2;P.z+=Math.cos(a)*2.2;if(!plotAt(P.x,P.z)){P.x=S.vx-Math.sin(a)*2.2;P.z=S.vz-Math.cos(a)*2.2}P.cool=1.2;$('hop').blur()};
function sndIcon(){for(const k in S.vol)audio.setVolume(k,S.vol[k]);audio.setEnabled(S.snd);$('snd').setAttribute('aria-pressed',Boolean(S.snd));$('snd').innerHTML='<svg viewBox="0 0 24 24"><path d="M4 9.5h3.5L12 5.5v13L7.5 14.5H4z"/>'+(S.snd?'<path d="M15.5 9a4.5 4.5 0 010 6M18.3 6.5a8 8 0 010 11"/>':'<path d="M16 9.5l5 5M21 9.5l-5 5"/>')+'</svg>'}
$('snd').onclick=()=>{tab='sound';openSheet()};
function dialog(h,p,ok,f,alt,g,extra){const d=$('dlg');d.hidden=false;d.querySelector('.away')?.remove();if(extra)d.querySelector('p').after(extra);d.querySelector('h2').textContent=h;d.querySelector('p').textContent=p;const b=d.querySelector('.big');b.textContent=ok;b.onclick=()=>{if(d.hidden)return;d.hidden=true;f()};d.querySelector('.alt')?.remove();if(alt){const a=document.createElement('button');a.className='alt';a.textContent=alt;a.style.cssText='margin-top:12px;min-height:44px;background:none;width:100%';a.onclick=()=>{d.hidden=true;g()};d.firstChild.append(a)}for(const k in keys)delete keys[k];joyEnd()}

// ---------- Saving and starting ----------
let warnedAboutSave=false;
let toastTimer;
function status45(label){
 const out=$('savedToast');out.hidden=false;out.textContent=label;clearTimeout(toastTimer);
 toastTimer=setTimeout(()=>out.hidden=true,2600)
}
function saveNow(){
 if(!save()){status45('Could not save here. Use Valley → Saves → Save file.');return false}
 try{
  if(!Haven.checkpoint(KEY,S))throw Error();
  status45('✓ Saved on this device · '+new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'}));
  sfx('catch');return true
 }catch(_){status45('Progress saved. No room for another restore point.');return false}
}
$('saveNow').onclick=$('visitSave').onclick=saveNow;
function save(){
 S.at=Date.now();S.px=P.x;S.pz=P.z;S.boost=Math.max(0,boost);
 try{localStorage.setItem(KEY,JSON.stringify(S));warnedAboutSave=false;return true}
 catch(e){
  if(!warnedAboutSave)banner('Could not save progress');
  warnedAboutSave=true;
 }
}
function addPets(){for(const k in PETS)if(S.pets[k]&&!pets.find(p=>p.id==k)){const m=mesh(ANIMAL_ART[k]);m.scale.setScalar(1.15);scene.add(m);pets.push({id:k,m,x:P.x,z:P.z-1,ry:0,w:0})}}
function rebuild(){
 Haven.day(S);Haven.earn(S);lastAuto=0;
 airTrip=null;setDroneBusy(false);notifiedPad='';traces.length=0;nextStepSound=0;lastPulse=-1;
 applyComfort();
 for(const k in wilds)dropWild(wilds[k]);wilds={};works=[];focus=null;homeObj=null;
 disposeModel(world);camp=null;scene.remove(world);world=new T.Group();scene.add(world);boxes={};fields={};stations={};markets={};stores={};giveBack();crew=[];bosses=[];builds={};taleGap=20;guests=[];guestT=4;cleanT=0;roadMesh=null;landEarn={};roadPlan={k:null};roadPart=0;roadSite=null;for(const id in pads)delete pads[id];anims=[];hops={};spinners=[];smokes=[];movers=[];foams.length=0;flyers.length=0;bits.length=0;accents.length=0;bagBounce=0;nearTill=-1;life.reset();chest=null;boost=S.boost||0;unloading=false;
 for(const p of pets){scene.remove(p.m);disposeModel(p.m)}pets=[];
 for(const f of fls){f.e.hidden=true;f.t=0}
 sug=null;sugT=nextBadgeTime=0;shown=S.cash;time=0;chestT=45;
 earnT=earnShow=crewEarn=crewT=goose=dwell=needT=stT=padT=xferT=0;
 P.face=null;P.sp=P.sw=P.cool=0;P.ry=.85;
 $('ban').className=$('ticker').className=pendingNews='';
 for(const k in PLOTS)if(S.own[k])addLand(k,1);else addWild(k);for(const k in CREW)if(S.own[k]&&S.own[padById[k].plot]){const[x,z]=pc(padById[k].plot);for(let i=0;i<teamOf(k);i++)addCrew(k,x+rnd(-2,2),z+rnd(-1,1),i)}for(const k of MANAGED)if(S.mgr[k]&&S.own[k])addBoss(k);drawRoads();S.stat.lands=Object.keys(PLOTS).filter(k=>S.own[k]).length;S.stat.crew=crew.length;
 
 P.x=S.px;P.z=S.pz;
 if(!plotAt(P.x,P.z)){P.x=0;P.z=1.5}
 if(!plotAt(S.vx,S.vz)){S.vx=0;S.vz=0}
 look.x=P.x;look.z=P.z;
 setVehicle();wear();addPets();refreshPads(false);sndIcon();fillOrders()}
// Saves from version 1.5 and older: keep everything, and fill in what is new.
function fromOldValley(s){
 let v=0;const sum=(first,grow,n)=>{for(let i=0;i<n;i++)v+=first*Math.pow(grow,i)};
 for(const id in s.own)if(padById[id])v+=padById[id].cost;for(const id in s.paid)v+=s.paid[id];
 for(const k in s.up)sum(UPS[k][2],UPS[k][3],s.up[k]);
 for(const k in s.st)sum((PRICE0[k]||padById[k]?.cost||0)*.3,1.55,s.st[k].l);
 s.spent=Math.round(v);
 s.own.st1=1;if(!s.store.st1)s.store.st1={l:0,it:{}};
 if(s.own.sawmill)s.own.pshop=1;
 if(s.own.sawmill||s.own.deep)s.guide=GUIDE.length;
}
// Validate v1 saves before using item names as model keys or map indices.
function load(d){
 if(!d||d.v!==1||!d.own?.home)return;
 const record=o=>o&&typeof o==='object'&&!Array.isArray(o);
 // Before version 2.3.2 a second miner had a pad of their own. They join the other miners, with their name and what they carry.
 {const of=k=>d.own[k]>0?1+clamp(d.more?.[k]|0,0,2):0,a=of('rockh'),b=of('rockh2'),key=(k,i)=>i?k+'#'+i:k,cash=(b?!a&&+d.paid?.rockh||0:+d.paid?.rockh2||0);
  if(b||cash>0)d={...d,cash:(+d.cash||0)+Math.max(0,cash)};
  if(b){d.own={...d.own,rockh:1};d.more={...d.more,rockh:a+b-1};for(const f of['cargo','ppl'])if(record(d[f])){d[f]={...d[f]};for(let i=0;i<b;i++)d[f][key('rockh',a+i)]=d[f][key('rockh2',i)]}}}
 const entries=(v,keys,max=Number.MAX_SAFE_INTEGER)=>{
  const out={};
  for(const k in v)if(Object.hasOwnProperty.call(keys,k)&&Number.isFinite(v[k])&&v[k]>0)
   out[k]=Math.min(v[k],max);
  return out;
 };
 const itemList=a=>Array.isArray(a)?a.filter(i=>Object.hasOwnProperty.call(ITEMS,i)):[];
 // Two buildings had the same id as their land. Since 1.9 they have their own.
 const st0={...d.st};if(!(d.part>=3))for(const[a,b]of[['bakery','oven'],['sheep','flock']])if(st0[a])st0[b]=st0[a];
 const s=fresh();
 if(record(d.comfort))for(const k of Object.keys(COMFORT)){
  const v=d.comfort[k];if(COMFORT[k].some(a=>a[0]===v))s.comfort[k]=v;
 }
 if(Array.isArray(d.comfort?.manual)&&d.comfort.manual.length===3&&d.comfort.manual.every(Number.isFinite))s.comfort.manual=d.comfort.manual.map(v=>clamp(v,0,1));
 if(Array.isArray(d.pins))s.pins=[...new Set(d.pins.filter(v=>typeof v==='string'&&v.length<=160))].slice(0,500);
 s.garden=clamp(d.garden|0,0,1e8);
 s.haven=Haven.read(d.haven);if(!Object.prototype.hasOwnProperty.call(padById,s.haven.project))s.haven.project='';
 s.endless=clamp(d.endless|0,0,1e9);
 if(Array.isArray(d.album))s.album=Object.keys(GUIDE_BOOK).filter(id=>d.album.includes(id));
 if(Array.isArray(d.decor)&&d.decor.length===9)s.decor=d.decor.map(id=>typeof id==='string'&&Object.hasOwnProperty.call(ORNAMENTS,id)?id:'');
 for(const k of ['cash','pres','rate','at','pending','boost'])s[k]=Number.isFinite(d[k])?Math.max(0,d[k]):0;
 for(const k of ['px','pz','vx','vz'])if(Number.isFinite(d[k]))s[k]=d[k];
 s.snd=d.snd===0?0:1;for(const k in s.vol)if(Number.isFinite(d.vol?.[k]))s.vol[k]=clamp(d.vol[k],0,1);
 s.bag=itemList(d.bag);
 for(const id in PLOTS)if(Array.isArray(d.trails?.[id])){
  s.trails[id]=[0,1,2].map(i=>clamp(+d.trails[id][i]||0,0,24));
 }
 for(const k in MARKETS){
  const lots=d.markets?.[k];
  if(!Array.isArray(lots))continue;
  s.markets[k]=lots.filter(b=>b&&Object.hasOwnProperty.call(ITEMS,b.it)
   &&Number.isInteger(b.n)&&b.n>0&&b.n<=1000&&Number.isFinite(b.price)&&b.price>0);
 }
 if(Array.isArray(d.pickups))s.pickups=d.pickups.filter(p=>p&&Number.isFinite(p.value)&&p.value>0&&Number.isFinite(p.left));

 s.shop=clamp(d.shop|0,0,MAXL);s.home=clamp(d.home|0,0,HOMES.length-1);s.spent=Number.isFinite(d.spent)?Math.max(0,d.spent):0;s.guide=clamp(d.guide|0,0,99);
 s.wl=entries(d.wl,TRAIN,TRAIN_MAX);for(const k in s.wl)s.wl[k]=Math.floor(s.wl[k]);s.co=loadCo(d.co);
 if(Object.hasOwnProperty.call(LOGOS,d.brand?.l)&&BRAND_COLORS[d.brand.c])s.brand={c:d.brand.c,l:d.brand.l};
 s.hats={cap:1,...entries(d.hats,HATS,1)};s.pets=entries(d.pets,PETS,1);
 if(s.hats[d.hat]===1)s.hat=d.hat;
 s.own={home:1,...entries(d.own,padById,1)};
 s.paid=entries(d.paid,padById);
 for(const id in s.paid){s.cash+=Math.max(0,s.paid[id]-padById[id].cost);s.paid[id]=Math.min(s.paid[id],padById[id].cost)}
 if(s.own.sail){delete s.own.sail;s.paid.sail=padById.sail.cost-1;s.given.sail={...NEEDS.sail}}
 for(const k in NEEDS)if(record(d.given?.[k]))s.given[k]=entries(d.given[k],NEEDS[k]);
 const levels=entries(d.up,UPS);
 for(const k in levels)s.up[k]=Math.min(Math.floor(levels[k]),UPS[k][4]);
 for(const k in STATIONS){
  const q=st0[k];if(!record(q))continue;
  s.st[k]={in:entries(q.in,STATIONS[k].in||{}),l:clamp(q.l|0,0,MAXL),out:clamp(q.out|0,0,500),
   t:Number.isFinite(q.t)?clamp(q.t,0,60):0,run:q.run===1?1:0};
  if(EATERS.includes(STATIONS[k].pen)&&q.fd>0)s.st[k].fd=Math.min(FEED_CAP,+q.fd||0);
 }
 for(const k in STORES){
  const q=d.store?.[k];if(!record(q))continue;
  s.store[k]={l:clamp(q.l|0,0,STORES[k].max||25),it:entries(q.it,ITEMS,100000)};
 }
 const stats=Object.fromEntries(GOALS.map(g=>[g[1],1]));
 s.stat=entries(d.stat,{...stats,earned:1,planks:1,guests:1,fed:1,trips:1,exports:1,photos:1,tours:1});s.goals=entries(d.goals,stats);
 if(Array.isArray(d.orders))s.orders=d.orders.filter(o=>o&&Object.hasOwnProperty.call(ITEMS,o.it)
   &&Number.isInteger(o.n)&&o.n>0&&Number.isInteger(o.got)&&o.got>=0).slice(0,3);
 {const deal=q=>{if(!record(q)||!DEALS[q.c]||!Array.isArray(q.g))return null;const g=q.g.filter(o=>record(o)&&Object.hasOwnProperty.call(ITEMS,o.it)&&Number.isInteger(o.n)&&o.n>0&&o.n<=1000&&Number.isInteger(o.got)&&o.got>=0).slice(0,3).map(o=>({it:o.it,n:o.n,got:Math.min(o.got,o.n)}));return g.length?{c:q.c|0,g}:null};
  if(record(d.awards))for(const k in AWARDS)if(d.awards[k])s.awards[k]=1;
  if(record(d.deals))s.deals={on:deal(d.deals.on),offer:Array.isArray(d.deals.offer)?d.deals.offer.map(deal).filter(Boolean).slice(0,2):[]}}
 for(const k in FIELDS)if(Array.isArray(d.ground?.[k])){
  s.ground[k]=d.ground[k].slice(0,200).map(n=>clamp(n|0,0,1e6));
  // Baskets from a corner that is no longer a field move to the plants that are left.
  const n=shapeFieldSpots(FIELDS[k]).length,g=s.ground[k];for(let i=n;i<g.length;i++)g[i%n]+=g[i];g.length=Math.min(g.length,n)}
 s.road=entries(d.road,PLOTS,ROAD.length);for(const k in s.road)s.road[k]=Math.floor(s.road[k]);
 if(Array.isArray(d.rooms))s.rooms=d.rooms.slice(0,11).map(q=>({s:q?.s===1||q?.s===2?q.s:0,t:Number.isFinite(q?.t)?clamp(q.t,0,60):0}));
 s.mk=entries(d.mk,{m7:1,m8:1,m9:1,m10:1,m11:1,m12:1,m13:1,m14:1,m15:1,m16:1,m17:1,m18:1,m19:1,m20:1,m21:1,m22:1,m23:1,m24:1,m25:1,m26:1,m27:1,m28:1,m29:1,m30:1,m31:1,m32:1,hq:1,solar:1,yard:1,fuel:1,homes:1,wtower:1},MAXL);s.mgr=entries(d.mgr,Object.fromEntries(MANAGED.map(k=>[k,1])),1);s.inc=entries(d.inc,PLOTS);s.awayBy=entries(d.awayBy,PLOTS);
 // Version 2.0 put Egg village where the harbor was. The harbor and the fair moved one land to the right, and whoever had the harbor gets the new land too.
 if(!(d.part>=4)){
  for(const[x,z]of[['px','pz'],['vx','vz']])if(Math.round(s[z]/PD)==1&&[1,2].includes(Math.round(s[x]/PW)))s[x]+=PW;
 }
 if(!d.part)fromOldValley(s);
 // Before version 1.9 the first buildings came with the land: they stay. Goods a site no longer needs are paid back.
 if(!(d.part>=3))for(const k in FIRST)if(s.own[k])for(const b of FIRST[k])s.own[b]=1;
 // The same goes for sites that need other materials since versions 2.3 and 2.4.
 if(!(d.part>=7)){
  for(const k in d.given)if(record(d.given[k])&&!s.own[k])for(const i in d.given[k])if(ITEMS[i]&&d.given[k][i]>0)s.cash+=(Math.min(1000,d.given[k][i])-(s.given[k]?.[i]||0))*ITEMS[i].v;
 }
 // Before version 1.8 one worker did several jobs. The new workers who take over those jobs join for free.
 if(!(d.part>=2)){
  for(const m in KEEPERS)if(m!='m1'&&s.own[MARKETS[m].plot])s.own[KEEPERS[m]]=1;
  if(s.own.chicken&&s.own.sawmill)s.own.sellh=s.own.millh=1;
  if(s.own.jack1||s.own.jack2||s.own.millh)s.own.keeph=1;
  if(s.own.sellh)s.own.carryh=1;
  for(const id in HAULS)if(id!='keeph'&&s.own[padById[id].plot]&&s.own[padById[id].req])s.own[id]=1;
 }
 if(!(d.part>=4)&&s.own.harbor)s.own.village=1;
 // Version 2.2 put the grain land between the wheat fields and the cotton. Cotton and vines moved one land to the left.
 // Owners of those lands get the new one on the way. Cakes now need flour, so a cake bakery comes with its mill and people.
 if(!(d.part>=5)){
  for(const[x,z]of[['px','pz'],['vx','vz']])if([-1,-2].includes(Math.round(s[z]/PD))&&Math.round(s[x]/PW)==-2)s[x]-=PW;
  if(s.own.bakery&&!(d.part>=3))s.own.oven=1;
  if(s.own.bakery)s.own.m10=1;
  if(s.own.vineyard)s.own.maize=1;
  if(s.own.cotton||s.own.oven)s.own.millvil=1;
  if(s.own.oven){s.own.flourmill=1;if(s.own.bakeh||s.own.wheath)s.own.millerh=1;if(s.own.haul_wheat||s.own.haul_bakery)s.own.haul_millvil=1}
  for(const k of['oven','pizza','burger']){const n=st0[k]?.in?.wheat;if(s.st[k]&&n>0)s.st[k].in.flour=Math.min(60,Math.ceil(n/2))}
 }
 // Version 2.3 put the animal land after the grain land. The horses moved one land up and to the right, and the goats got a hill of their own.
 // Owners get the lands in between, a goat keeper gets the cheese dairy, and whoever paid the old, much higher prices gets the difference back.
 if(!(d.part>=6)){
  for(const[x,z]of[['px','pz'],['vx','vz']])if(Math.round(s[x]/PW)==2&&Math.round(s[z]/PD)==-1){s[x]+=PW;s[z]-=PD}else if(Math.round(s[x]/PW)==-2&&Math.round(s[z]/PD)==0){s[x]-=PW;s[z]+=PD}
  if(s.own.jungle)s.own.tailors=1;
  if(s.own.horses)s.own.goats=s.own.depot=1;
  if(s.own.goat){s.own.goats=s.own.gdairy=1;if(s.own.goath)s.own.gdairyh=s.own.haul_goats=1;const q=s.st.goat;if(q){s.st.gdairy={in:{},l:0,out:q.out,t:0,run:0};q.out=0}}
  // Every shop now sells its own kind of goods only. Whoever already makes something gets the shop for it, with a shopkeeper if the work was done by hired people.
  const has=(...a)=>a.some(k=>s.own[k]),shop=(m,made,by)=>{if(!has(...made))return;s.own[MARKETS[m].plot]=s.own[m]=1;if(has(...by))s.own[KEEPERS[m]]=1};
  shop('m7',['chicken'],['eggh','duckh']);shop('m2',['cows','goats'],['cowh','goath']);
  shop('m14',['wheat','garden','orchard','beach','maize','vineyard','pig'],['wheath','gardenh','appleh','coconuth','cornh','riceh','grapeh','pigh','millerh']);
  shop('m11',['sheep','cotton','tailors'],['sheeph','cottonh','knith','shirth','llamah']);shop('m3',['harbor'],['fishh','sushih']);
  if(!s.own.m8)shop('m8',['soup','popcorn','ricebowl','bread','pasta','oven','pizza','burger','smoothie','juice','soda'],['souph','popcornh','ricebowlh','breadh','pastah','bakeh','pizzah','burgerh','smoothh','juiceh','sodah']);
  shop('m15',['oak','jungle','snow'],['oakh','workh','bambooh','basketh','frosth']);shop('m16',['quarry','crystal'],['rockh','barh','ringh','crystalh','lamph']);
  let back=0;for(const k in OLD_PRICE)if(d.own[k]||k=='flock'&&d.own.sheep)back+=Math.max(0,OLD_PRICE[k]-padById[k].cost);
  s.cash+=back;s.spent=Math.max(0,s.spent-back);s.back=back;
 }
 // Before version 1.9 the smelter could have two workers. The second one now carries for the quarry.
 if(d.own.barh2){if(s.own.haul_quarry)s.more.haul_quarry=1;else s.own.haul_quarry=1}
 else if(d.paid?.barh2>0)s.cash+=d.paid.barh2;
 for(const k in TEAM)if(s.own[k]){const n=clamp(d.more?.[k]|0,0,TEAM[k]-1);if(n)s.more[k]=Math.max(n,s.more[k]||0);if(cutsTrees(k)&&d.cars?.[k]>0)s.cars[k]=clamp(d.cars[k]|0,0,n+1)}
 for(const k in CREW)if(s.own[k])for(let i=0;i<=(s.more[k]||0);i++){const key=i?k+'#'+i:k;s.cargo[key]=itemList(d.cargo?.[key]);const p=loadPerson(record(d.ppl)&&d.ppl[key]);if(p)s.ppl[key]=p}
 S=s;
 S.ride=d.ride&&vehDef()?1:0;
}
let background=false,prev=0,q=0,refresh=false;
function awayIncome(){
 const away=(Date.now()-S.at)/1000;
 if(S.at&&away>90&&S.rate>0){
  const total=Math.min(away,4*3600)*S.rate*.5*(1+.1*up('night')),all=Object.values(S.inc).reduce((a,b)=>a+b,0);S.pending=S.pending||0;
  // Shared out over the lands by what their goods earned before. A land with a manager earns twice as much.
  if(!all)S.pending+=total;else for(const k in S.inc){const v=total*S.inc[k]/all*(S.mgr[k]?2:1);S.pending+=v;S.awayBy[k]=(S.awayBy[k]||0)+v}
 }
 if(!S.pending||!$('dlg').hidden)return;
 leaveVisit();relaxOff();photoOff();save();
 dialog('Welcome back','Your crew earned '+fmt(S.pending)+' while you were away.','Collect',()=>{
  const amount=S.pending;S.pending=0;S.awayBy={};earn(amount,false);save();sfx('coin');
  if(!$('sheet').hidden)renderSheet();
 },undefined,undefined,awayPage());
}
// What each land made while the player was away.
function awayPage(){
 const L=Object.entries(S.awayBy).filter(e=>e[1]>=1).sort((a,b)=>b[1]-a[1]);if(!L.length)return null;
 const box=document.createElement('div');box.className='away';
 for(const[k,v]of L){const e=document.createElement('div'),i=new Image,n=document.createElement('span'),b=document.createElement('b'),bar=document.createElement('i');
  i.src=pics[landPic[k]].url;i.alt='';n.textContent=PLOTS[k].n+(S.mgr[k]?' (manager)':'');b.textContent=fmt(v);bar.style.width=100*v/L[0][1]+'%';n.append(bar);e.append(i,n,b);box.append(e)}
 return box}
function setBackground(hidden){
 if(background===hidden)return;
 background=hidden;prev=0;audio.setEnabled(!hidden&&S.snd);audio.pause(hidden);
 if(hidden){for(const k in keys)delete keys[k];joyEnd();save()}
 else awayIncome();
}
const rhythm={last:[],debt:0,beat:0,tick:0};
function evenStep(dt){
 const r=rhythm,L=r.last;
 if(dt>.1||dt<=0){L.length=r.debt=r.beat=0;return Math.max(.001,dt)}
 L.push(dt);if(L.length>40)L.shift();
 if(L.length<8)return dt;
 // Re-estimate the cadence periodically, without sorting and allocating on every frame.
 if(!r.beat||++r.tick>=8){
  r.tick=0;const m=[...L].sort((a,b)=>a-b)[L.length>>1];
  let sum=0,n=0;for(const v of L)if(Math.abs(v-m)<m*.25){sum+=v;n++}
  r.beat=n?sum/n:m;
 }
 const beat=r.beat;
 const even=beat*Math.max(1,Math.round(dt/beat));
 r.debt+=dt-even;
 if(Math.abs(r.debt)>.06){r.debt=0;return dt}
 const back=clamp(r.debt*.05,-beat*.03,beat*.03);r.debt-=back;
 return even+back;
}
function frame(t){
 requestAnimationFrame(frame);
 if(background||document.hidden||self.__hold){prev=0;return}
 let dt=prev?(t-prev)/1000:.016;
 if(S.comfort.power&&prev&&dt<.031)return;
 prev=t;
 if(dt>.5)dt=.016;
 // Before drawing: a new picture size empties the canvas, and doing it afterwards showed one blank frame.
 if(!S.comfort.power&&$('sheet').hidden&&$('dlg').hidden&&$('shot').hidden&&!photo)tuneFrames(dt);
 dt=evenStep(dt);
 if($('dlg').hidden){
  let r=Math.min(dt,.1);
  while(r>0){step(Math.min(r,.034));r-=.034}
 }
 // Keep input, sales and audio live behind a menu. The dimmed world
 // only needs a few updates each second while the user reads.
 const covered=!$('sheet').hidden||!$('dlg').hidden||!$('shot').hidden;
 coveredTime+=dt;
 if(!covered||coveredTime>=1/15){
   document.body.classList.toggle('autoQuiet',!!(S.haven.hide&&P.sp>.1&&!island));
  draw(Math.min(coveredTime,.12));drawFl(coveredTime);hud(coveredTime);coveredTime=0;
 }
 saveT+=dt;
 if(saveT>4){
  saveT=0;save();refresh=true;
 }
 // Redrawing replaces the buttons, so never do it under a finger.
 if(refresh&&!pressing){
  refresh=false;
  if(!$('sheet').hidden&&$('dlg').hidden&&document.activeElement!==$('findUpgrade')&&tab!=='map'&&tab!=='sound'&&tab!=='drone'&&tab!=='valley'&&!(tab in PAPERS))renderSheet();
 }
}
async function start(){
 try{const raw=localStorage.getItem(KEY),d=JSON.parse(raw);
  // Keep one untouched copy of a save from before the wood land update.
  if(d&&!d.part&&!localStorage.getItem(KEY+'-before-part1'))localStorage.setItem(KEY+'-before-part1',raw);
  load(d)}catch(e){console.warn('Could not read game save',e)}
 try{await Promise.race([Promise.all([document.fonts.load('800 30px Baloo'),document.fonts.load('600 16px Baloo')]),new Promise(r=>setTimeout(r,2500))])}catch(e){}
 // Let WebView present the title before the synchronous WebGL thumbnails.
 await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
 try{audio.prepare()}catch(e){console.warn('Audio preload unavailable',e)}
 makePics();size();
 addEventListener('resize',()=>{size();if(!$('sheet').hidden&&tab==='map')centerMap();if(self.__hold)draw(.01)});rebuild();shown=S.cash;
 draw(.1);hud(0);awayIncome();
 if(S.back>0){const v=fmt(S.back);setTimeout(()=>ticker('New prices for sheep, cotton and goats: '+v+' came back to you'),4000)}delete S.back;
 $('load').remove();
 addEventListener('visibilitychange',()=>setBackground(document.hidden));
 addEventListener('pagehide',()=>setBackground(true));
 addEventListener('pageshow',()=>setBackground(false));
 self.gameLifecycle=setBackground;
 self.gameBack=()=>{
  if(island){leaveVisit();return true}
  if(photo){if($('shot').hidden)photoOff();else closeShot();return true}
  if(relax){relaxOff();return true}
  if(!$('dlg').hidden){$('dlg').querySelector('.alt')?.click();return true}
  if($('sheet').hidden)return false;
  if(tab==='valley'&&sectionPage!=='main'){valleyPage('main');return true}
  closeSheet();return true;
 };
 requestAnimationFrame(frame);
}
self.GAME={get island(){return island},life,leading,tourPlan,isDark,get lead(){return lead},get photo(){return photo},photoOn,photoOff,photoSet,photoPan,takePhoto,get shot(){return shotUrl},shipCap,boatCap,setBrand,powered,trainCap,get relax(){return relax},relaxOn,relaxOff,look,get news(){return news},get works(){return works},get builds(){return builds},teamList,get focus(){return focus},get wilds(){return wilds},levelUp,get S(){return S},P,step,draw,hud,suggest,pads,get markets(){return markets},get stations(){return stations},get fields(){return fields},get stores(){return stores},get veh(){return veh},get driver(){return driver},hireMore,buyCar,teamOf,get crew(){return crew},get bosses(){return bosses},sky,get guests(){return guests},batch,hireBoss,rowsFor,can,look,rebuild,load,setBot:f=>bot=f,R,scene,acquire,setTime:t=>{time=t;S.co.clock=Math.floor(S.co.clock/300)*300+t%300},fmt,get chest(){return chest},openSheet,setTab:t=>{tab=t;renderSheet()}};

start().catch(e=>{console.error(e);startupError()});
}
