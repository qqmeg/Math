function algebraExamVariant(variant) {
  const scores = [6, 6, 7, 7, 8, 8, 8, 8, 9, 9, 10, 10, 10, 11, 12, 12, 14, 15, 15, 15]
  return (id, title, question, plot, solution) => algebraExam8({
    id, title, question, plot, solutions: [solution], score: scores[id - 1],
    source: `Вариант ${variant} · ${scores[id - 1]} баллов`
  }, variant)
}

function examCurve(bounds, fn, description, { other, marks = [], ...options } = {}) {
  return comparison(bounds, fn, other, marks.map(x => [x, '']), description, options)
}

function examTrig(fn, description, other) {
  return examCurve([-Math.PI, Math.PI, -2.5, 2.5], fn, description, { other })
}

function examLevel(bounds, vertex, factor, level, description, domain = {}) {
  return { bounds, vertex, factor, level, description, points: [[vertex[0], '', 0, 0]], ...domain }
}

function examHalfLine(variant) {
  const first = variant === 1
  const slope = first ? -1 : 3
  return {
    description: 'Пересечения эллипса и луча на плоскости (x, y)',
    exclusion: first ? 'Вне ОДЗ: $x\\le0$ или $y\\le-5x$' : 'Вне ОДЗ: $x\\ge0$ или $y\\ge x$',
    slider: [-1.5, 1.5, .01],
    level: first ? -.5 : .5,
    draw(svg, a) {
      const { path, mark, finish } = examAxes(svg, 215, 112, 78, first ? 23 : 16)
      const allowed = (x, y) => first ? x > 0 && y > -5 * x : x < 0 && y < x
      const ellipse = Array.from({ length: 241 }, (_, i) => {
        const angle = Math.PI * i / 120
        const x = Math.cos(angle) - a
        return [x, slope * x + a + Math.sin(angle)]
      })
      path(ellipse)
      const end = first ? 3 : -3
      path([[0, 0], [end, end * slope]], 'var(--ink)')
      path([[0, 0], [-end, -end * slope]], excludedInk, '5 4')
      path([[0, 0], [end, first ? -5 * end : end]], excludedInk, '5 4')
      const radius = Math.sqrt(1 - a * a)
      if (Number.isFinite(radius)) {
        for (const x of new Set([-a - radius, -a + radius])) mark(x, slope * x, !allowed(x, slope * x))
      }
      mark(0, 0, true)
      finish(first ? { bands: [[-Infinity, 0]], below: x => -5 * x }
        : { bands: [[0, Infinity]], above: x => x })
    }
  }
}

function examProduct(variant) {
  const first = variant === 1
  const middle = first ? 1 : 1.5
  const height = first ? -1 : -.25
  const left = first ? 0 : 1
  const right = first ? 4 : 3
  const base = first ? 8 : 2
  const parabola = examLevel([-3, 6, -2, first ? 16 : 9], [middle, height], 1, base,
    'Уровень и две допустимые ветви', {
      holes: [left, right], excluded: x => x >= left && x <= right,
      region: { bands: [[left, right]] }, levelName: `${base}ᵃ`
    })
  return {
    description: parabola.description,
    slider: [-3, first ? 1.3 : 3, .05],
    level: 1,
    exclusion: `Вне ОДЗ: $x\\in[${left};${right}]$`,
    draw: (svg, a) => graph(svg, parabola, base ** a)
  }
}

function examProgression(base) {
  const min = 2 * base + 2
  return examLevel([-1, 5, -4, 5 * base + 23],
    [-base / 2, -2 - base ** 2 / 4], 1, min, 'Горизонтали пересекают правую ветвь при ъ ≥ 2', {
      horizontal: 'ъ', vertical: 'a', points: [[2, `(2; ${min})`, 38, 4]],
      region: { bands: [[-Infinity, 2]] }, excluded: x => x < 2,
      exclusion: 'Недостижимо: $ъ<2$', slider: [0, min + 16, .5]
    })
}
