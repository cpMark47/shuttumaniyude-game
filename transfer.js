// Portable offline save. The checksum detects mistakes when copying a long
// code. It is not authentication. Import still goes through the game loader.
const FarmTransfer=(()=>{
 const limit=2*1024*1024;
 function check(text){
  let v=2166136261;
  for(let i=0;i<text.length;i++)v=Math.imul(v^text.charCodeAt(i),16777619);
  return (v>>>0).toString(36)
 }
 function encode(s){
  const bytes=new TextEncoder().encode(JSON.stringify(s));
  let data='';
  for(let i=0;i<bytes.length;i+=8192)data+=String.fromCharCode(...bytes.subarray(i,i+8192));
  const text=btoa(data);
  return 'SHUTTU1.'+check(text)+'.'+text
 }
 function decode(raw,pads){
  const fail=()=>{throw Error('Invalid or incomplete save')};
  if(typeof raw!=='string'||raw.length>limit)fail();
  const [id,sum,data,...extra]=raw.replace(/\s/g,'').split('.');
  if(extra.length||!data||id!=='SHUTTU1'||check(data)!==sum)fail();
  const binary=atob(data),bytes=Uint8Array.from(binary,c=>c.charCodeAt(0));
  const d=JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes),(k,v)=>{
   if(k==='__proto__'||k==='constructor'||k==='prototype'||typeof v==='number'&&!Number.isFinite(v))fail();
   return v
  });
  if(d?.v!==1||d.part!==12||d.own?.home!==1||!Number.isFinite(d.cash)||d.cash<0||!Array.isArray(d.bag)||d.bag.length>4096)fail();
  for(const k of ['own','st','store','co','up','stat','markets','cargo','ppl','given','paid']){
   if(!d[k]||typeof d[k]!=='object'||Array.isArray(d[k]))fail()
  }
  const has=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
  const goods=g=>Array.isArray(g)&&g.length<=4096&&g.every(k=>typeof k==='string'&&has(ITEMS,k));
  if(!goods(d.bag)||!Object.values(d.cargo).every(goods))fail();
  for(const k of Object.keys(d.own)){
   if(k==='home')continue;
   if(!has(pads,k)||d.own[k]!==1||!d.own[pads[k].plot])fail()
  }
  for(const arr of Object.values(d.markets))if(!Array.isArray(arr)||arr.length>4096)fail();
  if(d.pickups&&(!Array.isArray(d.pickups)||d.pickups.length>4096))fail();
  return d
 }
 function view(box,code,pads,backup,review){
  const el=(tag,label)=>{const e=document.createElement(tag);if(label)e.textContent=label;return e};
  const btn=(label,fn)=>{const b=el('button',label);b.onclick=fn;return b};
  const group=(...nodes)=>{const row=el('div');row.append(...nodes);return row};
  const panel=el('section');panel.id='transfer';
  const status=el('p');status.setAttribute('role','status');
  const out=el('textarea');out.readOnly=true;out.setAttribute('aria-label','Your farm code');out.value=code;
  const input=el('textarea');input.id='farmCode';input.placeholder='Paste a farm code here';input.spellcheck=false;input.maxLength=limit;
  input.setAttribute('aria-label','Farm code to import');
  const notice=t=>status.textContent=t;
  function preview(raw){
   try{review(decode(raw,pads))}
   catch(e){notice('This save is incomplete or incompatible. Your farm is unchanged.')}
  }
  const select=()=>{out.focus();out.select();out.setSelectionRange(0,code.length)};
  panel.refresh=next=>{code=next;out.value=code};out.onclick=select;
  async function copy(){
   try{
    if(navigator.clipboard?.writeText)await navigator.clipboard.writeText(code);
    else{select();if(!document.execCommand('copy'))throw Error()}
    notice('Farm code copied')
   }catch(_){select();notice('Touch and hold the selected code to copy it.')}
  }
  const picker=el('input');picker.type='file';picker.accept='.txt,text/plain';picker.hidden=true;
  picker.onchange=async()=>{
   const f=picker.files[0];if(!f)return;
   try{if(f.size>limit)throw Error();preview(await f.text())}
   catch(_){notice('Unable to read that file. Try a farm code instead.')}
   picker.value=''
  };
  const native=self.AndroidPhoto;
  async function send(){
   if(native?.exportFarm)return native.exportFarm(code);
   try{
    const file=new File([code],'shuttumaniyude-save.txt',{type:'text/plain'}),files=[file];
    if(navigator.canShare?.({files}))return await navigator.share({files});
    const a=el('a');a.href=URL.createObjectURL(file);a.download=file.name;a.click();
    setTimeout(()=>URL.revokeObjectURL(a.href),30000)
   }catch(e){if(e.name!=='AbortError')notice('File export unavailable. Use Copy code.')}
  }
  self.gameTransfer=(event,data)=>{
   if(!panel.isConnected||document.getElementById('sheet').hidden)return;
   if(event==='read')preview(data);
   else notice(event==='saved'?'Farm file saved':'File unavailable. Try a farm code instead.')
  };
  panel.append(el('h3','Take your farm with you'),el('p','Save this snapshot to Files or copy the code to your other phone. It includes your garden, field guide and settings.'),out,
   group(btn('Save file',send),btn('Copy code',copy)),status,
   el('h3','Bring a farm here'),el('p','Choose a game save or paste a code. You can review the farm before replacing this one.'),input,picker,
   group(btn('Open file',()=>native?.openFarm?native.openFarm():picker.click()),btn('Review code',()=>preview(input.value))));
  if(backup)panel.append(el('h3','Local backup'),btn('Review previous farm',()=>preview(backup)));
  box.append(panel)
 }
 return {view,encode,decode}
})();
