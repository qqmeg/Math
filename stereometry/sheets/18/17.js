stereoSheet18({
  id: '17',
  title: 'Пятиугольное сечение призмы',
  source: 'М · № 30',
  question: String.raw`В правильной четырёхугольной призме через середины двух смежных сторон основания проведена плоскость, пересекающая основание под углом $\alpha$ и три боковых ребра призмы. Определите площадь полученного сечения, если ребро основания равно $b$.`,
  scene(method) {
    const A = [0, 0, 0],
      B = [2, 0, 0],
      C = [2, 2, 0],
      D = [0, 2, 0],
      a = [0, 0, 2.45],
      b = add(B, a),
      c = add(C, a),
      d = add(D, a),
      E = at(A, B),
      F = at(A, D),
      P = [2, 0, .65],
      Q = [2, 2, 1.95],
      R = [0, 2, .65],
      K = at(E, F),
      L = at(P, R),
      O = at(B, D)

    return {
      points: { A, B, C, D, a, b, c, d, E, F, P, Q, R, K, L, O },
      names: method ? {} : { E: 'M', F: 'N', P: 'X', Q: 'Y', R: 'Z' },
      faces: ['ABCD', 'abcd', 'ABba', 'BCcb', 'CDdc', 'DAad'],
      edges: 'ABCDA abcda Aa Bb Cc Dd',
      cut: 'EPQRF',
      rotation: method ? [-1.17, -.52] : [-.29, -.83],
      parts: method ? ['AC KQ OL CQ', 'EF PR KL LQ'] : ['EF EP FR', 'BP CQ DR BC CD'],
      plans: method ? [
        ['Диагональная плоскость ACC₁', 'KO : OC = 1 : 2', 'ACa',
          layer('KCQ', 'AC KQ PR OL', 'BD', 'KOL'),
          layer('KCQ', 'ACcaA KQ OL', '', 'ACcaKOLQ', 'KOL KCQ', [['OKL', 'α']])],
        ['Сечение EPQRF', 'PR делит сечение на две части', 'EFQ',
          layer('EPRF', 'PR KQ', '', 'KL'),
          layer('EPRF PQR', 'EPQRFE PR KQ', '', 'EPQRFKL', 'EKL PLQ')]
      ] : [
        ['След на основании', 'MN отсекает вершину A', 'ABC',
          layer('AEF', 'EF EP FR', 'BP DR CQ'),
          layer('AEF', 'ABCDA EF', '', 'ABCDEF', 'EAF')],
        ['Вид вдоль боковых рёбер', 'Проекция — пятиугольник MBCDN', 'BCD',
          layer('EBCDF', 'EBCDFE', 'BP CQ DR'),
          layer('EBCDF', 'EBCDFE', 'EAF', 'ABCDEF', 'BCD')]
      ],
      annotations(step, flat) {
        const groups = method ? ['EK KF', 'PL LR'] : ['AE EB AF FD']
        const lengths = method
          ? [{ KO: 'b√2/4', OC: 'b√2/2' }, { EF: 'b√2/2', PR: 'b√2' }]
          : [{ AE: 'b/2', AF: 'b/2' }, { BC: 'b', CD: 'b' }]
        return { groups, lengths: flat ? lengths[step] : {} }
      }
    }
  },
  solutions: [
    String.raw`# Какая часть квадрата лежит под сечением
Обозначим основание через $ABCD$, середины $AB,AD$ — через $M,N$. Прямая $MN$ отделяет $A$ от $B,C,D$.
Плоскость сечения не вертикальна: иначе её проекция лежала бы на $MN$ и она не встретила бы ни одного бокового ребра. По разные стороны от $MN$ плоскость идёт вверх и вниз от основания. Все три пересечённые ребра должны быть со стороны подъёма.
Значит, это рёбра из $B,C,D$. Обозначим точки пересечения соответственно $X,Y,Z$. Соединяя точки по граням, получим $MXYZN$.
# Квадрат без одного угла
Боковые рёбра перпендикулярны основанию. Поэтому $X,Y,Z$ проектируются в $B,C,D$, а $M,N$ остаются на месте.
=S_{AMN}=\frac12\cdot\frac b2\cdot\frac b2=\frac{b^2}8,
=S_{MBCDN}=b^2-\frac{b^2}8=\frac{7b^2}8.
=\deduce{&S_{MBCDN}=S_{MXYZN}\cos\alpha\\&\cos\alpha>0}{:}{S_{MXYZN}=\frac{7b^2}{8\cos\alpha}.}
!\dfrac{7b^2}{8\cos\alpha}`,
    String.raw`# Высоты вдоль диагонального разреза
Пусть $E,F$ — середины $AB,AD$ квадрата $ABCD$, $K=EF\cap AC$, $O=AC\cap BD$. По теореме о средней линии $EF\parallel BD$, $K$ — середина $AO$.
В плоскости $(ACC_1)$ след сечения поднимается от $K$ в сторону $C$: при подъёме к $A$ плоскость встретила бы только ребро $AA_1$. Обозначим точки сечения на $BB_1,CC_1,DD_1$ через $P,Q,R$ соответственно. Через $O$ проведём $OL\parallel CC_1$ до пересечения с $KQ$.
=\deduce{&EF\perp AC\\&EF\perp CC_1}{\perp}{EF\perp(ACC_1).}
Поэтому $\angle OKQ=\alpha$. Из прямоугольных треугольников $KOL$ и $KCQ$:
=KO=\frac{AC}4=\frac{b\sqrt2}4,\quad OC=2KO,
=KL=\frac{KO}{\cos\alpha},\quad KQ=\frac{3KO}{\cos\alpha}=3KL.
# Трапеция и треугольник
В плоскости $(BDD_1)$ через $L$ проведём прямую параллельно $BD$. Она параллельна $EF$, значит, лежит и в плоскости сечения. Это $PR$.
=PR=BD=b\sqrt2,\qquad EF=\tfrac12 PR.
Так как $KQ\perp EF$ и $PR\parallel EF$, отрезки $KL$ и $LQ$ — высоты трапеции $EPRF$ и треугольника $PQR$.
=S=\frac{EF+PR}2\cdot KL+\frac{PR}2\cdot LQ
=\phantom{S}=\frac34 PR\cdot KL+\frac12 PR\cdot2KL
=\phantom{S}=\frac74\cdot b\sqrt2\cdot\frac{b\sqrt2}{4\cos\alpha}.
!\dfrac{7b^2}{8\cos\alpha}`
  ]
})
