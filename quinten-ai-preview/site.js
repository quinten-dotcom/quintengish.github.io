const $=s=>document.querySelector(s)
const all=s=>[...document.querySelectorAll(s)]
const clips=[
 [
  "explain-ink",
  "Ink Press",
  "From a bad review to a sneaker ad",
  20,
  "Watch the words “too heavy” become the headline “Fly Light.” The sneaker campaign is fictional. I used it to show how one person can take an idea from research to a live test.",
  "Plan a comic-book explainer around my voice. Pick one customer objection, show how it becomes a headline, then use the same product to show two creative tests."
 ],
 [
  "explain-filter",
  "The Filter",
  "Who should your ad turn away?",
  17,
  "Orange represents the buyer you want. The wide opening lets everyone in. Watch how changing the opening changes who gets through. This is an analogy from my copywriting class.",
  "Plan a 3D demonstration of my point. Use one color for the intended audience, a second for everyone else. Show the same mechanism before and after the change in copy."
 ],
 [
  "explain-night",
  "Night Shift",
  "What keeps a freelancer up at night?",
  15,
  "The calendar moves forward while the desk stays in place. When the next payment fails to arrive, the empty screen explains the worry. The months are illustrative.",
  "Plan a pixel-art explainer from my narration. Keep the camera at one desk. Show the payment arriving twice, then break the pattern and let the audience see what changed."
 ],
 [
  "style-12",
  "Split Shift",
  "What changed when AI joined the team?",
  11,
  "Two physical keys lock together as the boundary between writing and buying disappears.",
  "Split my portrait down the middle, then snap the copy and media keys into one AI-assisted control."
 ],
 [
  "style-20",
  "Proof Press",
  "Why learn to write when AI can draft?",
  13,
  "Watching a press print the same promise over and over makes the value of a specific human edit visible.",
  "Turn a generic promise into a concrete outcome for a new photographer."
 ],
 [
  "style-13",
  "Escapement",
  "What does it take to run a campaign?",
  9,
  "A single watch hand connects the five tasks in the order they happen.",
  "Build a brass mechanism under my face and advance its pointer from research through launch as I speak."
 ],
 [
  "style-21",
  "Cadence Scope",
  "Can you hear the repeated opening?",
  10,
  "Aligning three sentence openings on a moving trace shows the rhythm a reader can predict.",
  "Write three short lines with the same opening, then vary the rhythm of the second."
 ],
 [
  "style-22",
  "Iris Study",
  "Which words give an AI draft away?",
  8,
  "A contracting pupil brings a vague adjective into focus before a measurable action takes its place.",
  "Replace “seamless checkout” with a precise description of what the buyer does."
 ],
 [
  "style-23",
  "Switchworks",
  "What are the two jobs of a message?",
  14,
  "A moving switch sends two kinds of cargo down separate tracks so you can follow both audience decisions at once.",
  "Write a line for experienced runners that lets beginners know the pace will be too fast."
 ],
 [
  "style-24",
  "Night Bloom",
  "Who else will your offer attract?",
  8,
  "Different moths following the same flower show why attracting an ideal buyer only answers half the question.",
  "Name the buyer your headline attracts and one unintended reader who could also say yes."
 ]
]
const tiles=all('.exGrid [data-film]'),picks=all('[data-pick]'),search=$('#findStyle'),more=$('#moreFilms')
let filtered=tiles,selected='all',limit=8
function updateGrid(){
 $('.mobilePick').value=selected
 const words=search.value.trim().toLowerCase().split(/\s+/)
 filtered=tiles.filter(b=>(selected==='all'||selected===b.dataset.group)&&words.every(w=>b.textContent.toLowerCase().includes(w)))
 const visible=new Set(filtered.slice(0,limit))
 for(const b of tiles)b.hidden=!visible.has(b)
 for(const b of picks)b.setAttribute('aria-pressed',String(b.dataset.pick===selected))
 const n=filtered.length
 $('#found').textContent=n?'Showing '+visible.size+' of '+n+(n===1?' film':' films'):'No matches. Try another style or topic.'
 more.hidden=limit>=n
 more.textContent='Show '+Math.min(8,n-limit)+' more'
 $('#resetFilms').hidden=!search.value&&selected==='all'
}
$('.mobilePick').onchange=e=>{selected=e.target.value;limit=8;updateGrid()}
search.oninput=()=>{limit=8;updateGrid()}
for(const b of picks)b.onclick=()=>{limit=8;selected=b.dataset.pick;updateGrid()}
$('#resetFilms').onclick=()=>{selected='all';limit=8;search.value='';updateGrid();search.focus()}
more.onclick=()=>{
 const next=filtered[limit]
 limit+=8;updateGrid()
 if(next){next.focus({preventScroll:true});next.scrollIntoView({block:'start',behavior:'instant'})}
}
function sequence(name){
 const list=filtered.some(b=>b.dataset.film===name)?filtered:tiles
 const i=list.findIndex(b=>b.dataset.film===name)
 $('#position').textContent=(i+1)+' / '+list.length
 for(const b of all('[data-skip]')){
  b.disabled=list.length<=1
  const target=list[(i+Number(b.dataset.skip)+list.length)%list.length]
  b.onclick=()=>openClip(target.dataset.film)
  b.setAttribute('aria-label',(Number(b.dataset.skip)<0?'Previous film, ':'Next film, ')+target.querySelector('strong').textContent)
 }
}
updateGrid()

const stage=$('.stage'),player=$('#player'),preview=$('.mainfilm video'),film=$('#player video'),setup=$('#setup')
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
let client='ChatGPT',step=0,playing=!reduced.matches,visible=false,timer
function showStep(n){
 step=n
 stage.dataset.stage=String(n)
 $('.chatbody').setAttribute('aria-label','Illustrated demo, step '+(n+1))
 all('[data-step]').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===n)))
 const prompts=['How do I connect Quinten AI to '+client+'?','Plan an ad about attracting the wrong buyers. Can we show how a filter works?','Here’s the recording of my ad.','What should I watch for in the edit?']
 $('.bubble').textContent=prompts[n]
 const msg=$('.message')
 msg.replaceChildren()
 const span=document.createElement('span')
 span.textContent=['Add ai.quintengish.com/mcp in '+client+' and approve access.','Start with a wide opening. Show which buyers get through when you narrow it.','Check the recording and confirm the edit.','Watch it muted. Can you tell which buyers make it through and why?'][n]
 $('.response strong').textContent=n===0?'Student setup':'Quinten AI'
 if(n===2){
  const wave=document.createElement('i');wave.className='sound'
  for(let i=0;i<38;i++){let bar=document.createElement('i');bar.style.height=4+Math.abs(Math.cos(i*.39)*Math.sin(i*3.34))*21+'px';wave.append(bar)}
  msg.append(wave)
 }
 msg.append(span)
 for(const el of [$('.bubble'),msg])if(!reduced.matches&&playing)el.animate([{opacity:.4,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:330})
}
function sync(){
 clearInterval(timer)
 const running=visible&&playing&&!document.hidden&&!$('dialog[open]')
 stage.classList.toggle('still',!running)
 $('.toggle').textContent=playing?'Ⅱ':'▶'
 $('.toggle').setAttribute('aria-label',playing?'Pause demo':'Resume demo')
 if(!running){preview.pause();return}
 preview.muted=true
 preview.play().catch(()=>{})
 timer=setInterval(()=>showStep((step+1)%4),3350)
}
function platform(name){
 client=name
 all('[data-client]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.client===name)))
 $('#guide').textContent=name==='ChatGPT'?'On ChatGPT web, choose Quinten AI if your workspace already has it. Otherwise, an authorized user can add a custom MCP server using this address.':'In Claude, open Customize → Connectors → Add custom connector. Name it Quinten AI and enter this address.'
 $('#support').href=name==='ChatGPT'?'https://help.openai.com/en/articles/12584461-connecting-custom-mcp-servers-in-chatgpt':'https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp'
 showStep(0);sync()
}
all('[data-client]').forEach(b=>b.onclick=()=>platform(b.dataset.client))
all('[data-step]').forEach((b,i)=>b.onclick=()=>{showStep(i);playing=false;sync();preview.currentTime=[.15,1.3,2.8,4.3][i]})
$('.toggle').onclick=()=>{playing=!playing;sync()}
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(stage)
document.addEventListener('visibilitychange',sync)
reduced.onchange=()=>{playing=!reduced.matches;sync()}
platform(client)
for(const d of [player,setup]){
 d.querySelector('.dismiss').onclick=()=>d.close()
 d.onclick=e=>{const r=d.getBoundingClientRect();if(e.target===d&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))d.close()}
 d.onclose=()=>{
  // close events may arrive after another clip was opened.
  if(d.open)return
  if(d===player){
   ++playKey
   clearTimeout(loadTimer)
   if(location.hash==='#'+player.dataset.clip)history.replaceState(null,'',location.pathname+location.search)
   film.pause();film.removeAttribute('src');film.replaceChildren();film.load()}
  sync();syncDeck()
 }
}
$('.setup').onclick=()=>{setup.showModal();sync()}
const tapPlay=$('.tapPlay'), directFilm=$('.directFilm'), playMessage=$('.playMessage')
let playKey=0,loadTimer
function showPlay(message=''){
 clearTimeout(loadTimer)
 if(!player.open)return
 playMessage.textContent=message
 tapPlay.hidden=false
 tapPlay.querySelector('span').textContent=film.error?'Retry video':film.ended?'Replay':'Play video'
}
function attemptPlay(){
 const key=++playKey
 clearTimeout(loadTimer)
 tapPlay.hidden=true
 playMessage.textContent=''
 if(film.error)film.load()
 loadTimer=setTimeout(()=>{
  if(key===playKey&&player.open)playMessage.textContent='Still loading? Try Open MP4.'
 },5500)
 function fail(error){
  if(key===playKey&&player.open)
    showPlay(error?.name==='NotAllowedError'?'Tap Play video to start.':'Can’t play here? Try Open MP4.')
 }
 try{film.play()?.catch(fail)}catch(error){fail(error)}
}
tapPlay.onclick=attemptPlay
film.addEventListener('playing',()=>{
 clearTimeout(loadTimer)
 playMessage.textContent=''
 tapPlay.hidden=true
})
film.addEventListener('error',()=>{
 if(film.hasAttribute('src')&&film.error)showPlay('Playback failed. Try Open MP4.')
})
film.addEventListener('ended',()=>showPlay())
function openClip(name,fromLink=false){
 clearTimeout($('#player .copybtn').restore)
 const [id,style,title,,insight,brief]=clips.find(c=>c[0]===name)
 if(typeof player.showModal!=='function'){location.href=id+'.mp4';return}
 ++playKey
 clearTimeout(loadTimer)
 player.dataset.clip=id
 sequence(id)
 player.scrollTop=0
 if(clips.some(c=>'#'+c[0]===location.hash))history.replaceState(null,'','#'+id)
 directFilm.href=id+'.mp4'
 directFilm.setAttribute('aria-label','Open '+style+' as an MP4')
 tapPlay.hidden=true
 playMessage.textContent=''
 $('#player .label').textContent=style
 $('#clip-name').textContent=title
 $('.insight').textContent=insight
 $('#player h3').textContent='Try this creative brief'
 $('.prompt').textContent='Use Quinten AI. '+brief+' Start with a timed shot list and tell me which shots need custom work.'
 $('#player small').textContent='I recorded this narration. The film uses custom animation made for this gallery.'
 $('#player .copybtn').textContent='Copy prompt'
 const track=document.createElement('track')
 track.kind='captions';track.label='English';track.srclang='en';track.src=id+'.vtt?v=778ae685bd'
 film.pause();film.preload=fromLink?'metadata':'auto';film.replaceChildren(track);film.poster=id+'.jpg';film.src=id+'.mp4?v=778ae685bd';film.load()
 if(!player.open){player.showModal();player.scrollTop=0}
 sync();syncDeck()
 if(fromLink)showPlay()
 else attemptPlay()
}
all('[data-film]').forEach(b=>b.onclick=()=>openClip(b.dataset.film))
all('.copybtn').forEach(b=>b.onclick=async()=>{
 const el=b.closest('#setup')?$('code'):$('.prompt'),original=el.matches('code')?'Copy URL':'Copy prompt'
 try{await navigator.clipboard.writeText(el.textContent);b.textContent='Copied ✓'}
 catch{const range=document.createRange();range.selectNodeContents(el);const s=window.getSelection();s.removeAllRanges();s.addRange(range);b.textContent='Select and copy'}
 clearTimeout(b.restore);b.restore=setTimeout(()=>b.textContent=original,1900)
})
function calculate(){
 const money=n=>n.toLocaleString('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0})
 const spend=Number($('#spend').value),refund=Number($('#refunds').value)
 const [net,decision]=scenarios[(spend-500)/50][refund/100]
 $('#dollars').textContent=money(spend);$('#returns').textContent=money(refund)
 $('#net').textContent=money(net);$('#decision').textContent=decision
}
$('#refunds').oninput=$('#spend').oninput=calculate
calculate()





const covers=all('.cover'),shelf=$('.shelf'),motion=$('.motion')
let moving=!reduced.matches,aim=null
function syncDeck(){
 motion.textContent=moving?'Ⅱ  Pause previews':'▶  Play previews'
 const active=moving&&!document.hidden&&!$('dialog[open]')
 for(const [i,b] of covers.entries()){
  const v=b.querySelector('video'),r=b.getBoundingClientRect()
  const visible=r.right>0&&r.left<innerWidth&&r.bottom>0&&r.top<innerHeight
  const near=Math.abs(r.left+r.width/2-innerWidth/2)<r.width*.6
  if(!active||!visible||!(aim?b===aim:innerWidth<850?near:true)){v.pause();continue}
  if(!v.getAttribute('src'))v.src=v.dataset.preview
  v.muted=true;v.play().catch(()=>{})
 }
}
const io=new IntersectionObserver(syncDeck,{threshold:[0,.3,.65,1]})
for(const b of covers){
 io.observe(b)
 b.onpointerenter=e=>{if(e.pointerType==='mouse'){aim=b;syncDeck()}}
 b.onpointerleave=()=>{aim=null;syncDeck()}
}
let startIndex=1
function scrollCover(i,behavior){
 const b=covers[i]
 shelf.scrollTo({left:b.offsetLeft+(b.offsetWidth-shelf.clientWidth)/2,behavior})
}
for(const b of all('[data-dir]'))b.onclick=()=>{
 const n=covers.reduce((best,el,i)=>Math.abs(el.getBoundingClientRect().left+el.offsetWidth/2-innerWidth/2)<Math.abs(covers[best].getBoundingClientRect().left+covers[best].offsetWidth/2-innerWidth/2)?i:best,0)
 startIndex=(n+Number(b.dataset.dir)+covers.length)%covers.length
 scrollCover(startIndex,reduced.matches?'instant':'smooth')
}
shelf.onscroll=syncDeck
motion.onclick=()=>{moving=!moving;aim=null;syncDeck()}
matchMedia('(max-width:980px)').addEventListener('change',()=>{scrollCover(startIndex,'instant');syncDeck()})
addEventListener('resize',syncDeck)
document.addEventListener('visibilitychange',syncDeck)
reduced.addEventListener('change',()=>{moving=!reduced.matches;syncDeck()})
for(const d of all('dialog'))d.addEventListener('close',syncDeck)
scrollCover(1,'instant');syncDeck()
let briefIndex=0,angle=0
const titles=['Carry-on packing cubes','A cold pitch workshop','Neighborhood tours']
function displayBrief(){
 const b=briefs[briefIndex],hook=b.hooks[angle]
 for(const el of all('[data-brief]'))el.setAttribute('aria-pressed',String(Number(el.dataset.brief)===briefIndex))
 for(const el of all('[data-angle]'))el.setAttribute('aria-pressed',String(Number(el.dataset.angle)===angle))
 $('.buyer h3').textContent=titles[briefIndex]
 $('.buyer p').textContent=['Show why a traveler who already rolls their clothes would need a compression cube.','Pitch a workshop to freelancers who personalize every email and still hear nothing back.','Help a relocating family choose between two homes with the same advertised commute.'][briefIndex]
 $('.buyer strong').textContent=b.reason
 $('.work h3').textContent=angle===2?b.draft:hook.line
 $('.work h3').classList.toggle('script',angle===2)
 $('.direction').textContent=angle===2?'':hook.visual
 $('#copyHook').textContent=angle===2?'Copy script':'Copy hook and direction'
 if(!reduced.matches) $('.work h3').animate([{opacity:.3,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:215})
}
for(const el of all('[data-brief]'))el.onclick=()=>{briefIndex=Number(el.dataset.brief);displayBrief()}
for(const el of all('[data-angle]'))el.onclick=()=>{angle=Number(el.dataset.angle);displayBrief()}
$('#copyHook').onclick=async e=>{
 const b=e.currentTarget
 try{await navigator.clipboard.writeText([$('.work h3').textContent,$('.direction').textContent].filter(Boolean).join('\n\n'));b.textContent='Copied ✓'}
 catch{const range=document.createRange();range.setStartBefore($('.work h3'));range.setEndAfter($('.direction'));const s=getSelection();s.removeAllRanges();s.addRange(range);b.textContent='Select and copy'}
}
displayBrief()



function fromURL(){
 const key=location.hash.slice(1)
 if(key==='gallery'||key==='explainers'){
   $('#explainers').scrollIntoView({behavior:'instant'})
 }
 if(clips.some(c=>c[0]===key)&&!player.open)openClip(key,true)
}
window.addEventListener('hashchange',fromURL)
if(location.hash)requestAnimationFrame(fromURL)
