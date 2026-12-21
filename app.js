'use strict';
const plan=[["选一段常唱的副歌、8 个八拍的舞蹈和 4 句英语，用固定机位分别录一次。","保存 3 段原始素材，写下最想改善的一处"],["每周选一句容易唱紧的歌词，回听并记录感受。月底用原调或注明新调重录副歌。","一组同句对比录音和一句总结"],["各做一条驻唱日常、K-pop 舞蹈和演唱片段，分别发到小红书与 Instagram。","3 条原创作品，记录哪类最愿意继续拍及原因"],["从 3 月选一类做成固定栏目，例如《驻唱前的十分钟》。","发布 2 期，保存可复用的拍摄清单"],["选一段英文歌，先读歌词，再唱，标出容易读混的音。","一条包含朗读与演唱的短片，附 3 个发音笔记"],["用 1 月相同片段和机位复录，比较音准、节奏、动作和咬字。","3 组前后对比，选出下半年优先改的一项"],["把一段熟悉的舞蹈和演唱合起来，先分段练，再完整录制。","一条 45–60 秒连续唱跳视频"],["用现有素材剪一条从练习到成片的幕后视频。时间允许再选 B 站或 YouTube 试发。","一条 3–5 分钟样片，记录制作耗时和是否值得继续"],["各选一条演唱、舞蹈和唱跳作品，整理个人介绍与合作方式。","一份可预览的作品集，公开版隐藏私人账目"],["选定年末代表曲，安排镜头、编舞和排练。","一版完整彩排，列出正式拍摄前要改的 3 处"],["完成正式录制，按两个主平台分别调整封面和文案。","一条完整代表作和两个独立发布记录"],["再录 1 月的三段素材，回看全年作品与收入。","保存年初、年中、年末对比，精选 3 条作品，写下 2028 年首要目标"]];

const $=s=>document.querySelector(s),dlg=$('dialog'),pad=n=>String(n).padStart(2,'0'),date=(d=new Date)=>[d.getFullYear(),pad(d.getMonth()+1),pad(d.getDate())].join('-'),hm=t=>new Date(t).toTimeString().slice(0,5),now=()=>Date.now(),min=60000,uid=()=>crypto.randomUUID(),esc=v=>String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const paths=['M12 3V1 M12 23v-2 M3 12H1 M23 12h-2 M5 5 4 4 M20 20l-1-1 M5 19l-1 1 M20 4l-1 1 M18 12a6 6 0 1 1-12 0 6 6 0 1 1 12 0','M3 5 Q3 3 5 3H19Q21 3 21 5V19Q21 21 19 21H5Q3 21 3 19Z M10 8l6 4-6 4Z','M21 7H5a2 2 0 0 1 0-4h13v4 M3 5v13q0 2 2 2h16V7 M21 11h-6v5h6','M21 12a9 9 0 1 0-18 0 9 9 0 1 0 18 0 M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0 M12 3V1 M12 23v-2 M3 12H1 M23 12h-2','M3 5h18v16H3Z M3 10h18 M8 3v4 M16 3v4 M8 15h2','M4 12l5 5L20 6','M12 2Q-3 21 12 22Q27 21 12 2Z','M4 10v4 M8 5v14 M12 2v20 M16 7v10 M20 10v4','M3 4h18v14H9l-5 4V4 M8 9h8 M8 13h4','M2 9v6 M5 6v12 M19 6v12 M22 9v6 M5 12h14']
const icon=n=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[n]||paths[0]}"/></svg>`
const art=`<svg viewBox="0 0 420 210" preserveAspectRatio="none"><defs><linearGradient id="sky" x2=".85" y2="1"><stop stop-color="#23214c"/><stop offset=".5" stop-color="#5654a5"/><stop offset=".85" stop-color="#e68d9c"/><stop offset="1" stop-color="#ffce96"/></linearGradient><linearGradient id="shade"><stop stop-color="#191940" stop-opacity=".94"/><stop offset=".76" stop-color="#25265e" stop-opacity="0"/></linearGradient></defs><rect width="420" height="210" fill="url(#sky)"/>${Array.from({length:44},(_,i)=>`<circle cx="${i*79%419}" cy="${i*i%90}" r="${i%4*.32}" fill="white" opacity=".6"/>`).join('')}<circle cx="342" cy="104" r="43" fill="#ffceb2" opacity=".22"/><circle cx="342" cy="104" r="34" fill="#ffe1b5"/><path fill="#966999" d="M0 135L236 113 262 92 328 136 384 105 420 126V210H0Z"/><path fill="#584e90" d="M0 140L185 95 228 132 253 119 326 155 420 93V210H0Z"/><path fill="#343364" d="M0 139L176 118 300 170 361 142 420 133V210H0Z"/><path fill="#1d2049" d="M0 145Q200 112 301 179L420 151V210H0Z"/><rect width="420" height="210" fill="url(#shade)"/></svg>`
const key='bear2027.1',week='日一二三四五六',platforms=['小红书','Instagram','B 站','YouTube','抖音'],titles=['记录唱跳起点','让副歌更松弛','试拍三种题材','推出固定栏目','唱一段英文歌','半年对比','连续唱跳挑战','制作幕后短片','整理个人作品集','代表曲彩排','发布年度代表作','回看这一年']
let db=JSON.parse(localStorage.getItem(key)||'null')||{v:1,days:{},goals:{},books:{},works:[],theme:'自动',shift:'21:30',end:'01:40',templates:[
['meal','第一餐',0,'先喝点水，想好第一餐吃什么。',0,6],['body','体态放松',20,'收腹挺胸，放松肩膀，腹式呼吸。',5,9],['en','英语发音',60,'今天读准一组音，试试 ship 和 sheep。',10,8],['sing','声乐练习',100,'选一句难唱的，录一遍，回听一遍。',15,7],['gym','健身计划',150,'打开今天的健身计划。',0,9,'023456'],['water','喝水提醒',120,'喝口水，抬起手机，换左手拿。',0,6,'0123456',3],['prep','上班准备',45,'准备出门，看看今晚的歌单。',0,7],['off','演出复盘',0,'今天哪一首唱得最舒服？',0,7],
...['选一段喜欢的 K-pop 编舞，拍全身和细节两遍。','把最有表现力的动作放到开头，剪 20–40 秒竖屏，导出无水印母版。','小红书写练习心得，Instagram Reels 配一句简短英文。','回听一段录音，记录下周重点、健身次数和体态感受，检查月目标与各平台数据。'].map((s,i)=>['create'+i,['拍摄','剪辑','双平台发布','每周复盘'][i],180,s,0,1,'2450'[i]])].map(([id,name,offset,desc,len,ic,days='0123456',count=1])=>({id,name,offset,desc,len,ic,days,count}))}
let page=0,visible=false,month=date().slice(0,7),cal=month,actions=[],submit,alarm,toastTimer
const save=()=>persistDB().catch(()=>alert('保存失败，请检查本机空间或其他标签页的更改。')),toast=s=>{$('#toast').textContent=s;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').textContent='',2400)},btn=(s,f,c='')=>`<button type="button" class="${c}" data-a="${actions.push(f)-1}">${s}</button>`,row=(ic,s,f,sub='',tail='›')=>btn(`<span class="tile">${icon(ic)}</span><b>${esc(s)}${sub?`<br><small>${esc(sub)}</small>`:''}</b><i>${esc(tail)}</i>`,f,'item'),card=s=>`<section>${s}</section>`,field=(n,l,v='',t='text')=>`<label>${l}${t=='area'?`<textarea rows="3" name="${n}">${esc(v)}</textarea>`:`<input name="${n}" type="${t}" value="${esc(v)}" ${t=='number'?'min="0" step="0.01"':''}>`}</label>`,check=(n,l,v)=>`<label><input type="checkbox" name="${n}" ${v?'checked':''}> ${esc(l)}</label>`
document.onclick=e=>{let b=e.target.closest('[data-a]');if(b)actions[b.dataset.a]()}
function modal(title,html,fn,label='保存'){if(locked)return;submit=fn;dlg.innerHTML=`<div class="row"><h2>${esc(title)}</h2>${btn('关闭',()=>dlg.close(),'plain')}</div><form>${html}${fn?`<button class="primary wide">${label}</button>`:''}</form>`;dlg.showModal();dlg.scrollTop=0;dlg.querySelector('form').onsubmit=e=>{e.preventDefault();fn?.(Object.fromEntries(new FormData(e.target)))}}
function update(){save();dlg.close();render()}
const active=()=>db.days[db.current],day=()=>db.current||date(),idx=()=>day()<'2027'?0:day()>'2027-12-31'?11:+day().slice(5,7)-1,goal=i=>db.goals[i]??={},progress=()=>Object.values(db.goals).filter(g=>g.status=='已完成').length
function schedule(d){
let base=+new Date(d.date+'T'+d.time),start=+new Date(d.date+'T'+d.shift),w=new Date(base).getDay(),list=[]
d.start=start
for(let a of db.templates){
if(a.paused||!a.days.includes(w)||a.id=='prep'&&d.rest||a.id=='off'&&!d.off)continue
for(let j=1;j<=a.count;j++){
let id=a.id+j,at=a.id=='prep'?start-a.offset*min:a.id=='off'?d.off+a.offset*min:base+a.offset*j*min
if(a.id=='water'&&!d.rest&&at>=start)continue
if(a.id=='prep'&&at<base)at=base
list.push({...a,id,kind:a.id,at,free:!d.rest&&at>start-45*min&&!['prep','meal','off'].includes(a.id)})
}}
let pending=db.works.flatMap(w=>platforms.slice(0,2).filter((p,i)=>!w['p'+i]&&(w.p0||w.p1)).map(p=>p+' · '+w.title))
if(pending.length){let a=list.find(a=>a.kind=='create2');if(a)a.desc+=' 待发：'+pending.join('、')}
let m=d.date.slice(0,7),last=date(new Date(base+86400000)).slice(0,7)!=m
for(let k of new Set([...(last?[m]:[]),...Object.keys(db.books).filter(k=>db.books[k].due==d.date)])){
if(!db.books[k]?.checked&&(!db.books[k]?.due||db.books[k].due==d.date))list.push({id:'pay'+k,kind:'pay',name:'核对工资、支出与存款',desc:k+' · 月末复盘'+(+k.slice(-2)%3==0?'、季度创作总结':'')+(k.endsWith('12')?'、年度总结':''),at:base,ic:2})}
for(let a of d.tasks||[])if(a.state){list=list.filter(b=>b.id!=a.id);list.push(a)}
else{let b=list.find(b=>b.id==a.id);if(b)Object.assign(b,{note:a.note,checks:a.checks,sent:b.at==a.at&&a.sent,until:a.at==b.at?a.until:null})}
d.tasks=list.sort((a,b)=>a.at-b.at)
}
function wake(time=hm(now()),rest=false,dt=date()){
if(!time||!dt||+new Date(dt+'T'+time)>now())return alert('请选择已过去的起床时间')
if(!active()&&db.days[dt]?.closed&&!confirm('当天已有记录，继续这一天并保留已完成项？'))return
let d=active()||db.days[dt]||{date:dt,shift:db.shift,end:db.end}
db.current=d.date;db.days[d.date]=d;if(d.closed)delete d.off;Object.assign(d,{time,rest,closed:false});schedule(d);update()
if(day().startsWith('2027')&&!goal(idx()).started)editGoal(idx())
}
function wakeForm(){let d=active();modal('安排今天',(!d?field('dt','起床日期',date(),'date'):'')+field('time','起床时间',d?.time||hm(now()),'time')+check('rest','休息日，取消班次',d?.rest),o=>wake(o.time,!!o.rest,o.dt))}
const quiet=d=>!d.rest&&!d.off&&now()>=d.start
function mark(a,state){if(state&&a.state)return;a.state=state;a.done=state?now():null;delete a.until;update()}
function controls(a,d){return `<div class="wrap">${btn('✓ 完成',()=>mark(a,'完成'),'primary')}${btn('稍后 15 分钟',()=>{if(!d.rest&&!d.off&&now()+15*min>=d.start)return alert('即将进入工作静默时段');a.until=now()+15*min;a.sent=false;update()})}${btn('今天跳过',()=>mark(a,'跳过'),'plain')}</div>`}
function task(a,d){
let items={meal:['少油','少盐','多蔬菜'],prep:['水','耳返','歌单'],off:['今晚不吃夜宵']}[a.kind]||[]
modal(a.name,`<p>${esc(a.desc)}</p>`+items.map((s,i)=>check('c'+i,s,a.checks?.[i])).join('')+(a.len?btn(`开始 ${a.len} 分钟计时`,()=>{alarm=now()+a.len*min;tickTimer()})+'<span id="timer"></span>'+btn('结束计时',()=>{alarm=0;$('#timer').textContent=' 已结束 '},'plain'):'')+field('note',({gym:'训练动作',sing:'哪一句容易挤嗓？',en:'下次复习的词'}[a.kind]||'记录'),a.note,'area')+(a.kind=='pay'?btn('打开当月账本',()=>{month=a.id.slice(3);go(2)}):a.ic==1?btn('查看创作',()=>go(1)):'')+(a.state?btn('撤销'+a.state,()=>mark(a,'')):''),o=>{a.note=o.note;a.checks=items.map((_,i)=>!!o['c'+i]);update()},'保存记录')
}
function tickTimer(){let s=Math.ceil((alarm-now())/1000);if(alarm&&s<=0){alarm=0;alert('练习计时结束')}if($('#timer')&&alarm)$('#timer').textContent=` ${Math.floor(s/60)}:${pad(s%60)} `}
function next(i){let g=goal(i);return g.next||(!i?['选一首熟悉的歌，录下 30 秒副歌','录 8 个八拍','录 4 句英语','写下最想改善的一处'][g.step||0]:plan[i][0])}


function today(){
let d=active(),i=idx(),g=goal(i),preview=!day().startsWith('2027')
let html=btn(`${art}<div class="row"><b>2027 成长路线图　›</b><small>${progress()} / 12 个月</small></div><h2>${i+1} 月 · ${esc(g.title||titles[i])}</h2><p>${preview?'预览':g.status||'下一步'} · ${esc(next(i))}</p><div class="bars">${plan.map((_,j)=>`<i class="${goal(j).status=='已完成'?'yes':''}"></i>`).join('')}</div>`,road,'hero')
if(!d)return html+card(`<div class="row"><h3>${db.days[day()]?.closed?'今天已收工':'从起床开始安排'}</h3>${btn('补填时间',wakeForm,'plain')}</div><p><small>按实际起床时间排练习，跨过零点也算同一天。</small></p>`+btn('我起床了',()=>wake(),'primary wide'))+'<h2>日常节奏</h2>'+card(db.templates.filter(a=>!a.paused&&a.days.includes(new Date().getDay())&&!['off','prep'].includes(a.id)).sort((a,b)=>a.offset-b.offset).map(a=>row(a.ic,a.name,()=>template(a),'',a.offset?'+'+a.offset+' 分钟':'起床时')).join(''))
let tasks=d.tasks,open=tasks.filter(a=>!a.state&&!a.free).sort((a,b)=>(a.until||a.at)-(b.until||b.at)),a=open[0]
html+=`<div class="row">${btn(d.time+' 起床 · 调整',wakeForm,'plain')}<small>${d.rest?'休息日':d.off?'已下班':d.shift+' – 次日 '+d.end}</small></div>`
if(quiet(d))html+=card('<h3>演出中 · 普通提醒已暂停</h3>')
else if(a){open.shift();html+=card(`<strong>${(a.until||a.at)>now()?'接下来':'现在'} · ${hm(a.until||a.at)}</strong>`+row(a.ic,a.name,()=>task(a,d),a.desc)+controls(a,d))}
else html+=card('已排日程全部处理完了。')
for(let [s,arr] of [['接下来',open],['有空再做',tasks.filter(a=>a.free&&!a.state)],['今日记录',tasks.filter(a=>a.state)]])if(arr.length)html+=`<h2>${s} · ${arr.length}</h2>`+card(arr.map(a=>row(a.state=='完成'?5:a.ic,a.name,()=>task(a,d),a.note,a.state||hm(a.until||a.at))).join(''))
return html+(!d.rest&&!d.off?btn('下班了',()=>{d.off=now();schedule(d);update();let a=d.tasks.find(a=>a.kind=='off');if(a)task(a,d)},'wide'):'')+btn('准备睡了 · 结束本轮',()=>{if(confirm('结束本轮日程并停止剩余提醒？')){d.closed=true;delete db.current;alarm=0;update()}},'wide')
}
function road(){modal('2027 成长路线图',`<p>把驻唱经验变成看得见的唱跳作品。</p><strong>已完成 ${progress()} / 12 个月</strong>`+['留下起点，找到节奏','做出持续更新的系列','打磨舞台，试验长视频','整理代表作，确定明年方向'].map((s,q)=>`<h2>Q${q+1} · ${s}</h2>`+plan.slice(q*3,q*3+3).map((_,k)=>{let i=q*3+k,g=goal(i);return row(g.status=='已完成'?5:7,(i+1)+' 月 · '+(g.title||titles[i]),()=>editGoal(i),g.status||'待完成')}).join('')).join(''))}
function mediaDB(){return new Promise((ok,no)=>{let r=indexedDB.open('bear2027-media',1);r.onupgradeneeded=()=>r.result.createObjectStore('files');r.onsuccess=()=>ok(r.result);r.onerror=no})}
async function mediaOp(method,...args){let dbm=await mediaDB();return new Promise((ok,no)=>{let tx=dbm.transaction('files','readwrite'),r=tx.objectStore('files')[method](...args);tx.oncomplete=()=>{dbm.close();ok(r.result)};tx.onabort=no})}
async function attach(i,files){try{for(let f of files){let id=uid();await mediaOp('put',f,id);(goal(i).files??=[]).push({id,name:f.name});save()}editGoal(i);render()}catch{alert('无法保存附件，请检查空间')}}
async function openFile(f){let b=await mediaOp('get',f.id);if(!b)return alert('请恢复对应的媒体包');let a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=f.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000)}
async function pack(){let out=[];for(let f of Object.values(db.goals).flatMap(g=>g.files||[])){let b=await mediaOp('get',f.id);if(!b)return alert('本机缺少附件：'+f.name);let data=await new Promise((ok,no)=>{let r=new FileReader;r.onload=()=>ok(r.result);r.onerror=no;r.readAsDataURL(b)});out.push({...f,data})}if(out.length)download({media:out},'Bear-media-'+date());else alert('还没有附件')}
async function unpack(arr){if(!confirm('恢复 '+arr.length+' 个附件，同编号附件会替换。请同时恢复对应的记录备份。'))return;for(let f of arr){if(!/^data:(image|audio|video)\//.test(f.data))throw Error();await mediaOp('put',await (await fetch(f.data)).blob(),f.id)}alert('附件已恢复')}
function editGoal(i){
let g=goal(i),m='2027-'+pad(i+1),days=Object.values(db.days).filter(d=>d.date.startsWith(m)),logs=days.flatMap(d=>d.tasks.filter(a=>a.state=='完成'||a.note).map(a=>d.date.slice(5)+' '+a.name+' '+(a.note||'')))
function persist(o){Object.assign(g,{title:o.title,action:o.action,next:o.next,review:o.review,url:o.url,started:true,refs:db.works.filter(w=>o[w.id]).map(w=>w.id),quarter:o.quarter});save()}
function collect(){persist(Object.fromEntries(new FormData(dlg.querySelector('form'))))}
modal(m+' · '+(g.status||'进行中'),btn('‹ 全年路线图',road,'plain')+field('title','本月成果',g.title||titles[i])+field('action','行动',g.action||plan[i][0],'area')+`<p><strong>完成凭证</strong>　${plan[i][1]}</p>`+field('next','下一步',next(i),'area')+(!i&&(g.step||0)<3?btn('保存这一步，继续下一项',()=>{collect();g.step=(g.step||0)+1;g.next='';save();render();editGoal(i)}):'')+field('url','作品链接或本地文件位置',g.url)+btn('＋ 添加本机音频、视频或照片',()=>{collect();let el=document.createElement('input');el.type='file';el.multiple=true;el.accept='audio/*,video/*,image/*';el.onchange=()=>attach(i,el.files);el.click()})+(g.files||[]).map(f=>btn(esc(f.name),()=>openFile(f),'wide')).join('')+`<details><summary>关联原创作品 · ${g.refs?.length||0}</summary>${db.works.map(w=>check(w.id,w.title,g.refs?.includes(w.id))).join('')||'先到「创作」添加作品'}</details><details><summary>本月日常记录 · ${logs.length}</summary>${logs.map(l=>`<p>${esc(l)}</p>`).join('')}</details>`+field('review','本月复盘',g.review,'area')+((i+1)%3==0?stats(m)+field('quarter','下季度继续做、减少做、想尝试的各一件事',g.quarter,'area'):'')+`<p>${esc(g.finished||'')}</p><div class="wrap">`+['已完成','延期','跳过','撤销'].map(s=>btn(s,()=>{collect();g.status=s=='撤销'?'':s;g.finished=s=='已完成'?date():'';update();road()})).join('')+'</div>',o=>{persist(o);update()})
}
const metrics=['收藏','有效评论','新增关注','合作询问','制作分钟']
function stats(m){let works=db.works.filter(w=>w.date.slice(0,7)<=m&&w.date.slice(0,7)>m.slice(0,5)+pad(+m.slice(-2)-3))
return '<h2>季度统计 · '+works.length+' 条原创</h2>'+platforms.map((p,j)=>`<p>${p}<br><small>${metrics.map((k,z)=>k+' '+works.reduce((v,w)=>v+Number(w['n'+j+z]||0),0)).join(' · ')}</small></p>`).join('')}
function long(p){let t={id:uid(),name:p+' 长视频',desc:'整理完整故事或教程，手动发布。',offset:180,days:String(new Date(day()+'T12:00').getDay()),ic:1,len:0,count:1};template({...t,id:''})}
function creative(){return btn('＋ B 站周任务',()=>long('B 站'))+' '+btn('＋ YouTube 周任务',()=>long('YouTube'))+ card(`<div class="row"><h3>原创作品 · ${db.works.length}</h3>${btn('＋ 新选题',()=>work(),'primary')}</div><p><small>同一作品跨平台发布，只算一次原创。</small></p>`+db.works.map(w=>row(1,w.title,()=>work(w),w.stage+' · '+(platforms.filter((_,i)=>w['p'+i]).join('、')||'待发布'))).join(''))+'<h2>灵感库</h2>'+card(['驻唱前的准备','同一句歌练习前后','男团练习生时期学会的舞蹈细节'].map(s=>row(7,s,()=>work({title:s}))).join(''))+'<h2>本周安排</h2>'+card(db.templates.filter(a=>a.ic==1&&!a.paused).map(a=>row(1,a.name,()=>template(a),a.desc,'周'+[...a.days].map(n=>week[n]).join('、'))).join(''))}
function work(w={}){
modal('作品记录',field('title','选题',w.title)+field('date','创作日期',w.date||date(),'date')+field('material','素材位置、链接与文案',w.material,'area')+field('stage','剪辑进度',w.stage||'筹备中')+'<p>手动发布后勾选对应平台</p>'+platforms.map((p,i)=>`<details><summary>${p} · ${w['p'+i]?'已发布':'待发布'}</summary>`+check('p'+i,'已发布',w['p'+i])+field('link'+i,'发布链接',w['link'+i])+metrics.map((k,j)=>field('n'+i+j,k,w['n'+i+j],'number')).join('')+'</details>').join(''),o=>{if(!o.title.trim()||!o.date)return alert('请填写选题与日期');if(!w.id){w.id=uid();db.works.unshift(w)}platforms.forEach((_,i)=>delete w['p'+i]);Object.assign(w,o);reschedule()})
}
const empty=()=>({mode:0,other:[]}),parts=b=>b.mode?['整笔工资']:['底薪','提成'],paid=x=>x?.amount!==''&&x?.amount!=null&&!!x.date,sum=list=>list.filter(paid).reduce((s,x)=>s+Math.round(x.amount*100),0)/100,earn=b=>sum(parts(b).map(k=>b[k])),money=n=>n==null||n===''?'待确认':visible?'RM '+Number(n).toLocaleString('en-US',{maximumFractionDigits:2}):'••••',complete=b=>parts(b).every(k=>paid(b[k]))&&b.other.every(paid)
function entry(b,k,x){
modal(k,(!k.startsWith('其他')?'':field('source','来源',x?.source)+check('creator','创作合作',x?.creator))+field('amount','实收金额 RM，留空表示待确认',x?.amount,'number')+field('date','到账日期，未到账留空',x?.date,'date')+(x&&b.other.includes(x)?btn('删除这笔',()=>{if(confirm('删除这笔收入？')){b.other.splice(b.other.indexOf(x),1);b.checked=false;update()}},'danger'):''),o=>{if(o.date>date())return alert('到账日期不能晚于今天');if(k.startsWith('其他')){if(x)b.other[b.other.indexOf(x)]=o;else b.other.push(o)}else b[k]=o;b.checked=false;update()})
}

const roundRM=n=>Math.round(n*100)/100
function budgetPlan(){
let start=db.budget?.start??100000,cap=db.budget?.cap??8000,goal=db.budget?.goal??12000
return {start,cap,goal,target:n=>roundRM(start+goal*n)}
}
function cashFor(m){
let entries=Object.values(db.books).flatMap(b=>[...parts(b).map(k=>b[k]),...b.other]).filter(x=>paid(x)&&x.date.slice(0,7)===m)
return entries.length?sum(entries):null
}
function editBudget(){
let {start,cap,goal}=budgetPlan()
modal('调整 2027 计划','<p>这里只改全年预算，已记录的收支与真实存款保持不变。</p>'+field('start','年初假设存款 RM',start,'number')+field('cap','每月支出上限 RM',cap,'number')+field('goal','每月目标存款 RM',goal,'number'),o=>{
if([o.start,o.cap,o.goal].some(v=>v===''||!Number.isFinite(+v)))return alert('请填完整，零金额请填 0')
db.budget={start:+o.start,cap:+o.cap,goal:+o.goal};update()})
}
function editSpend(m){
let x=db.spend?.[m]||{}
modal(m+' · 支出与存款','<p>填写当月累计金额，保存时更新原值。转入自己的储蓄账户不算支出。</p>'+field('cost','累计支出 RM（含房租、还款、税费等）',x.cost,'number')+field('actual','实际存款总余额 RM（可留空）',x.actual,'number')+field('note','本月备注',x.note)+'<small>留空表示未记录，明确填 0 才算零。金额和备注只保存在本机及导出的备份中。</small>',o=>{db.spend??={};db.spend[m]=o;update()})
}
function budgetView(){
let m=month.startsWith('2027-')?month:date()<'2027'?'2027-01':'2027-12',n=+m.slice(-2),{start,cap,goal,target}=budgetPlan(),x=db.spend?.[m]||{},cash=cashFor(m),cost=x.cost==null||x.cost===''?null:+x.cost,actual=x.actual==null||x.actual===''?null:+x.actual
let jump=j=>{month='2027-'+pad(j);render();$('#budgetTitle')?.scrollIntoView({block:'start'})}
let info=(l,s)=>`<p class="row"><small>${l}</small><b>${s}</b></p>`
return card(`<div class="row"><h3 id="budgetTitle">2027 存钱计划</h3>${btn(visible?'隐藏金额':'显示金额',()=>{visible=!visible;render()},'plain')}</div>
<small>${db.budget?'自定计划':'假设方案'} · 年初 ${money(start)}，不计入实收</small>
<div style="background:var(--soft);border-radius:18px;padding:15px;margin:14px 0"><div class="row"><div><small>每月目标存入</small><h3>${money(goal)}</h3></div><div><small>月支出上限</small><h3>${money(cap)}</h3></div></div>
<div style="height:7px;border-radius:8px;background:#c9c6ee;overflow:hidden;margin:12px 0"><div style="height:100%;width:${100*goal/(cap+goal||1)}%;background:var(--solid)"></div></div><small>按每月可支配 ${money(roundRM(goal+cap))} 估算${cap+goal?' · 储蓄率 '+Math.round(goal/(cap+goal)*100)+'%':''}</small></div>
<details><summary>每月怎么花 · 建议分配</summary>${['房租、水电和交通','吃饭与日用品','声乐、舞蹈和创作','社交与娱乐','机动预留'].map((s,i)=>info(s,money(roundRM(cap*[.375,.25,.15,.125,.1][i])))).join('')}<small>优先覆盖必要开销。提成未到时，先减少娱乐和可推迟的消费，未用完的预算转入储蓄。</small></details>
<div class="row">${btn('‹',()=>jump(n===1?12:n-1))}<b>2027 年 ${n} 月${month===m?'':' · 预览'}</b>${btn('›',()=>jump(n===12?1:n+1))}</div>
${info('月底目标余额',money(target(n)))}
${info('实际到账',money(cash))}
${info('累计花费',cost===null?'未记录':money(cost))}
${cost===null?'':info(cost>cap?'已超预算':'预算剩余',money(Math.abs(roundRM(cap-cost))))}
${cash===null?'':info('按支出上限预计可存',money(roundRM(cash-cap)))}
${cash===null||cost===null?'':info('当前收支结余',money(roundRM(cash-cost)))}
${info('实际存款余额',actual===null?'未核对':money(actual))}
${actual===null?'':info(actual>=target(n)?'领先目标':'距离目标',money(Math.abs(roundRM(actual-target(n)))))}
${visible&&x.note?`<p>${esc(x.note)}</p>`:''}
<small>按到账日期合计，未到账的提成不算。结余为负代表有缺口。实际存款以手动核对为准。</small>
${btn('记录 '+n+' 月支出和余额',()=>editSpend(m),'primary wide')}
<h2>阶段目标</h2>${[1,3,6,9,12].map(j=>{let v=db.spend?.['2027-'+pad(j)]?.actual;return row(4,j+' 月底',()=>jump(j),v==null||v===''?'未核对':'实际 '+money(+v),money(target(j)))}).join('')}
${btn('调整起点与每月预算',editBudget,'wide')}`)
}

function income(){
let b=db.books[month]??=empty(),year=month.slice(0,4),books=Object.entries(db.books).filter(([m])=>m.startsWith(year)).map(([,v])=>v),w=earn(b),others=sum(b.other),has=parts(b).some(k=>paid(b[k]))
let line=(k,x)=>row(2,k.startsWith('其他')?x.source||k:k,()=>entry(b,k,x),paid(x)?x.date:'待结算',money(x?.amount))
return field('mon','收入所属月份',month,'month')+card(`<div class="row"><b>本月实收</b>${btn(visible?'隐藏金额':'显示金额',()=>{visible=!visible;render()})}</div><div class="num">${money(has||b.other.some(paid)?w+others:null)}</div><p>工作 ${money(has?w:null)}　其他 ${money(b.other.some(paid)?others:null)}</p><small>约定底薪 ${money(db.base)} · 工作参考 ${money(db.ref)} ${db.ref&&parts(b).every(k=>paid(b[k]))?' · 差额 '+money(w-db.ref):''}</small>`+btn('设置约定金额',amounts,'plain'))+budgetView()+card(`<div class="row"><h3>${b.mode?'整笔工资':'分项录入'}</h3>${btn('切换模式',()=>{if(confirm('切换后只统计当前模式，保留另一模式原记录。请重新核对。')){b.mode=1-b.mode;b.checked=false;update()}})}</div>`+parts(b).map(k=>line(k,b[k])).join('')+`<h2>其他收入</h2><small>其中创作合作 ${money(sum(b.other.filter(x=>x.creator)))}</small>`+b.other.map(x=>line('其他收入',x)).join('')+btn('＋ 其他收入',()=>entry(b,'其他收入'),'wide')+btn(b.checked?'已核对 · 撤销':'确认本月已核对',()=>{if(!complete(b))return alert('还有待结算项，请补齐实收金额和到账日');b.checked=!b.checked;update()},'primary wide')+btn('改约核对日期 '+(b.due||''),()=>modal('改约到账日',field('due','日期',b.due,'date'),o=>{b.due=o.due;b.checked=false;if(active())schedule(active());update()}),'wide'))+card(`<h3>${year} 年 · 已核对 ${books.filter(b=>b.checked).length} / 12</h3><p>累计实收 ${money(books.reduce((v,b)=>v+earn(b)+sum(b.other),0))}</p>`+plan.map((_,i)=>{let m=year+'-'+pad(i+1),b=db.books[m];return row(2,(i+1)+' 月',()=>{month=m;render();scrollTo(0,0)},b?.checked?'已核对':'待补',b&&[...parts(b).map(k=>b[k]),...b.other].some(paid)?money(earn(b)+sum(b.other)):'—')}).join(''))
}
function amounts(){modal('仅保存在本机',field('base','约定底薪 RM',db.base,'number')+field('ref','工作月收入参考 RM（含提成）',db.ref,'number'),o=>{Object.assign(db,o);update()})}


function template(a={name:'',desc:'',days:'0123456',len:0,offset:30,count:1,ic:0}){
modal('提醒模板',field('name','任务名',a.name)+field('desc','提醒内容',a.desc,'area')+field('offset',a.id=='prep'?'上班前分钟':a.id=='off'?'下班后分钟':'起床后分钟（重复时为间隔）',a.offset,'number')+field('len','计时分钟',a.len,'number')+(!['off','prep'].includes(a.id)?field('count','每日次数（1–12）',a.count,'number'):'')+'<div class="wrap">'+[...week].map((s,i)=>check('d'+i,s,a.days.includes(i))).join('')+'</div>'+check('paused','暂停提醒',a.paused)+(a.id?btn('删除模板',()=>{if(confirm('删除此模板？已完成记录会保留。')){db.templates=db.templates.filter(t=>t!==a);reschedule()}},'danger'):''),o=>{if(!o.name.trim())return alert('请输入任务名');if(!a.id){a.id=uid();db.templates.push(a)}Object.assign(a,{name:o.name,desc:o.desc,len:+o.len,offset:+o.offset,count:Math.max(1,Math.min(12,Math.floor(+o.count||1))),days:[...'0123456'].filter(i=>o['d'+i]).join(''),paused:!!o.paused});reschedule()})
}
function reschedule(){if(active())schedule(active());update()}
function showCalendar(){
let [y,m]=cal.split('-').map(Number)
function move(n){cal=date(new Date(y,m-1+n,1)).slice(0,7);showCalendar()}
modal('历史日历',`<div class="row">${btn('‹',()=>move(-1))}<b>${cal}</b>${btn('›',()=>move(1))}</div><p class="calendar">${[...week].map(s=>`<small>${s}</small>`).join('')}${'<span></span>'.repeat(new Date(y,m-1,1).getDay())}${Array.from({length:new Date(y,m,0).getDate()},(_,i)=>{let s=cal+'-'+pad(i+1),d=db.days[s];return btn(i+1,()=>d?modal(s,btn('返回日历',showCalendar)+`<p>${d.time} 起床 ${d.off?' · '+hm(d.off)+' 下班':''}</p>`+d.tasks.map(a=>`<p>${esc(a.name)} · ${esc(a.state||'未完成')}<br><small>${esc(a.note)}</small></p>`).join('')):toast('当天没有记录'),d?'primary':'plain')}).join('')}</p><small>紫色日期有记录</small>`)
}
function download(data,name){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(data)],{type:'application/json'}));a.download=name+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)}
async function restore(file){
try{let x=JSON.parse(await file.text());if(Array.isArray(x.media))return await unpack(x.media);if(!goodBody(x)||x.v!==1||!Array.isArray(x.works)||!Array.isArray(x.templates)||!x.days||!x.goals||!x.books||!Object.values(x.days).every(d=>Array.isArray(d.tasks))||!Object.values(x.books).every(b=>Array.isArray(b.other)))throw Error()
let summary=['days','goals','books','works','templates','weights','sizes'].map((k,i)=>{let ids=o=>Array.isArray(o[k])?o[k].map(w=>w.id):Object.keys(o[k]||{}),old=new Set(ids(db)),arr=ids(x);return `<p>${['日程','月目标','账本','作品','模板','体重','三围'][i]} ${arr.length} 项 · 重合 ${arr.filter(a=>old.has(a)).length} 项 · 仅本机 ${[...old].filter(id=>!arr.includes(id)).length} 项</p>`}).join('')
modal('恢复预览',summary+'<strong>将用备份完整替换本机记录，建议先导出当前数据。</strong>'+btn('先备份本机',backup,'wide'),async()=>{let old=db;try{db=x;db.notify=false;page=0;visible=false;await persistDB();dlg.close();render();toast('恢复成功')}catch{db=old;render();alert('恢复失败，已保留原数据')}},'确认替换')
}catch{alert('无法读取，请选择熊仔提醒的 JSON 备份')}}
function backup(){if(locked)return;download(db,'Bear2027-'+date())}
async function notify(title){if(!db.notify||globalThis.Notification?.permission!='granted')return;try{let r=await navigator.serviceWorker?.getRegistration();if(r)await r.showNotification(title,{tag:'bear-'+now()});else new Notification(title)}catch{toast('通知不可用，请检查设备设置')}}
async function enable(){if(!globalThis.Notification)return alert('此环境不支持通知，请尝试添加到手机主屏幕后打开。');db.notify=(await Notification.requestPermission())=='granted';update();if(db.notify)notify('测试提醒');else alert('未获授权，清单仍可使用')}

const themes=[
['暮光紫','#6154dc','#b6afff','#f3f4f9','#eeedff',0],
['海洋蓝','#1763bc','#87c6ff','#f0f6fc','#e1efff',-32],
['松林绿','#107353','#7dddb6','#eff7f3','#dcf5eb',-97],
['玫瑰粉','#b4356b','#ff9ec5','#fcf2f6','#ffe3ef',82],
['琥珀橙','#af4e0b','#ffb679','#fcf5ec','#ffebd7',141],
['石墨灰','#414650','#c8ced9','#f1f2f4','#e5e8ed',0]]
function paint(){
let dark=document.body.classList.contains('dark'),[name,base,light,bg,soft,angle]=themes[db.tint]||themes[0],style=document.body.style
for(let [k,v] of Object.entries({accent:dark?light:base,solid:base,bg:dark?`color-mix(in srgb,${base} 10%,#101117)`:bg,soft:dark?`color-mix(in srgb,${base} 27%,#1e202a)`:soft,art:name==='石墨灰'?'grayscale(1)':`hue-rotate(${angle}deg)`}))style.setProperty('--'+k,v)
}
function accents(){return card(`<div class="row"><h3>主题颜色</h3><strong>${(themes[db.tint]||themes[0])[0]}</strong></div><div class="swatches">`+themes.map(([name,color],i)=>btn(`<span style="background:${color}">${(db.tint||0)===i?'✓':''}</span>${name}`,()=>{db.tint=i;update()},(db.tint||0)===i?'on':'plain')).join('')+'</div>')}
const vaultKey=key+'.vault',rand=n=>crypto.getRandomValues(new Uint8Array(n)),encode=a=>{let str='';for(let i=0;i<a.length;i+=8192)str+=String.fromCharCode(...a.subarray(i,i+8192));return btoa(str)},decode=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0))
let vault=localStorage.getItem(vaultKey),locked=!!vault,session=null,queue=Promise.resolve(),pending=0,busy=false,hiddenAt=0
async function derive(p,salt){
let base=await crypto.subtle.importKey('raw',new TextEncoder().encode(p),'PBKDF2',false,['deriveKey'])
return crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt:decode(salt),iterations:600000},base,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])
}
async function seal(s,plain){
let iv=rand(12),cipher=await crypto.subtle.encrypt({name:'AES-GCM',iv},s.k,new TextEncoder().encode(plain))
return JSON.stringify({version:1,salt:s.salt,iv:encode(iv),data:encode(new Uint8Array(cipher))})
}
async function readVault(raw,p){
let v=JSON.parse(raw),k=await derive(p,v.salt),data=await crypto.subtle.decrypt({name:'AES-GCM',iv:decode(v.iv)},k,decode(v.data))
return {session:{k,salt:v.salt},records:JSON.parse(new TextDecoder().decode(data))}
}
function writeVault(raw){
if(localStorage.getItem(vaultKey)!==vault)throw Error('stale')
localStorage.setItem(vaultKey,raw);vault=raw;localStorage.removeItem(key)
}
function persistDB(){
if(locked||busy)return Promise.reject(Error('locked'))
let plain=JSON.stringify(db),s=session
if(!s){try{if(localStorage.getItem(vaultKey))throw Error('stale');localStorage.setItem(key,plain);return Promise.resolve()}catch(e){return Promise.reject(e)}}
pending++
let task=queue.then(async()=>{if(s.salt!==JSON.parse(vault).salt)throw Error('stale');let prev=vault,raw=await seal(s,plain);if(prev!==vault)throw Error('stale');writeVault(raw)})
queue=task.catch(()=>{}).finally(()=>pending--)
return task
}
function passInput(n,label,newPass=false){return `<label>${label}<input name="${n}" type="password" autocomplete="${newPass?'new-password':'current-password'}" required ${newPass?'minlength="8"':''} maxlength="128"></label>`}
function security(){
return card(`<div class="row"><h3>应用密码</h3><small>${vault?'已开启':'未开启'}</small></div><p><small>仅本机生效。重新打开或离开 1 分钟后锁定，锁定时暂停网页提醒。媒体附件和导出的备份不加密，请妥善保管。</small></p>`+(vault?btn('立即锁定',lockNow,'wide primary')+`<div class="row">${btn('更改密码',()=>passwordForm(false),'plain')}${btn('关闭密码',()=>passwordForm(true),'plain danger')}</div>`:btn('设置密码',()=>passwordForm(false),'wide primary')))
}
function passwordForm(remove){
modal(remove?'关闭密码':vault?'更改密码':'设置密码',(vault?passInput('old','当前密码'):'')+(remove?'<p>关闭后主记录将以明文保存在本机。</p>':passInput('p','新密码 · 至少 8 位',true)+passInput('again','再次输入新密码',true)+`<p>每次打开或离开 1 分钟后需要解锁。忘记密码无法找回加密记录，请先备份。</p><small>主记录加密，媒体与导出的文件不加密。</small>`+btn('先导出 JSON 备份',backup,'wide'))+'<p id="pwMsg" role="status"></p>',async o=>{
if(busy)return
let msg=$('#pwMsg')
if(!remove&&(o.p!==o.again||o.p.trim().length<8)){msg.textContent='请确认两次输入一致，且至少 8 位。';return}
if(!globalThis.crypto?.subtle){msg.textContent='当前环境不支持加密。';return}
busy=true;msg.textContent='正在处理，请稍候…'
let token=session
try{
await queue
if(vault){try{await readVault(vault,o.old)}catch{msg.textContent='当前密码不正确。';return}}
let plain=JSON.stringify(db),next=null,raw
if(!remove){let salt=encode(rand(16));next={salt,k:await derive(o.p,salt)};raw=await seal(next,plain)}
if(document.hidden||locked||token!==session||!dlg.open||!msg.isConnected||localStorage.getItem(vaultKey)!==vault)return
if(remove){localStorage.setItem(key,plain);localStorage.removeItem(vaultKey);vault=null}else writeVault(raw)
session=next;dlg.close();dlg.innerHTML='';render();toast(remove?'已关闭密码':'密码已保存')
}catch{msg.textContent='无法保存，请检查本机空间或刷新后重试。'}finally{busy=false}
},remove?'确认关闭':'保存密码')
}
function lockNow(){
if(!vault)return
locked=true;visible=false;session=null;alarm=0;actions=[];submit=null;pickWeight=null;dlg.close();dlg.innerHTML='';$('#toast').textContent='';db=null;showLock()
}
function showLock(){
scrollTo(0,0);
$('nav').style.display='none'
$('main').innerHTML=`<section style="margin:14vh auto 0;max-width:390px;padding:26px"><span class="tile">${icon(11)}</span><h2>熊仔提醒 · 2027</h2><p>输入密码以解锁本机记录</p><form id="unlock">${passInput('password','应用密码')}<button class="wide primary">解锁</button><p id="unlockMsg" role="status"></p></form><small>密码只在本机验证，忘记后无法找回。</small></section>`
$('#unlock').onsubmit=async e=>{
e.preventDefault();if(busy)return
let f=e.target,msg=$('#unlockMsg'),p=f.elements.password.value;busy=true;msg.textContent='正在解锁…'
try{await queue;let raw=localStorage.getItem(vaultKey),res=await readVault(raw,p)
if(!f.isConnected||localStorage.getItem(vaultKey)!==raw||document.hidden)return
vault=raw;db=res.records;session=res.session;locked=false;hiddenAt=0;$('nav').style.display='';render();tick()
}catch{msg.textContent='无法解锁，请检查密码。';f.elements.password.value=''}finally{busy=false}
}
}
window.addEventListener('storage',e=>{if(e.key===vaultKey||e.key===null){let raw=localStorage.getItem(vaultKey);if(raw!==vault){if(!raw){if(vault)lockNow();location.reload();return}vault=raw;lockNow()}}})
window.addEventListener('pagehide',()=>{if(vault&&!locked)lockNow()})
window.addEventListener('beforeunload',e=>{if(pending){e.preventDefault();e.returnValue=''}})
function checkLock(){
if(vault&&!locked&&hiddenAt&&now()-hiddenAt>=60000)lockNow()
}

paths.push('M5 10h14v11H5Z M8 10V7a4 4 0 0 1 8 0v3 M12 14v3')
function settings(){return accents()+security()+card(row(0,'外观',()=>{db.theme=({自动:'浅色',浅色:'深色',深色:'自动'})[db.theme];update()},db.theme)+row(4,'历史日历',showCalendar)+row(7,'演出班次',()=>modal('演出班次',field('shift','上班',db.shift,'time')+field('end','次日预计下班',db.end,'time'),o=>{if(o.shift&&o.end){Object.assign(db,o);if(active())Object.assign(active(),o);reschedule()}}),db.shift+' – '+db.end)+row(0,db.notify?'关闭提醒':'开启提醒',()=>db.notify?(db.notify=false,update()):enable(),'网页需保持运行，锁屏或关闭后可能暂停。')+btn('发送测试通知',enable,'wide'))+card(row(4,'导出 JSON 备份',backup,'含账本与身体记录，请妥善保存')+row(4,'单独导出媒体包',()=>pack().catch(()=>alert('附件过大，请保留原始文件')),'媒体与记录分开保存，均从下方恢复')+row(4,'恢复备份',()=>$('#restore').click(),'预览冲突后再替换')+'<input hidden id="restore" type="file" accept=".json" style="display:none"><small>记录保存在当前浏览器，清除网站数据前请备份。月目标支持本地附件，大视频建议保存链接。</small>')+'<h2>日常与创作模板</h2>'+card(db.templates.map(a=>row(a.ic,a.name,()=>template(a),a.paused?'已暂停':a.desc)).join('')+btn('＋ 新建提醒',()=>template(),'wide'))}

const sizes=['胸围','腰围','臀围'],dayNum=s=>Date.parse(s+'T00:00:00Z')/86400000,shortDay=n=>new Date(n*86400000).toISOString().slice(5,10).replace('-','/'),signed=n=>(n>0?'+':'')+Number(n.toFixed(2))
let span=30,focusDay=''
function validMeasure(v){return typeof v==='number'&&Number.isFinite(v)&&v>0}
function goodBody(x){return ['weights','sizes'].every(k=>x[k]===undefined||(x[k]&&typeof x[k]==='object'&&!Array.isArray(x[k])&&Object.entries(x[k]).every(([dt,v])=>k==='weights'?/^\d{4}-\d{2}-\d{2}$/.test(dt)&&Number.isFinite(dayNum(dt))&&validMeasure(v):/^\d{4}-(0[1-9]|1[0-2])$/.test(dt)&&Array.isArray(v)&&v.length===3&&v.every(validMeasure))))}
function measure(isSize=false,dt=isSize?date().slice(0,7):date()){
let key=isSize?'sizes':'weights',end=isSize?date().slice(0,7):date(),val=db[key]?.[dt],fields=isSize?sizes:['体重'],unit=isSize?'cm':'kg'
modal(isSize?'每月三围':'每日体重',field('when',isSize?'测量月份':'称重日期',dt,isSize?'month':'date')+fields.map((l,i)=>field('v'+i,l+' · '+unit,isSize?val?.[i]:val,'number')).join('')+`<small>${isSize?'每月一组，按胸围、腰围、臀围的顺序记录。':'每天一条，支持补记过去的日期。'}${val?' 保存会更新这条记录。':''}</small>`+(val?btn('删除这条记录',()=>{if(confirm('删除 '+dt+' 的记录？')){delete db[key][dt];focusDay='';update()}},'wide danger'):''),o=>{
let values=fields.map((_,i)=>Number(o['v'+i]))
if(!o.when||o.when>end||!values.every(validMeasure))return alert('请选择不晚于今天的时间，并填入大于 0 的测量值。')
db[key]??={};db[key][o.when]=isSize?values:values[0]
if(!isSize){focusDay=o.when;if(span&&dayNum(date())-dayNum(o.when)>=span)span=0}
update();toast(val?'记录已更新':'记录已保存')
},val?'更新记录':'保存记录')
let el=dlg.querySelector('[name=when]');el.max=end;el.required=true
el.onchange=()=>{if(el.value&&el.value<=end)measure(isSize,el.value)}
dlg.querySelectorAll('input[type=number]').forEach(e=>{e.required=true;e.min='0.01';e.inputMode='decimal'})
}
function plot(records,until,start,selected){
let vals=records.map(r=>r[1]),lo=vals.length?Math.min(...vals):0,hi=vals.length?Math.max(...vals):0,step=Math.max(.25,Math.ceil((hi-lo)*100/4)/100),mid=(lo+hi)/2
const x=d=>42+274*(dayNum(d)-start)/(until-start),y=v=>91-((v-mid)/step)*34
let grid=Array.from({length:5},(_,i)=>`<path d="M42 ${23+i*34}H316" stroke="var(--line)"/><text x="35" y="${27+i*34}" text-anchor="end">${vals.length?Number((mid+(2-i)*step).toFixed(2)):'–'}</text>`).join('')
let labels=Array.from({length:4},(_,i)=>{let t=start+Math.round((until-start)*i/3);return `<text x="${42+(t-start)/(until-start)*274}" y="181" text-anchor="middle">${shortDay(t)}</text>`}).join('')
let lines=records.slice(1).map(([d,v],i)=>`<path d="M${x(records[i][0])} ${y(vals[i])}L${x(d)} ${y(v)}" stroke="var(--accent)" stroke-width="2.6" ${dayNum(d)-dayNum(records[i][0])>1?'stroke-dasharray="5 4"':''}/>`).join('')
let dots=records.map(([d,v])=>`<circle cx="${x(d)}" cy="${y(v)}" r="${d===selected?5:records.length>50?2:3.6}" stroke="var(--card)" stroke-width="1.3" fill="var(--accent)"/>`).join('')
let pick=records.find(r=>r[0]===selected)
return `<svg id="trend" role="img" aria-label="体重趋势，单位千克，${vals.length} 条记录" viewBox="0 0 342 192" style="width:100%;height:auto;max-height:300px;color:var(--mut);font-size:11px;fill:currentColor;cursor:pointer">${grid}${labels}${pick?`<path stroke="var(--accent)" opacity=".35" stroke-dasharray="3 3" d="M${x(selected)} 15V161"/>`:''}${lines}${dots}${!vals.length?'<rect x="64" y="68" width="230" height="46" rx="14" fill="var(--soft)"/><text x="179" y="96" font-size="14" text-anchor="middle" fill="var(--accent)">记录体重，查看变化趋势</text>':''}</svg>`
}
let pickWeight
function bodyView(){
let nowDay=date(),m=nowDay.slice(0,7),all=Object.entries(db.weights||{}).sort(([a],[b])=>a.localeCompare(b)),until=dayNum(nowDay),start=span?until-span+1:Math.min(until-6,dayNum(all[0]?.[0]||nowDay)),records=all.filter(([d])=>dayNum(d)>=start&&dayNum(d)<=until),picked=records.find(r=>r[0]===focusDay)||records.at(-1),months=Object.entries(db.sizes||{}).sort(([a],[b])=>b.localeCompare(a)),latest=months[0],prev=months[1],delta=records.length>=2?signed(records.at(-1)[1]-records[0][1]):null
pickWeight=e=>{if(!records.length)return;let pt=new DOMPoint(e.clientX,e.clientY).matrixTransform(e.currentTarget.getScreenCTM().inverse()),dayAt=start+(pt.x-42)*(until-start)/274
focusDay=records.reduce((best,r)=>Math.abs(dayNum(r[0])-dayAt)<Math.abs(dayNum(best[0])-dayAt)?r:best)[0];render()}
return card(`<div class="row"><div><small>${picked?picked[0]+' · 体重':'体重 · 千克'}</small><div class="num">${picked?picked[1]:'—'} <small>kg</small></div></div>${btn(db.weights?.[nowDay]?'更新今日体重':'＋ 记录体重',()=>measure(),'primary')}</div>
<div class="row" style="margin-top:16px">${[7,30,90,0].map(n=>btn(n?n+' 天':'全部',()=>{span=n;focusDay='';render()},n===span?'primary':'plain')).join('')}</div>
${plot(records,until,start,picked?.[0])}
<div class="row"><small>${records.length} 天有记录${delta!==null?' · 首尾变化 '+delta+' kg':records.length?' · 再记一天即可连线':''}</small>${picked?btn('编辑此日',()=>measure(false,picked[0]),'plain'):''}</div>${records.length>1?'<small>点击图上的日期查看体重，虚线表示中间有漏记。</small>':''}`)+card(`<div class="row"><div><h3>每月三围</h3><small>${latest?latest[0]+' · cm':'胸围、腰围、臀围 · cm'}</small></div>${btn(db.sizes?.[m]?'更新本月':'＋ 记录三围',()=>measure(true))}</div>
<div class="row" style="margin:18px 0 8px">${sizes.map((l,i)=>`<div style="text-align:center;flex:1"><small>${l}</small><h2 style="margin:3px 0;font-size:23px">${latest?latest[1][i]:'—'}</h2>${prev?`<strong>${signed(latest[1][i]-prev[1][i])}</strong>`:''}</div>`).join('')}</div><small>${prev?'与 '+prev[0]+' 相比，单位 cm':'每月保留一组，可补填或修改。'}</small>`)+`<details><summary>体重历史 · ${all.length} 天</summary>${all.slice().reverse().map(([d,v])=>row(0,d,()=>measure(false,d),'',v+' kg ›')).join('')||'<p>暂无记录</p>'}</details><details><summary>三围历史 · ${months.length} 个月</summary>${months.map(([d,v])=>row(9,d,()=>measure(true,d),v.join(' / ')+' cm')).join('')||'<p>暂无记录</p>'}</details><small>记录仅保存在本机，随「设置」中的 JSON 备份一起导出。</small>`
}

paths.push('M2 12h5l3-8 4 16 3-8h5')
const names=['今天','创作','收入','身体','设置']
function go(i){dlg.close();visible=false;page=i;render();scrollTo(0,0)}
function render(){
if(locked){showLock();return}
if(!dlg.open)actions=[]
document.body.classList.toggle('dark',db.theme=='深色'||db.theme=='自动'&&matchMedia('(prefers-color-scheme: dark)').matches)
paint();let dt=new Date((page===3?date():day())+'T12:00')
$('main').innerHTML=`<header><div><small>${dt.getMonth()+1} 月 ${dt.getDate()} 日　星期${week[dt.getDay()]}　·　熊仔提醒</small><h1>${names[page]}</h1></div><div class="wrap">${vault?btn(icon(11)+'<small>锁定</small>',lockNow,'plain'):''}${btn(icon(4),showCalendar)}</div></header>`+[today,creative,income,bodyView,settings][page]()
$('nav').innerHTML=names.map((s,i)=>btn(icon([0,1,2,10,3][i])+s,()=>go(i),i==page?'on':'')).join('')
if($('#trend'))$('#trend').onclick=pickWeight
if($('#restore'))$('#restore').onchange=e=>restore(e.target.files[0])
if($('[name=mon]'))$('[name=mon]').onchange=e=>{if(e.target.value){month=e.target.value;render()}}
}
let last=''
function tick(){
checkLock();if(locked||busy)return
tickTimer()
let d=active();if(!d)return
let due=d.tasks.filter(a=>!a.state&&!a.free&&!a.sent&&(a.until||a.at)<=now())
if(due.length){due.forEach(a=>a.sent=true);save();if(!quiet(d)){let fresh=due.filter(a=>now()-(a.until||a.at)<min);if(fresh.length)notify(fresh.map(a=>a.kind=='pay'?'月末复盘':a.name).join(' · '))}}
let k=hm(now());if(k!=last&&!dlg.open&&!page){render();last=k}
}
if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>{})
document.addEventListener('visibilitychange',()=>{if(document.hidden&&vault){hiddenAt=now();document.body.classList.add('shield')}else if(!document.hidden){checkLock();hiddenAt=0;document.body.classList.remove('shield')}if(locked)return;if(document.hidden&&page==2){visible=false;dlg.close();render()}else if(!document.hidden)tick()})
if(locked)db=null;render();setInterval(tick,1000)
