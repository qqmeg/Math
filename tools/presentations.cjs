const fs = require('node:fs/promises')
const path = require('node:path')
const { pathToFileURL } = require('node:url')
const { createHash } = require('node:crypto')
const { chromium } = require('playwright-core')
const { PDFDocument, PDFName, PDFHexString } = require('pdf-lib')

const root = path.resolve(__dirname, '..')
const site = pathToFileURL(path.join(root, 'index.html')).href
const indexKey = PDFName.of('MathSlideIndex')
const force = process.argv.includes('--force')

async function readPrevious(file) {
  if (force) return {}
  try {
    const pdf = await PDFDocument.load(await fs.readFile(file))
    const index = pdf.catalog.get(indexKey)
    return { pdf, entries: index ? JSON.parse(index.decodeText()) : [] }
  } catch (error) {
    if (error.code === 'ENOENT') return {}
    throw error
  }
}

async function printNew(browser, tasks, method) {
  const page = await browser.newPage({ offline: true, viewport: { width: 480, height: 900 } })
  try {
    await page.emulateMedia({ media: 'screen' })
    await page.goto(site)
    await page.addStyleTag({ path: path.join(__dirname, 'slides.css') })
    await page.addScriptTag({ path: path.join(__dirname, 'slides.js') })
    const pdf = await PDFDocument.create()
    for (const task of tasks) {
      const height = await page.evaluate(([path, m]) => prepareSlide(path, m), [task.path, method])
      const sheet = await PDFDocument.load(
        await page.pdf({
          width: '480px',
          height: `${height + 2}px`,
          printBackground: true,
          tagged: false
        })
      )
      if (sheet.getPageCount() !== 1) throw Error(`Разрыв страницы: ${task.path}`)
      const [slide] = await pdf.copyPages(sheet, [0])
      pdf.addPage(slide)
    }
    return pdf
  } finally {
    await page.close()
  }
}

async function updateDeck(browser, { file, title, tasks, method }) {
  const target = path.join(root, file)
  await fs.mkdir(path.dirname(target), { recursive: true })
  const previous = await readPrevious(target)
  const old = new Map((previous.entries || []).map(entry => [entry.path, entry]))
  const pending = []
  let start = 0
  const entries = tasks.map(({ path, pages, content }) => {
    const hash = createHash('sha256').update(content).digest('hex')
    const entry = { path, pages, hash, start }
    if (old.get(path)?.hash !== hash) pending.push(entry)
    start += pages
    return entry
  })
  if (JSON.stringify(entries) === JSON.stringify(previous.entries)) {
    console.log(`${file}: без изменений`)
    return
  }
  // Copy in batches to retain shared fonts. Only pending problems go to Chrome.
  const output = await PDFDocument.create()
  const ordered = []
  async function importPages(pdf, batch) {
    const indices = [],
      targets = []
    for (const task of batch) {
      const first = pdf === previous.pdf ? old.get(task.path).start : indices.length
      for (let i = 0; i < task.pages; i++) {
        indices.push(first + i)
        targets.push(task.start + i)
      }
    }
    const pages = await output.copyPages(pdf, indices)
    pages.forEach((page, i) => {
      ordered[targets[i]] = page
    })
  }
  if (previous.pdf)
    await importPages(
      previous.pdf,
      entries.filter(e => !pending.includes(e))
    )
  if (pending.length) await importPages(await printNew(browser, pending, method), pending)
  for (const page of ordered) output.addPage(page)
  output.setTitle(title)
  output.setLanguage('ru')
  output.catalog.set(indexKey, PDFHexString.fromText(JSON.stringify(entries)))
  await fs.writeFile(target + '.tmp', await output.save())
  await fs.rename(target + '.tmp', target)
  console.log(`${file}: ${start} стр., создано заново: ${pending.reduce((s, t) => s + t.pages, 0)}`)
}

async function run() {
  const browser = await chromium.launch({ channel: 'chrome' })
  try {
    const page = await browser.newPage({ offline: true })
    page.on('pageerror', error => {
      throw error
    })
    await page.goto(site)
    const decks = await page.evaluate(selected => {
      const sort = new Intl.Collator('ru', { numeric: true })
      const keys = selected.length ? selected : [...presentationCollections]
      return keys.flatMap(key => {
        if (!presentationCollections.has(key)) throw Error(`Неизвестная работа: ${key}`)
        const collection = collections.get(key)
        const methods = collection.methodCount === 1 ? [0] : [0, 1]
        return methods.flatMap(method => {
          const suffix = methods.length === 1 ? '' : ` · Способ ${method ? 'II' : 'I'}`
          const title = `${collection.label}. ${collection.title}${suffix}`
          const tasks = [...collection.problems.values()]
            .sort((a, b) => sort.compare(a.path, b.path))
            .map(problem => {
              const solution = problem.solutions[method]
              const content = JSON.stringify(
                [
                  title,
                  problem.title,
                  problem.question,
                  solution,
                  problem.scene?.(method),
                  problem.plot
                ],
                (_, v) => typeof v === 'function' ? v.toString() : v
              )
              let plotMarkup = ''
              if (solution.includes('\n@')) {
                for (const kind of new Set(solution.match(/^@(?:roots)?$/gm))) {
                  const preview = document.createElement('div')
                  if (kind === '@roots') preview.dataset.roots = ''
                  showGraph(preview, problem.plot)
                  plotMarkup += preview.innerHTML
                }
              }
              return {
                id: problem.id,
                variant: problem.variant,
                path: problem.path,
                pages: 1,
                content:
                  'mobile-1:' +
                  content +
                  plotMarkup +
                  (solution.includes('\n~') ? signChart.toString() : '') +
                  (method && /\\(pos|disc|zero)\{/.test(solution) ? ':blue-arrows' : '') +
                  (problem.scene || /^\?/m.test(solution) ? ':method-palette' : '') +
                  (problem.question.includes('\\begin{cases}') ? ':compact-system' : '')
              }
            })
          if (collection.subject === 'stereo')
            return tasks.map(task => ({
              file: presentationPath(collection, method, task),
              title: `${title} · № ${task.id}`,
              method,
              tasks: [task]
            }))
          if (collection.variants.size)
            return [...collection.variants.keys()].map(variant => ({
              file: presentationPath(collection, method, { variant }),
              title: `${title} · Вариант ${variant}`,
              method,
              tasks: tasks.filter(task => task.variant === variant)
            }))
          return { file: presentationPath(collection, method), title, method, tasks }
        })
      })
    }, process.argv.slice(2).filter(arg => arg !== '--force'))
    for (const deck of decks) if (deck.tasks.length) await updateDeck(browser, deck)
  } finally {
    await browser.close()
  }
}
run().catch(error => {
  console.error(error); process.exitCode = 1
})
