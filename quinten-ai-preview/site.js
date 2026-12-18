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
  "style-18",
  "Proof Strip",
  "How do you turn an angle into a live ad?",
  11,
  "A camera product moves through research, copy, design and launch on a continuous film strip.",
  "Run an amber negative strip beside my interview and build a camera ad frame by frame."
 ],
 [
  "style-45",
  "June Bloom",
  "How specific is the outcome you promise?",
  8,
  "As a garden becomes roses by June, the opening petals give the reader a picture and a deadline.",
  "Turn a vague garden promise into a specific outcome by opening three roses as the deadline appears."
 ],
 [
  "style-39",
  "Signal Pair",
  "How did copy and media buying become one role?",
  12,
  "The plug closes the gap while both labels stay visible, showing that one person still needs both skills.",
  "Machine a brass plug and socket, label them COPY and MEDIA, and join them on the shift to one person."
 ],
 [
  "style-04",
  "Café Margins",
  "What did the café ad sell?",
  13,
  "Crossing out the creator credit and drawing three cups makes the difference between making an ad and winning orders visible. The café and orders are fictional.",
  "Sketch a shrinking agency in ballpoint on a café napkin, then turn one advertised cup into three orders."
 ],
 [
  "style-28",
  "Popcorn Palace",
  "What should an ad make people do?",
  10,
  "The audience raises popcorn after the marquee changes, giving the ad a visible outcome beyond the wording.",
  "Animate an octopus turning a movie-night idea into a popcorn ad, then show what the audience does."
 ],
 [
  "style-20",
  "Proof Press",
  "Why learn to write when AI can draft?",
  13,
  "Watching a press print the same promise over and over makes the value of a specific human edit visible.",
  "Start with a vague promise coming off a printing press. Mark up one sheet and replace the promise with a specific thing my customer wants to do. Keep the rhythm of the rollers until the edit lands."
 ],
 [
  "style-14",
  "Till Roll",
  "What will a business pay for every month?",
  11,
  "The receipt crosses out isolated tasks and prints the sale that gives them value.",
  "Feed a paper receipt out below me, void words and clicks, then print the work that led to a sale."
 ],
 [
  "style-48",
  "Dead Ends",
  "What has your reader already tried?",
  9,
  "Three colored trails stop at different walls so each failed attempt stays visible alongside the others.",
  "Build an isometric maze and send three colored balls into separate dead ends, leaving their paths visible."
 ],
 [
  "style-43",
  "Wheel Thrown",
  "What makes a skill worth paying for?",
  9,
  "The clay gains a useful shape before the glaze arrives, making the order of skill and polish visible.",
  "Spin a low clay bowl into a tall vase, run a teal glaze down the ridges and finish with a sprig."
 ],
 [
  "style-05",
  "Paper Tide",
  "What makes a cheaper ad worth buying?",
  10,
  "The fish show what the boat caught before the mechanical whale sends a whole fleet to sea.",
  "Cut a paper harbor from layered color, send a boat after golden fish and let a clockwork whale launch the next boats."
 ],
 [
  "style-31",
  "Headline Harvest",
  "How do you turn one headline test into the next?",
  9,
  "Bees visit two headline flowers at different rates, and seeds from the winner start the next round. Check which clicks became qualified sales before choosing a winner.",
  "Turn a windmill through four steps. Find a need, draft two headlines, compare click rates and build on the winner."
 ],
 [
  "style-36",
  "Optical Bench",
  "What makes an AI video look real?",
  8,
  "Separating the lens elements and bringing them back into focus shows how the underlying model affects realism.",
  "Animate a blue glass lens breaking into five rings, then close the iris on the word real."
 ],
 [
  "style-16",
  "Paste Up",
  "Can one person write the ad and buy the media?",
  9,
  "A pencil and a target come together on a single torn portrait so the two skills read as one role.",
  "Make a pink photocopied zine with two torn portraits of me that collapse into one as I describe the job."
 ],
 [
  "style-25",
  "Crowd Census",
  "How many people fit your headline?",
  14,
  "The count changes as the view widens from one intended reader to everyone who shares the same need. The crowd is fictional.",
  "Start with a portrait of the buyer I want. Pull back to reveal how many people could say yes to my generic hook. Use illustrated stand-ins and then give me one more specific version of the hook."
 ],
 [
  "style-38",
  "Candy Rail",
  "Why keep a stumble in the script?",
  13,
  "A marble doubles back on the rail at the spoken stutter so the viewer can feel the break in rhythm.",
  "Track a striped marble down curved rails and reverse it briefly in sync with the repeated sounds."
 ],
 [
  "style-34",
  "Timber Crossing",
  "What makes a skill valuable?",
  9,
  "The rabbit can cross only after the last log lands, showing why solving a real problem gives the work value.",
  "Have a beaver bridge a stream one log at a time so a waiting rabbit can cross."
 ],
 [
  "style-47",
  "Gold Cut",
  "What makes your solution different?",
  9,
  "One key grows a distinct set of teeth so the viewer can see which part of the solution has changed.",
  "Fill the screen with identical keys, then isolate one and reshape its teeth in gold."
 ],
 [
  "style-07",
  "The Watching Sun",
  "Where do the jobs go when an agency shrinks?",
  14,
  "Three staircases merge into one entrance so viewers can see where the work goes as roles converge.",
  "Blink a giant engraved eye over a tiled horizon, let a mouth swallow pay and merge three staircases under one arch."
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
  "Align three lines of my ad on a moving monitor. Highlight the repeated opening words together, then rewrite one line and let its rhythm break away from the others."
 ],
 [
  "style-32",
  "Neon Airmail",
  "How do you tailor outreach to a business?",
  9,
  "Three paper planes deliver different suggestions that viewers can match to the products in each window.",
  "Light up a bakery, florist and bike shop, then deliver a distinct pitch based on each display."
 ],
 [
  "style-40",
  "Pencil Propulsion",
  "What does an ad strategist actually do?",
  9,
  "Each task adds a labeled stage to the pencil rocket so the viewer can follow an ad from angle to launch.",
  "Build a pencil rocket one stage at a time and ignite it when all five campaign tasks are in place."
 ],
 [
  "style-44",
  "Selective Gaze",
  "Whose attention should your hook catch?",
  13,
  "Closing the surrounding eyes leaves one reader in focus and shows who the opening line is for.",
  "Animate a crowd of eyes turning toward one red iris, then close every eye except that one."
 ],
 [
  "style-06",
  "Orchard Study",
  "How can one operator cover three roles?",
  11,
  "Three stems join at one root while the bee and fruit connect attracting a buyer to making a sale.",
  "Animate a botanical engraving where copy, art and ads bloom on one stem and a visiting bee sets fruit."
 ],
 [
  "style-17",
  "Phosphor",
  "How do you tell a click from a result?",
  12,
  "A click pulses through a rotating network and resolves into a parcel when the sale arrives.",
  "Track my voice on a cyan cathode ray display, send a cursor around a wire globe and resolve it into an order."
 ],
 [
  "style-23",
  "Switchworks",
  "What are the two jobs of a message?",
  14,
  "A moving switch sends two kinds of cargo down separate tracks so you can follow both audience decisions at once.",
  "Build an overhead conveyor with two kinds of cargo. Introduce the two audiences before the switch moves. Split the lanes when I explain the second job of the headline."
 ],
 [
  "style-49",
  "Double Exposure",
  "Where should a call to action go?",
  10,
  "Unfolding the ad reveals how the same invitation can reach someone who skims and someone who reads to the end.",
  "Pull a photography ad out of an envelope and repeat its third-line invitation after the workshop details."
 ],
 [
  "style-29",
  "Twin Orbits",
  "Where do copywriting and media buying meet?",
  8,
  "The train crosses both orbits through one AI hub, showing how a writer can also plan where the ad goes.",
  "Draw two planets for copy and media buying, then connect them with a single glowing railway."
 ],
 [
  "style-41",
  "Emerald Mint",
  "How does creative work become valuable to a client?",
  13,
  "The press turns a decorative star into currency before the coins multiply, placing proof of value ahead of scale.",
  "Flip a gold token, stamp a dollar sign into its face and build three stacks on the final phrase."
 ],
 [
  "style-10",
  "Studio Section",
  "What does a one-person agency look like?",
  9,
  "As the floors fold together, three working screens make it clear which tasks remain at the desk.",
  "Draft a rotating blueprint of three agency floors and collapse them into one desk with animated copy, art and ad monitors."
 ],
 [
  "style-15",
  "Ridgeline",
  "Where should the ad trail end?",
  9,
  "The climb continues past making and running the ad until a sale marks the summit.",
  "Turn the mountain view behind me into a layered landscape and trace a switchback from making ads to reporting sales."
 ],
 [
  "style-24",
  "Night Bloom",
  "Who else will your offer attract?",
  8,
  "Different moths following the same flower show why attracting an ideal buyer only answers half the question.",
  "Draw a flower that attracts two different kinds of moth. Let the first land before you reveal who else my headline is inviting. Give me a rewritten hook that narrows the audience."
 ],
 [
  "style-37",
  "Ribbon Red",
  "Where should you add your own voice?",
  12,
  "Watching a typewriter replace a stiff sentence with a conversational line gives the viewer a concrete rewrite to try.",
  "Build a red typewriter and have its keys strike out a formal line, then type a more spoken version."
 ],
 [
  "style-35",
  "Photo Finish",
  "What belongs in a portfolio case study?",
  14,
  "A close race becomes a marked photograph beside three questions about the test, the outcome and the lesson.",
  "Freeze a race at the finish line, develop the photo and mount it beside three questions about the evidence."
 ],
 [
  "style-46",
  "Markdown Sprint",
  "What sets her apart when everyone cuts prices?",
  10,
  "Watching three tags fall to the same price shows how quickly a discount loses its advantage.",
  "Open with “What sets her apart?” and race three price tags downward until they tie at the finish."
 ],
 [
  "style-08",
  "Pressure Type",
  "What survives when AI compresses three roles?",
  11,
  "The rollers physically squeeze the words for three tasks into one job with a beating pulse.",
  "Animate a two-color press that chews up type, compresses copy, art and ads, and prints a living job."
 ],
 [
  "style-19",
  "Double Helix",
  "What does an AI creative strategist combine?",
  8,
  "Two colored strands twist into a single helix while the job title comes into focus.",
  "Float my portrait in an ivory circle and braid glass beads for writing and media buying into one helix."
 ],
 [
  "style-27",
  "Orbital Cut",
  "Who should your copy pull in?",
  11,
  "The curved paths show how one line can draw the right readers into orbit while sending others away.",
  "Put my offer at the center of an orbit. Write a line that attracts the right people and a qualifier that sends the wrong people off on their own path. Keep the product fixed as the paths change."
 ],
 [
  "style-42",
  "Awning Avenue",
  "How can AI help you personalize outreach?",
  9,
  "A coffee cup and matching shop name on the letter show how a detail about the lead can shape the message.",
  "Track across three miniature storefronts, focus on the coffee shop and tuck a note with its own cup motif into a cream envelope."
 ],
 [
  "style-11",
  "One Current",
  "How can the work change while the job survives?",
  14,
  "Three koi become one, then the surviving fish follows an ad to a sale and leaps over the waves.",
  "Draw patterned koi in flowing ink, join their paths under AI and send one gold fish above a woodblock sea."
 ],
 [
  "style-50",
  "Past Tense",
  "Could you write to yourself five years ago?",
  13,
  "The hand sweeps backward between two faces so the viewer can picture writing to a younger self.",
  "Sweep a clock hand backward between mirrored portraits, then close both sets of eyes on the word feel."
 ],
 [
  "style-30",
  "Launch Works",
  "What goes into launching an ad?",
  8,
  "Each rocket section stays visible as the next one locks in, so viewers can trace the campaign back to its angle.",
  "Build a rocket from an angle, copy, creative and campaign structure, then launch it with one pilot."
 ],
 [
  "style-22",
  "Iris Study",
  "Which words give an AI draft away?",
  8,
  "A contracting pupil brings a vague adjective into focus before a measurable action takes its place.",
  "Fill the screen with an iris. Put my most generic phrase in the pupil. As the eye refocuses, replace that phrase with the single action a customer can take. Keep both versions readable on a phone."
 ],
 [
  "style-09",
  "Moonlit Mechanics",
  "Would the same trick cost less with a machine?",
  10,
  "Repeating the rabbit reveal with visible gears lets viewers compare the production methods while the payoff stays familiar.",
  "Stage a rabbit reveal above a brass rooftop dome, then repeat it with clockwork under a crescent moon and mint footlights."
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
  "style-26",
  "Spill Test",
  "Is your audience bucket too big?",
  9,
  "As the bucket stretches, the extra space catches two extra streams that were falling outside.",
  "Turn my headline into the opening of a bucket. Widen it until both the intended and unintended audiences start landing inside. Make them distinct by shape as well as color."
 ],
 [
  "style-33",
  "Reef Riders",
  "Can one person write and place an ad?",
  8,
  "Two fish board one submarine, keeping the tasks of writing the ad and buying its placement visible together.",
  "Animate a copywriting fish and a media-buying fish taking a shared AI submarine through a reef."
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
 track.kind='captions';track.label='English';track.srclang='en';track.src=id+'.vtt?v=be3a6651d6'
 film.pause();film.preload=fromLink?'metadata':'auto';film.replaceChildren(track);film.poster=id+'.jpg';film.src=id+'.mp4?v=be3a6651d6';film.load()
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
