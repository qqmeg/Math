stereoSheet18({
  id: '16',
  title: 'Сечение через вершины и точку ребра',
  source: 'ЕГЭ · № 14',
  question: String.raw`В прямоугольном параллелепипеде $ABCDA_1B_1C_1D_1$ известны рёбра $AB=4$, $AD=3$, $AA_1=7$. Точка $O$ принадлежит ребру $BB_1$ и делит его в отношении $3:4$, считая от вершины $B$. а) Постройте сечение параллелепипеда плоскостью, проходящей через точки $A$, $O$ и $C_1$. б) Найдите площадь этого сечения.`,
  scene(method) {
    const A = [0, 0, 0],
      B = [4, 0, 0],
      C = [4, 3, 0],
      D = [0, 3, 0],
      a = [0, 0, 7],
      b = add(B, a),
      c = add(C, a),
      d = add(D, a),
      O = [4, 0, 3],
      K = [0, 3, 4],
      E = at(A, c),
      F = [0, 3, 3],
      H = [0, 0, 4],
      T = foot(H, A, O)

    return {
      points: { A, B, C, D, a, b, c, d, O, K, E, F, H, T },
      names: method ? { K: 'P' } : {},
      faces: ['ABCD', 'abcd', 'ABba', 'BCcb', 'CDdc', 'DAad'],
      edges: 'ABCDA abcda Aa Bb Cc Dd',
      cut: 'AOcK',
      rotation: method ? [.35, -.42] : [-.96, -.55],
      stretch: [1, 1, .77],
      parts: method ? ['Oc AK HK', 'AO HT AH', 'KT KH HT'] : ['Ac Bd OK', 'AO Oc', 'Ac OK OF FK'],
      plans: method ? [
        ['Грань ADD₁A₁', 'AP ∥ OC₁', 'ADa',
          layer('ADK', 'AK HK Oc', '', 'H'),
          layer('ADK', 'ADdaA AK KH', '', 'ADdaKH', 'AHK')],
        ['Проекция на грань ABB₁A₁', 'HT — высота треугольника AOH', 'ABa',
          layer('AObH', 'AObHA HT', 'KH cb', 'HT'),
          layer('AObH', 'ABbaA AO HT Hb', 'OH', 'ABbaOHT', 'HTO')],
        ['Поперечный разрез PHT', 'φ — угол между плоскостями', 'THK',
          layer('THK', 'THKT AO', '', 'TH'),
          layer('THK', 'THKT', '', 'THK', 'THK', [['HTK', 'φ']])]
      ] : [
        ['Диагональная плоскость BDD₁', 'E — центр параллелепипеда', 'BDb',
          layer('BDdb', 'Ac Bd OK', 'bD', 'E'),
          layer('BDdb', 'BDdbB Bd OK', 'bD', 'BDdbEOK')],
        ['Параллелограмм AOC₁K', 'Две соседние стороны равны', 'AOc',
          layer('AOcK', 'AOc', 'Ob bc', ''),
          layer('AOcK', 'AOcKA', 'Ac OK', 'AOcKE', 'AEO')],
        ['Диагональ OK', 'OF = BD, FK = DK − BO', 'OFK',
          layer('OFK', 'OFK KO Ac', 'BD', 'FE'),
          layer('OFK', 'OFKO', '', 'OFK', 'OFK')]
      ],
      annotations(step, flat) {
        const groups = method ? [] : ['AE Ec', 'OE EK']
        const measures = method
          ? [{ AD: '3', DK: '4' }, { AB: '4', BO: '3', AH: '4' }, { HK: '3', HT: '16/5' }]
          : [{ BO: '3', Ob: '4' }, { AO: '5', Oc: '5' }, { OF: '5', FK: '1' }]
        return { groups, lengths: flat ? measures[step] : { AB: '4', AD: '3', BO: '3', Ob: '4' } }
      }
    }
  },
  solutions: [
    String.raw`# а) Отражение в центре параллелепипеда
=BO=\frac37 BB_1=3,\qquad OB_1=4.
Диагонали $AC_1$ и $BD_1$ пересекаются в их общей середине $E$. В прямоугольнике $BDD_1B_1$ проведём $OE$ до пересечения с $DD_1$ в точке $K$.
При симметрии относительно $E$ ребро $BB_1$ переходит в $D_1D$, поэтому $OE=EK$, $DK=OB_1=4$.
=\deduce{&E\in AC_1\\&K\in OE}{\in}{K\in(AOC_1).}
Соединяем $A,O,C_1,K,A$ по боковым граням. Диагонали сечения делятся пополам, значит, это параллелограмм.
# б) Равенство сторон
На гранях $ABB_1A_1$ и $BCC_1B_1$ получаем
=AO^2=AB^2+BO^2=4^2+3^2=25,
=OC_1^2=OB_1^2+B_1C_1^2=4^2+3^2=25.
Следовательно, $AOC_1K$ — ромб, $AC_1\perp OK$.
# Длины диагоналей
На $DD_1$ отметим $F$ так, что $DF=BO$. Тогда $BOFD$ — прямоугольник.
=OF=BD=\sqrt{4^2+3^2}=5,\quad FK=4-3=1.
=OK=\sqrt{OF^2+FK^2}=\sqrt{26},
=AC_1=\sqrt{AC^2+CC_1^2}=\sqrt{25+49}=\sqrt{74}.
=S=\tfrac12 AC_1\cdot OK=\tfrac12\sqrt{74\cdot26}.
!\sqrt{481}`,
    String.raw`# а) Следы на противоположных гранях
Проводим $AO$ и $OC_1$. Через $A$ на грани $ADD_1A_1$ проводим $AP\parallel OC_1$ до ребра $DD_1$.
Следы одной плоскости на параллельных гранях параллельны:
=\deduce{&(ADD_1)\parallel(BCC_1)\\&A\in(AOC_1)\cap(ADD_1)\\&AP\parallel OC_1}{\parallel}{AP\subset(AOC_1).}
При одинаковом горизонтальном ходе $AD=BC$ подъём также одинаков:
=BO=3,\quad DP=CC_1-BO=4<7.
Соединяем $P$ с $C_1$. Сечение — $AOC_1P$. Проведём $PH\parallel DA$, $H\in AA_1$. Тогда $AH=4$, $PH=3$.
# б) Тень на передней грани
Так как $AD\perp(ABB_1)$, точки $P,C_1$ проектируются на эту грань в $H,B_1$. Проекция — параллелограмм $AOB_1H$ с основанием $AH$ и высотой $AB$.
=S_{AOB_1H}=4\cdot4=16.
Опустим $HT\perp AO$. Из двух выражений для площади треугольника $AOH$:
=AO=\sqrt{4^2+3^2}=5,
=AO\cdot HT=AH\cdot AB=16\ \Rightarrow\ HT=\frac{16}5.
# Наклон к передней грани
=\deduce{&PH\perp(ABB_1)\\&HT\perp AO\\&AO\subset(ABB_1)}{\threeperp}{PT\perp AO.}
Значит, $\angle HTP$ — линейный угол при ребре $AO$. В прямоугольном треугольнике $PHT$:
=PT=\sqrt{3^2+\left(\frac{16}5\right)^2}=\frac{\sqrt{481}}5,
=\cos\angle HTP=\frac{HT}{PT}=\frac{16}{\sqrt{481}}.
=S=\frac{S_{AOB_1H}}{\cos\angle HTP}=16:\frac{16}{\sqrt{481}}.
!\sqrt{481}`
  ]
})
