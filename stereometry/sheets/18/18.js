stereoSheet18({
  id: '18',
  title: 'Проекция грани единичного куба',
  source: 'ФЕН и ГеоФак НГУ · 2001, В1.1, № 5',
  question: String.raw`В единичном кубе $ABCDA_1B_1C_1D_1$ точка $M$ — середина ребра $CC_1$. Найдите площадь ортогональной проекции грани $BB_1C_1C$ на плоскость $BD_1M$.`,
  scene(method) {
    const A = [0, 0, 0],
      B = [1, 0, 0],
      C = [1, 1, 0],
      D = [0, 1, 0],
      a = [0, 0, 1],
      b = add(B, a),
      c = add(C, a),
      d = add(D, a),
      M = at(C, c),
      K = at(B, d),
      H = foot(c, B, M)

    return {
      points: { A, B, C, D, a, b, c, d, M, K, H },
      faces: ['ABCD', 'abcd', 'ABba', 'BCcb', 'CDdc', 'DAad'],
      edges: 'ABCDA abcda Aa Bb Cc Dd',
      cut: 'BdM',
      rotation: method ? [1.01, -.29] : [.36, -.58],
      parts: method ? ['BM MH cH', 'dH dc cH BM'] : ['BM Md Bd MK', 'dc Bc Mc'],
      plans: method ? [
        ['Продолжение BM за M', 'C₁H ⟂ BM', 'BCb',
          layer('BMc', 'BH cH', 'Bc', 'H'),
          layer('BMc', 'BCcbB BH cH', 'Bc', 'BCcbMH', 'BHc')],
        ['Разрез через ребро C₁D₁', 'φ — линейный угол при BM', 'Hcd',
          layer('Hcd', 'HcdH BH', '', 'H'),
          layer('Hcd', 'HcdH', '', 'Hcd', 'Hcd', [['cHd', 'φ']])]
      ] : [
        ['Треугольник BD₁M', 'MK — высота к диагонали куба', 'BdM',
          layer('BdM', 'MK', 'BC cd', 'K'),
          layer('BdM', 'BdMB MK', '', 'BdMK', 'BKM')],
        ['Проекция треугольника на грань', 'D₁ переходит в C₁', 'Ccb',
          layer('BMc', 'BcM', 'dc'),
          layer('BMc', 'BCcbB BcMB', '', 'BCcbM', 'BCM')]
      ],
      annotations(step, flat) {
        const groups = ['CM Mc']
        if (!method && !step) groups.push('BK Kd', 'BM Md')
        const lengths = method
          ? [{ BC: '1', Mc: '½' }, { cd: '1', cH: '1/√5' }]
          : [{ Bd: '√3', BM: '√5/2' }, { Mc: '½', BC: '1' }]
        return { groups, lengths: flat ? lengths[step] : {} }
      }
    }
  },
  solutions: [
    String.raw`# Треугольник в заданной плоскости
Вместо проекции всей грани сначала найдём площадь треугольника $BD_1M$. На двух гранях куба получаем
=BM^2=BC^2+CM^2=1+\frac14=\frac54,
=D_1M^2=D_1C_1^2+C_1M^2=\frac54.
Пусть $K$ — середина диагонали $BD_1$. Тогда $MK$ — высота равнобедренного треугольника.
=BD_1=\sqrt3,\quad MK=\sqrt{\frac54-\frac34}=\frac{\sqrt2}2,
=S_{BD_1M}=\frac12 BD_1\cdot MK=\frac{\sqrt6}4.
# Проецирование в обратную сторону
=\deduce{&D_1C_1\perp B_1C_1\\&D_1C_1\perp CC_1}{\perp}{D_1C_1\perp(BCC_1).}
Проекция треугольника $BD_1M$ на грань — $BC_1M$. Высота к стороне $C_1M$ равна $BC$.
=S_{BC_1M}=\frac12\cdot\frac12\cdot1=\frac14.
Угол $\varphi$ между плоскостями один и тот же при обоих направлениях проецирования.
=\cos\varphi=\frac{S_{BC_1M}}{S_{BD_1M}}=\frac1{\sqrt6},
=S_{\rm пр}=S_{BB_1C_1C}\cos\varphi=1\cdot\frac1{\sqrt6}.
!\dfrac{\sqrt6}6`,
    String.raw`# Перпендикуляр к линии пересечения
Плоскости пересекаются по $BM$. На грани $BCC_1B_1$ опустим $C_1H\perp BM$. Точка $H$ лежит за $M$, так как $\angle BMC_1=180^\circ-\angle BMC>90^\circ$.
В прямоугольных треугольниках $MHC_1$ и $MCB$ углы при $M$ равны как вертикальные. По подобию
=BM=\sqrt{1+\tfrac14}=\frac{\sqrt5}2,
=\frac{C_1H}{BC}=\frac{MC_1}{MB}\ \Rightarrow\ C_1H=\frac1{\sqrt5}.
# Линейный угол при BM
Ребро $D_1C_1$ перпендикулярно грани $BCC_1B_1$, поэтому $C_1H$ — проекция наклонной $D_1H$.
=\deduce{&BM\subset(BCC_1)\\&C_1H\perp BM\\&D_1C_1\perp(BCC_1)}{\threeperp}{D_1H\perp BM.}
Значит, острый угол $C_1HD_1$ равен углу между плоскостями. В прямоугольном треугольнике $HC_1D_1$:
=HD_1=\sqrt{\frac15+1}=\sqrt{\frac65},
=S_{\rm пр}=1\cdot\cos\angle C_1HD_1=\frac{HC_1}{HD_1}=\frac1{\sqrt6}.
!\dfrac{\sqrt6}6`
  ]
})
