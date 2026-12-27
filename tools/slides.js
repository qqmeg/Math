// One continuous, content-sized page per task. Reuse the site's SVG and TeX.
async function prepareSlide(path, method) {
  const { problem, collection } = resolvePage(`#/${path}/${method + 1}`)
  const steps = parseSteps(problem.solutions[method], { inlineRestrictions: true })
  scene = problem.scene?.(method)
  document.body.classList.toggle('blue', method === 1)
  const caption = [problem.variant ? `Вариант ${problem.variant}` : !scene && collection.label]
  if (collection.type === 'exams') caption.unshift(collection.label)
  if (problem.score) caption.push(`${problem.score} баллов`)
  if (collection.methodCount > 1) caption.push(`Способ ${method ? 'II' : 'I'}`)
  document.body.innerHTML = `<section class="sheet">
    <h1>№ ${problem.id}${problem.starred ? '*' : ''} <small>${caption.filter(Boolean).join(' · ')}</small></h1>
    <div class="question">${inline(problem.question)}</div>
    ${scene ? '<svg id="view"></svg>' : ''}
  </section>`
  const sheet = $('.sheet')
  if (scene) {
    ; [az, el] = scene.rotation
    step = 0
    visible = true
    focusLine = ''
    render(false)
  }
  for (const [i, [heading, body]] of steps.entries()) {
    if (scene) {
      step = i
      sheet.insertAdjacentHTML('beforeend', '<svg id="plane"></svg>')
      render(true)
      $('#plane').removeAttribute('id')
    }
    sheet.insertAdjacentHTML('beforeend', `<h2>${heading}</h2>${body}`)
  }
  for (const plot of $$('.plot')) {
    showGraph(plot, problem.plot)
    plot.querySelector('input')?.remove()
  }
  await document.fonts.ready
  for (const el of $$('.katex-display,.answer>div,.question,p,h2')) {
    let size = parseFloat(getComputedStyle(el).fontSize)
    while (el.scrollWidth > el.clientWidth + 1 && size > 11) el.style.fontSize = `${--size}px`
    if (el.scrollWidth > el.clientWidth + 1) throw Error(`${path}: ${el.textContent}`)
  }
  if (scene && $$('.sheet>svg polyline').length === 0) throw Error(`Нет чертежей: ${path}`)
  return sheet.offsetHeight
}
