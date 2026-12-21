// Rightmost sign and comparison, then ordered points: / pole, * even multiplicity.
function signChart(source) {
  const [rule, ...tokens] = source.trim().split(/\s+/)
  if (!/^[+-][<>]=?[ap]?$/.test(rule)) throw Error(`Некорректное правило знаков: ${rule}`)

  const axis = rule.endsWith('p') ? 'p'
    : rule.endsWith('a') ? 'a' : 'x'
  const points = tokens.map(t => ({
    label: t.replace(/^[/*]+/, ''),
    pole: t.startsWith('/'),
    even: t.includes('*')
  }))
  const n = points.length,
    width = 420,
    dx = 380 / (n + 1)
  const x = i => 20 + i * dx

  let sign = rule[0] === '+' ? 1 : -1
  let curves = '',
    marks = '',
    labels = '',
    description = []

  for (let i = n; i >= 0; i--) {
    const a = x(i),
      b = x(i + 1),
      y = 51 - sign * 33
    const picked = sign === (rule[1] === '>' ? 1 : -1)
    const color = picked ? 'var(--green)' : '#8c9da7'

    if (picked)
      curves += `<rect x="${a}" y="46" width="${dx}" height="10" rx="4" fill="${color}" opacity=".28"/>`
    curves += `<path d="M${a} ${i ? 51 : y} C${a + dx * .32} ${y} ${b - dx * .32} ${y} ${b} ${i === n ? y : 51}" stroke="${color}" stroke-width="${picked ? 3 : 2}"/>
    <text x="${(a + b) / 2}" y="${sign > 0 ? 17 : 93}" fill="${color}">${sign > 0 ? '+' : '−'}</text>`
    description.unshift(`${sign > 0 ? 'плюс' : 'минус'}${picked ? ' выбран' : ''}`)
    if (!i) break

    const { label, pole, even } = points[i - 1]
    const closed = !pole && rule.includes('=')
    if (even) marks += `<path d="M${a} 51v-42l14 4-14 5" stroke="var(--green)" stroke-width="2"/>`
    marks += `<circle cx="${a}" cy="51" r="4.6" stroke="var(--ink)" stroke-width="2" fill="${closed ? 'var(--green)' : '#171e22'}"/>`
    labels += `<span style="left:${100 * a / width}%">${math(label.replaceAll('\\frac', '\\dfrac'))}</span>`
    description.unshift(
      `${label} ${closed ? 'включена' : 'исключена'}${even ? ', чётная кратность' : ''}`
    )
    if (!even) sign = -sign
  }

  return `<div class="snake" role="img" aria-label="${axis}: ${rule.slice(1).replace(/[ap]$/, '')} 0; ${description.join('; ')}">
 <svg viewBox="0 0 420 104" fill="none"><path d="M5 51H412l-9-5m9 5-9 5" stroke="#bccad1" stroke-width="1.5"/>
 <text x="410" y="73" fill="var(--ink)">${axis}</text>${curves}${marks}</svg>${labels}</div>`
}

function testVariant(register, variant) {
  return (id, title, question, plot, first, second, check) =>
    register(
      {
        id,
        title,
        source: `Вариант ${variant} · 2 балла`,
        question: `$\\displaystyle ${question}$`,
        plot,
        solutions: [first, second].map(solution => `${solution}\n# Пересечение с ОДЗ\n${check}`)
      },
      variant
    )
}

// Comparison curves for static covers and steps marked with @.
function comparison(bounds, fn, other, points, description) {
  return { bounds, fn, other, points, description }
}
function graph(svg, plot, level = plot.level) {
  const {
    bounds: [left, right, low, high],
    factor
  } = plot
  const X = x => 12 + 406 * (x - left) / (right - left),
    Y = y => 211 - 196 * (y - low) / (high - low)
  const axes = '#84939b',
    curve = 'var(--green)',
    accent = 'var(--ink)'
  let out = ''
  function line(x, y, u, v, color = axes, dash = '') {
    out += `<line x1="${X(x)}" y1="${Y(y)}" x2="${X(u)}" y2="${Y(v)}" stroke="${color}" stroke-width="${color === accent ? 1.8 : 1}" stroke-dasharray="${dash}"/>`
  }
  function label(x, y, text, color, dx = 0, dy = 0) {
    out += `<text x="${X(x) + dx}" y="${Y(y) + dy}" fill="${color}" text-anchor="middle">${text}</text>`
  }
  function point(x, y, color, open = false) {
    out += `<circle cx="${X(x)}" cy="${Y(y)}" r="3.8" fill="${open ? '#191f23' : color}"${open ? ` stroke="${color}" stroke-width="2"` : ''}/>`
  }
  svg.setAttribute('viewBox', '0 0 430 226')
  line(left, 0, right, 0); line(0, low, 0, high)
  out += `<path d="M411 ${Y(0) - 4}l7 4 -7 4 M${X(0) - 4} 22l4 -7 4 7" stroke="${axes}" fill="none"/>`
  label(right, 0, 'x', ink, -6, -10); label(0, high, 'y', ink, -13, 8)
  if (plot.fn) {
    for (const fn of [plot.fn, plot.other]) {
      if (!fn) continue
      let path = '',
        join = false
      for (let i = 0; i <= 600; i++) {
        const x = left + (right - left) * i / 600,
          y = fn(x)
        if (!Number.isFinite(y) || y < low || y > high) {
          join = false; continue
        }
        path += (join ? 'L' : 'M') + X(x).toFixed(2) + ' ' + Y(y).toFixed(2)
        join = true
      }
      out += `<path d="${path}" fill="none" stroke="${fn === plot.fn ? curve : accent}" stroke-width="2.4"/>`
    }
    for (const [x, text, dx = 0, dy = 20, open] of plot.points) {
      const y = plot.fn(x)
      if (y !== 0) line(x, 0, x, y, axes, '4 4')
      point(x, y, curve, open)
      label(x, y, text, ink, dx, dy)
    }
    svg.innerHTML = out
    return
  }
  const [h, k] = plot.vertex
  const f = x => factor * (x - h) ** 2 + k
  for (const x of plot.guides || []) line(x, 0, x, f(x), axes, '4 4')
  if (plot.axis) line(h, low, h, high, axes, '4 4')
  const span = Math.sqrt(((factor > 0 ? high : low) - k) / factor)
  out += `<path d="M${X(h - span)} ${Y(f(h - span))} Q${X(h)} ${Y(2 * k - f(h - span))} ${X(h + span)} ${Y(f(h + span))}" fill="none" stroke="${curve}" stroke-width="2.6"/>`
  for (const [x, text, dx, dy] of plot.points) {
    point(x, f(x), curve)
    label(x, f(x), text, ink, dx, dy)
  }
  for (const y of plot.both ? [level, -level] : [level]) {
    line(left, y, right, y, accent)
    label(left, y, plot.slider ? 'a' : String(y).replace('-', '−'), accent, 17, y > 0 ? -7 : 17)
    const square = (y - k) / factor
    if (square >= 0)
      for (const x of [h - Math.sqrt(square), h + Math.sqrt(square)]) {
        if (x >= left && x <= right) point(x, y, accent)
      }
  }
  svg.innerHTML = out
}
// Compare the same quadratic at several parameter values on one set of axes.
function rootDiagram({ bounds, interval, examples, axis = 'x', description }) {
  const [left, right, bottom, top] = bounds
  const [start, end = right] = interval
  const X = x => 12 + 398 * (x - left) / (right - left)
  const Y = y => 210 - 166 * (y - bottom) / (top - bottom)
  const colors = ['#b2c1ca', 'var(--green)', 'var(--ink)']
  const dashes = ['6 4', 'none', '2 4']
  let svg = `<svg viewBox="0 0 430 232" role="img" aria-label="${description}">
    <rect x="${X(start)}" y="40" width="${X(end) - X(start)}" height="174" fill="var(--green)" opacity=".09"/>
    <path d="M8 ${Y(0)}H418l-7-4m7 4-7 4 M${X(0)} 40V214" fill="none" stroke="#84939b"/>
    <text x="414" y="${Y(0) + 22}" fill="var(--ink)">${axis}</text>`

  for (const x of interval) {
    svg += `<path d="M${X(x)} 40V214" stroke="var(--green)" stroke-dasharray="4 4"/>
      <text x="${X(x)}" y="229" text-anchor="middle" fill="var(--green)">${x}</text>`
  }

  for (const [i, [a, b, c, d]] of examples.entries()) {
    // b*x² + c*x + d, with b > 0. Clip each parabola at the top of the plot.
    const h = -c / (2 * b)
    const k = d - b * h * h
    const span = Math.sqrt((top - k) / b)
    const stroke = `stroke="${colors[i]}" stroke-width="2.4" stroke-dasharray="${dashes[i]}"`
    const offset = 14 + i * 139
    svg += `<path d="M${offset} 18h32" ${stroke}/>
      <text x="${offset + 39}" y="24" fill="${colors[i]}">a = ${String(a).replace('.', ',')}</text>
      <path d="M${X(h - span)} ${Y(top)} Q${X(h)} ${Y(2 * k - top)} ${X(h + span)} ${Y(top)}" fill="none" ${stroke}/>`
    const radius = Math.sqrt(-k / b)
    for (const x of new Set([h - radius, h + radius])) {
      if (x >= left && x <= right) {
        svg += `<circle cx="${X(x)}" cy="${Y(0)}" r="4" fill="${colors[i]}" stroke="#191f23"/>`
      }
    }
  }
  return svg + '</svg>'
}

function showGraph(container, plot) {
  if (container.hasAttribute('data-roots')) {
    container.innerHTML = rootDiagram(plot.roots)
    return
  }
  container.innerHTML = `<svg role="img" aria-label="${plot.description}"></svg>`
  const svg = container.firstElementChild
  if (!plot.slider) return graph(svg, plot)
  const [min, max, step] = plot.slider
  container.insertAdjacentHTML(
    'beforeend',
    `<label><output></output><input aria-label="Параметр a" type="range" min="${min}" max="${max}" step="${step}" value="${plot.level}"></label>`
  )
  const input = container.querySelector('input')
  input.oninput = () => {
    container.querySelector('output').textContent = `a = ${input.value.replace('.', ',')}`
    graph(svg, plot, input.valueAsNumber)
  }
  input.oninput()
}
