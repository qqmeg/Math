stereoSheet18({
  id: '21',
  title: 'Сечение треугольной пирамиды',
  source: '«ШвБ», 2020–2021 · финал, № 5',
  question: String.raw`В основании пирамиды $SABC$ лежит прямоугольный треугольник $ABC$, $AB=2$, $BC=6$, $\angle ABC=90^\circ$. Высота $SD$ опущена в точку $D$, симметричную $B$ относительно середины $AC$. На ребре $SB$ отмечена точка $M$, $SM=2MB$. Плоскость $\alpha$ проходит через $D$ параллельно $AC$ и $AM$. Расстояние от $B$ до $\alpha$ равно $\sqrt{14}$. Найдите площадь сечения.`,
  scene(method) {
    const B = [0, 0, 0],
      A = [2, 0, 0],
      C = [0, 6, 0],
      D = add(A, C),
      S = [2, 6, 3 * Math.sqrt(14)]
    const O = at(B, D),
      M = at(B, S, 1 / 3),
      N = at(B, S, 2 / 3),
      K = at(A, S),
      L = at(C, S)
    const U = at(A, D),
      V = at(C, D),
      W = at(B, D, 2 / 3),
      J = at(O, D)
    const F = foot(B, A, C),
      P = mul(F, 2),
      H = add(mul(P, 35 / 36), [0, 0, Math.sqrt(14) / 6]),
      Z = mul(H, .5)
    const points = { A, B, C, D, S, O, M, N, K, L, U, V, W, J, F, P, H, Z }
    const names = method ? { O: 'I', N: 'R', K: 'P', L: 'Q', U: 'X', V: 'Y', W: 'G', P: 'T' } : {}
    const edges = 'ABCA SA SB SC'
    const faces = ['ABC', 'SAB', 'SAC', 'SBC']
    const cut = 'KNL'
    const first = [
      'Диагональная плоскость SBD',
      method ? 'IM ∥ DR   ·   BR = 2BM' : 'OM ∥ DN   ·   BN = 2BM',
      'BDS',
      layer('ACM', 'AC AM MC OM DN BD', 'AD DC', 'OM'),
      layer('BOM', 'BSDB OM DN', '', 'BSDOMN', 'BDS')
    ]
    const project = [
      'Плоскость основания',
      method ? 'Медианы CX, AY и DI' : 'UV ∥ AC   ·   W лежит на BD',
      'ACD',
      layer('UVW', 'UVWU BD ' + (method ? 'AV CU' : 'AC'), 'KU LV NW AD DC', 'UVWO'),
      layer('UVW', 'ACDA BD UVWU ' + (method ? 'AV CU' : ''), 'ABC', 'ABCDUVWO')
    ]
    const normal = method
      ? [
          'Нормальный разрез BTH',
          'FZ ∥ TH   ·   BZ = BH / 2',
          'BZF',
          layer('ACM BFZ', 'AC AM MC BPHB FZ DP', 'OM', 'FZPH'),
          layer('BFZ', 'BPHB FZ', '', 'BFZPH', 'BZF BHP', [['BFZ', 'φ']])
        ]
      : [
          'Нормальный разрез BPH',
          'BH = √14   ·   BP = 12 / √10',
          'BHP',
          layer('BPH DKN', 'DP BPHB DN', 'AD DC', 'PH'),
          layer('BPH', 'BPHB', '', 'BPH', 'BHP', [['BPH', 'φ']])
        ]
    const area = method
      ? [
          'Треугольник DAC',
          '△ GXY ∼ △ GCA   ·   коэффициент 1/2',
          'ACD',
          layer('WAC UVW', 'AV CU OD UVWU', 'AD DC KU LV NW', 'UVWO'),
          layer('WAC UVW', 'ACDA AV CU OD UVWU', '', 'ACDUVWO')
        ]
      : [
          'Треугольник DAC',
          'BJ = ¾ BD   ·   BW = ⅔ BD',
          'ACD',
          layer('UVW', 'AC BD UVWU', 'AD DC', 'UVWOJ'),
          layer('UVW', 'ACDA BD UVWU', 'ABC', 'ABCDUVWJO')
        ]
    const plans = method ? [first, normal, project, area] : [first, project, area, normal]
    const parts = method
      ? ['OM DN KN LN', 'BF BZ FZ PH BH AC', 'CU AV OW UV', 'WC WA UV WO']
      : ['OM DN KN AM', 'KL UV NW BW', 'UV WJ BD AC', 'BH BP PH DP']

    return {
      points,
      names,
      faces,
      edges,
      cut,
      parts,
      plans,
      rotation: [1.68, -.92],
      auxiliary: 'SD AD DC AM',
      extraLabels: 'DM',
      projection: 'UVW',
      outside: { AB: 'S', BC: 'S' },
      annotations(step, flat, visible) {
        const groups = [],
          lengths = {}
        const normal = step === (method ? 1 : 3)
        if (!flat) groups.push('SK KA', 'SL LC')
        if (flat && step === 0) groups.push('BO OD')
        if (!flat || step === 0) {
          groups[2] = 'BM MN NS'
        }
        if (!normal && step !== 0 && flat) {
          groups.push('AU UD', 'CV VD')
          lengths.UV = '√10'
        }
        if (!flat || (!normal && step !== 0)) Object.assign(lengths, { AB: '2', BC: '6' })
        if (normal && (flat || visible)) {
          Object.assign(lengths, method ? { BZ: '√14/2' } : { BH: '√14' })
          if (flat) lengths[method ? 'BF' : 'BP'] = method ? '6/√10' : '12/√10'
        }

        return { groups, lengths, ratio: flat && step === 0 ? ['B', 'M', 'S', 'x', '2x'] : null }
      }
    }
  },
  solutions: [
    String.raw`# Построение сечения в плоскостях $SBD$ и $SAB$
Пусть $O$ — середина $AC$. По условию $O$ — также середина $BD$. Тогда $ABCD$ — параллелограмм с прямым углом, то есть прямоугольник. Точка $D$ лежит вне основания пирамиды.
По условию $AC\parallel\alpha$ и $AM\parallel\alpha$. Через $D$ проведём прямую, параллельную $AC$, и опустим на неё перпендикуляр $BP$. Тогда $DP$ — след $\alpha$ на основании. В $\alpha$ проведём также $DY\parallel AM$. Применим признак параллельности плоскостей:
=\deduce{&AC,AM\subset(ACM)\\&AC\cap AM=A\\&AC\parallel DP\\&AM\parallel DY\\&DP,DY\subset\alpha}{\parallel}{(ACM)\parallel\alpha.}
Точки $O,M$ принадлежат обеим плоскостям $(ACM)$ и $(SBD)$. Прямая $SB$ пересекает $(ACM)$ в точке $M$, поэтому пересекает и параллельную ей плоскость $\alpha$. Обозначим точку пересечения через $N$. По теореме о пересечении параллельных плоскостей третьей плоскостью
=\deduce{&(ACM)\parallel\alpha\\&(ACM)\cap(SBD)=OM\\&\alpha\cap(SBD)=DN}{\parallel}{DN\parallel OM.}
Значит, для построения $N$ достаточно провести через $D$ прямую, параллельную $OM$, до пересечения с $SB$. Из подобия $\triangle BOM\sim\triangle BDN$ и условия $SM=2MB$ получаем:
=\frac{BN}{BM}=\frac{BD}{BO}=2,\qquad BN=\frac23 BS,\qquad SN=\frac12 SM.
Аналогично плоскость $(SAB)$ пересекает $(ACM)$ по $AM$, а $\alpha$ — по прямой через $N$, параллельной $AM$. Обозначим её пересечение с $SA$ через $K$. Так как $N$ — середина $SM$, то $NK$ — средняя линия $\triangle SMA$ и $SK=KA$.
# Треугольник сечения и его проекция
В грани $SAC$ проводим $KL\parallel AC$, $L\in SC$. Прямая $KL$ лежит в $\alpha$, так как $K\in\alpha$ и $AC\parallel\alpha$. По теореме о средней линии $L$ — середина $SC$. В $\triangle SMC$ отрезок $LN$ — средняя линия, поэтому $LN\parallel CM$. Все три стороны лежат на гранях пирамиды. Сечение — $\triangle KNL$.
Обозначим проекции $K,L,N$ на основание через $U,V,W$. Ортогональное проектирование сохраняет отношения отрезков одной прямой. Так как $S$ проектируется в $D$, получаем
=U\text{ — середина }AD,\quad V\text{ — середина }CD,\quad BW=\frac23 BD.
В $\triangle DAC$ отрезок $UV$ — средняя линия, поэтому $UV=AC/2=\sqrt{10}$.
# Площадь проекции через расстояния до параллельных прямых
В прямоугольном треугольнике $ABC$ по теореме Пифагора $AC=2\sqrt{10}$. Из двух формул площади высота к гипотенузе равна
=h=\frac{AB\cdot BC}{AC}=\frac6{\sqrt{10}}.
Отрезки $AC$ и $UV$ параллельны. Расстояние от $D$ до $AC$ равно $h$ по центральной симметрии относительно $O$. Пусть $J=UV\cap BD$. Тогда $J$ — середина $DO$, то есть $BJ=\tfrac34 BD$.
Расстояние между параллельными прямыми через $B,D$ в направлении $AC$ равно $2h$. По подобию прямоугольных треугольников расстояние до такой прямой пропорционально отрезку на $BD$:
=d(W,UV)=\left(\frac34-\frac23\right)2h=\frac h6,\qquad S_{UVW}=\frac12\cdot\sqrt{10}\cdot\frac h6=\frac12.
# Угол наклона и истинная площадь
По построению $BP\perp DP$ и $DP\parallel AC$, поэтому $BP=2h$. Опустим $BH\perp\alpha$, $H\in\alpha$. По условию $BH=\sqrt{14}$.
Точка $H$ — проекция $B$ на $\alpha$, а $P$ уже лежит в $\alpha$. Поэтому $PH$ — проекция наклонной $PB$. По теореме о трёх перпендикулярах
=\deduce{&DP\subset\alpha\\&H=B_\alpha\\&DP\perp PB}{\threeperp}{DP\perp PH.}
Значит, $PB$ и $PH$ перпендикулярны ребру $DP$ в одной точке $P$. Острый угол $\angle BPH=\varphi$ — угол между $\alpha$ и основанием.
=\sin\varphi=\frac{BH}{BP}=\frac{\sqrt{14}}{12/\sqrt{10}}=\frac{\sqrt{35}}6,\qquad \cos\varphi=\frac16.
По теореме о площади ортогональной проекции:
=S_{KNL}=\frac{S_{UVW}}{\cos\varphi}=\frac{1/2}{1/6}.
!3`,
    String.raw`# Две параллельные плоскости
Пусть $I$ — середина $AC$. Так как $BI=ID$, диагонали четырёхугольника $ABCD$ делятся пополам. Угол $B$ прямой, значит, $ABCD$ — прямоугольник.
Отметим середины $P,Q,R$ отрезков $SA,SC,SM$ соответственно. Из $SM=2MB$ следует $MR=MB$. В $\triangle BDR$ точки $I$ и $M$ — середины двух сторон, поэтому $IM\parallel DR$.
По теореме о средней линии в треугольниках $SAC$ и $SAM$ получаем $PQ\parallel AC$ и $PR\parallel AM$. Применим признак параллельности плоскостей:
=\deduce{&PQ,PR\subset(PQR)\\&PQ\cap PR=P\\&PQ\parallel AC\\&PR\parallel AM\\&AC,AM\subset(ACM)}{\parallel}{(PQR)\parallel(ACM).}
Плоскость $(SBD)$ пересекает $(ACM)$ по $IM$, а $(PQR)$ — по прямой через $R$, параллельной $IM$. Это $RD$, значит, $D\in(PQR)$.
По условию в $\alpha$ через $D$ проходят прямые, параллельные $AC$ и $AM$. По тому же признаку $\alpha\parallel(ACM)$. Через $D$ проходит единственная плоскость, параллельная $(ACM)$, поэтому $(PQR)=\alpha$. Сечение — $\triangle PQR$.
# Наклон вспомогательной плоскости
След $\alpha$ на основании проходит через $D$ параллельно $AC$. Опустим $BF\perp AC$, $F\in AC$, и продолжим $BF$ до пересечения с этим следом в точке $T$. В $\triangle BDT$ прямая $IF$ проходит через середину $BD$ параллельно $DT$, поэтому $BF=FT$.
Опустим $BH\perp\alpha$, $H\in\alpha$. По условию $BH=\sqrt{14}$. При этом
=AC=\sqrt{2^2+6^2}=2\sqrt{10},\qquad BF=\frac{AB\cdot BC}{AC}=\frac6{\sqrt{10}}.
Так как $BT=2BF>BH$, отрезок $BT$ — наклонная к $\alpha$. Её проекция — $HT$. По теореме о трёх перпендикулярах
=\deduce{&DT\subset\alpha\\&H=B_\alpha\\&DT\perp BT}{\threeperp}{DT\perp HT.}
Следовательно, $\angle BTH=\varphi$ — угол между $\alpha$ и основанием. Пусть $Z=BH\cap(ACM)$. Плоскость $(BTH)$ пересекает параллельные плоскости $(ACM)$ и $\alpha$ по параллельным прямым $FZ$ и $TH$.
=\deduce{&BF=FT\\&FZ\parallel TH\\&Z\in BH}{\text{ср. линия}}{BZ=\frac{BH}{2}=\frac{\sqrt{14}}2.}
Так как $FZ\parallel TH$, то $\angle BFZ=\varphi$ и $BZ\perp FZ$. В прямоугольном треугольнике $BFZ$ получаем
=\cos\varphi=\sqrt{1-\frac{BZ^2}{BF^2}}=\sqrt{1-\frac{14\cdot10}{4\cdot36}}=\frac16.
# Проекция и точка пересечения медиан
Пусть $X,Y,G$ — ортогональные проекции $P,Q,R$. Так как $S$ проектируется в $D$, точки $X,Y$ — середины $AD,CD$, а $BG=\tfrac23 BD$.
В $\triangle DAC$ отрезок $DI$ — медиана. Из $DG=\tfrac13 DB=\tfrac23 DI$ следует, что $G$ — точка пересечения медиан. Поэтому $A,G,Y$ и $C,G,X$ лежат на двух прямых, причём
=\frac{GY}{GA}=\frac{GX}{GC}=\frac12.
По двум пропорциональным сторонам и вертикальному углу $\triangle GYX\sim\triangle GAC$. Коэффициент подобия равен $1/2$.
# Отношение площадей
Треугольники $GAC$ и $DAC$ имеют общее основание $AC$. Отношение их высот равно $GI/DI=1/3$, поскольку $G$ и $D$ лежат на одной прямой с $I\in AC$.
=S_{DAC}=\frac12\cdot2\cdot6=6,\qquad S_{GAC}=\frac13 S_{DAC}=2.
Площади подобных треугольников относятся как квадрат коэффициента подобия:
=S_{GXY}=\left(\frac12\right)^2 S_{GAC}=\frac12.
По теореме о площади ортогональной проекции:
=S_{PQR}=\frac{S_{GXY}}{\cos\varphi}=\frac{1/2}{1/6}.
!3`
  ]
})
