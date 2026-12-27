const excludedInk = '#c57d7b'
// Rightmost sign and comparison, then ordered points: / pole, * even multiplicity.
function signChart(source) {
  const [rule, ...tokens] = source.trim().split(/\s+/)
  if (!/^[+-][<>]=?[apъ]?$/.test(rule)) throw Error(`Некорректное правило знаков: ${rule}`)

  const axis = rule.endsWith('p') ? 'p'
    : rule.endsWith('a') ? 'a'
    : rule.endsWith('ъ') ? 'ъ' : 'x'
  // :0 locates the origin among symbolic roots without splitting an interval.
  const origin = tokens.indexOf(':0')
  if (origin >= 0) tokens.splice(origin, 1)
  const points = tokens.map(t => ({
    label: t.replace(/^[/*]+/, ''),
    pole: t.startsWith('/'),
    even: t.includes('*')
  }))
  const n = points.length,
    width = 420,
    dx = 380 / (n + 1)
  const x = i => 20 + i * dx
  const zero = points.some(p => p.label === '0') ? -1
    : origin >= 0 ? origin
    : points.filter(p => p.label.startsWith('-') || p.label.startsWith('\\frac{-')).length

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
    if (i === zero) {
      const mid = (a + b) / 2
      marks += `<path d="M${mid} 46v10" stroke="#bccad1" stroke-width="1.5"/>
        <text x="${mid}" y="${sign > 0 ? 73 : 43}" fill="#bccad1">0</text>`
    }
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

  return `<div class="snake" role="img" aria-label="${axis}: ${rule.slice(1).replace(/[apъ]$/, '')} 0; ${description.join('; ')}">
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
function comparison(bounds, fn, other, points, description, domain = {}) {
  return { bounds, fn, other, points, description, ...domain }
}

function gridLines(width, height, left, top, x0, y0, dx, dy) {
  let d = ''
  for (let x = x0 - Math.floor((x0 - left) / dx) * dx; x <= width; x += dx)
    d += `M${x.toFixed(2)} ${top}V${height}`
  for (let y = y0 - Math.floor((y0 - top) / dy) * dy; y <= height; y += dy)
    d += `M${left} ${y.toFixed(2)}H${width}`
  return `<path d="${d}" fill="none" stroke="#a9c1cb" stroke-opacity=".14" stroke-width=".8"/>`
}

// Group opacity keeps overlapping exclusions equally dark.
function domainShade(X, Y, region, top = 6, bottom = 219) {
  if (!region) return ''
  const sx = X(1) - X(0)
  const clampX = x => Math.max(8, Math.min(422, X(x)))
  let fill = '', lines = ''
  for (const [a, b] of region.bands || []) {
    const x = clampX(a), width = clampX(b) - x
    if (width > 0) fill += `<rect x="${x}" y="${top}" width="${width}" height="${bottom - top}"/>`
  }
  for (const x of region.vertical || []) lines += `M${X(x)} ${top}V${bottom}`
  for (const y of region.horizontal || []) lines += `M8 ${Y(y)}H422`
  for (const side of ['above', 'below']) {
    const boundary = region[side]
    if (boundary === undefined) continue
    const edge = side === 'above' ? top : bottom
    let d = `M8 ${edge}`
    for (let px = 8; px <= 422; px += 2) {
      const y = typeof boundary === 'function' ? boundary((px - X(0)) / sx) : boundary
      d += `L${px} ${Math.max(top, Math.min(bottom, Y(y))).toFixed(2)}`
    }
    fill += `<path d="${d}L422 ${edge}Z"/>`
  }
  if (region.disk) {
    const [x, y, radius] = region.disk
    fill += `<ellipse cx="${X(x)}" cy="${Y(y)}" rx="${radius * sx}" ry="${radius * (Y(0) - Y(1))}"/>`
  }
  return `<g class="domain-shade" fill="${excludedInk}" opacity=".21">${fill}</g>
    <path d="${lines}" stroke="${excludedInk}" stroke-width="2.2" stroke-opacity=".85" stroke-dasharray="6 4"/>`
}

// Coordinates and tick labels use the same transform as the curves.
function graphPaper(X, Y, drawing, top = 6, bottom = 219) {
  const sx = X(1) - X(0)
  const sy = Y(0) - Y(1)
  const unit = scale => {
    const power = 10 ** Math.floor(Math.log10(20 / scale))
    return power * [1, 2, 5, 10].find(n => n * power * scale >= 19.99)
  }
  const ux = unit(sx)
  const uy = unit(sy)
  let ticks = ''
  let labels = ''
  const number = n => String(+n.toPrecision(5)).replace('.', ',').replace('-', '−')
  const dx = sx * ux
  const dy = sy * uy
  for (let i = Math.ceil((8 - X(0)) / dx); X(i * ux) <= 420; i++) {
    const x = X(i * ux).toFixed(2)
    ticks += `M${x} ${Y(0) - 3}v6`
    if (i % (dx < 34 && ux < 1 ? 2 : 1) === 0)
      labels += `<text x="${x}" y="${bottom + 19}" text-anchor="middle">${number(i * ux)}</text>`
  }
  for (let i = Math.ceil((Y(0) - bottom + 3) / dy); Y(i * uy) >= top + 3; i++) {
    const y = Y(i * uy)
    ticks += `M${X(0) - 3} ${y}h6`
    labels += `<text x="0" y="${y + 4}" text-anchor="end">${number(i * uy)}</text>`
  }
  return `<g class="graph-scale" fill="#9dabb3">${labels}</g>
    ${gridLines(422, bottom, 8, top, X(0), Y(0), dx, dy)}
    <path d="${ticks}" stroke="#82929b"/>
    <svg x="0" y="0" style="width:430px;height:${bottom + 6}px;overflow:hidden">${drawing}</svg>`
}

function graph(svg, plot, level = plot.level) {
  if (plot.draw) return plot.draw(svg, level)
  const {
    bounds: [left, right, low, high],
    factor
  } = plot
  const X = x => 12 + 406 * (x - left) / (right - left),
    Y = y => 211 - 196 * (y - low) / (high - low)
  const axes = '#84939b',
    curve = 'var(--green)',
    accent = 'var(--ink)'
  const excluded = (x, y, primary = true) => plot.excluded?.(x, y, primary, level)
  let region = typeof plot.region === 'function' ? plot.region(level) : plot.region
  if (!region && plot.excluded) {
    // On one-variable graphs a forbidden x interval spans the full height.
    const cuts = [left, ...(plot.holes || []).filter(x => x > left && x < right), right].sort((a, b) => a - b)
    const bands = []
    for (let i = 1; i < cuts.length; i++) {
      if (excluded((cuts[i - 1] + cuts[i]) / 2)) bands.push([cuts[i - 1], cuts[i]])
    }
    region = { bands, vertical: plot.holes }
  }
  let out = domainShade(X, Y, region)
  function line(x, y, u, v, color = axes, dash = '') {
    out += `<line x1="${X(x)}" y1="${Y(y)}" x2="${X(u)}" y2="${Y(v)}" stroke="${color}" stroke-width="${color === accent ? 1.8 : 1}" stroke-dasharray="${dash}"/>`
  }
  function label(x, y, text, color, dx = 0, dy = 0) {
    out += `<text x="${X(x) + dx}" y="${Y(y) + dy}" fill="${color}" text-anchor="middle">${text}</text>`
  }
  function point(x, y, color, open = false) {
    if (open || excluded(x, y)) {
      color = excludedInk
      open = true
    }
    out += `<circle cx="${X(x)}" cy="${Y(y)}" r="3.8" fill="${open ? '#191f23' : color}"${open ? ` stroke="${color}" stroke-width="2"` : ''}/>`
  }
  function holes(fn) {
    for (const x of plot.holes || []) {
      const y = fn(x)
      if (x >= left && x <= right && y >= low && y <= high) point(x, y, excludedInk, true)
    }
  }
  svg.setAttribute('viewBox', '-34 0 470 246')
  line(left, 0, right, 0); line(0, low, 0, high)
  out += `<path d="M411 ${Y(0) - 4}l7 4 -7 4 M${X(0) - 4} 22l4 -7 4 7" stroke="${axes}" fill="none"/>`
  label(right, 0, plot.horizontal || 'x', ink, -6, -10)
  label(0, high, plot.vertical || 'y', ink, -13, 8)
  if (plot.fn) {
    if (plot.diagonal) line(left, left, right, right, axes, '5 5')
    for (const fn of [plot.fn, plot.other]) {
      if (!fn) continue
      let path = '', excludedPath = '', join = false
      let previous = ''
      for (let i = 0; i <= 600; i++) {
        const x = left + (right - left) * i / 600,
          y = fn(x)
        if (!Number.isFinite(y) || y < low || y > high) {
          join = false; continue
        }
        const point = X(x).toFixed(2) + ' ' + Y(y).toFixed(2)
        path += (join ? 'L' : 'M') + point
        if (join && excluded(x, y, fn === plot.fn)) excludedPath += `M${previous}L${point}`
        previous = point
        join = true
      }
      out += `<path d="${path}" fill="none" stroke="${fn === plot.fn ? curve : accent}" stroke-width="2.4"/>`
      if (excludedPath) out += `<path d="${excludedPath}" fill="none" stroke="${excludedInk}" stroke-width="2.8"/>`
      holes(fn)
    }
    for (const [x, text, dx = 0, dy = 20, open] of plot.points) {
      const y = plot.fn(x)
      if (text && y !== 0) line(x, 0, x, y, axes, '4 4')
      point(x, y, curve, open)
      label(x, y, text, ink, dx, dy)
    }
    svg.innerHTML = graphPaper(X, Y, out)
    return
  }
  const [h, k] = plot.vertex
  const f = x => factor * (x - h) ** 2 + k
  for (const x of plot.guides || []) line(x, 0, x, f(x), axes, '4 4')
  if (plot.axis) line(h, low, h, high, axes, '4 4')
  const span = Math.sqrt(((factor > 0 ? high : low) - k) / factor)
  out += `<path d="M${X(h - span)} ${Y(f(h - span))} Q${X(h)} ${Y(2 * k - f(h - span))} ${X(h + span)} ${Y(f(h + span))}" fill="none" stroke="${curve}" stroke-width="2.6"/>`
  if (plot.excluded) {
    let path = '', join = false
    for (let i = 0; i <= 600; i++) {
      const x = h - span + 2 * span * i / 600
      if (!excluded(x, f(x))) {
        join = false
        continue
      }
      path += `${join ? 'L' : 'M'}${X(x).toFixed(2)} ${Y(f(x)).toFixed(2)}`
      join = true
    }
    out += `<path d="${path}" fill="none" stroke="${excludedInk}" stroke-width="2.9"/>`
    holes(f)
  }
  for (const [x, text, dx, dy] of plot.points) {
    point(x, f(x), curve)
    label(x, f(x), text, ink, dx, dy)
  }
  for (const y of plot.both ? [level, -level] : [level]) {
    line(left, y, right, y, accent)
    label(left, y, plot.levelName || (plot.slider ? 'a' : String(y).replace('-', '−')), accent, 17, y > 0 ? -7 : 17)
    const square = (y - k) / factor
    if (square >= 0)
      for (const x of [h - Math.sqrt(square), h + Math.sqrt(square)]) {
        if (x >= left && x <= right) point(x, y, accent)
      }
  }
  svg.innerHTML = graphPaper(X, Y, out)
}
// Compare the same quadratic at several parameter values on one set of axes.
function rootDiagram({ bounds, interval, examples, axis = 'x', description, excludedLeft = false }) {
  const [left, right, bottom, top] = bounds
  const [start, end = right] = interval
  const X = x => 12 + 398 * (x - left) / (right - left)
  const Y = y => 210 - 166 * (y - bottom) / (top - bottom)
  const colors = ['#b2c1ca', 'var(--green)', 'var(--ink)']
  const dashes = ['6 4', 'none', '2 4']
  const shade = excludedLeft ? domainShade(X, Y, { bands: [[-Infinity, start]] }, 40, 214) : ''
  let svg = `${shade}<rect x="${X(start)}" y="40" width="${X(end) - X(start)}" height="174" fill="var(--green)" opacity=".09"/>
    <path d="M8 ${Y(0)}H418l-7-4m7 4-7 4 M${X(0)} 40V214" fill="none" stroke="#84939b"/>
    <text x="414" y="${Y(0) + 22}" fill="var(--ink)">${axis}</text>`

  for (const x of interval) {
    svg += `<path d="M${X(x)} 40V214" stroke="var(--green)" stroke-dasharray="4 4"/>
      <text x="${X(x) + 10}" y="209" text-anchor="start" fill="var(--green)">${x}</text>`
  }

  for (const [i, [a, b, c, d]] of examples.entries()) {
    // b*x² + c*x + d, with b > 0. Clip each parabola at the top of the plot.
    const h = -c / (2 * b)
    const k = d - b * h * h
    const span = Math.sqrt((top - k) / b)
    const stroke = `stroke="${colors[i]}" stroke-width="2.4" stroke-dasharray="${dashes[i]}"`
    const offset = 14 + i * 139
    svg += `<path d="M${offset} 18h32" ${stroke}/>
      <text x="${offset + 39}" y="24" fill="${colors[i]}">a = ${String(a).replace('.', ',')}</text>`
    const arc = (u, v, color) => {
      if (u >= v) return ''
      const y = x => b * (x - h) ** 2 + k
      const control = k + b * (u - h) * (v - h)
      return `<path d="M${X(u)} ${Y(y(u))} Q${X((u + v) / 2)} ${Y(control)} ${X(v)} ${Y(y(v))}" fill="none" stroke="${color}" stroke-width="2.4" stroke-dasharray="${dashes[i]}"/>`
    }
    const split = excludedLeft ? Math.max(h - span, Math.min(start, h + span)) : h - span
    svg += arc(h - span, split, excludedInk) + arc(split, h + span, colors[i])
    const radius = Math.sqrt(-k / b)
    for (const x of new Set([h - radius, h + radius])) {
      if (x >= left && x <= right) {
        const open = excludedLeft && x <= start
        svg += `<circle cx="${X(x)}" cy="${Y(0)}" r="4" fill="${open ? '#191f23' : colors[i]}" stroke="${open ? excludedInk : '#191f23'}" stroke-width="${open ? 2 : 1}"/>`
      }
    }
  }
  return `<svg viewBox="-34 0 470 242" role="img" aria-label="${description}">${graphPaper(X, Y, svg, 40, 214)}</svg>`
}

function showGraph(container, plot) {
  if (container.hasAttribute('data-roots')) {
    container.innerHTML = rootDiagram(plot.roots)
    return
  }
  container.innerHTML = `<svg role="img" aria-label="${plot.description}"></svg>`
  const svg = container.firstElementChild
  if (plot.exclusion) {
    container.insertAdjacentHTML('beforeend', `<div class="excluded-key">${inline(plot.exclusion)}</div>`)
  }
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
