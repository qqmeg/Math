stereoSheet18({
  id: '20',
  title: 'Сечение прямоугольного параллелепипеда',
  source: 'МГТУ, 2000 · В133, № 7',
  question: String.raw`В прямоугольном параллелепипеде $ABCDA_1B_1C_1D_1$ плоскость $\alpha$ проходит через $AC_1$ параллельно $BD$ и наклонена к основанию под углом $60^\circ$. Расстояние от $BD$ до $\alpha$ равно $l$, угол между $AC_1$ и $BD$ равен $30^\circ$. Найдите площадь сечения.`,
  scene(method) {
    // Unit of length: distance between BD and the parallel trace through A.
    const u = Math.sqrt(26 - 4 * Math.sqrt(39)),
      v = Math.sqrt(52 - u * u),
      h = 2 * Math.sqrt(3)
    const A = [u, 0, 0],
      B = [0, 0, 0],
      C = [0, v, 0],
      D = add(A, C),
      b = [0, 0, h],
      a = add(A, b),
      c = add(C, b),
      d = add(D, b)
    const O = at(B, D),
      E = at(A, c),
      M = at(B, b),
      N = at(D, d)
    const P = foot(A, B, D),
      Q = add(P, M),
      R = foot(P, A, Q),
      T = add(A, sub(O, P)),
      H = foot(O, T, E)
    const points = { A, B, C, D, a, b, c, d, O, E, M, N, P, Q, R, T, H }
    const names = method ? { M: 'K', N: 'L', E: 'I' } : {}
    const faces = ['ABCD', 'abcd', 'ABba', 'BCcb', 'CDdc', 'DAad']
    const edges = 'ABCDA abcda Aa Bb Cc Dd'
    const cut = 'AMcN'
    const frame = layer('', 'BDdbB MN OE', 'Bd bD', 'BDbdMNEO')
    const start = [
      'Диагональная плоскость BDD₁B₁',
      'Середины вертикальных рёбер',
      'BDb',
      layer('BDdb', 'BD MN Ac OE', 'AC', 'OE'),
      frame
    ]
    const angle = method
      ? [
          'Разрез APQ',
          'PR = l   ·   PQ = BB₁ / 2',
          'APQ',
          layer('APQ', 'BD MN APQA PR', '', 'PQR'),
          layer('APQ', 'APQA PR', '', 'APQR', 'APQ PRA', [['PAQ', '60°']])
        ]
      : [
          'Разрез OTE',
          'OH = l   ·   OE = CC₁ / 2',
          'TOE',
          layer('TOE', 'BD AT TOET OH', 'AC', 'TOEH'),
          layer('TOE', 'TOET OH', '', 'TOEH', 'TOE OHT', [['OTE', '60°']])
        ]
    const diag = method
      ? [
          'Плоскость сечения · треугольник AQI',
          'AQ ⟂ QI   ·   QI = PO',
          'QEA',
          layer('AQE', 'AQE EA PO PQ OE', 'AC', 'QOPE'),
          layer('AQE', 'AQEA', '', 'AQE', 'AQE', [['AEQ', '30°']])
        ]
      : [
          'Плоскость сечения · треугольник ATE',
          'AT ∥ MN   ·   TE ⟂ MN',
          'ATE',
          layer('ATE', 'ATEA Ac MN', 'Cc AC', 'ET'),
          layer('ATE', 'ATEA', '', 'ATE', 'ATE', [['TAE', '30°']])
        ]
    const base = method
      ? layer('ABD CBD', 'ABCDA BD AC AP', '', 'ABCDOP', 'APD')
      : layer('ABD CBD', 'ABCDA BD OT AT', 'AC', 'ABCDOT', 'ATO')
    const parts = method
      ? ['Ac MN BD OE', 'AP PQ AQ PR', 'AQ QE PO OE', 'AP BD AC']
      : ['Ac MN OE BD', 'OT TE OH OE', 'AT TE AE MN', 'OT AT BD AC']
    const plans = [
      start,
      angle,
      diag,
      [
        'Основание ABCD',
        'Проекция сечения — прямоугольник ABCD',
        'BCA',
        layer('ABCD', method ? 'BD AP AC' : 'BD AT TO', 'BM DN Cc', method ? 'PO' : 'OT'),
        base
      ]
    ]

    return {
      points,
      names,
      faces,
      edges,
      cut,
      parts,
      plans,
      rotation: [.9, -.56],
      stretch: [1.62, 1, .73],
      diagonal: 'Ac',
      annotations(step, flat, visible) {
        const groups = [],
          lengths = {}
        if (!flat || step === 0) groups.push('BM Mb', 'DN Nd')
        if ((flat || visible) && step === 0) groups.push('ME EN')
        if ((flat || visible) && step === 3) {
          groups.push('BO OD')
          if (flat || method) groups.push('AO OC')
        }
        if (flat || visible) {
          if (step === 1) Object.assign(lengths, method ? { PR: 'ℓ', PQ: '2ℓ' } : { OH: 'ℓ', OE: '2ℓ' })
          if (step === 2)
            Object.assign(lengths, method ? { QE: '4ℓ', AQ: '4ℓ/√3' } : { TE: '4ℓ/√3', AE: '8ℓ/√3' })
          if (step === 3) lengths[method ? 'AP' : 'OT'] = '2ℓ/√3'
        }

        return { groups, lengths }
      }
    }
  },
  solutions: [
    String.raw`# Построение сечения
Пусть $O=AC\cap BD$, а $E$ — середина $AC_1$. В треугольнике $ACC_1$ отрезок $OE$ — средняя линия. Значит, $OE\parallel CC_1$ и $OE=CC_1/2$.
Так как $O\in BD$ и $OE\parallel BB_1$, точка $E$ лежит в плоскости $(BDD_1)$. Обозначим линию пересечения $\alpha$ и $(BDD_1)$ через $MN$, где $M\in BB_1$, $N\in DD_1$.
=\deduce{&BD\subset(BDD_1)\\&BD\parallel\alpha\\&\alpha\cap(BDD_1)=MN}{\parallel}{MN\parallel BD.}
В прямоугольнике $BDD_1B_1$ прямая $MN$ проходит через $E$ на половине высоты. Поэтому $M,N$ — середины рёбер, а $ME=EN$, так как $BO=OD$.
Отрезки $AM,MC_1,C_1N,NA$ лежат на четырёх боковых гранях. Искомое сечение — параллелограмм $AMC_1N$: его диагонали делятся точкой $E$ пополам.
# Линейный угол двугранного угла
След плоскости $\alpha$ на основании проходит через $A$. Опустим из $O$ перпендикуляр на этот след и обозначим его основание через $T$. Так как $BD\subset(ABC)$ и $BD\parallel\alpha$, то $AT\parallel BD$. Из $OE\parallel CC_1$ следует $OE\perp(ABC)$, поэтому $OT$ — проекция $ET$ на $(ABC)$.
=\deduce{&AT\subset(ABC)\\&O=E_{(ABC)}\\&AT\perp OT}{\threeperp}{AT\perp ET.}
Значит, $\angle OTE$ — линейный угол двугранного угла. Он острый, так как $\triangle OTE$ прямоугольный при $O$, поэтому $\angle OTE=60^\circ$.
Опустим $OH\perp TE$, $H\in TE$. Прямая $AT$ перпендикулярна пересекающимся $OT$ и $ET$, значит, $AT\perp(OTE)$ и $AT\perp OH$.
=\deduce{&OH\perp TE,\ OH\perp AT\\&TE\cap AT=T\\&TE,AT\subset\alpha}{\text{призн. }\perp}{OH\perp\alpha.}
Так как $O\in BD$ и $BD\parallel\alpha$, получаем $OH=\rho(BD;\alpha)=l$.
=OT=\frac{OH}{\sin60^\circ}=\frac{2l}{\sqrt3},\qquad OE=OT\tan60^\circ=2l,\qquad CC_1=4l.
# Восстановление диагоналей
В плоскости сечения $TE\perp MN$, а $AT\parallel MN$. В прямоугольном треугольнике $ATE$ угол при $A$ равен углу между $AC_1$ и $BD$, то есть $30^\circ$.
=TE=\frac{OT}{\cos60^\circ}=\frac{4l}{\sqrt3},\qquad AE=\frac{TE}{\sin30^\circ}=\frac{8l}{\sqrt3}.
Диагонали прямоугольника равны. По теореме Пифагора в $\triangle ACC_1$:
=BD=AC=\sqrt{(2AE)^2-CC_1^2}=4l\sqrt{\frac{13}{3}}.
# Площадь по ортогональной проекции
Точки $M,C_1,N$ проектируются в $B,C,D$. Значит, проекция сечения — весь прямоугольник $ABCD$. Диагональ $BD$ делит его на равновеликие треугольники. Расстояние от $A$ до $BD$ равно расстоянию между параллельными $AT$ и $BD$, то есть $OT$.
=S_{ABCD}=2S_{ABD}=BD\cdot OT=\frac{8\sqrt{13}}3l^2.
По теореме о площади ортогональной проекции $S_{\rm пр}=S\cos\varphi$.
=S=\frac{S_{ABCD}}{\cos60^\circ}.
!\displaystyle\frac{16\sqrt{13}}3\,l^2`,
    String.raw`# Сечение по серединам рёбер
Отметим середины $K$ и $L$ рёбер $BB_1$ и $DD_1$. В прямоугольнике $BDD_1B_1$ имеем $KL\parallel BD$, $KL=BD$.
Пусть $O=AC\cap BD$, $I$ — середина $KL$. В прямоугольнике $BDLK$ имеем $OI\parallel BK$ и $OI=BK$. Поэтому $I$ — середина $BD_1$ в прямоугольнике $BDD_1B_1$ (это его центр). По свойству диагоналей параллелепипеда $I$ — также середина $AC_1$.
Так как $I\in\alpha$ и $BD\parallel\alpha$, прямая через $I$, параллельная $BD$, лежит в $\alpha$. Это и есть $KL$.
Соединив точки на общих гранях, получаем параллелограмм $AKC_1L$ по признаку деления диагоналей пополам.
# Перпендикулярный разрез через вершину
Пусть $AP\perp BD$, $P\in BD$. В прямоугольнике $BDLK$ проведём $PQ\parallel BK$, $Q\in KL$. Тогда $PQ\perp(ABC)$ и $PQ=BB_1/2$.
=\deduce{&BD\perp AP\\&BD\perp PQ\\&AP\cap PQ=P}{\text{призн. }\perp}{BD\perp(APQ).}
Так как $BD\parallel\alpha$ и $BD\subset(ABC)$, линия пересечения $\alpha$ и $(ABC)$ проходит через $A$ параллельно $BD$. Поэтому она перпендикулярна плоскости $(APQ)$, а значит, и прямым $AP$ и $AQ$. Острый линейный угол $\angle PAQ$ равен $60^\circ$.
Проведём $PR\perp AQ$, $R\in AQ$. Из $KL\parallel BD$ следует $KL\perp(APQ)$, в частности $KL\perp PR$.
=\deduce{&PR\perp AQ,\ PR\perp KL\\&AQ\cap KL=Q\\&AQ,KL\subset\alpha}{\text{призн. }\perp}{PR\perp\alpha.}
Так как $P\in BD$ и $BD\parallel\alpha$, то $PR=\rho(BD;\alpha)=l$.
=AP=\frac{l}{\sin60^\circ}=\frac{2l}{\sqrt3},\qquad AQ=\frac{AP}{\cos60^\circ}=\frac{4l}{\sqrt3}.
# Сторона основания через половину диагонали
Так как $KL\perp(APQ)$, то $AQ\perp QI$. В прямоугольном треугольнике $AQI$ имеем $\angle AIQ=30^\circ$, поскольку $QI\parallel BD$.
=QI=AQ\cot30^\circ=4l.
В прямоугольнике $PQIO$ противоположные стороны равны: $PO=QI$. По теореме Пифагора в $\triangle APO$:
=AO=\sqrt{AP^2+PO^2}=2l\sqrt{\frac{13}{3}},\qquad BD=AC=2AO.
# Проекция двух половин сечения
Диагональ $KL$ делит сечение на треугольники $AKL$ и $C_1KL$. Их ортогональные проекции — треугольники $ABD$ и $CBD$, равные по трём сторонам.
=S_{\rm пр}=2\cdot\frac12 BD\cdot AP=2AO\cdot AP=\frac{8\sqrt{13}}3l^2.
По теореме о площади ортогональной проекции делим эту площадь на косинус угла между плоскостями:
=S=\frac{S_{\rm пр}}{\cos60^\circ}=2S_{\rm пр}.
!\displaystyle\frac{16\sqrt{13}}3\,l^2`
  ]
})
