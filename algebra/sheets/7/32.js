algebraSheet7({
  id: '32',
  title: 'Общий множитель с корнем',
  source: 'ЕГЭ, 2017',
  question: String.raw`Найдите все $a$, при каждом из которых уравнение
$\displaystyle\sqrt{3x-2}\cdot\ln(x-a)=\sqrt{3x-2}\cdot\ln(2x+a)$
имеет один корень на отрезке $[0;1]$.`,
  plot: comparison(
    [-0.1, 1.12, -0.15, 0.5],
    x => x >= 2 / 3 ? Math.sqrt(3 * x - 2) * Math.log((2 * x - 0.4) / (x + 0.4)) : NaN,
    null,
    [[2 / 3, '⅔', -12, 19], [0.8, '⅘', 12, 19]],
    'При a = −2/5 разность правой и левой частей равна нулю при x = 2/3 и x = 4/5'
  ),
  solutions: [
    String.raw`# Общий множитель
=\sqrt{3x-2}\bigl(\ln(x-a)-\ln(2x+a)\bigr)=0.
Не делим на корень: он сам может быть равен нулю.
?x-a>0,\quad 2x+a>0
=3x-2=0\iff x_1=\frac23.
=\ln(x-a)=\ln(2x+a)
=\iff x-a=2x+a\iff x_2=-2a.
# Проверка обоих корней
При $x_1=\frac23$ оба логарифма должны существовать:
=\begin{cases}\frac23-a>0,\\\frac43+a>0\end{cases}\iff a\in(-\tfrac43;\tfrac23).
Для $x_2$ учитываем корень и отрезок $[0;1]$:
?x\in[\tfrac23;1]
=-2a\in[\tfrac23;1]\iff a\in[-\tfrac12;-\tfrac13].
=x_2-a=2x_2+a=-3a>0.
# Ровно один корень
Весь второй промежуток лежит внутри первого. Исключим только те $a$, при которых корни различны:
=x_1=x_2\iff \frac23=-2a\iff a=-\frac13.
При $a=-\frac12$ корни $\frac23$ и $1$ различны, а при $a=-\frac13$ совпадают.
=(-\tfrac43;\tfrac23)\setminus[-\tfrac12;-\tfrac13)
!a\in(-\tfrac43;-\tfrac12)\cup[-\tfrac13;\tfrac23)`
  ]
})
