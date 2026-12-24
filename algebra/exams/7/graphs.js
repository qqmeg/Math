// One file per problem: the two variants use related constructions.
function exam7(variant, id, score, title, condition, plot, solution) {
  algebraExam7({
    id, title, plot, solutions: [solution], starred: id === 4,
    source: `Вариант ${variant}${score ? ` · ${score} балла` : ''}`,
    question: `Найдите все значения параметра $a$, при каждом из которых ${condition}`
  }, variant)
}

function examAxes(svg, x0, y0, sx, sy, vertical = 'y', horizontal = 'x') {
  const X = x => x0 + sx * x
  const Y = y => y0 - sy * y
  const accent = 'var(--green)'
  const gray = '#8999a3'
  svg.setAttribute('viewBox', '-34 0 470 246')
  let html = ''
  function path(points, color = accent, dash = '') {
    const coords = points.map(([x, y]) => `${X(x)},${Y(y)}`).join(' ')
    html += `<polyline points="${coords}" fill="none" stroke="${color}" stroke-width="${color === excludedInk ? 2.6 : 2}" stroke-dasharray="${dash}"/>`
  }
  function label(x, y, text, dx = 0, dy = 0) {
    html += `<text x="${X(x) + dx}" y="${Y(y) + dy}" fill="var(--ink)" text-anchor="middle" font-size="14">${text}</text>`
  }
  function mark(x, y, open = false, color = open ? excludedInk : accent) {
    html += `<circle cx="${X(x)}" cy="${Y(y)}" r="4" fill="${open ? '#191f23' : color}" stroke="${color}" stroke-width="1.8"/>`
  }
  function arc(x, y, r, upper = false) {
    html += `<path d="M${X(x - r)} ${Y(y)}a${r * sx} ${r * sy} 0 0 1 ${2 * r * sx} 0${upper ? '' : `a${r * sx} ${r * sy} 0 0 1 ${-2 * r * sx} 0`}" stroke="${accent}" stroke-width="2.4" fill="none"/>`
  }
  html += `<path d="M8 ${y0}H420l-7-4m7 4-7 4 M${x0} 218V8l-4 7m4-7 4 7" stroke="${gray}" fill="none"/>`
  label(0, 0, horizontal, 410 - x0, -9)
  label(0, 0, vertical, 12, 19 - y0)
  function finish(region) {
    svg.innerHTML = graphPaper(X, Y, domainShade(X, Y, region) + html)
  }
  return { path, label, mark, arc, finish }
}

function pencilPlot(sign) {
  return {
    description: 'Прямая через фиксированную точку и окружность с выколотыми точками',
    exclusion: sign > 0
      ? 'Вне ОДЗ: $y\\le-1$, $y=0$ или $(x-2)^2+(y-1)^2\\le4$'
      : 'Вне ОДЗ: $y\\ge1$, $y=0$ или $(x-2)^2+(y+1)^2\\le4$',
    slider: sign > 0 ? [-6, 0, .05] : [0, 6, .05],
    level: -2 * sign,
    draw(svg, a) {
      const { path, label, mark, arc, finish } = examAxes(svg, 153, sign > 0 ? 162 : 64, 28, 28)
      const y = x => a * (x + 1) + 5 * sign
      path([[-4, -sign], [9, -sign]], '#8999a3', '5 5')
      arc(2, sign, Math.sqrt(5))
      const cap = Array.from({ length: 51 }, (_, i) => {
        const x = 1 + i / 25
        return [x, sign * (1 - Math.sqrt(5 - (x - 2) ** 2))]
      })
      path(cap, excludedInk)
      const boundary = a ? -6 * sign / a - 1 : 10
      path([[-5, y(-5)], [boundary, y(boundary)]], 'var(--ink)')
      if (boundary < 10) path([[boundary, y(boundary)], [10, y(10)]], excludedInk, '4 4')
      mark(-1, 5 * sign, false, 'var(--ink)')
      label(-1, 5 * sign, sign > 0 ? '(−1; 5)' : '(−1; −5)', -36, 5)
      mark(2, sign)
      label(2, sign, sign > 0 ? '(2; 1)' : '(2; −1)', 32, 4)
      for (const x of [0, 4, 1, 3]) {
        const h = x === 0 || x === 4 ? 0 : -sign
        mark(x, h, true)
        const offset = x === 1 && sign < 0 ? -56 : x < 2 ? -27 : 27
        label(x, h, `(${x}; ${h})`, offset, 16 * sign + 4)
      }
      const b = sign * a
      const d = 5 * (1 + b * b) - (3 * b + 4) ** 2
      if (d >= -1e-9) {
        for (const side of [-1, 1]) {
          const x = (2 - b * (b + 4) + side * Math.sqrt(Math.max(0, d))) / (1 + b * b)
          const valid = sign * y(x) > -1 + 1e-8 && Math.abs(y(x)) > 1e-8
          if (valid) mark(x, y(x), false, 'var(--ink)')
          else mark(x, y(x), true)
        }
      }
      finish({
        [sign > 0 ? 'below' : 'above']: -sign,
        horizontal: [0],
        disk: [2, sign, 2]
      })
    }
  }
}

function parameterPlot(variant) {
  const first = variant === 1
  const singleLog = variant === 2
  const q = x => singleLog ? x * (x + 7)
    : first ? 7 - (x - 1) ** 2 : (x + 3) ** 2 - 15
  const l = x => singleLog ? 2 * x - 4
    : first ? 6 - 3 * x : x - 6
  const [left, right] = singleLog ? [-5, 0] : first ? [-1, 6] : [-6, 1]
  const [u, v] = first ? [2, 3] : [-3, -2]
  return {
    description: 'Допустимые части параболы и прямой на плоскости (x, a)',
    exclusion: singleLog ? 'Вне ОДЗ: $2x-a\\le0$' : 'Вне ОДЗ: один из аргументов $\\le0$',
    slider: singleLog ? [-14, 1, .25] : first ? [-19, 8, .25] : [-16, 2, .25],
    level: singleLog ? -9 : first ? 2 : -8.5,
    draw(svg, a) {
      const { path, label, mark, finish } = examAxes(svg, first ? 128 : 299, first ? 74 : 42, 34, first ? 7 : 10, 'a')
      for (const [start, end, color] of [[-10, left, excludedInk], [left, right], [right, 10, excludedInk]]) {
        path(Array.from({ length: (end - start) * 20 + 1 }, (_, i) => {
          const x = start + i / 20
          return [x, q(x)]
        }), color)
      }
      path([[-10, l(-10)], [10, l(10)]], 'var(--ink)')
      if (!singleLog) {
        path([[u, l(u)], [v, l(v)]], excludedInk)
        for (const x of [u, v]) mark(x, l(x), true)
      }
      path([[-10, a], [10, a]], '#adbcc4', '5 4')
      for (const x of [left, right]) mark(x, q(x), true)
      for (const x of singleLog ? [-4, -1] : [0, first ? 5 : -5]) {
        mark(x, q(x))
        label(x, q(x), `(${x}; ${q(x)})`, x > 0 || (singleLog && x === -1) ? 36 : -35, -7)
      }
      const h = singleLog ? -3.5 : first ? 1 : -3
      const radius = Math.sqrt(first ? 7 - a : a - q(h))
      for (const x of [h - radius, h + radius]) {
        if (x > left && x < right) mark(x, a, false, 'var(--ink)')
      }
      const x = singleLog ? (a + 4) / 2 : first ? (6 - a) / 3 : a + 6
      if (singleLog || x < u || x > v) mark(x, a, false, 'var(--ink)')
      if (singleLog) finish({ above: x => 2 * x })
      else if (first) finish({ below: x => Math.max(2 * x - x * x, -3 * x) })
      else finish({ above: x => Math.min(x * x + 6 * x, x) })
    }
  }
}

function basePlot(svg) {
  const { path, label, mark, finish } = examAxes(svg, 71, 165, 52, 26, 'x + a', 'a')
  path([[-1, -4], [1, 0]], excludedInk)
  path([[1, 0], [4, 6]])
  path([[-1, 6], [5, 0]], 'var(--ink)')
  path([[5, 0], [7, -2]], excludedInk)
  path([[-1, 1], [6.5, 1]], '#8999a3', '4 4')
  for (const [x, y, text] of [[1, 0, '1'], [1.5, 1, '3/2'], [4, 1, '4'], [5, 0, '5']]) {
    mark(x, y, true)
    label(x, y, text, y ? -12 : 0, y ? -9 : 20)
  }
  mark(7 / 3, 8 / 3)
  label(7 / 3, 8 / 3, '7/3', 0, 25)
  finish({ below: 0, horizontal: [1] })
}

function roofPlot(b, square) {
  const r = Math.sqrt(square)
  return {
    description: 'Верхняя полуокружность и ломаная с вершиной на оси ординат',
    exclusion: `Вне ОДЗ: $(x-a)^2>${square}$`,
    slider: [-b, b, .01],
    level: b === 3 ? .7 : 2.92,
    draw(svg, a) {
      const scale = Math.min(174 / Math.max(b, r), 193 / (r + Math.abs(a) + .4))
      const { arc, path, mark, label, finish } = examAxes(svg, 215, 198, scale, scale)
      arc(a, 0, r, true)
      path([[-b, 0], [0, b], [b, 0]], 'var(--ink)')
      for (const sign of [-1, 1]) {
        const end = r + sign * a
        if (end < b) path([[sign * end, b - end], [sign * b, 0]], excludedInk)
      }
      label(-b, 0, `A (−${b}; 0)`, -12, 20)
      label(b, 0, `C (${b}; 0)`, 12, 20)
      label(0, b, `B (0; ${b})`, -39, -5)
      mark(a, 0)
      label(a, 0, 'O', 0, -10)
      for (const sign of [-1, 1]) {
        const d = 2 * square - (b - sign * a) ** 2
        if (d < 0) continue
        for (const delta of [-Math.sqrt(d), Math.sqrt(d)]) {
          const u = (b + sign * a + delta) / 2
          if (u >= 0 && u <= b) mark(sign * u, b - u)
        }
      }
      finish({ bands: [[-Infinity, a - r], [a + r, Infinity]] })
    }
  }
}
