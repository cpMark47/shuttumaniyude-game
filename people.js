// ---------- The people of the company: names, faces and small stories ----------
// Everyone who is hired gets a name, a face and a story in four parts. The story moves on while they work.
const NAMES=['Ravi','Meera','Arjun','Lakshmi','Kiran','Anu','Dev','Priya','Suresh','Nila','Vikram','Asha','Manu','Divya','Hari','Leela','Rohan','Tara','Gopal','Sita',
 'Mani','Kavya','Bala','Radha','Nikhil','Uma','Ajay','Sneha','Raju','Maya','Sanjay','Pooja','Varun','Geetha','Ashok','Rekha','Naveen','Latha','Kumar','Isha',
 'Omar','Fatima','Sam','Rosa','Leo','Mina','Tom','Elsa','Joseph','Anna','Yusuf','Zara','Ben','Clara','Hugo','Ines','Kofi','Ama','Mateo','Lucia',
 'Ken','Yuki','Ivan','Olga','Noah','Emma','Faisal','Noor','David','Ruth','Paulo','Sofia'];
const nameOf=i=>NAMES[i%NAMES.length]+(i>=NAMES.length?' '+'KMRSBVDPTJ'[(Math.floor(i/NAMES.length)-1)%10]+'.':'');
// Skin, hair colour and hair style: 0 short, 1 long, 2 bun, 3 curls, 4 beard.
const FACES=[[0xf2b98c,0x74381f,0],[0xc98a5e,0x231612,1],[0x8f5a3a,0x1b1210,3],[0xe6a878,0x3a2016,2],[0xa9704a,0x17100e,4],[0xffd0a4,0xc98a3a,1],[0xc98a5e,0x2a1a14,0],[0x99553d,0x1a1210,2],[0xf2b98c,0xa8431f,3],[0xe6a878,0x8a8580,4],[0x8f5a3a,0x231815,1],[0xffd0a4,0x5a3a24,4],[0xa9704a,0x2b1a14,3],[0xd69a6c,0x17100e,1]];
// Parts: when hired, after a while, later, and how it ends. Then the headline and the tag for the last part.
const TALES=[
 ['Grew up by the sea and dreams of building a small boat.','Has saved enough for the first boards of the boat.','The boat has a name now. It is painted on in blue.','The little boat floats! The whole team stood on the shore and cheered.','launches a handmade boat','LittleBlueBoat'],
 ['Plays the flute, but only when nobody is listening.','Played one song at lunch. Everyone went quiet.','Practises by the path in the evenings. The birds answer.','Gave a small concert under the lanterns. Nobody wanted to go home.','plays the flute for the whole village','EveningFlute'],
 ['Is learning to read the stars from an old book.','Found the Great Bear and showed it to the others.','Has built a telescope from a cardboard tube and two lenses.','Holds a star evening every week now. Tea and blankets are free.','opens a star evening for everyone','LookUp'],
 ['Sends money home for a sister who is studying.','The sister passed her first exam.','A letter came: top of the class.','The sister is a doctor now. There were happy tears at breakfast.','celebrates a new doctor in the family','ProudFamily'],
 ['Found a kitten behind the shop on the first day.','The kitten is called Button and sleeps in a hat.','Button now greets every customer.','Button has four kittens. All of them already have a home.','finds homes for four kittens','ButtonTheCat'],
 ['Cooks from a grandmother’s recipe book.','Brought soup for the whole team on a rainy day.','People ask for the soup recipe every week.','The recipe book is printed, with grandmother on the cover.','prints a grandmother’s recipes','GrandmasSoup'],
 ['Plants one tree every month, just because.','There are seedlings on every windowsill.','The first tree is taller than a person now.','A hundred trees! There is a bench among them, with a view.','plants tree number one hundred','HundredTrees'],
 ['Is saving up for a house with a yellow door.','Has picked the yellow. It took a week.','The walls stand. The door leans against them.','Moved in! The yellow door can be seen from the bridge.','moves into the house with the yellow door','YellowDoor'],
 ['Paints small pictures on used paper bags.','A customer asked to keep the bag. And the next one too.','Paints one land of the valley every week.','The pictures hang in the café. There was a queue to see them.','shows paper bag paintings at the café','BagGallery'],
 ['Wants to learn to swim, and is a little afraid.','Stood in the water up to the knees and laughed.','Swam to the first post and back.','Swam all the way round the pier. The ducks came along.','swims round the pier','JustKeepSwimming'],
 ['Writes a letter to an old friend every Sunday.','The friend wrote back after ten years.','They are planning a visit.','The friend came to stay, liked it, and never left.','meets an old friend after ten years','OldFriends'],
 ['Repairs clocks in the evenings.','Every clock in the valley now shows the same time.','Is building a big clock out of old parts.','The big clock rings at noon. Everybody stops for tea.','gives the valley a clock','TeaAtNoon'],
 ['Is teaching the hens to come when called.','One hen comes. She is called Captain.','Captain has taught the others.','Eleven hens walk in a line behind them now. Children come to watch.','leads a parade of hens','CaptainHen'],
 ['Is learning to dance, and practises with a broom.','Can turn without bumping into the shelf.','Has found someone to dance with.','They danced at the summer party until the lamps went out.','opens the summer dance','DanceWithMe'],
 ['Collects smooth stones and gives them to people.','Half the team has a lucky stone in a pocket.','Made a path of smooth stones behind the houses.','The stone path is the favourite walk in the valley.','builds a path of lucky stones','LuckyStones'],
 ['Is growing a pumpkin, and will not say how big.','It needs its own wheelbarrow.','It needs two wheelbarrows.','It won first prize. There was pumpkin soup for a week.','wins first prize with a giant pumpkin','BigPumpkin']
];
// Beards only go with some of the names.
const BEARDS='Ravi Arjun Dev Suresh Vikram Hari Rohan Gopal Mani Bala Nikhil Ajay Raju Sanjay Varun Ashok Naveen Kumar Omar Tom Joseph Yusuf Ben Hugo Kofi Mateo Ken Ivan Faisal David Paulo'.split(' ');
const TALE_AT=[0,300,780,1500],TALE_GAP=40;
// One record for each worker: n name, f face, s story, t seconds worked, c part of the story.
const loadPerson=q=>q&&typeof q==='object'&&[q.n,q.f,q.s,q.t].every(v=>Number.isFinite(v)&&v>=0)?{n:Math.floor(q.n)%(NAMES.length*11),f:Math.floor(q.f)%FACES.length,s:Math.floor(q.s)%TALES.length,t:q.t,c:Math.min(3,Math.max(0,q.c|0))}:null;
function newPerson(all){
 const used=new Set(Object.values(all).map(p=>p.n));let from=0;
 while(from<NAMES.length*10&&NAMES.every((_,i)=>used.has(from+i)))from+=NAMES.length;
 const free=NAMES.map((_,i)=>from+i).filter(i=>!used.has(i)),told={};for(const k in all)told[all[k].s]=(told[all[k].s]||0)+1;
 const low=Math.min(...TALES.map((_,i)=>told[i]||0)),tales=TALES.map((_,i)=>i).filter(i=>(told[i]||0)===low),pick=a=>a[Math.random()*a.length|0];
 const n=pick(free.length?free:[0]),beard=BEARDS.includes(NAMES[n%NAMES.length]);
 return {n,f:pick(FACES.map((_,i)=>i).filter(i=>beard?FACES[i][2]!==1&&FACES[i][2]!==2:FACES[i][2]!==4)),s:pick(tales),t:0,c:0};
}
const hex=c=>'#'+c.toString(16).padStart(6,'0');
// A painted portrait: the same skin, hair and hat colour as in the valley.
const faces={};
function facePic(f,hat,colour){
 const key=f+hat+colour;if(faces[key])return faces[key];
 const c=document.createElement('canvas');c.width=c.height=96;const x=c.getContext('2d'),[skin,hair,cut]=FACES[f];
 const spot=(X,Y,a,b,col)=>{x.fillStyle=col;x.beginPath();x.ellipse(X,Y,a,b,0,0,7);x.fill()};
 spot(48,48,48,48,'#dff0c8');x.save();x.beginPath();x.arc(48,48,48,0,7);x.clip();
 spot(48,104,36,28,hex(colour));
 if(cut===1){x.fillStyle=hex(hair);roundRect(x,18,30,12,54,6);roundRect(x,66,30,12,54,6)}if(cut===2)spot(72,26,12,12,hex(hair));if(cut===3)for(const[X,Y]of[[24,40],[72,40],[24,56],[72,56]])spot(X,Y,11,11,hex(hair));
 spot(25,54,5,7,hex(skin));spot(71,54,5,7,hex(skin));x.fillStyle=hex(skin);roundRect(x,26,28,44,48,18);
 x.fillStyle=hex(hair);roundRect(x,25,24,46,16,9);if(cut===4){roundRect(x,29,62,38,16,9);x.fillStyle=hex(skin);roundRect(x,38,60,20,7,3)}
 if(hat==='straw'){spot(48,30,34,6,'#f3cf72');spot(48,22,19,12,'#f3cf72');x.fillStyle='#d4382c';x.fillRect(30,24,36,4)}
 else if(hat==='chef'){spot(48,15,22,12,'#fff');x.fillStyle='#fff';x.fillRect(31,16,34,13)}
 else{spot(48,24,24,13,hex(colour));x.fillStyle=hat==='beanie'?'#fff':hex(colour);roundRect(x,hat==='cap'?20:24,25,hat==='cap'?56:48,7,3);if(hat==='beanie')spot(48,11,6,6,'#fff')}
 for(const X of[38,58]){spot(X,52,3,4.4,'#38252a');spot(X-(X<48?5:-5),61,4,2.4,'#f0805a88')}
 x.strokeStyle='#8a3f2a';x.lineWidth=2.6;x.lineCap='round';x.beginPath();x.arc(48,60,7,.35,Math.PI-.35);x.stroke();x.restore();
 return faces[key]=c.toDataURL()}
function roundRect(x,a,b,w,h,r){x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.fill()}
// The People page. team: [{p, job, hat, colour}]
function drawPeople(list,team,homes){
 const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e},out=[];
 if(!team.length)out.push(el('p','quiet','Nobody works here yet. Hire someone, and you will meet them on this page.'));
 else out.push(el('h3','',team.length===1?'One person works with you':team.length+' people work with you'));
 if(homes)out.push(el('p','homes',homes));
 for(const w of [...team].sort((a,b)=>b.p.c-a.p.c||b.p.t-a.p.t)){
  const e=el('div','person'),i=new Image,d=el('div'),dots=el('div','dots');i.alt='';i.src=facePic(w.p.f,w.hat,w.colour);
  dots.setAttribute('aria-label','Part '+(w.p.c+1)+' of 4');for(let k=0;k<4;k++)dots.append(el('i',k<=w.p.c?'on':''));
  d.append(el('b','',nameOf(w.p.n)),el('small','',w.job),el('p','',TALES[w.p.s][w.p.c]),dots);e.append(i,d);out.push(e)}
 list.replaceChildren(...out);
}
