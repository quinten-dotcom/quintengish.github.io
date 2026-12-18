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
  "gold-rush",
  "Gold Rush",
  "What does a client actually hire me for?",
  6,
  "Each gold dot tracks a decision, from researching the angle to running the campaign. Watch how the pace follows my list.",
  "Keep me on camera. Count off the five steps with gold type and mark each one as I say it."
 ],
 [
  "slick",
  "Slick",
  "What goes into managing ads?",
  9,
  "Follow the icons as I name each part of the job. Switch to Highbrow mid-sentence to compare two edits of the same recording.",
  "Keep my face in frame. Move a row of icons in time with the tasks I name. Use one clear symbol for each task."
 ],
 [
  "paper",
  "Paper",
  "What matters more than ad spend?",
  11,
  "I cross out the obvious answers before the calendar shows why a freelancer cares about predictable income.",
  "Use torn paper for the question. Cross out each false lead and put a payment on three calendar pages when I say “every month.”"
 ],
 [
  "windows",
  "Windows",
  "Turn an idea into an interface",
  21,
  "Quinten’s two jobs become two desktop windows. They merge into one person. The computer interface carries the argument through the cut.",
  "Start on the strongest sentence. Put the two roles into separate windows, then show the handoff with a click on the beat."
 ],
 [
  "highbrow",
  "Highbrow",
  "How much work fits in one offer?",
  9,
  "The same recording as Slick, this time with a checklist. Each row stays visible so you can see the whole scope of the offer.",
  "Build a dark checklist below my face. Highlight the current task in lime, tick it off and keep the completed items on screen."
 ],
 [
  "minima",
  "Minima",
  "Which part of the job changed?",
  5,
  "Watch what happens to the word “separation.” The two halves meet as I explain how the jobs changed.",
  "Stay close on my face. Underline the word “not” and join the two halves of “separation” as I say it. Use one red accent."
 ],
 [
  "white-flow",
  "White Flow",
  "Name the new role",
  11,
  "The two roles appear separately before the new title takes over the frame. Quinten then comes back on camera to explain it.",
  "Put the alternatives side by side. Let the conclusion replace them, then cut back to the speaker for the explanation."
 ],
 [
  "reel",
  "Style reel",
  "Two jobs. One strategist.",
  16,
  "Watch the two roles move from desktop windows into a hand-drawn diagram. Gold Rush takes over when I list the work.",
  "Use my recording to explain how two jobs become one. Sketch the handoff, then count off the steps on camera. Keep my original voice."
 ],
 [
  "lesson-job",
  "Program overview",
  "What does a creative strategist do?",
  16,
  "Quinten walks through the work a client needs, from researching an angle to running the campaign.",
  "Map your current work against those steps. Which decision do you still hand off to someone else?"
 ],
 [
  "lesson-position",
  "Positioning",
  "Who is this offer for?",
  7,
  "Listen for the three filters in my opening sentence. I name the buyer, their monthly revenue and how they get customers.",
  "Write the first line of your pitch. Who do you serve, what makes them a fit and how would they recognize themselves in the first five seconds?"
 ],
 [
  "lesson-copy",
  "Copywriting",
  "Who should skip your ad?",
  26,
  "In this recorded class, Quinten draws the difference between attracting a crowd and attracting your ideal buyer.",
  "Read your opening line. Add a detail that helps an unqualified buyer recognize the offer isn’t for them."
 ],
 [
  "explain-cards",
  "Animated cards",
  "What do businesses still pay for?",
  15,
  "Watch the ad cards appear above my outdoor footage. The clock marks the switch from buying a single task to paying someone every month.",
  "Use my original voice and camera footage. Show the ad cards when I talk about the work, then use a clock to show recurring payments. Return to me for the takeaway."
 ],
 [
  "explain-napkin",
  "Napkin",
  "How do two jobs become one?",
  6,
  "A pencil stands for copywriting and a chart stands for media buying. Follow the two arrows to the role that combines them.",
  "Use an ink sketch on dotted paper below my face. Draw one icon per role and bring both arrows together on the new role. Keep my voice."
 ],
 [
  "explain-flow",
  "Workflow",
  "How do I go from a lead to an ad?",
  13,
  "The business list becomes an outreach message, then a set of ads. Each step shows what the previous one made possible.",
  "Start on me, then show a list of leads, one personalized message and the ad concepts that follow. Use my recorded voice and keep client details fictional."
 ]
]
const stage=$('.stage'),player=$('#player'),preview=$('.mainfilm video'),film=$('#player video'),setup=$('#setup')
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
let client='ChatGPT',step=0,playing=!reduced.matches,visible=false,timer
function showStep(n){
 step=n
 stage.dataset.stage=String(n)
 $('.chatbody').setAttribute('aria-label','Illustrated demo, step '+(n+1))
 all('[data-step]').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===n)))
 const prompts=['How do I connect Quinten AI to '+client+'?','Use Quinten AI to edit my talking-head ad in Windows. Show both roles side by side.','Here’s the recording of my ad.','Where can I check the finished video?']
 $('.bubble').textContent=prompts[n]
 const msg=$('.message')
 msg.replaceChildren()
 const span=document.createElement('span')
 span.textContent=['Add ai.quintengish.com/mcp in '+client+' and approve access.','I’ll use Windows in vertical 9:16. Open your private upload link.','Check the recording and confirm the edit.','Open Projects in Studio to review the video and check the captions.'][n]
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
all('[data-step]').forEach((b,i)=>b.onclick=()=>{showStep(i);playing=false;sync();preview.currentTime=[1,4,7.7,12.5][i]})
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
function openClip(name,match=false,fromLink=false){
 const position=match?film.currentTime:0
 const restart=match&&(film.ended||position>=film.duration-.05)
 const resume=!match||!film.paused||restart
 clearTimeout($('#player .copybtn').restore)
 const [id,style,title,,insight,brief]=clips.find(c=>c[0]===name)
 if(typeof player.showModal!=='function'){location.href=id+'.mp4';return}
 ++playKey
 clearTimeout(loadTimer)
 player.dataset.clip=id
 directFilm.href=id+'.mp4'
 directFilm.setAttribute('aria-label','Open '+style+' as an MP4')
 tapPlay.hidden=true
 playMessage.textContent=''
 const lesson=id.startsWith('lesson')
 const explainer=id.startsWith('explain-')
 const feature=["explain-ink", "explain-filter", "explain-night"].includes(id)
 player.className=lesson?'lesson':''
 $('#player .label').textContent=style
 $('#clip-name').textContent=title
 $('.insight').textContent=insight
 $('.compare').hidden=!['slick','highbrow'].includes(id)
 for(const button of all('[data-cut]'))button.setAttribute('aria-pressed',String(button.dataset.cut===id))
 $('#player h3').textContent=lesson?'Try this exercise':feature?'Try this creative brief':'Try a similar prompt'
 $('.prompt').textContent=lesson?brief:feature?'Use Quinten AI. '+brief+' Start with a timed shot list and tell me which shots need custom work.':explainer?'Use Quinten AI to make a vertical explainer. '+brief+' Send me a private upload link first.':id==='reel'?'Use Quinten AI. '+brief:'Use Quinten AI to edit my vertical footage in '+style+'. '+brief+' Give me the private upload link.'
 $('#player small').textContent=lesson?'Recorded by Quinten Gish':feature?'Custom animation with my recorded voice. This film was directed for the gallery.':id==='reel'?'Directed montage · Windows, Napkin and Gold Rush':id==='explain-cards'?'Quinten AI render · Excerpt from my outdoor recording':'Directed example · My footage and voice. Automated edits vary.'
 $('#player .copybtn').textContent=lesson?'Copy exercise':'Copy prompt'
 const track=document.createElement('track')
 track.kind='captions';track.label='English';track.srclang='en';track.src=id+'.vtt?v=play3'
 film.pause();film.preload=fromLink?'metadata':'auto';film.replaceChildren(track);film.poster=id+'.jpg';film.src=id+'.mp4?v=play3';film.load()
 if(!player.open){player.showModal();player.scrollTop=0}
 film.onloadedmetadata=match?()=>{film.currentTime=restart?0:Math.min(position,film.duration)}:null
 sync();syncDeck()
 if(fromLink)showPlay()
 else if(resume)attemptPlay()
}
all('[data-film]').forEach(b=>b.onclick=()=>openClip(b.dataset.film))
all('.copybtn').forEach(b=>b.onclick=async()=>{
 const el=b.closest('#setup')?$('code'):$('.prompt'),original=el.matches('code')?'Copy URL':player.classList.contains('lesson')?'Copy exercise':'Copy prompt'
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





for(const switcher of all('[data-cut]'))switcher.onclick=()=>{
 if(switcher.getAttribute('aria-pressed')!=='true')openClip(switcher.dataset.cut,true)
}
const covers=all('.cover'),shelf=$('.shelf'),motion=$('.motion')
let moving=!reduced.matches,aim=null
function syncDeck(){
 motion.textContent=moving?'Ⅱ  Pause previews':'▶  Play previews'
 const active=moving&&!document.hidden&&!$('dialog[open]')
 for(const [i,b] of covers.entries()){
  const v=b.querySelector('video'),r=b.getBoundingClientRect()
  const visible=r.right>0&&r.left<innerWidth&&r.bottom>0&&r.top<innerHeight
  const near=Math.abs(r.left+r.width/2-innerWidth/2)<r.width*.6
  if(!active||!visible||!(aim?b===aim:innerWidth<850?near:i===3||i===2||i===4)){v.pause();continue}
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
let startIndex=3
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
scrollCover(3,'instant');syncDeck()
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



const picks=all('[data-pick]'), films=all('.exGrid .tile')
function showCollection(value){
 for(const button of picks)button.setAttribute('aria-pressed',String(button.dataset.pick===value))
 for(const tile of films)tile.hidden=value!=='all'&&!tile.dataset.group.split(' ').includes(value)
}
for (const button of picks)button.onclick=()=>showCollection(button.dataset.pick)
function fromURL(){
 const key=location.hash.slice(1)
 if(key==='gallery'||key==='explainers'){
   if(key==='gallery')showCollection('all')
   $('#explainers').scrollIntoView({behavior:'instant'})
 }
 if(clips.some(c=>c[0]===key)&&!player.open)openClip(key,false,true)
}
window.addEventListener('hashchange',fromURL)
if(location.hash)requestAnimationFrame(fromURL)
