const groups={"161": 0, "11": 0, "151": 0, "12": 0, "13": 1, "162": 1, "148": 1, "164": 1, "158": 2, "221": 2, "165": 2, "142": 2, "14": 3, "181": 3, "15": 3, "16": 3, "141": 4, "17": 4, "18": 4, "222": 4, "19": 5, "163": 5, "166": 5, "155": 5, "182": 6, "183": 6, "152": 6, "21": 6, "179": 7, "184": 7, "146": 7, "22": 7, "144": 8, "23": 8, "143": 8, "168": 8, "24": 9, "25": 9, "26": 9, "27": 9, "28": 10, "185": 10, "186": 10, "231": 10, "31": 11, "153": 11, "167": 11, "171": 11, "157": 12, "173": 12, "32": 12, "33": 12, "149": 13, "34": 13, "35": 13, "172": 13, "36": 14, "211": 14, "223": 14, "29": 14, "37": 15, "38": 15, "39": 15, "188": 15, "187": 16, "224": 16, "175": 16, "41": 16, "42": 17, "43": 17, "174": 17, "44": 17, "154": 18, "226": 18, "225": 18, "45": 18, "46": 19, "232": 19, "47": 19, "227": 19, "48": 20, "189": 20, "49": 20, "51": 20, "191": 21, "52": 21, "192": 21, "53": 21, "212": 22, "54": 22, "193": 22, "147": 22, "55": 23, "213": 23, "56": 23, "195": 23, "61": 24, "57": 24, "194": 24, "58": 24, "196": 25, "59": 25, "214": 25, "234": 25, "197": 26, "62": 26, "63": 26, "64": 26, "233": 27, "199": 27, "176": 27, "198": 27, "65": 28, "66": 28, "67": 28, "215": 28, "68": 29, "145": 29, "69": 29, "237": 29, "156": 30, "71": 30, "72": 30, "73": 30, "74": 31, "75": 31, "77": 31, "76": 31, "78": 32, "79": 32, "81": 32, "105": 32, "82": 33, "216": 33, "239": 33, "83": 33, "84": 34, "201": 34, "85": 34, "86": 34, "87": 35, "88": 35, "89": 35, "217": 35, "202": 36, "91": 36, "203": 36, "177": 36, "92": 37, "93": 37, "94": 37, "235": 37, "204": 38, "218": 38, "95": 38, "96": 38, "97": 39, "98": 39, "99": 39, "169": 39, "123": 40, "101": 40, "102": 40, "228": 40, "103": 41, "104": 41, "236": 41, "106": 41, "107": 42, "219": 42, "108": 42, "205": 42, "109": 43, "111": 43, "112": 43, "113": 43, "114": 44, "206": 44, "229": 44, "115": 44, "116": 45, "117": 45, "118": 45, "119": 45, "121": 46, "122": 46, "238": 46, "124": 46, "125": 47, "207": 47, "126": 47, "127": 47, "128": 48, "129": 48, "131": 48, "132": 48, "208": 49, "133": 49, "209": 49, "134": 49, "159": 50, "178": 50, "135": 50, "136": 50, "137": 51, "138": 51, "139": 51};
const $=id=>document.getElementById(id),icons={
 book:'M12 6Q8 3 2 5V19Q8 17 12 20Q16 17 22 19V5Q16 3 12 6V20',
 list:'M3 6H5M9 6H21M3 12H5M9 12H21M3 18H5M9 18H21',
 image:'M3 4H21V20H3ZM3 17L9 11L14 16L17 13L21 17M17 8a1.5 1.5 0 1 1-3 0a1.5 1.5 0 1 1 3 0',
 full:'M4 9V4H9M15 4H20V9M4 15V20H9M15 20H20V15',
 set:'M3 7H7M13 7H21M3 17H12M18 17H21M13 7a3 3 0 1 1-6 0a3 3 0 1 1 6 0M18 17a3 3 0 1 1-6 0a3 3 0 1 1 6 0',
 home:'M3 11L12 3L21 11V21H15V14H9V21H3Z',close:'M5 5L19 19M19 5L5 19'}
function read(k,v){try{return +(localStorage.getItem('zn.'+k)??v)}catch{return v}}
function write(k,v){try{localStorage.setItem('zn.'+k,v)}catch{}}
let saved=read('page',0),pos=saved,size=read('size',21),speed=read('speed',5),timer,playing=false
const last=pages.length-1,src=i=>'i/'+pages[i][1]+'.webp'
if(saved)$('begin').textContent='继续阅读'
document.querySelectorAll('[data-i]').forEach(b=>b.insertAdjacentHTML('afterbegin','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[b.dataset.i]+'"/></svg>'))
for(let i=0;i<36;i++){let e=document.createElement('i');e.style.cssText='left:'+Math.random()*100+'%;top:'+Math.random()*100+'%;width:'+(.8+Math.random()*2.5)+'px;aspect-ratio:1;animation-delay:-'+Math.random()*10+'s';document.querySelector('.dust').append(e)}
if(!document.fullscreenEnabled)$('full').style.display='none'
function fullscreen(){if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen()}
function prefs(){document.documentElement.style.setProperty('--text',size+'px')}
prefs()
$('seek').max=last
$('seek').oninput=e=>go(+e.target.value)
function go(i){
 if(i<0||i>last)return
 $('popup').close();$('cover').hidden=true;$('reader').hidden=false
 pos=saved=i;write('page',i)
 const [t,id,c]=pages[i],ch=chap[c]
 $('line').textContent=t;$('line').scrollTop=0
 $('chapter').textContent=ch[0]+'　'+ch[1]
 $('number').textContent=(i+1)+' / '+pages.length
 $('prev').disabled=i===0;$('next').textContent=i===last?'读完':'下一页'
 $('seek').value=i
 showPic(i)
 if(i===last)playing=false
 schedule()
}
function home(){playing=false;schedule();$('reader').hidden=true;$('cover').hidden=false;$('begin').lastChild.textContent=saved?'继续阅读':'开始阅读'}
function advance(){if(pos===last)home();else go(pos+1)}
function schedule(){clearTimeout(timer);$('auto').textContent=playing?'暂停':'自动';if(playing)timer=setTimeout(advance,1000*speed*Math.max(.65,pages[pos][0].length/35))}
function toggle(){if(pos===last)return;playing=!playing;schedule()}
let newOnly=false
function menu(n,only=false){
 newOnly=only
 $('onlyNew').hidden=n!==1
 $('onlyNew').textContent=only?'查看全部':'只看新增'
 const gallery=only?art.filter(i=>extraCG.has(pages[i][1])):art
 playing=false;schedule()
 $('panel').textContent=['章节目录',(only?'新增画面':'回忆画廊')+' · '+gallery.length,'阅读设置'][n]
 let m=$('items');m.className=['list','grid',''][n]
 const opts=(k,arr,v,labels)=>arr.map((x,i)=>'<button class="'+(x===v?'on':'')+'" onclick="'+k+'='+x+';write(\''+k+'\','+x+');prefs();menu(2)">'+labels[i]+'</button>').join('')
 m.innerHTML=n===0?chap.map(([a,b,i],c)=>'<button class="'+(pages[pos][2]===c?'on':'')+'" onclick="go('+i+')"><span>'+a+'</span>'+b+'</button>').join(''):n===1?gallery.map(i=>'<button onclick="go('+i+')"><img loading="lazy" width="504" height="332" data-page="'+i+'">'+(extraCG.has(pages[i][1])?'✦ ':'')+chap[pages[i][2]][0]+' · 第 '+(i+1)+' 页'+(extraCG.has(pages[i][1])?'<small>'+extraCG.get(pages[i][1]).title+'</small>':'')+'</button>').join(''):'<label>正文字号<br>'+opts('size',[16,19,21,25],size,['小','中','大','特大'])+'</label><label>自动翻页速度<br>'+opts('speed',[8,5,3],speed,['慢','适中','快'])+'</label>轻触画面或正文翻页，也可使用键盘左右方向键。阅读进度会自动保存在当前浏览器。'
 if(!$('popup').open)$('popup').showModal()
 m.scrollTop=0;watchGallery(n)
}
document.addEventListener('keydown',e=>{
 if($('popup').open||$('reader').hidden)return
 if(e.key==='ArrowRight'||e.key===' '){e.preventDefault();advance()}
 if(e.key==='ArrowLeft'){e.preventDefault();go(pos-1)}
 if(e.key==='Escape')home()
})

const batches=new Map(),pending=new Map()
function receive(name,data){
 batches.set(name,data)
 if(batches.size>10)batches.delete(batches.keys().next().value)
}
function load(name){
 name=String(name)
 if(batches.has(name))return Promise.resolve(batches.get(name))
 if(pending.has(name))return pending.get(name)
 let task=new Promise((ok,fail)=>{
  const el=document.createElement('script')
  el.onload=()=>{el.remove();batches.has(name)?ok(batches.get(name)):fail()}
  el.onerror=()=>{el.remove();fail()}
  el.src='assets/'+name+'.js';document.head.append(el)
 }).finally(()=>pending.delete(name))
 pending.set(name,task);return task
}
const uri=b=>'data:image/webp;base64,'+b
let ticket=0,shown=-1,pre
async function showPic(i){
 const turn=++ticket,k=pages[i][1]
 clearTimeout(pre);$('retry').hidden=true
 try{
  if(shown!==k){
   const extra=extraCG.get(k), data=extra?null:await load(groups[k])
   if(turn!==ticket)return
   let img=new Image();img.src=extra?extra.file:uri(data[k])
   if(img.decode)await img.decode()
   if(turn!==ticket)return
   $('frame').alt=extra?.title||'剧情画面';$('frame').src=img.src;$('blur').style.backgroundImage='url('+img.src+')';shown=k
  }
  if(!navigator.connection?.saveData)pre=setTimeout(()=>{
    const upcoming=pages.slice(i+1,i+10).find(p=>!extraCG.has(p[1])&&!batches.has(String(groups[p[1]])))
    if(upcoming)load(groups[upcoming[1]]).catch(()=>{})
  },180)
 }catch(e){if(turn===ticket){$('retry').hidden=false;playing=false;schedule()}}
}
let observer
function watchGallery(n){
 observer?.disconnect()
 if(n!==1)return
 const fill=async img=>{
  let page=+img.dataset.page
  const extra=extraCG.get(pages[page][1])
  if(extra){img.alt=extra.title;img.src=extra.file;return}
  try{const data=await load(originalGallery.get(page));img.src=uri(data[pages[page][1]])}catch{}
 }
 if('IntersectionObserver' in window)observer=new IntersectionObserver(entries=>{
  for(const e of entries)if(e.isIntersecting){observer.unobserve(e.target);fill(e.target)}
 },{root:$('items'),rootMargin:'180px'})
 document.querySelectorAll('.grid img').forEach(img=>observer?observer.observe(img):fill(img))
}
$('popup').addEventListener('close',()=>observer?.disconnect())
document.addEventListener('visibilitychange',()=>{if(document.hidden){playing=false;schedule()}})
$('seek').oninput=e=>{const v=+e.target.value;$('number').textContent=(v+1)+' / '+pages.length;playing=false;schedule()}
$('seek').onchange=e=>go(+e.target.value)
