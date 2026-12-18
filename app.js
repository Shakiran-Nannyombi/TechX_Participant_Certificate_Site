const W=3125,H=2210,k=W/2295;
const cv=document.getElementById('c'),ctx=cv.getContext('2d');
const $=id=>document.getElementById(id);
const NAVY='#034783',DARK='#3A3A3A';
const ATT={tree:'the Tree Planting (10 December)',hack:'the Sustainability Hackathon (11 December)',dday:'D-Day (12 December)'};
let rating=0,certName='';
// stars
const st=$('stars');
for(let i=1;i<=5;i++){const b=document.createElement('button');b.type='button';b.textContent=i;b.onclick=()=>{rating=i;[...st.children].forEach((x,j)=>x.classList.toggle('on',j<i))};st.appendChild(b)}
const base=new Image();base.src='assets/base.png';
function attended(){return [...document.querySelectorAll('#att input:checked')].map(i=>i.value)}
function joinList(a){return a.length<2?a.join(''):a.slice(0,-1).join(', ')+' and '+a[a.length-1]}
function fit(text,font,max,size,min){let s=size;ctx.font=font(s);while(ctx.measureText(text).width>max&&s>min){s-=2;ctx.font=font(s)}return s}
function wrapLines(parts,maxW,size){
  const lines=[[]];let w=0;
  for(const p of parts){
    ctx.font=(p.b?'700 ':'500 ')+size+'px Mont';
    const sp=ctx.measureText(' ').width+size*0.12,tw=ctx.measureText(p.t).width+p.t.length*size*0.12;
    if(w+tw>maxW&&lines[lines.length-1].length){lines.push([]);w=0}
    lines[lines.length-1].push({...p,tw,sp});w+=tw+sp;
  }
  return lines;
}
let certAtt=[];
function draw(){
  ctx.clearRect(0,0,W,H);ctx.drawImage(base,0,0,W,H);
  const name=(certName||'Your Name').toUpperCase();
  ctx.textAlign='center';ctx.textBaseline='alphabetic';ctx.fillStyle=DARK;
  const nx=1150*k,maxN=1500*k;
  const ns=fit(name,s=>s+'px Julietta',maxN,240*k,90*k);
  ctx.font=ns+'px Julietta';ctx.fillText(name,nx,880*k);
  const size=37*k,parts=[];
  const add=(s,b)=>s.split(' ').forEach(w=>w&&parts.push({t:w,b}));
  const list=joinList((certAtt.length?certAtt:['tree','hack','dday']).map(a=>ATT[a]));
  add('participated in',false);add('TechX Uganda 2026',true);
  add('in Kampala, Uganda, taking part in '+list+((certAtt.length||3)<3?', under the theme Engineering Sustainable Communities Through Technology.':'.'),false);
  const lines=wrapLines(parts,1480*k,size);
  let y=978*k;
  for(const ln of lines){
    const tot=ln.reduce((a,p)=>a+p.tw+p.sp,0)-ln[ln.length-1].sp;
    let x=nx-tot/2;
    for(const p of ln){
      ctx.font=(p.b?'700 ':'500 ')+size+'px Mont';ctx.fillStyle=p.b?'#111':DARK;ctx.textAlign='left';
      let cx=x;for(const ch of p.t){ctx.fillText(ch,cx,y);cx+=ctx.measureText(ch).width+size*0.12}
      x+=p.tw+p.sp;
    }
    y+=56*k;
  }
}
const ready=Promise.all([base.decode().catch(()=>{}),document.fonts.load('700 40px Mont'),document.fonts.load('500 40px Mont'),document.fonts.load('40px Julietta')]);
function show(){$('formCard').hidden=true;$('certCard').hidden=false;ready.then(draw);window.scrollTo(0,0)}
// returning visitor
try{const s=JSON.parse(localStorage.getItem('techx_cert')||'null');if(s&&s.name){certName=s.name;certAtt=s.att||[];show()}}catch(e){}
$('f').addEventListener('submit',async ev=>{
  ev.preventDefault();
  const err=m=>{$('err').textContent=m};
  const name=$('name').value.trim(),att=attended();
  if(!name)return err('Please enter your name.');
  if(!$('ieee').value)return err('Please say whether you are an IEEE member.');
  if(!att.length)return err('Please choose what you took part in.');
  if(!rating)return err('Please give an overall rating.');
  if(!$('again').value)return err('Please answer whether you would attend again.');
  if($('site').value)return; // honeypot
  err('');$('sub').disabled=true;$('sub').textContent='Submitting...';
  const data={name,institution:$('inst').value.trim(),ieee:$('ieee').value,attended:att.map(a=>ATT[a].replace(/^the /,'')).join('; '),rating,valuable:$('val').value,improve:$('imp').value.trim(),again:$('again').value,quote:$('quote').checked?'Yes':'No'};
  const ep=window.TECHX_FEEDBACK_ENDPOINT;
  try{
    if(ep)await fetch(ep,{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(data)});
    else{const all=JSON.parse(localStorage.getItem('techx_fb_local')||'[]');all.push(data);localStorage.setItem('techx_fb_local',JSON.stringify(all))}
  }catch(e){$('sub').disabled=false;$('sub').textContent='Submit feedback and get my certificate';return err('Could not send your feedback. Check your internet connection and try again.')}
  certName=name;certAtt=att;
  try{localStorage.setItem('techx_cert',JSON.stringify({name,att}))}catch(e){}
  show();
});
function fname(){return 'TechX_Uganda_2026_Participation_Certificate_'+(certName.replace(/[^A-Za-z0-9]+/g,'_')||'participant')}
$('png').onclick=()=>{draw();const a=document.createElement('a');a.href=cv.toDataURL('image/png');a.download=fname()+'.png';a.click()};
$('pdf').onclick=()=>{draw();const {jsPDF}=window.jspdf;const d=new jsPDF({orientation:'landscape',unit:'mm',format:'a4'});d.addImage(cv.toDataURL('image/jpeg',0.92),'JPEG',0,0,297,210);d.save(fname()+'.pdf')};
