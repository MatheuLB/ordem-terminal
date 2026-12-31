
(()=>{
const root=document.getElementById('opRev'),q=x=>root.querySelector(x),all=x=>[...root.querySelectorAll(x)],images=[]
const names=Array.from({length:5},(_,i)=>'Agente '+(i+1)),places=['Igreja de São Nicolau','Mata','Centro da cidade'],attrs=['Físico','Mente','Emoção'],skills=[['Acrobacia','Atletismo','Crime','Furtividade','Luta','Pontaria','Vigor'],['Aptidão (Tática)','Inspecionar','Máquinas','Medicina','Ocultismo','Percepção','Sobrevivência','Tecnologia'],['Carisma','Disciplina','Enganação','Intimidar','Intuição']]
const stats=Array(5).fill(null),max=Array.from({length:5},()=>[0,0])
let id=0,tab=0,loc=0,group=1,skill=5,paused=false,pending=null,portraits=images.slice(0,2)
const agents=names.map((n,i)=>({v:max[i].slice(),imp:0,log:[],items:[1,1,2,10],notes:'',chat:[]}))
const a=()=>agents[id],main=q('main'),bonus=all('.fields select'),[dt,mod]=all('.fields input'),file=q('[type=file]')
function btn(parent,t,fn,cls=''){let b=document.createElement('button');b.textContent=t;b.className=cls;b.onclick=fn;parent.append(b);return b}
function add(p,t,cls=''){let d=document.createElement('div');d.className=cls;d.textContent=t;p.append(d);return d}
function save(){persist()}
for(let i=0;i<76;i++){let f=document.createElement('i'),w=1+Math.random()*2;f.style.cssText='left:'+Math.random()*108+'%;opacity:'+Math.random()+';height:'+w+'px;width:'+w+'px;animation-duration:'+(4+Math.random()*7)+'s;animation-delay:-'+Math.random()*11+'s';q('.snow').append(f)}
q('.pause').onclick=()=>{paused=!paused;root.classList.toggle('still',paused);q('.pause').textContent=paused?'▷':'Ⅱ';q('.pause').ariaLabel=paused?'Retomar movimento':'Pausar movimento'}
function meters(){
let host=q('.meters');host.replaceChildren()
;['Vida','Determinação'].forEach((t,i)=>{let d=add(host,'','meter');d.innerHTML='<small>'+t+'</small><div class="track"><i style="background:'+(i?'#8ab8ff':'#ff817b')+';width:'+100*a().v[i]/max[id][i]+'%"></i></div><div class="line"></div>'
let l=d.lastChild;for(let k of [-1,1]){btn(l,k<0?'−':'+',()=>{a().v[i]=Math.min(max[id][i],Math.max(0,a().v[i]+k));meters();save()}).ariaLabel=(k<0?'Diminuir ':'Aumentar ')+t;if(k<0)l.insertAdjacentHTML('beforeend','<b>'+a().v[i]+'<span> / '+max[id][i]+'</span></b>')}})
roster()}
function panel(){
all('section nav button').forEach((b,i)=>b.setAttribute('aria-pressed',i===tab));main.replaceChildren()
main.classList.toggle('skills',tab===0);if(tab===0){let bar=add(main,'','attrs');attrs.forEach((t,i)=>{let b=btn(bar,t,()=>choose(i,0));b.insertAdjacentHTML('beforeend','<b>d'+stats[id][i][0]+'</b>');b.setAttribute('aria-pressed',group===i)})
listSkills().forEach((t,i)=>{let b=btn(main,t,()=>choose(group,i),'skill');b.insertAdjacentHTML('afterbegin','<span>d'+stats[id][group][i+1]+'</span>');b.setAttribute('aria-pressed',skill===i)})}
if(tab===1){main.innerHTML='<h3>Equipamento</h3><p>Itens da missão</p>';['Lanterna','Pistola','Bandagem','Balas curtas'].forEach((t,i)=>{let l=add(main,'','line');add(l,t);let z=add(l,'','line');for(let k of [-1,1]){btn(z,k<0?'−':'+',()=>{a().items[i]=Math.max(0,a().items[i]+k);panel();save()}).ariaLabel=t+(k<0?' diminuir':' aumentar');if(k<0)add(z,a().items[i])}})}
if(tab===2){let t=document.createElement('textarea');t.maxLength=4000;t.rows=7;let k=player?'diary':'notes';t.placeholder=player?'Meu diário':'Notas privadas do mestre';t.value=a()[k]||'';t.oninput=()=>{a()[k]=t.value;save()};main.append(t)}}
all('section nav button').forEach((b,i)=>b.onclick=()=>{tab=i;panel();save()})
function choose(g,k){if(pending)return;group=g;skill=k;tool=0;tools();panel();ready();save()}
const sizes=()=>[stats[id][group][0],stats[id][group][skill+1],...bonus.map(b=>+b.value).filter(Boolean)]
function dice(vals,rolled){let host=q('.dice');host.replaceChildren();vals.forEach((v,i)=>{let b=btn(host,'',()=>{if(pending)finish(i)});b.disabled=!pending;b.style.opacity=1;b.ariaLabel=pending?'Descartar dado '+(i+1)+' de valor '+v:'Dado '+v
b.innerHTML='<svg viewBox="0 0 80 80" fill="'+(i>1?'#47331e':'#0c403e')+'" stroke="'+(i>1?'#ffcc83':'#6ef3d1')+'" stroke-width="1.4"><path d="M40 3 74 23 70 60 40 77 10 60 6 23Z"/><path opacity=".65" d="M40 3 57 27 70 60 40 54 10 60 23 27ZM6 23 23 27H57L74 23M40 54V77"/></svg><b>'+(rolled?'':'d')+v+'</b>'
if(rolled&&!paused&&!matchMedia('(prefers-reduced-motion: reduce)').matches)b.animate([{transform:'rotate(-260deg) scale(.25)'},{transform:'rotate(12deg)'},{transform:'none'}],410+i*80)})}
function history(){let h=q('.log');h.innerHTML='<small>ÚLTIMOS TESTES</small>';a().log.forEach(t=>add(h,t,'bubble'))}
function ready(){q('h2').textContent=listSkills()[skill];q('.formula').textContent=attrs[group]+' · '+sizes().map(n=>'d'+n).join(' + ');dice(sizes(),false);q('.out').textContent='Escolha a dificuldade';history();meters()}
function lock(v){[dt,mod,...bonus,q('.roll'),q('.next'),q('.stage'),...all('.switcher button'),q('.who'),q('.newagent'),q('.direct')].forEach(b=>b.disabled=v)}
function finish(drop){let {values,goal,k}=pending;pending=null;lock(false)
let total=values.reduce((t,x,i)=>t+(i===drop?0:x),k),crit=values.some((x,i)=>x>=6&&values.indexOf(x)!==i),fail=values.every(x=>x===1),pass=crit||(!fail&&total>=goal)
let text=total+' · '+(crit?'Sucesso crítico':fail?'Falha crítica':pass?'Sucesso':'Falha')
q('.out').textContent=text;all('.dice button').forEach((b,i)=>{b.disabled=true;b.style.opacity=i===drop?.27:1;b.ariaLabel='Dado '+values[i]+(i===drop?' descartado':'')})
if(!pass&&id<2)a().imp=Math.min(id?5:3,a().imp+1)
a().log.unshift(listSkills()[skill]+' · DT '+goal+' · '+text);a().log=a().log.slice(0,3);bonus.forEach(b=>b.value=0);history();meters();save()}
q('.roll').onclick=()=>{q('.formula').textContent=attrs[group]+' · '+sizes().map(n=>'d'+n).join(' + ');if(!dt.reportValidity()||!mod.reportValidity())return;let values=sizes().map(n=>1+Math.floor(Math.random()*n));pending={values,goal:+dt.value,k:+mod.value};dice(values,true);if(values.length===4){lock(true);q('.out').textContent='Toque no dado a descartar';meters()}else finish(-1)}
bonus.forEach(b=>{b.add(new Option('Nenhum',0));[4,6,8,10,12,20].forEach(n=>b.add(new Option('d'+n,n)));b.onchange=ready})
let tool=0,round=1,pick=0,phase=0,sceneNo=1
const phases=['Investigação','Exploração','Conflito'],clues=['Sem anexo','Pista 01','Pista 02'],box=q('.tool')
agents.forEach((v,i)=>{v.draft='';v.clue=0;v.v[0]=0})
function listSkills(){if(id>=5)return skills[group];if(group!==1||id<2)return skills[group];return [...(id===4?['Aptidão (Exatas)']:['Aptidão (Burocracia)',id===2?'Aptidão (Exatas)':'Aptidão (Humanas)']),...skills[1].slice(1)]}
function scene(){
q('.scene').style.backgroundImage='url('+images[5+loc]+')';q('h1').textContent=places[loc]
q('.phase').textContent='Cena '+sceneNo+'  /  '+phases[phase]+'  /  Rodada '+round
q('.next').textContent='Rodada '+round+'  ＋'}
function confirmRemoval(){
 if(player||pending||!a()?.code)return
 const target=id,name=names[id],confirmCode=a().code
 const dialog=document.createElement('dialog')
 dialog.style.cssText='color:#eefaff;background:#0c1923;border:1px solid #4e656e;border-radius:16px;width:min(90%,410px);padding:22px'
 dialog.innerHTML='<h2>Excluir personagem?</h2><p></p><label>Digite o nome para confirmar<input autocomplete="off" spellcheck="false"></label><div class="line"></div>'
 dialog.querySelector('p').textContent='A ficha de '+name+', suas fotos, notas, mensagens e pistas serão apagadas. O código de acesso será revogado. Esta ação não pode ser desfeita.'
 const field=dialog.querySelector('input'),line=dialog.querySelector('.line')
 btn(line,'Cancelar',()=>dialog.close())
 let ok=btn(line,'Excluir definitivamente',async()=>{
 if(player||field.value.trim()!==name||agents[target]?.code!==confirmCode)return
 ok.disabled=true;field.disabled=true
 try{
 await request('/change',{uid:crypto.randomUUID(),id:target,remove:name,confirmCode})
 dialog.close();location.reload()
 }catch{field.disabled=false;ok.disabled=false;dialog.querySelector('p').textContent='Não foi possível confirmar a exclusão. Atualize a página para conferir a equipe.'}
 })
 ok.style.background='#a63340';ok.disabled=true
 field.oninput=()=>ok.disabled=field.value.trim()!==name
 dialog.onclose=()=>dialog.remove();root.append(dialog);dialog.showModal();field.focus()
}
function roster(){
let r=q('.roster');r.replaceChildren()
names.forEach((n,i)=>{let b=btn(r,'',()=>{if(pending)return;feedback='';id=i;tab=0;group=1;skill=i===2||i===3?6:5;bonus.forEach(x=>x.value=0);render();save()})
let [pv,pd]=agents[i].v;b.setAttribute('aria-pressed',id===i);b.disabled=!!pending
b.innerHTML='<img alt="" src="'+(photo[i]||images[i])+'"><span>'+n+(vUnread(i)?' ●':'')+'<i class="track"><i style="width:'+pv/max[i][0]*100+'%;background:#ff8479"></i></i><em>'+pv+' PV　'+pd+' PD</em></span>'})
q('.summary').innerHTML='<img alt="" src="'+(photo[id]||images[id])+'"><div><small>FICHA DO AGENTE</small><strong>'+names[id]+'</strong></div>'
if(player)personal();else if(a().code){let c=btn(r,'Ver código de acesso',()=>{c.textContent=a().code;c.style.wordBreak='break-all'});c.style.width='100%';let del=btn(r,'Excluir personagem',confirmRemoval);del.style.cssText='width:100%;color:#ffaba5;border-color:#773f46;justify-content:center';del.disabled=!!pending}q('.direct').textContent='Rádio · '+names[id]+' ↗'
q('.roller small').textContent='TESTE DE '+names[id].toUpperCase()
}
function selector(title,options,value,fn){let l=document.createElement('label');l.textContent=title;let el=document.createElement('select');options.forEach((t,i)=>el.add(new Option(t,i)));el.value=String(value);el.onchange=()=>fn(Number(el.value));l.append(el);box.append(l)}
function picture(i,label){let im=document.createElement('img');im.src=images[i];im.alt=label;box.append(im)}
function tools(){
all('.tools button').forEach((b,i)=>b.setAttribute('aria-pressed',tool===i));q('.roller').hidden=tool!==0;box.hidden=!tool;box.replaceChildren()
if(tool===1&&player){journal();return}if(tool===1){
box.innerHTML='<small>PRÉVIA DA PRÓXIMA CENA</small>';picture(5+pick,places[pick])
selector('Local',places,pick,i=>{pick=i;tools()})
selector('Tipo de cena',phases,nextPhase,i=>nextPhase=i)
btn(box,'Iniciar cena  →',()=>{loc=pick;phase=nextPhase;round=1;sceneNo++;agents.forEach(v=>v.imp=0);scene();broadcast();save();tools();add(box,'Cena '+sceneNo+' iniciada · '+places[loc],'bubble')},'roll')
add(box,'A nova cena começa na rodada 1.','bubble')
}
if(tool===2){radio()}}
let nextPhase=0
function show(i){if(pending)return;tool=i;if(i===2)readChat();if(player&&i===1)a().sceneRead=sceneNo;tools();alerts();save()}
all('.tools button').forEach((b,i)=>b.onclick=()=>show(i))
q('.stage').onclick=()=>show(1);q('.direct').onclick=()=>show(2)
q('.next').onclick=()=>{round++;scene();save()}
function render(){chromeUI();scene();panel();tools();ready();alerts()}
let player=true,sound=true,ctx,feedback='',lastScene=0
const who=q('.who'),photo=[],userPhoto=[],notice=q('.notice')
names.forEach((n,i)=>{who.add(new Option(n,i));Object.assign(agents[i],{fromGM:0,fromPlayer:0,sceneRead:1,reply:'',diary:'',abilities:'',nickname:''})})
function ping(){
if(!sound)return
try{ctx=ctx||new (window.AudioContext||window.webkitAudioContext)();ctx.resume().catch(()=>{})
let osc=ctx.createOscillator(),gain=ctx.createGain(),t=ctx.currentTime
osc.frequency.setValueAtTime(720,t);osc.frequency.exponentialRampToValueAtTime(1150,t+.095)
gain.gain.setValueAtTime(.0001,t);gain.gain.exponentialRampToValueAtTime(.075,t+.012);gain.gain.exponentialRampToValueAtTime(.0001,t+.31)
osc.connect(gain);gain.connect(ctx.destination);osc.start(t);osc.stop(t+.32)}catch{}}
function vUnread(i){return agents[i].fromPlayer}
function readChat(){a()[player?'fromGM':'fromPlayer']=0;feedback='';roster()}
function alerts(){feedback='';
notice.replaceChildren()
let count=player?a().fromGM:a().fromPlayer
all('.tools button')[2].textContent='Rádio'+(count?' • '+count:'')
let news=player&&a().sceneRead<sceneNo
let opposite=feedback==='sent'
if(!news&&!count&&!feedback)return
let t=opposite?'✓ Enviado · Ver no tablet '+(player?'do mestre':'de '+names[id])+' →':feedback==='scene'?'Cena atualizada para todos · Ver como jogador →':news?'✦ Nova cena · '+places[loc]+' · Abrir missão →':'● '+(player?'Mestre':names[id])+' · '+count+(count===1?' nova mensagem':' novas mensagens')+' · Abrir rádio →'
btn(notice,t,()=>{if(pending)return;if(opposite||feedback==='scene'){switchTo(feedback==='scene'||!player,id);return}if(news){a().sceneRead=sceneNo;show(1)}else show(2)})
btn(notice,'×',()=>{feedback='';if(news)a().sceneRead=sceneNo;notice.replaceChildren();save()},'dismiss').ariaLabel='Dispensar aviso'
}
function broadcast(){lastScene=sceneNo;alerts()}
function switchTo(role,i){if(role!==player||player&&i!==id)return;
if(pending)return
player=role;id=i;tab=0;group=1;skill=id===2||id===3?6:5;tool=player?0:2;feedback=''
bonus.forEach(b=>b.value=0);dt.value=10;mod.value=0;render();save()}
q('.logout').onclick=async()=>{if(localStorage.getItem('ordemPush')==='1'){try{await pushConfig(true)}catch{localStorage.removeItem('ordemPush')}}localStorage.removeItem('ordem');location.reload()};q('.master').onclick=()=>switchTo(false,id);q('.player').onclick=()=>switchTo(true,id)
who.onchange=()=>switchTo(player,who.selectedIndex)
q('.sound').onclick=()=>{sound=!sound;chromeUI();if(sound)ping();save()}
function chromeUI(){q('.invites').hidden=player;q('.newagent').hidden=player;root.classList.toggle('playing',player);
who.selectedIndex=id
q('.master').setAttribute('aria-pressed',!player);q('.player').setAttribute('aria-pressed',player)
q('.sound').textContent=sound?'Som ligado':'Som desligado'
q('header small').textContent=player?'TERMINAL DO AGENTE':'CENTRAL DO MESTRE'
q('aside small').textContent=player?'MINHA IDENTIDADE':'EQUIPE　/　'+names.filter(Boolean).length
q('.mission').hidden=player;q('.direct').hidden=player
all('.tools button')[1].textContent=player?'Missão':'Cenas'
}
function upload(which){const index=id;file.value='';file.onchange=()=>{let f=file.files[0];if(!f||!/^image\/(jpeg|png|webp)$/.test(f.type))return;let rd=new FileReader();rd.onload=()=>{resizePhoto(rd.result,which,index)};rd.readAsDataURL(f)};file.click()}
q('.meters').insertAdjacentHTML('beforebegin','<small class="playingTitle">ESTADO DO AGENTE</small>')
function personal(){
let r=q('.roster');r.replaceChildren();let p=add(r,'','personal')
let b=btn(p,'',()=>upload(photo),'agentPhoto');b.ariaLabel='Trocar retrato do agente';b.innerHTML='<img alt="" src="'+(photo[id]||images[id])+'" style="width:100%;height:100%">'
let n=document.createElement('strong');n.textContent=names[id];p.append(n)
add(p,a().profile||'Agente da Ordem')
let u=btn(p,'Foto do jogador',()=>upload(userPhoto));u.className="userPic";if(userPhoto[id]){let pic=document.createElement('img');pic.src=userPhoto[id];pic.alt='Jogador';u.prepend(pic)}
let alias=document.createElement('input');alias.placeholder='Apelido';alias.maxLength=32;alias.value=a().nickname;alias.oninput=()=>{a().nickname=alias.value;save()};p.append(alias)
if(id<2){add(p,'Ímpeto · '+a().imp+' / '+(id?5:3),'bubble');let track=add(p,'','pips');for(let j=0;j<(id?5:3);j++)add(track,'',j<a().imp?'lit':'');let use=btn(p,'Usar 1 ímpeto · +d4',()=>{if(pending||!a().imp)return;let sel=bonus.find(b=>!+b.value);if(!sel)return;a().imp--;sel.value=4;show(0);ready();save()});use.disabled=!a().imp||bonus.every(b=>+b.value)}
btn(p,'Editar minha ficha',()=>sheetForm(false));btn(p,'Meu código individual',()=>showCode(token,false));btn(p,'Abrir rádio →',()=>show(2))
}
function journal(){
box.innerHTML='<small>MISSÃO ATUAL</small>';picture(5+loc,places[loc]);add(box,places[loc]+' · '+phases[phase]+' · Rodada '+round,'bubble')
box.insertAdjacentHTML('beforeend','<small>PISTAS RECEBIDAS</small>')
let received=a().chat.filter(x=>x.clue)
if(!received.length)add(box,'Nenhuma pista recebida.','bubble')
received.forEach(m=>message(m))}
function message(m){
let d=add(box,'','bubble '+(m.player===player?'mine':'msg'))
let title=document.createElement('strong');title.textContent=(m.player?names[id]:'Mestre')+' · Cena '+m.scene+' · '+m.time;d.append(title)
if(m.text)add(d,m.text)
if(m.clue){let b=btn(d,'',()=>b.classList.toggle('zoom'));b.innerHTML='<img alt="'+clues[m.clue]+'" src="'+images[m.clue+7]+'">'+clues[m.clue]}}
function radio(){
box.innerHTML='<small>CANAL PRIVADO · '+(player?'MESTRE':names[id].toUpperCase())+'</small>'
if(!player){
selector('Destinatário',names,id,i=>switchTo(false,i))
selector('Anexar pista',clues,a().clue,i=>{a().clue=i;tools()})
if(a().clue)picture(7+a().clue,clues[a().clue])}
let k=player?'reply':'draft',t=document.createElement('textarea');t.rows=3;t.maxLength=240;t.placeholder=player?'Responder ao mestre…':'Mensagem para '+names[id]+'…';t.value=a()[k];box.append(t)
let send=btn(box,player?'Enviar ao mestre ↗':'Enviar para '+names[id]+' ↗',()=>{
if(pending||(!t.value.trim()&&(player||!a().clue)))return
a().chat.unshift({player,text:t.value.trim(),clue:player?0:a().clue,scene:sceneNo,time:new Date().toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'})})
a()[k]='';if(!player)a().clue=0
a()[player?'fromPlayer':'fromGM']++;a()[player?'fromGM':'fromPlayer']=0
feedback='';roster();tools();alerts();save()},'roll')
t.oninput=()=>{a()[k]=t.value;send.disabled=!t.value.trim()&&(player||!a().clue)};t.oninput()
if(a()[player?'fromGM':'fromPlayer'])btn(box,'Marcar como lida',()=>show(2))
if(!a().chat.length)add(box,'Esta conversa é só entre o mestre e '+names[id]+'.','bubble')
a().chat.forEach(message)}
const edit=q('.editor')
q('.newagent').onclick=()=>{if(player)return;
edit.hidden=!edit.hidden;if(edit.hidden)return
edit.innerHTML='<small>CRIAR AGENTE · NOVO ACESSO</small><div class="faces"></div><div class="grid"></div>'
let faceIndex=0,grid=q('.grid')
images.slice(0,5).forEach((pic,i)=>{let b=btn(q('.faces'),'',()=>{faceIndex=i;all('.faces button').forEach((el,j)=>el.setAttribute('aria-pressed',i===j))});b.innerHTML='<img alt="'+(names[i]||'Retrato')+'" src="'+pic+'">';b.setAttribute('aria-pressed',i===0)})
function field(title,value,options){let l=document.createElement('label');l.textContent=title;let el=document.createElement(options?'select':'input');if(options)options.forEach(v=>el.add(new Option(v,v)));el.value=value;el.maxLength=26;if(typeof value==='number'){el.type='number';el.min=1;el.max=999;el.required=true}l.append(el);grid.append(l);return el}
let name=field('Codinome',''),profile=field('Perfil','Analista',['Analista','Executor','Vigilante','Livre']),role=field('Vocação','Observador'),job=field('Ocupação','Investigador'),hp=field('PV',24),pd=field('PD',24),diceFields=attrs.map(x=>field(x+' · dado','8',['4','6','8','10','12','20']))
let pickSkill=field('Perícia em destaque','Percepção',skills.flat()),value=field('Dado da perícia','10',['4','6','8','10','12','20'])
add(edit,'As demais perícias começam em d4. Você pode trocar o retrato no tablet do jogador.','bubble')
btn(edit,'Cancelar',()=>edit.hidden=true)
btn(edit,'Criar agente',()=>{
if(pending)return
let n=name.value.trim()
if(!n||names.includes(n)||!/^[-\p{L}\p{N} ._]+$/u.test(n)){name.value='';name.placeholder='Use um nome único';name.focus();return}
if(!hp.reportValidity()||!pd.reportValidity())return
let index=names.length
let rows=skills.map((list,i)=>[+diceFields[i].value,...list.map(x=>x===pickSkill.value?+value.value:4)])
edit.hidden=true;enqueue({id,create:{name:n,face:faceIndex,max:[+hp.value,+pd.value],stats:rows,profile:[profile.value,role.value,job.value].join(' · ')}})
},'go')}
const login=document.querySelector('#login'),net=document.querySelector('#net'),pass=document.querySelector('#pass')
const sheetBox=document.querySelector('#sheetBox')
function modal(title){
 sheetBox.innerHTML='<small>ORDO REALITAS　/　MESA</small><h2 id="sheetTitle"></h2>'
 sheetBox.querySelector('h2').textContent=title
 if(!sheetBox.open)sheetBox.showModal()
 sheetBox.scrollTop=0
}
function paragraph(text){
 const p=document.createElement('p');p.textContent=text;sheetBox.append(p)
}
function copyKey(code){
 const input=document.createElement('input');input.className='code';input.readOnly=true;input.value=code;input.ariaLabel='Código';sheetBox.append(input)
 const copy=btn(sheetBox,'Copiar código',async()=>{
 try{await navigator.clipboard.writeText(code);copy.textContent='Copiado ✓'}
 catch{input.focus();input.select();copy.textContent='Selecione Copiar no dispositivo'}
 })
}
function showCode(code,fresh){
 modal(fresh?'Personagem criado':'Meu código individual')
 paragraph('Guarde este código em particular. Use-o para entrar com a mesma ficha em qualquer dispositivo. Quem tiver o código poderá editar seu personagem.')
 copyKey(code)
 if(fresh)localStorage.setItem('ordem',code)
 btn(sheetBox,fresh?'Abrir minha ficha':'Fechar',()=>{sheetBox.close();if(fresh)location.reload()},'go')
}
async function invites(action){
 if(player)return
 if(action&&!confirm(action==='stop'?'Desativar novas inscrições? As fichas existentes serão mantidas.':'Substituir o convite anterior? As fichas existentes serão mantidas.'))return
 modal('Convite da mesa')
 try{
 const result=await request('/invite',action?{action}:undefined)
 paragraph('Envie o link do site e este convite ao grupo. Cada pessoa cria uma ficha e recebe seu próprio código. O convite não abre fichas.')
 if(result.invite){
 copyKey(result.invite)
 btn(sheetBox,'Trocar convite',()=>invites('renew'))
 btn(sheetBox,'Desativar convite',()=>invites('stop'),'warn')
 }else btn(sheetBox,'Gerar convite',()=>invites('renew'),'go')
 }catch{paragraph('Não foi possível consultar o convite. Tente novamente.')}
 btn(sheetBox,'Fechar',()=>sheetBox.close())
}
q('.invites').onclick=()=>invites()
document.querySelector('#join').onclick=()=>sheetForm(true)
function sheetForm(joining){
 if(!joining&&(!player||pending))return
 modal(joining?'Criar personagem':'Editar minha ficha')
 const old=joining?null:a(),parts=old?.profile?.split(' · ')||[]
 const field=(host,title,value,options)=>{
 const label=document.createElement('label');label.textContent=title
 const input=document.createElement(options?'select':'input')
 if(options)options.forEach(v=>input.add(new Option(v,v)))
 else{input.maxLength=36;input.autocomplete='off'}
 input.value=String(value);label.append(input);host.append(label);return input}
 const invite=joining?field(sheetBox,'Código de convite do mestre',''):null
 if(invite){invite.spellcheck=false;invite.autocapitalize='none';invite.maxLength=48}
 const grid=add(sheetBox,'','formGrid')
 const name=field(grid,'Codinome',old?.name||'');name.maxLength=26
 const profile=field(grid,'Perfil',parts[0]||(['Executor','Executor','Analista','Analista','Livre'][id]&&!joining?['Executor','Executor','Analista','Analista','Livre'][id]:'Analista'),['Analista','Executor','Vigilante','Livre'])
 const voc=field(grid,'Vocação',parts[1]||(!joining?['Focado','Marcial','','','Curandeiro'][id]||'':''))
 const job=field(grid,'Ocupação',parts[2]||'')
 const maxima=['PV máximos','PD máximos'].map((t,i)=>{let f=field(grid,t,old?.max[i]??24);f.type='number';f.required=true;f.min=1;f.max=999;return f})
 paragraph(joining?'Ajuste os dados conforme as regras da sua mesa. Você poderá escolher um retrato depois de entrar.':'Os pontos já gastos são mantidos ao alterar os máximos. Mensagens, itens e notas ficam na ficha.')
 const dice=[4,6,8,10,12,20].map(n=>'d'+n)
 const attributes=add(sheetBox,'','formGrid')
 const values=attrs.map((t,i)=>field(attributes,t,'d'+(old?.stats[i][0]??8),dice))
 const rows=attrs.map((t,i)=>{
 const details=document.createElement('details');details.innerHTML='<summary>Perícias de '+t+'</summary>';sheetBox.append(details)
 const container=add(details,'','formGrid')
 const labels=(!joining&&i===1&&id>=2&&id<=4)?[...(id===4?['Aptidão (Exatas)']:['Aptidão (Burocracia)',id===2?'Aptidão (Exatas)':'Aptidão (Humanas)']),...skills[1].slice(1)]:skills[i]
 return [values[i],...labels.map((label,j)=>field(container,label,'d'+(old?.stats[i][j+1]??4),dice))]})
 const actions=add(sheetBox,'','actions'),err=add(actions,'');err.setAttribute('role','alert')
 const cancel=btn(actions,'Cancelar',()=>sheetBox.close())
 const submit=btn(actions,joining?'Criar e receber meu código':'Salvar alterações',async()=>{
 err.textContent=''
 const n=name.value.trim(),code=joining?invite.value.trim().toLowerCase():token
 if(joining&&!/^[a-f0-9]{24}$/.test(code)){err.textContent='Confira o convite de 24 caracteres fornecido pelo mestre.';invite.focus();return}
 if(!/^[-\p{L}\p{N} ._]+$/u.test(n)){err.textContent='Escolha um codinome usando letras, números, espaços, ponto ou traço.';name.focus();return}
 if(!maxima.every(f=>f.reportValidity()))return
 const body={name:n,profile:[profile.value,voc.value.trim(),job.value.trim()].join(' · '),max:maxima.map(f=>+f.value),face:old?.face??crypto.getRandomValues(new Uint8Array(1))[0]%5,stats:rows.map(r=>r.map(f=>Number(f.value.slice(1))))}
 submit.disabled=cancel.disabled=true
 try{
 const r=await fetch(window.ORDEM_API+(joining?'/join':'/sheet'),{method:'POST',headers:{'X-Mesa-Code':code},body:JSON.stringify(body),signal:AbortSignal.timeout(25000)})
 if(!r.ok){err.textContent=({401:'Convite inválido ou desativado.',403:'Acesso negado.',409:'Codinome já usado. Escolha outro ou tente novamente.',422:'A mesa atingiu o limite de 30 personagens.'})[r.status]||'Confira os dados e tente novamente.';return}
 if(joining)showCode((await r.json()).code,true)
 else{sheetBox.close();net.textContent='Ficha salva';wake()}
 }catch{err.textContent='Não foi possível confirmar o envio. Confira a conexão e consulte o mestre antes de repetir.'}
 finally{submit.disabled=cancel.disabled=false}
 },'go')
}
let token='',rev=0,base,queue=[],serial=0,busy=false
const wait=ms=>new Promise(r=>setTimeout(r,ms))
async function request(url,body){
const r=await fetch((window.ORDEM_API||'')+url,{headers:{'X-Mesa-Code':token},method:body?'POST':'GET',body:body?JSON.stringify(body):undefined,signal:AbortSignal.timeout(32000)})
if(r.status===401&&base){localStorage.removeItem('ordem');location.reload()}if(!r.ok)throw Error(String(r.status))
return r.json()}
function resizePhoto(url,which,index){
let pic=new Image();pic.onload=()=>{let c=document.createElement('canvas');c.width=c.height=360;let n=Math.min(pic.width,pic.height);c.getContext('2d').drawImage(pic,(pic.width-n)/2,(pic.height-n)/2,n,n,0,0,360,360)
which[index]=c.toDataURL('image/jpeg',.75);agents[index][which===photo?'photo':'avatar']=which[index];roster();persist()};pic.src=url}
function snap(){base=JSON.parse(JSON.stringify({agents,round,sceneNo}))}
function persist(){
if(!base)return
let changes=[]
agents.forEach((v,i)=>{
let old=base.agents[i];if(!old||player&&id!==i)return
let patch={},cmd={id:i,patch}
for(const field of ['v','items'])v[field].forEach((n,j)=>{let d=n-old[field][j];if(d)patch[field+j]=d})
for(const k of ['notes','diary','nickname','sceneRead','imp','photo','avatar'])if(v[k]!==old[k])patch[k]=v[k]
if(JSON.stringify(v.log)!==JSON.stringify(old.log))patch.log=v.log[0]
if(v.chat.length>old.chat.length)cmd.msg=v.chat[0]
let k=player?'fromGM':'fromPlayer';if(old[k]>v[k])patch.read=old[k]-v[k]
if(cmd.msg||Object.keys(patch).length)changes.push(cmd)})
if(!player&&sceneNo!==base.sceneNo)changes.push({id,scene:{loc,phase}})
else if(!player&&round!==base.round)changes.push({id,next:true})
snap();changes.forEach(enqueue)}
function enqueue(m){serial++;queue.push({...m,uid:crypto.randomUUID()});flush()}
async function flush(){
if(busy)return;busy=true
while(queue.length){
net.textContent='Sincronizando…'
try{await request('/change',queue[0]);queue.shift();wake();net.textContent='● Sincronizado'}
catch(e){if(e.message==='400'){queue.shift();net.textContent='Alteração recusada. Recarregue a página.';rev=0;continue}
net.textContent='Sem conexão · alterações pendentes, mantenha a tela aberta';await wait(2200)}
}busy=false}
function applyState(d,first){
let previous=sceneNo,received=-1,changedSheet=false
if(first){player=d.role!==-1;id=player?d.role:0;skill=id===2||id===3?6:5;tool=player?0:2}
loc=d.loc;phase=d.phase;round=d.round;sceneNo=d.sceneNo
if(first||sceneNo!==previous){pick=loc;nextPhase=phase}
d.agents.forEach((v,i)=>{
if(!v){delete agents[i];delete names[i];delete photo[i];delete userPhoto[i];delete stats[i];delete max[i];return}
let old=agents[i]||{},k=player?'fromGM':'fromPlayer'
if(!first&&v[k]>(old[k]||0))received=i
if(i===id&&(names[i]!==v.name||JSON.stringify(stats[i])!==JSON.stringify(v.stats)))changedSheet=true;names[i]=v.name;stats[i]=v.stats;max[i]=v.max
photo[i]=v.photo||images[v.face];userPhoto[i]=v.avatar
agents[i]={...v,draft:old.draft||'',reply:old.reply||'',clue:old.clue||0}
if(!who.options[i])who.add(new Option(v.name,i))})
rev=d.rev;snap()
let empty=!player&&!a()
if(empty){
 const next=d.agents.findIndex(Boolean)
 id=Math.max(0,next);tab=0;group=1;skill=id===2||id===3?6:5;tool=2
 notice.replaceChildren();first=true
}
const blank=!player&&!a()
q('.layout').hidden=blank;q('.banner').hidden=blank
if(blank){q('.invites').hidden=false;q('.roster').replaceChildren();q('.newagent').hidden=false;net.textContent='Equipe vazia · Use + Agente para criar uma ficha.';return}
if(!player&&!q('.roster').children.length)first=true
if(first)render()
else{
scene();let focus=document.activeElement
if(!focus||!focus.matches?.('aside input'))meters()
if(tab===1||changedSheet&&tab===0)panel();if(changedSheet&&!pending)ready()
if(tool!==0&&(!focus||!focus.matches?.('.tool textarea,.tool select')))tools()
history();alerts()
if(received>=0||sceneNo!==previous){
ping()
let text=received>=0?'Mensagem de '+(player?'Mestre':names[received]):'Cena '+sceneNo+' · '+places[loc]
net.textContent=text
if(window.AndroidMesa&&sound)AndroidMesa.notifyUser(text)
if(!player&&received>=0&&received!==id){notice.replaceChildren();btn(notice,text+' →',()=>switchTo(false,received))}}
}}
let signal=0,ws,heartbeat,reconnect,connected=false,publicKey
function wake(){signal++}
function realtime(anon){
 if(!anon)return
 let ref=0
 const socket=ws=new WebSocket(window.ORDEM_API.replace('https://','wss://').split('/functions/')[0]+'/realtime/v1/websocket?apikey='+encodeURIComponent(anon)+'&vsn=1.0.0')
 const send=(topic,event,payload)=>socket.send(JSON.stringify({topic,event,payload,ref:String(++ref)}))
 socket.onopen=()=>{
 send('realtime:ordem-tablet','phx_join',{config:{broadcast:{self:false},presence:{enabled:false},postgres_changes:[{event:'*',schema:'public',table:'ordem_sinal'}]}})
 heartbeat=setInterval(()=>{if(socket.readyState===1)send('phoenix','heartbeat',{})},25000)}
 socket.onmessage=e=>{
 const m=JSON.parse(e.data)
 if(m.event==='postgres_changes'||m.event==='system'||m.event==='phx_reply'&&m.ref==='1'){
 if(m.event==='postgres_changes'||m.payload.status==='ok'){connected=true;wake()}
 else connected=false}
 if(m.event==='phx_error'||m.event==='phx_close')socket.close()}
 socket.onclose=()=>{clearInterval(heartbeat);connected=false;wake();clearTimeout(reconnect);reconnect=setTimeout(()=>realtime(anon),5000)}
}
async function listen(){
let handled=-1,deadline=0
for(;;){
 if(queue.length||pending||handled===signal&&Date.now()<deadline){await wait(125);continue}
 let turn=serial,mark=signal
 try{
 let d=await request('/state?since='+rev)
 if(turn!==serial||queue.length||pending)continue
 if(!d.same&&player&&d.agents[id].chat.some(x=>x.clue&&!images[7+x.clue])){let pics=await request('/assets');images.splice(0,images.length,...pics)}
 if(turn!==serial||pending)continue
 if(!d.same)applyState(d,false)
 if(!d.same||net.textContent.includes('Reconectando'))net.textContent=connected?'● Tempo real':'● Sincronizado'
 handled=mark;deadline=Date.now()+(connected?60000:4000)
 }catch(e){net.textContent='Reconectando ao servidor…';await wait(3000)}
}}
window.addEventListener('online',wake)
document.addEventListener('visibilitychange',()=>{if(!document.hidden)wake()})
const pushButton=q('.push')
async function pushConfig(off=false){
 if(!('serviceWorker' in navigator)||!('PushManager' in window))throw Error('Abra o site no Chrome para ativar os avisos.')
 if(!off&&await Notification.requestPermission()!=='granted')throw Error('Permita as notificações nas configurações do site.')
 await navigator.serviceWorker.register('./sw.js')
 const registration=await navigator.serviceWorker.ready
 let sub=await registration.pushManager.getSubscription()
 if(!sub&&off)return
 if(!sub){
 const b64=publicKey.replace(/-/g,'+').replace(/_/g,'/')
 sub=await registration.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:Uint8Array.from(atob(b64+'='.repeat((4-b64.length%4)%4)),c=>c.charCodeAt(0))})}
 if(off)await sub.unsubscribe()
 await request('/change',{id,subscription:{endpoint:sub.endpoint,off},uid:crypto.randomUUID()})
 localStorage.setItem('ordemPush',off?'0':'1')
 pushButton.textContent=off?'Ativar avisos':'Desativar avisos'
 net.textContent=off?'Avisos desativados':'Avisos habilitados neste navegador'
}
pushButton.onclick=async()=>{
 if(window.AndroidMesa?.openPush){AndroidMesa.openPush();net.textContent='Entre com o mesmo código no Chrome e toque em Ativar avisos.';return}
 try{await pushConfig(localStorage.getItem('ordemPush')==='1')}catch(e){net.textContent='Não foi possível configurar os avisos. '+e.message}
}
navigator.serviceWorker?.addEventListener('message',e=>{if(e.data==='radio'&&base){wake();show(2)}})

login.onsubmit=async e=>{
e?.preventDefault();token=pass.value.trim();login.querySelector('button').disabled=true
try{let d=await request('/state');images.splice(0,images.length,...await request('/assets'));applyState(d,true);publicKey=d.pushKey;realtime(d.anon);if(location.hash==='#radio')show(2);if(localStorage.getItem('ordemPush')==='1')pushButton.textContent='Desativar avisos'
localStorage.setItem('ordem',token);login.hidden=true;root.hidden=false;net.textContent='● Sincronizado';listen()
}catch(err){document.querySelector('#error').textContent=err.message==='401'?'Código inválido':'Não foi possível entrar. Confira a conexão.';login.querySelector('button').disabled=false;console.error(err)}}
if(localStorage.getItem('ordem')){pass.value=localStorage.getItem('ordem');login.onsubmit()}
})()







