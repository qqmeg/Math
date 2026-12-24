const pointName = k => scene.names?.[k] || ('abcd'.includes(k) ? k.toUpperCase() + '₁' : k)
function draw() {
  if (!scene) return
  render(false); render(true)
}
function reset() {[az, el] = scene.rotation; draw()
}
function highlight(line) {
  focusLine = focusLine === line ? '' : line
  if (!visible) toggle()
  if ($('.board').classList.contains('flat')) flip()
  $$('#parts button').forEach(b => b.setAttribute('aria-pressed', b.dataset.line === focusLine))
  draw()
}
function flip() {
  const flat = $('.board').classList.toggle('flat'); $('#switch').textContent = flat ? '3D-модель' : 'Плоский вид'; draw()
}
let stepRestrictions = []
document.addEventListener('keydown', e => {
  if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return
  if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return
  if ($('#solution')?.hidden !== false || e.target.isContentEditable || e.target.closest?.('input, textarea, select, #view')) return
  e.preventDefault()
  const next = step + (e.key === 'ArrowLeft' ? -1 : 1)
  if (next >= 0 && next < $('#steps').childElementCount) select(next)
})

function select(i) {
  const top = window.scrollY
  step = i; visible = true; focusLine = ''
  const articles = $$('.proofs article')
  articles.forEach((article, j) => {
    article.hidden = i !== j
  })
  $('#status').textContent = `Шаг ${i + 1} из ${articles.length}`
  $$('#steps button').forEach((b, j) => b.setAttribute('aria-pressed', i === j))
  if (scene) showConstruction(i)
  else $('#restrictions').innerHTML = stepRestrictions[i]
  if (window.scrollY !== top) window.scrollTo({ top, behavior: 'instant' })
}
function showConstruction(i) {
  const segments = chains(scene.parts?.[i] || '')
  $('#parts').innerHTML = segments.length
    ? 'Выделить ' +
      segments
        .map(
          line =>
            `<button data-line="${line}" aria-pressed="false" onclick="highlight('${line}')">${[...line].map(pointName).join('')}</button>`
        )
        .join(' ')
    : ''
  $('#caption').textContent = scene.plans[i][0]; $('#note').textContent = scene.plans[i][1]
  $('#toggle').textContent = 'Скрыть построение'
  $(`#s${i} button`).textContent = 'Скрыть'
  draw()
}
function toggle() {
  visible = !visible
  if (!visible) {
    focusLine = ''; $$('#parts button').forEach(b => b.setAttribute('aria-pressed', 'false'))
  }
  $('#toggle').textContent = visible ? 'Скрыть построение' : 'Вернуть построение'
  $(`#s${step} button`).textContent = visible ? 'Скрыть' : 'Показать в 3D'
  if ($('.board').classList.contains('flat')) flip()
  draw()
}
const view = $('#view')
let drag
view.onpointerdown = e => {
  if (e.button !== 0 || !e.isPrimary) return
  e.preventDefault()
  view.setPointerCapture(e.pointerId)
  drag = [e.clientX, e.clientY, az, el]
}
view.onlostpointercapture = () => drag = null
view.onpointermove = e => {
  if (!drag || !view.hasPointerCapture(e.pointerId)) return
  az = drag[2] - (e.clientX - drag[0]) * .009
  el = drag[3] - (e.clientY - drag[1]) * .009
  render(false)
}
view.onkeydown = e => {
  if (!e.key.startsWith('Arrow')) return
  e.preventDefault()
  az -= .12 * ((e.key === 'ArrowRight') - (e.key === 'ArrowLeft'))
  el -= .12 * ((e.key === 'ArrowDown') - (e.key === 'ArrowUp'))
  render(false)
}
const macros = {
  '\\pos': String.raw`\overset{\phantom{>0}}{\htmlClass{positive}{#1}}`,
  '\\disc': String.raw`\overset{\phantom{D<0}}{\htmlClass{positive discriminant}{#1}}`,
  '\\zero': String.raw`\overset{\phantom{=0}}{\htmlClass{positive zero}{#1}}`,
  '\\deduce': String.raw`\left.\begin{aligned}#1\end{aligned}\right\}\overset{#2}{\Longrightarrow}\ #3`,
  '\\threeperp': String.raw`\perp\!\perp\!\perp`
}
const math = (s, displayMode = false) =>
  katex.renderToString(s, {
    displayMode,
    strict: false,
    macros,
    trust: ctx => ctx.command === '\\htmlClass'
  })
const inline = s => s.replace(/\$([^$]+)\$/g, (_, formula) => math(formula))
function parseSteps(source, { inlineRestrictions = false } = {}) {
  const restrictions = []
  return source
    .trim()
    .split(/^# /m)
    .slice(1)
    .map(block => {
      const [title, ...lines] = block.trim().split('\n')
      const body = lines
        .filter(Boolean)
        .map(line => {
          if (line.startsWith('~')) return signChart(line.slice(1))
          if (line.startsWith('&')) {
            const [inequality, ...guards] = line.slice(1).split('|')
            for (const guard of guards) {
              const rendered = math(guard, true)
              if (!restrictions.includes(rendered)) restrictions.push(rendered)
            }
            const system = [inequality, ...guards].join('\\\\[4pt]&')
            return `<div class="rational"><strong>М.Р.</strong>${math(`\\left\\{\\begin{aligned}&${system}\\end{aligned}\\right.`, true)}</div>`
          }
          if (line.startsWith('=\\deduce'))
            return `<div class="deduction">${math(line.slice(1), true)}</div>`
          if (line.startsWith('?')) {
            const condition = math(line.slice(1), true)
            restrictions.push(condition)
            return inlineRestrictions
              ? `<div class="guard"><strong>Огр.:</strong>${condition}</div>`
              : ''
          }
          if (line.startsWith('=')) return math(line.slice(1), true)
          if (line.startsWith('!')) {
            const answer = line.slice(1)
            const formula = answer.startsWith(String.raw`\begin{array}`)
              ? String.raw`{\def\arraystretch{1.55}` + answer + '}'
              : answer
            return `<div class="answer">Ответ <div>${math(formula)}</div></div>`
          }
          if (line === '@') return '<div class="plot"></div>'
          if (line === '@roots') return '<div class="plot" data-roots></div>'
          return `<p>${inline(line)}</p>`
        })
        .join('')
      return [inline(title), body, restrictions.join('')]
    })
}
function methods(problem, active = -1) {
  if (problem.solutions.length === 1) return ''
  return problem.solutions
    .map((_, i) => {
      const current = i === active ? 'aria-current="page"' : ''
      return `<a class="method" ${current} href="#/${problem.path}/${i + 1}">Способ ${['I', 'II', 'III', 'IV'][i] || i + 1}</a>`
    })
    .join('')
}
function renderCover(problem, svg) {
  if (problem.plot) return graph(svg, problem.plot)
  scene = problem.scene(0)
  ; [az, el] = scene.previewRotation || scene.rotation
  render(false, svg)
}

function renderHome() {
  document.title = 'Обзор задач · Математика'
  for (const [subjectId, subject] of subjects) {
    const [type, number, id] = subject.cover.split('/')
    const collection = collections.get(`${subjectId}/${type}/${number}`)
    renderCover(collection.problems.get(id), $(`.subjects a[href="#/${subjectId}"] svg`))
  }
}

function renderSubject({ subjectId, subject }) {
  document.title = `${subject.title} · Обзор задач`
  $('#subject h1').textContent = subject.title
  const groups = $('#collections')
  groups.replaceChildren()
  for (const type of subject.groups) {
    const group = document.createElement('section')
    const heading = document.createElement('h2')
    heading.textContent = collectionTypes[type].heading
    group.append(heading)
    const list = document.createElement('ul')
    const entries = [...collections.values()]
      .filter(item => item.subject === subjectId && item.type === type)
      .sort((a, b) => a.number - b.number)
    for (const item of entries) {
      const row = document.createElement('li')
      row.innerHTML = `<a href="#/${item.path}">
        <span>${item.label}</span><span>${item.title}</span><span aria-hidden="true">→</span>
      </a>`
      list.append(row)
    }
    if (entries.length) group.append(list)
    else group.insertAdjacentHTML('beforeend', '<p>Пока нет разборов.</p>')
    groups.append(group)
  }
}

function setBackLink(page, path, title) {
  const link = $(`#${page} .back`)
  link.href = `#/${path}`
  link.textContent = `← ${title}`
}

function downloadLink(collection, method, label, problem) {
  const file = presentationPath(collection, method, problem)
  return `<a class="download" download target="_blank" rel="noopener" href="${file}">${label} ↓</a>`
}

function renderCollection({ subjectId, subject, collection, variant }) {
  document.title = `${collection.label} · ${subject.title}`
  setBackLink('listing', subjectId, subject.title)
  const downloadable = presentationCollections.has(collection.path)
  const downloads = $('#downloads')
  if (!downloadable || subjectId === 'stereo') {
    downloads.innerHTML = ''
  } else if (collection.methodCount === 1) {
    downloads.innerHTML = downloadLink(collection, 0, 'Скачать презентацию', { variant })
  } else {
    downloads.innerHTML = `Скачать презентацию${variant ? ` (вариант ${variant})` : ''} ` +
      ['I', 'II']
        .map((label, method) => downloadLink(collection, method, `Способ ${label}`, { variant }))
        .join('')
  }
  $('#listing h1').textContent = `${collection.label}. ${collection.title}`
  $('#variants').innerHTML = [...collection.variants]
    .sort(([a], [b]) => Number(a) - Number(b))
    .map(
      ([number, path]) =>
        `<a href="#/${path}" ${number === variant ? 'aria-current="page"' : ''}>Вариант ${number}</a>`
    )
    .join('')
  const list = $('#catalog')
  list.replaceChildren()
  const problems = [...collection.problems.values()].sort((a, b) =>
    a.id.localeCompare(b.id, 'ru', { numeric: true })
  )
  for (const problem of problems) {
    if (problem.variant !== variant) continue
    const single = problem.solutions.length === 1
    const card = document.createElement(single ? 'a' : 'div')
    card.className = 'card'
    const href = `#/${problem.path}/1`
    const content = `
      <div class="row"><b>№ ${problem.id}${problem.starred ? '*' : ''}</b><small>${problem.source}</small></div>
      <svg aria-hidden="true"></svg><h2>${problem.title}</h2>`
    if (single) {
      card.href = href
      card.innerHTML = content
    } else {
      card.innerHTML = `<a class="open" href="${href}">${content}</a><div class="links">${methods(problem)}</div>`
    }
    if (downloadable && subjectId === 'stereo') {
      card.insertAdjacentHTML(
        'beforeend',
        `<div class="task-downloads">Скачать презентацию
        ${downloadLink(collection, 0, 'I', problem)} ${downloadLink(collection, 1, 'II', problem)}</div>`
      )
    }
    list.append(card)
    renderCover(problem, card.querySelector('svg'))
  }
}

function renderSolution({ subject, collection, problem, method }, initialStep) {
  const title = `№ ${problem.id}${problem.starred ? '*' : ''}. ${problem.title}`
  const work = problem.variant ? `${collection.label} · Вариант ${problem.variant}` : collection.label
  document.title = `${title} · ${work} · ${subject.title}`
  setBackLink('solution', collection.variants.get(problem.variant) || collection.path, work)
  $('#solution-downloads').innerHTML = presentationCollections.has(collection.path)
    ? downloadLink(
        collection,
        method,
        problem.variant ? `Скачать вариант ${problem.variant}` : 'Скачать презентацию',
        problem
      )
    : ''
  $('#solution h1').textContent = title
  $('#source').textContent = problem.source
  $('#solution nav').innerHTML = methods(problem, method)
  const data = parseSteps(problem.solutions[method])
  scene = problem.scene?.(method)
  if (scene) {
    $('#condition').innerHTML = inline(problem.question)
    if (data.length !== scene.plans.length) throw Error(`${title}: число шагов и чертежей не совпадает`)
    ; [az, el] = scene.rotation
  } else {
    $('#equation').innerHTML = inline(problem.question)
    stepRestrictions = data.map(([, , restrictions]) => restrictions)
  }
  const control = scene ? '<button onclick="toggle()">Скрыть</button>' : ''
  $('.proofs').innerHTML = data
    .map(
      ([heading, body], i) =>
        `<article hidden id="s${i}"><div class="row"><h2><b>${String(i + 1).padStart(2, '0')}</b>${heading}</h2>${control}</div>${body}</article>`
    )
    .join('')
  for (const plot of $$('.proofs .plot')) showGraph(plot, problem.plot)
  $('#steps').innerHTML = data
    .map((_, i) => `<button aria-label="Шаг ${i + 1}" onclick="select(${i})">${i + 1}</button>`)
    .join(' ')
  $('.board').classList.remove('flat')
  $('#switch').textContent = 'Плоский вид'
  select(Math.min(initialStep, data.length - 1))
}

let currentProblem
function route() {
  const page = resolvePage(location.hash)
  const { subjectId, subject, collection, problem, method } = page
  const initialStep = problem && problem === currentProblem ? step : 0
  currentProblem = problem
  const active = problem ? 'solution'
    : collection ? 'listing'
    : subject ? 'subject' : 'home'
  for (const section of $$('main > section')) section.hidden = section.id !== active
  document.body.classList.toggle('algebra', subjectId === 'algebra')
  document.body.classList.toggle('blue', !!problem && method === 1)

  if (problem) renderSolution(page, initialStep)
  else if (collection) renderCollection(page)
  else if (subject) renderSubject(page)
  else renderHome()
  scrollTo(0, 0)
}
window.onresize = () => {
  if (!$('#solution').hidden) draw()
}
window.onhashchange = route
route()
