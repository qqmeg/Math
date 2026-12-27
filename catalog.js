// A problem number is unique only within its sheet or independent work.
const subjects = new Map([
  ['stereo', { title: 'Стереометрия', groups: ['sheets'], cover: 'sheets/18/20' }],
  ['algebra', { title: 'Алгебра', groups: ['sheets', 'tests', 'exams'], cover: 'sheets/8/18' }]
])

const collectionTypes = {
  sheets: { heading: 'Листки', label: 'Листок' },
  tests: { heading: 'Самостоятельные работы', label: 'С. р.' },
  exams: { heading: 'Контрольные и экзаменационные работы', label: 'К. р.' }
}

const collections = new Map()
const presentationCollections = new Set(['algebra/tests/5', 'algebra/exams/7', 'algebra/exams/8', 'stereo/sheets/18', 'algebra/sheets/7', 'algebra/sheets/8'])

function presentationPath({ subject, type, number }, method, { variant, id } = {}) {
  const name = subject === 'stereo' ? 'stereometry' : subject
  const work = type === 'tests' ? `SR${number}`
    : type === 'exams' ? `KR${number}` : number
  const task = variant ? `-${variant}`
    : subject === 'stereo' && id ? `-№${id}` : ''
  const folder = type === 'sheets' ? `${name}-sheet${number}` : `${name}-${work}`
  return `presentations/${method + 1} approach/${folder}/${name}-${work}${task}.pdf`
}

function defineCollection(subject, type, number, title, methodCount = type === 'exams' ? 1 : 2,
  label = `${collectionTypes[type].label} № ${number}`) {
  const path = `${subject}/${type}/${number}`
  if (!subjects.get(subject)?.groups.includes(type) || collections.has(path)) {
    throw new Error(`Проверьте раздел и номер работы: ${path}`)
  }
  const problems = new Map()
  const variants = new Map()
  collections.set(path, { subject, type, number, title, label, path, problems, variants, methodCount })

  return function addProblem(problem, variant) {
    const id = String(problem.id)
    const key = variant ? `${variant}/${id}` : id
    if (problems.has(key)) throw new Error(`${label}: повтор задачи № ${key}`)
    if (problem.solutions.length !== methodCount) {
      throw new Error(`${label}, № ${id}: ожидаемое число способов — ${methodCount}`)
    }
    if (variant) variants.set(String(variant), `${path}/${variant}`)
    problems.set(key, { ...problem, id, variant: variant && String(variant), path: `${path}/${key}` })
  }
}

const stereoSheet18 = defineCollection(
  'stereo',
  'sheets',
  18,
  'Теорема о площади ортогональной проекции фигуры на плоскость'
)
const algebraSheet7 = defineCollection('algebra', 'sheets', 7, 'Логарифмические параметры-1', 1)
const algebraSheet8 = defineCollection('algebra', 'sheets', 8, 'Логарифмические параметры-2')
const algebraExam7 = defineCollection(
  'algebra', 'exams', 7, 'Логарифмическая и показательная функции в задачах с параметром'
)
const algebraExam8 = defineCollection('algebra', 'exams', 8, 'Экзаменационная работа по алгебре', 1, 'Экзамен')
const algebraTest5 = defineCollection(
  'algebra',
  'tests',
  5,
  'Логарифмические и показательные неравенства'
)

function resolvePage(hash) {
  let [, subjectId, type, number, id, methodNumber, testMethod] = hash.split('/')
  // Bookmarks from before the catalog: #/20/1 and #/algebra/20/2.
  if (/^\d+$/.test(subjectId)) [subjectId, type, number] = ['stereo', subjectId, type]
  if (/^\d+$/.test(type)) {
    ; [type, number, id, methodNumber] = ['sheets', subjectId === 'stereo' ? '18' : '8', type, number]
  }
  const subject = subjects.get(subjectId)
  const collection = collections.get(`${subjectId}/${type}/${number}`)
  const variants = collection?.variants
  const variant = variants?.has(id) ? id : variants?.keys().next().value
  if (variant) [id, methodNumber] = [`${variant}/${methodNumber}`, testMethod]
  const problem = collection?.problems.get(id)
  const method = methodNumber === '2' && collection?.methodCount === 2 ? 1 : 0
  return { subjectId, subject, collection, variant, problem, method }
}
