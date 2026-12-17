const pointName=k=>scene.names?.[k]||('abcd'.includes(k)?k.toUpperCase()+'₁':k)
function draw(){
 if(!scene)return
 render(false);render(true)
}
function reset(){[az,el]=scene.rotation;draw()}
function highlight(line){
 focusLine=focusLine===line?'':line
 if(!visible)toggle()
 if($('.board').classList.contains('flat'))flip()
 $$('#parts button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.line===focusLine))
 draw()
}
function flip(){const flat=$('.board').classList.toggle('flat');$('#switch').textContent=flat?'3D-модель':'Плоский вид';draw()}
function select(i){
 const top=window.scrollY
 step=i;visible=true;focusLine=''
 const articles=$$('.proofs article')
 articles.forEach((article,j)=>{article.hidden=i!==j})
 $('#status').textContent=`Шаг ${i+1} из ${articles.length}`
 $$('#steps button').forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
 if(scene)showConstruction(i)
 if(window.scrollY!==top)window.scrollTo({top,behavior:'instant'})
}
function showConstruction(i){
 const segments=chains(scene.parts?.[i]||'')
 $('#parts').innerHTML=segments.length?'Выделить '+segments.map(line=>`<button data-line="${line}" aria-pressed="false" onclick="highlight('${line}')">${[...line].map(pointName).join('')}</button>`).join(' '):''
 $('#caption').textContent=scene.plans[i][0];$('#note').textContent=scene.plans[i][1]
 $('#toggle').textContent='Скрыть построение'
 $(`#s${i} button`).textContent='Скрыть'
 draw()
}
function toggle(){
 visible=!visible
 if(!visible){focusLine='';$$('#parts button').forEach(b=>b.setAttribute('aria-pressed','false'))}
 $('#toggle').textContent=visible?'Скрыть построение':'Вернуть построение'
 $(`#s${step} button`).textContent=visible?'Скрыть':'Показать в 3D'
 if($('.board').classList.contains('flat'))flip()
 draw()
}
const view=$('#view')
let drag
view.onpointerdown=e=>{
 if(e.button!==0||!e.isPrimary)return
 e.preventDefault()
 view.setPointerCapture(e.pointerId)
 drag=[e.clientX,e.clientY,az,el]
}
view.onlostpointercapture=()=>drag=null
view.onpointermove=e=>{
 if(!drag||!view.hasPointerCapture(e.pointerId))return
 az=drag[2]-(e.clientX-drag[0])*.009
 el=drag[3]-(e.clientY-drag[1])*.009
 render(false)
}
view.onkeydown=e=>{
 if(!e.key.startsWith('Arrow'))return
 e.preventDefault()
 az-=.12*((e.key==='ArrowRight')-(e.key==='ArrowLeft'))
 el-=.12*((e.key==='ArrowDown')-(e.key==='ArrowUp'))
 render(false)
}
const macros={
 '\\deduce':String.raw`\left.\begin{aligned}#1\end{aligned}\right\}\overset{#2}{\Longrightarrow}\ #3`,
 '\\threeperp':String.raw`\perp\!\perp\!\perp`
}
const math=(s,displayMode=false)=>katex.renderToString(s,{displayMode,strict:false,macros})
const inline=s=>s.replace(/\$([^$]+)\$/g,(_,formula)=>math(formula))
function parseSteps(source){
 return source.trim().split(/^# /m).slice(1).map(block=>{
  const [title,...lines]=block.trim().split('\n')
  const body=lines.filter(Boolean).map(line=>{
   if(line.startsWith('=\\deduce'))return `<div class="deduction">${math(line.slice(1),true)}</div>`
   if(line.startsWith('='))return math(line.slice(1),true)
    if(line.startsWith('!')){
     const answer=line.slice(1)
     const formula=answer.startsWith(String.raw`\begin{array}`)
      ?String.raw`{\def\arraystretch{1.55}`+answer+'}'
      :answer
     return `<div class="answer">Ответ <div>${math(formula)}</div></div>`
    }
   if(line==='@')return '<div class="plot"></div>'
   return `<p>${inline(line)}</p>`
  }).join('')
  return [inline(title),body]
 })
}
function methods(problem,active=-1){
 return problem.solutions.map((_,i)=>{
  const current=i===active?'aria-current="page"':''
  return `<a class="method" ${current} href="#/${problem.path}/${i+1}">Способ ${['I','II','III','IV'][i]||i+1}</a>`
 }).join('')
}
const subjects={stereo:'Стереометрия',algebra:'Алгебра'}
function cover(problem,svg){
 if(problem.plot)return graph(svg,problem.plot)
 scene=problem.scene(0)
 ;[az,el]=scene.previewRotation||scene.rotation
 render(false,svg)
}
function overview(section){
 const list=$('#catalog')
 list.replaceChildren()
 for(const problem of catalog.values()){
   if(problem.section!==section)continue
  const card=document.createElement('div')
  card.className='card'
   card.innerHTML=`<a class="open" href="#/${problem.path}/1">
    <div class="row"><b>№ ${problem.id}</b><small>${problem.source}</small></div>
    <svg aria-hidden="true"></svg><h2>${problem.title}</h2>
   </a><div class="links">${methods(problem)}</div>`
  list.append(card)
   cover(problem,card.querySelector('svg'))
 }
}
let currentProblem
function route(){
 let [,section,id,variant]=location.hash.split('/')
 if(catalog.has(`stereo/${section}`))[section,id,variant]=['stereo',section,id]
 const subject=Object.hasOwn(subjects,section)?subjects[section]:null
 const problem=catalog.get(`${section}/${id}`)
 const sameProblem=problem&&problem===currentProblem
 currentProblem=problem
 $('#home').hidden=!!subject
 $('#listing').hidden=!subject||!!problem
 $('#solution').hidden=!problem
 document.body.classList.toggle('algebra',section==='algebra')
 if(!problem){
  document.title=subject?`${subject} · Обзор задач`:'Обзор задач · Математика'
  document.body.classList.remove('blue')
  if(subject){
   $('#listing h1').textContent=subject
   overview(section)
  }else{
   cover(catalog.get('stereo/20'),$('.subjects a:first-child svg'))
   cover(catalog.get('algebra/18'),$('.subjects a:last-child svg'))
  }
 }else{
  const method=problem.solutions[variant-1]?variant-1:0
  const title=`№ ${id}. ${problem.title}`
  document.title=`${title} · ${subject}`
  $('#solution .back').href=`#/${section}`
  $('#solution .back').textContent=`← ${subject}`
  document.body.classList.toggle('blue',method===1)
  $('#solution h1').textContent=title
  $('#source').textContent=problem.source
  $('nav').innerHTML=methods(problem,method)
  const data=parseSteps(problem.solutions[method])
  scene=problem.scene?.(method)
  if(scene){
   $('#condition').innerHTML=inline(problem.question)
   if(data.length!==scene.plans.length)throw Error(`${title}: число шагов и чертежей не совпадает`)
   ;[az,el]=scene.rotation
  }else{
   $('#equation').innerHTML=inline(problem.question)
   $('#domain').innerHTML=math(problem.domain,true)
   data.unshift(...parseSteps(problem.first))
  }
  const control=scene?'<button onclick="toggle()">Скрыть</button>':''
  $('.proofs').innerHTML=data.map(([heading,body],i)=>`<article hidden id="s${i}"><div class="row"><h2><b>${String(i+1).padStart(2,'0')}</b>${heading}</h2>${control}</div>${body}</article>`).join('')
  for(const plot of $$('.plot'))showGraph(plot,problem.plot)
  $('#steps').innerHTML=data.map((_,i)=>`<button aria-label="Шаг ${i+1}" onclick="select(${i})">${i+1}</button>`).join(' ')
  $('.board').classList.remove('flat')
  $('#switch').textContent='Плоский вид'
  select(sameProblem?Math.min(step,data.length-1):0)
 }
 scrollTo(0,0)
}
window.onresize=()=>{if(!$('#solution').hidden)draw()}
window.onhashchange=route
route()
