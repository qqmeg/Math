const pointName=k=>scene.names?.[k]||('abcd'.includes(k)?k.toUpperCase()+'₁':k)
function draw(){render(false);render(true);document.documentElement.style.setProperty('--offset',$('.board').offsetHeight+'px')}
function reset(){[az,el]=scene.rotation;draw()}
function highlight(line){
 focusLine=focusLine===line?'':line
 if(!visible)toggle()
 if($('.board').classList.contains('flat'))flip()
 $$('#parts button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.line===focusLine))
 draw()
}
function flip(){const flat=$('.board').classList.toggle('flat');$('#switch').textContent=flat?'3D-модель':'Плоский вид';draw()}
function select(i,showModel=false){
 const top=window.scrollY
 step=i;visible=true;focusLine=''
 const segments=chains(scene.parts?.[i]||'')
 $('#parts').innerHTML=segments.length?'Выделить '+segments.map(line=>`<button data-line="${line}" aria-pressed="false" onclick="highlight('${line}')">${[...line].map(pointName).join('')}</button>`).join(' '):''
 if(showModel&&$('.board').classList.contains('flat'))flip()
 $('#caption').textContent=scene.plans[i][0];$('#note').textContent=scene.plans[i][1]
 $('#status').textContent=`Шаг ${i+1} из ${scene.plans.length}`
 $('#toggle').textContent='Скрыть построение'
 $$('#steps button').forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
 $$('.proofs article').forEach((article,j)=>{article.hidden=i!==j})
 $(`#s${i} button`).textContent='Скрыть'
 draw()
 if(window.scrollY!==top)window.scrollTo({top,behavior:'instant'})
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
   if(line.startsWith('!'))return `<div class="answer">Ответ ${math(line.slice(1))}</div>`
   return `<p>${inline(line)}</p>`
  }).join('')
  return [inline(title),body]
 })
}
function methods(problem,active=-1){
 return problem.solutions.map((_,i)=>{
  const current=i===active?'aria-current="page"':''
  return `<a class="method" ${current} href="#/${problem.id}/${i+1}">Способ ${['I','II','III','IV'][i]||i+1}</a>`
 }).join('')
}
function overview(){
 const list=$('#catalog')
 if(list.childElementCount)return
 for(const problem of catalog.values()){
  const card=document.createElement('div')
  card.className='card'
  card.innerHTML=`<a class="open" href="#/${problem.id}/1">
    <div class="row"><b>№ ${problem.id}</b><small>${problem.source}</small></div>
    <svg aria-hidden="true"></svg><h2>${problem.title}</h2>
   </a><div class="links">${methods(problem)}</div>`
  list.append(card)
  scene=problem.scene(0)
  ;[az,el]=scene.previewRotation||scene.rotation
  render(false,card.querySelector('svg'))
 }
}
let currentProblem
function route(){
 const [,id,variant]=location.hash.split('/')
 const problem=catalog.get(id)
 const sameProblem=problem&&problem===currentProblem
 currentProblem=problem
 $('#home').hidden=!!problem
 $('#solution').hidden=!problem
 if(!problem){
  document.title='Обзор задач · Геометрия'
  document.body.classList.remove('blue')
  overview()
 }else{
  const method=problem.solutions[variant-1]?variant-1:0
  const title=`№ ${id}. ${problem.title}`
  document.title=`${title} · Геометрия`
  document.body.classList.toggle('blue',method===1)
  $('#solution h1').textContent=title
  $('#source').textContent=problem.source
  $('#condition').innerHTML=inline(problem.question)
  $('nav').innerHTML=methods(problem,method)
  const data=parseSteps(problem.solutions[method])
  scene=problem.scene(method)
  if(data.length!==scene.plans.length)throw Error(`${title}: число шагов и чертежей не совпадает`)
  $('.proofs').innerHTML=data.map(([heading,body],i)=>`<article id="s${i}"><div class="row"><h2><b>${String(i+1).padStart(2,'0')}</b>${heading}</h2><button onclick="step===${i}&&visible?toggle():select(${i},true)"></button></div>${body}</article>`).join('')
  $('#steps').innerHTML=data.map((_,i)=>`<button aria-label="Шаг ${i+1}" onclick="select(${i})">${i+1}</button>`).join(' ')
  $('.board').classList.remove('flat')
  $('#switch').textContent='Плоский вид'
  ;[az,el]=scene.rotation
  select(sameProblem?Math.min(step,data.length-1):0)
 }
 scrollTo(0,0)
}
window.onresize=()=>{if(!$('#solution').hidden)draw()}
window.onhashchange=route
route()
