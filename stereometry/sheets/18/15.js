stereoSheet18({
  id: '15',
  title: 'Угол наклона сечения пирамиды',
  source: 'ПЗ-10 · № 4.096а',
  question: String.raw`В правильной треугольной пирамиде $MABC$ проведено сечение через середину ребра $MC$ и вершины $A$ и $B$. Площадь этого сечения составляет $\frac89$ площади основания пирамиды. Найдите угол между плоскостью сечения и основанием пирамиды.`,
  scene(method) {
    const A = [-Math.sqrt(3), 0, 0],
      B = [Math.sqrt(3), 0, 0],
      C = [0, 3, 0],
      O = [0, 1, 0],
      M = [0, 1, 4 * Math.sqrt(7) / 3],
      K = at(M, C),
      H = at(A, B),
      P = at(O, C)

    return {
      points: { A, B, C, M, O, K, H, P },
      names: method ? { H: 'T', K: 'N' } : {},
      faces: ['ABC', 'MAB', 'MBC', 'MCA'],
      edges: 'ABCA MA MB MC',
      cut: 'ABK',
      rotation: method ? [1.05, -.32] : [.24, -.46],
      parts: method ? ['HK HA HB', 'HM HC HK MC'] : ['MO KP CO', 'CH PH AB'],
      plans: method ? [
        ['Сечение ABN', 'TN — высота к общей стороне AB', 'ABK',
          layer('ABK', 'HK HC HM', '', 'H'),
          layer('ABK', 'ABKA HK', '', 'ABKH', 'BHK')],
        ['Медиана TN', 'φ — угол между TN и TC', 'HCM',
          layer('HCM', 'MHC HK', '', 'H'),
          layer('HCM', 'HCMH HK', '', 'HCMK', '', [['KHC', 'φ']])]
      ] : [
        ['Вертикальный разрез MOC', 'KP — средняя линия', 'OCM',
          layer('MOC', 'MOC KP', '', 'OP'),
          layer('MOC', 'MOCM KP', '', 'MOCPK', 'MOC KPC')],
        ['Основание ABC', 'ABP — проекция сечения', 'ABC',
          layer('ABP', 'APB HC', 'KP', 'HOP'),
          layer('ABP', 'ABCA APB HC', '', 'ABCHOP', 'AHC')]
      ],
      annotations(step, flat) {
        const groups = ['MK KC', 'AH HB']
        if (method && !step) groups.push('AK BK')
        if (!method && !step) groups.push('OP PC')
        return { groups, lengths: flat && method ? { HK: '8/9', HC: '1' } : {} }
      }
    }
  },
  solutions: [
    String.raw`# Проекция середины ребра
Пусть $K$ — середина $MC$, $O$ — центр основания. В треугольнике $MOC$ через $K$ проведём $KP\parallel MO$, $P\in OC$.
=\deduce{&MO\perp(ABC)\\&KP\parallel MO}{\perp}{KP\perp(ABC).}
По теореме о средней линии $OP=PC$. Значит, проекция сечения $ABK$ — треугольник $ABP$.
# Доля площади основания
Пусть $H$ — середина $AB$. Центр $O$ делит медиану $CH$ в отношении $2:1$ от вершины $C$.
=HP=HO+\tfrac12 OC=\tfrac23 HC.
Так как $CH\perp AB$, площади треугольников с основанием $AB$ относятся как их высоты.
=\frac{S_{ABP}}{S_{ABC}}=\frac{HP}{HC}=\frac23.
По теореме о площади проекции для искомого угла $\varphi$:
=\cos\varphi=\frac{S_{ABP}}{S_{ABK}}=\frac23:\frac89=\frac34.
!\arccos\frac34`,
    String.raw`# Высота самого сечения
Обозначим середины $AB$ и $MC$ через $T$ и $N$. Треугольники $AMC$ и $BMC$ равны по трём сторонам, поэтому равны и их медианы $AN$ и $BN$.
=\deduce{&AN=BN,\ AT=TB\\&AC=BC}{\perp}{TN\perp AB,\ TC\perp AB.}
Искомый угол образуют прямые $TN$ и $TC$. Примем $TC$ за единицу.
=TN=TC\cdot\frac{S_{ABN}}{S_{ABC}}=\frac89.
# Медиана в треугольнике MTC
В равнобедренном треугольнике $MAB$ имеем $MT\perp AB$. Из $MA=MC$ и $\angle ACT=30^\circ$ получаем
=MC^2-MT^2=MA^2-MT^2=AT^2=\frac13.
По формуле длины медианы $TN$:
=4TN^2=2MT^2+2TC^2-MC^2,
=4CN^2=MC^2=4TN^2-2+\frac23.
По теореме косинусов в треугольнике $TCN$:
=\cos\angle NTC=\frac{TN^2+1-CN^2}{2TN}=\frac{4/3}{16/9}=\frac34.
Угол $NTC$ острый, значит, он и есть искомый.
!\arccos\frac34`
  ]
})
