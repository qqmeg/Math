const $ = s => document.querySelector(s),
  $$ = s => [...document.querySelectorAll(s)]
const add = (a, b) => a.map((x, i) => x + b[i]),
  sub = (a, b) => a.map((x, i) => x - b[i]),
  mul = (a, k) => a.map(x => k * x)
const dot = (a, b) => a.reduce((s, x, i) => s + x * b[i], 0),
  unit = a => mul(a, 1 / Math.sqrt(dot(a, a)))
const at = (a, b, k = .5) => add(a, mul(sub(b, a), k))
const foot = (a, b, c) => at(b, c, dot(sub(a, b), sub(c, b)) / dot(sub(c, b), sub(c, b)))
const cross = ([a, b, c], [x, y, z]) => [b * z - c * y, c * x - a * z, a * y - b * x]
const ink = '#d2dce3',
  muted = '#809099',
  orange = 'var(--construction,#f2ac6c)',
  green = 'var(--green)'
let scene,
  step = 0,
  visible = true,
  az,
  el,
  focusLine = ''
// A construction layer contains filled polygons, solid and dashed chains, then labels.
const layer = (fill = '', solid = '', dash = '', labels = '', right = '', angles = []) => ({
  fill,
  solid,
  dash,
  labels,
  right,
  angles
})
const chains = s => s.split(' ').filter(Boolean)
const letters = s => [...new Set(s.replaceAll(' ', ''))]
let showMarks = true
function toggleMarks() {
  showMarks = !showMarks
  for (const b of $$('.marks')) {
    b.textContent = showMarks ? 'Скрыть пометки' : 'Показать пометки'
    b.setAttribute('aria-pressed', showMarks)
  }
  draw()
}
function render(flat, preview) {
  const svg = preview || $(flat ? '#plane' : '#view')
  const {
    points,
    edges,
    faces,
    cut = '',
    plans,
    stretch = [1, 1, 1],
    projection,
    extraLabels = '',
    outside = {}
  } = scene
  const marks = showMarks && !preview
  const w = preview ? 430 : svg.clientWidth,
    h = preview ? 226 : svg.clientHeight
  if (!w || !h) return
  svg.setAttribute('viewBox', `0 0 ${w} ${h}`)
  const [, , basis, main, inset] = plans[preview ? 0 : step],
    g = preview ? layer()
      : flat ? inset
      : visible ? main : layer()
  const v = (a, b) => sub(points[b], points[a])
  let x, y
  if (flat) {
    const [a, b, c] = basis
    x = unit(v(a, b)); y = mul(unit(cross(cross(x, v(a, c)), x)), -1)
  } else {
    x = [Math.cos(az), Math.sin(az), 0]
    y = [-Math.sin(az) * Math.sin(el), Math.cos(az) * Math.sin(el), -Math.cos(el)]
  }
  const camera = cross(y, x)
  const picked = !preview && !flat && visible ? focusLine : ''
  const labels = letters(picked + (flat ? '' : edges + cut + extraLabels) + g.labels)
  const keys = letters(labels.join('') + g.solid + g.dash + g.fill)
  const pos = {},
    world = {}
  // Compress only the spatial sketch; plane views use the original coordinates.
  keys.forEach(k => {
    world[k] = flat ? points[k] : points[k].map((n, i) => n * stretch[i])
    pos[k] = [dot(world[k], x), dot(world[k], y)]
  })
  const bounds = [0, 1].map(i => {
    let a = keys.map(k => pos[k][i]); return [Math.min(...a), Math.max(...a)]
  })
  const scale = Math.min(
    ...bounds.map(([lo, hi], i) => ((i ? h : w) - (i ? 57 : 72)) / Math.max(hi - lo, .0001))
  )
  keys.forEach(
    k => pos[k] = pos[k].map((z, i) => (i ? h : w) / 2 + scale * (z - (bounds[i][0] + bounds[i][1]) / 2)))
 let out = ''
  const segments = []
  // Each face bounds the ray toward the viewer. A point is hidden when the
  // ray meets the solid's interior. Clip these bounds along each segment.
  const center = flat
    ? null
    : mul(
        letters(edges).reduce((a, k) => add(a, world[k]), [0, 0, 0]),
        1 / letters(edges).length
      )
  const planes = flat
    ? []
    : faces.map(([a, b, c]) => {
        const origin = world[a]
        let n = unit(cross(sub(world[b], origin), sub(world[c], origin)))
        if (dot(n, sub(origin, center)) < 0) n = mul(n, -1)
        return { origin, n, facing: dot(n, camera) }
      })
  function hiddenInterval(i, j) {
    let lo = 0,
      hi = 1
    const bottom = [[0, 0]],
      top = []
    // Restrict the hidden subinterval to where a linear function is positive.
    function clip(a, b) {
      if (a <= 0 && b <= 0) {
        hi = -1; return
      }
      if (a <= 0) lo = Math.max(lo, a / (a - b))
      if (b <= 0) hi = Math.min(hi, a / (a - b))
    }
    for (const { origin, n, facing } of planes) {
      const d = [i, j].map(k => dot(n, sub(origin, world[k])) - 1e-6)
      if (Math.abs(facing) < 1e-8) clip(...d)
      else (facing > 0 ? top : bottom).push(mul(d, 1 / facing))
    }
    for (const a of top) for (const b of bottom) clip(...sub(a, b))
    return [lo, hi]
  }
  function spatialLine(i, j, color, width) {
    const [lo, hi] = hiddenInterval(i, j)
    const p = pos[i],
      q = pos[j]
    if (hi - lo < 1e-5) {
      path([p, q], color, width); return
    }
    const a = at(p, q, lo),
      b = at(p, q, hi)
    if (lo > 1e-5) path([p, a], color, width)
    path([a, b], color === ink ? muted : color, width * .85, true)
    if (hi < .99999) path([b, q], color, width)
  }
  function path(ps, color, width = 1.6, dash = false) {
    out += `<polyline points="${ps.join(' ')}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round" ${dash ? 'stroke-dasharray="5 5"' : ''}/>`
  }
  function lines(s, color, width, dash = false) {
    for (const seq of chains(s)) {
      const ps = [...seq].map(k => pos[k])
      if (flat) path(ps, color, width, dash)
      else for (let i = 1; i < seq.length; i++) spatialLine(seq[i - 1], seq[i], color, width)
      ps.slice(1).forEach((b, i) => segments.push([ps[i], b]))
    }
  }
  function fill(s, color, opacity) {
    for (const seq of chains(s))
      out += `<polygon points="${[...seq].map(k => pos[k]).join(' ')}" fill="${color}" opacity="${opacity}"/>`
  }
  function text(p, t, color) {
    out += `<text x="${p[0]}" y="${p[1] + 5}" text-anchor="middle" fill="${color}">${t}</text>`
  }
  if (!flat) {
    const front = faces.filter((f, i) => planes[i].facing > 0)
    fill(front.join(' '), '#b3c8cf', .09)
    fill(cut, orange, .25)
    lines(edges, ink, 1.85)
    if (scene.auxiliary && !preview) lines(scene.auxiliary, muted, 1.4, true)
    if (scene.diagonal) lines(scene.diagonal, orange, 1.35, true)
    if (cut) lines(cut + cut[0], orange, 2.65)
  }
  fill(g.fill, green, flat ? .14 : .17)
  lines(g.dash, muted, 1.4, true)
  lines(g.solid, green, flat ? 2 : 2.25)
  if (picked) {
    lines(picked, '#191f23', 6)
    lines(picked, '#ff8580', 3.8)
  }
  if (flat && projection && g.fill.includes(projection)) lines(projection + projection[0], orange, 2.6)
  if (preview) {
    svg.innerHTML = out; return
  }
  const taken = []
  function rays([a, b, c]) {
    const p = pos[b],
      u = sub(pos[a], p),
      v = sub(pos[c], p)
    return [p, unit(u), unit(v), Math.min(Math.hypot(...u), Math.hypot(...v))]
  }
  for (const code of chains(g.right)) {
    const [p, u, v, l] = rays(code),
      r = Math.min(10, l * .28)
    path(
      [u, add(u, v), v].map(t => add(p, mul(t, r))),
      ink,
      1.1
    )
  }
  for (const [code, t] of marks ? g.angles : []) {
    const [p, u, v, l] = rays(code),
      r = Math.min(33, l * .48)
    path(
      Array.from({ length: 25 }, (_, i) => add(p, mul(unit(at(u, v, i / 24)), r))),
      orange,
      1.8
    )
    const q = add(p, mul(unit(add(u, v)), r + 18))
    text(q, t, orange); taken.push(q)
  }
  const dist = (a, b) => Math.hypot(...sub(a, b))
  function lineDistance(q, [a, b]) {
    const ab = sub(b, a),
      k = dot(ab, sub(q, a)) / (dot(ab, ab) || 1)
    return dist(q, at(a, b, Math.min(1, Math.max(k, 0))))
  }
  const { groups, lengths, ratio } = scene.annotations?.(step, flat, visible) ?? {
    groups: [],
    lengths: {}
  }
  const colorMark = 'var(--measure,#eac392)'
  function markLine(a, b, width = 1.6, hidden = false) {
    path([a, b], hidden ? '#30383e' : '#191f23', width + 1.8)
    path([a, b], hidden ? 'var(--hidden-measure,#998d7f)' : colorMark, hidden ? width * .85 : width)
  }
  if (marks)
    for (const [index, group] of groups.entries()) {
      if (!group) continue
      const pairs = chains(group).map(([i, j]) => [pos[i], pos[j], i, j])
      if (pairs.some(([a, b]) => !a || !b || dist(a, b) < 11 + index * 3)) continue
      for (const [a, b, start, end] of pairs) {
        const [lo, hi] = flat ? [1, 0] : hiddenInterval(start, end)
        const hidden = lo < .5 && hi > .5
        const u = unit(sub(b, a)),
          n = mul([-u[1], u[0]], 4.7)
        const mid = at(a, b)
        taken.push(mid)
        for (let i = 0; i <= index; i++) {
          const center = add(mid, mul(u, (i - index / 2) * 3.4))
          markLine(sub(center, n), add(center, n), 1.6, hidden)
        }
      }
    }
  function measure(p, t) {
    out += `<text class="measure" x="${p[0]}" y="${p[1] + 5}" text-anchor="middle" fill="${colorMark}">${t}</text>`
    taken.push(p)
  }
  if (marks && ratio && dist(pos[ratio[0]], pos[ratio[2]]) > 72) {
    const [start, middle, end] = [...ratio].map(k => pos[k])
    const u = unit(sub(end, start)),
      n = [-u[1], u[0]]
    let best = -Infinity,
      offset
    for (const side of [1, -1])
      for (const gap of [21, 32, 44, 57]) {
        const d = mul(n, side * gap)
        const samples = Array.from({ length: 11 }, (_, i) => add(at(start, end, i / 10), d))
        if (samples.some(([x, y]) => x < 14 || x > w - 14 || y < 11 || y > h - 11)) continue
        const score =
          samples.reduce((s, q) => s + Math.min(15, ...segments.map(seg => lineDistance(q, seg))), 0) -
          gap * .62
        if (score > best) {
          best = score; offset = d
        }
      }
    if (offset) {
      const [b, m, s] = [start, middle, end].map(p => add(p, offset))
      markLine(b, s, 1)
      segments.push([b, s])
      for (const p of [b, m, s]) {
        markLine(sub(p, mul(n, 4)), add(p, mul(n, 4)), 1.3)
        taken.push(p)
      }
      const [, , , first, second] = ratio
      measure(at(b, m), first); measure(at(m, s), second)
    }
  }
  const priority = labels.sort((a, b) => Number(g.labels.includes(b)) - Number(g.labels.includes(a)))
  const occupied = []
  for (const k of priority) {
    const p = pos[k]
    if (occupied.some(q => dist(p, q) < 1)) continue
    occupied.push(p)
    const color = picked.includes(k)
      ? '#ff8580'
      : g.labels.includes(k)
        ? green
        : !flat && cut.includes(k)
          ? orange
          : ink
    out += `<circle cx="${p[0]}" cy="${p[1]}" r="3.3" stroke="#191f23" stroke-width="1" fill="${color}"/>`
    let best,
      score = -Infinity
    for (let i = 0; i < 48; i++) {
      const a = i * Math.PI / 8,
        r = 15 + Math.floor(i / 16) * 8,
        q = add(p, [r * Math.cos(a), r * Math.sin(a)])
      const space = Math.min(...taken.map(z => dist(z, q)), ...labels.map(j => dist(pos[j], q) * 1.6))
      const clearance = Math.min(...segments.map(s => lineDistance(q, s)))
      const val =
        Math.min(23, space) * 3 +
        Math.min(13, clearance) -
        r * .85 -
        (q[0] < 11 || q[0] > w - 11 || q[1] < 11 || q[1] > h - 11 ? 200 : 0)
      if (val > score) {
        score = val; best = q
      }
    }
    if (dist(best, p) > 25) path([p, at(p, best, .65)], muted, .8)
    text(best, pointName(k), color); taken.push(best)
  }
  if (marks)
    for (const [pair, value] of Object.entries(lengths)) {
      const [a, b] = [...pair].map(k => pos[k])
      if (!a || !b || dist(a, b) < 12) continue
      const u = unit(sub(b, a)),
        n = [-u[1], u[0]],
        half = value.length * 4
      let best,
        score = -Infinity
      for (const side of [1, -1])
        for (const gap of [14, 21, 29, 39])
          for (const t of [.5, .35, .65]) {
            const p = add(at(a, b, t), mul(n, gap * side))
            if (p[0] < half + 3 || p[0] > w - half - 3 || p[1] < 10 || p[1] > h - 10) continue
            const space = Math.min(
              ...taken.map(q => Math.hypot(Math.max(0, Math.abs(q[0] - p[0]) - half), q[1] - p[1]))
            )
            const exterior =
              !flat && outside[pair] && dot(sub(p, at(a, b, t)), sub(pos[outside[pair]], a)) < 0
            const val =
              Math.min(space, 20) * 3 +
              Math.min(14, ...segments.map(s => lineDistance(p, s))) -
              gap * .85 -
              18 * Math.abs(t - .5) +
              (exterior ? 20 : 0)
            if (val > score) {
              score = val; best = p
            }
          }
      if (!best || score < 0) continue
      if (lineDistance(best, [a, b]) > 23) path([at(a, b), at(at(a, b), best, .75)], colorMark, .85)
      measure(best, value)
    }
  svg.innerHTML = out
}
