for (const variant of [1, 4]) {
  const first = variant === 1
  const tex = String.raw
  const question = first
    ? tex`\begin{cases}e^{x-1}+y=a,\\e^{y-1}+x=a\end{cases}`
    : tex`\begin{cases}\ln(x-2)+y=a,\\\ln(y-2)+x=a\end{cases}`
  const plot = first
    ? comparison([-2, 3, -2, 3], x => 2.5 - Math.exp(x - 1), x => 1 + Math.log(2.5 - x),
      [[-1.6866, ''], [1.23504, ''], [2.43188, '']], 'Графики системы при a = 2,5')
    : comparison([-.4, 7, -.4, 7], x => 3.5 - Math.log(x - 2), x => 2 + Math.exp(3.5 - x),
      [[2.06812, ''], [3.26496, ''], [6.1866, '']], 'Графики системы при a = 3,5')
  plot.diagonal = true
  if (!first) {
    plot.exclusion = 'Вне ОДЗ: $x\\le2$ или $y\\le2$'
    plot.region = { bands: [[-Infinity, 2]], below: 2 }
    plot.excluded = (x, y) => x <= 2 || y <= 2
  }

  const curves = first
    ? tex`=y=a-e^{x-1},\qquad y=1+\ln(a-x).
?x<a
=x=y:\quad x+e^{x-1}=a.`
    : tex`=y=a-\ln(x-2),\qquad y=2+e^{a-x}.
?x>2,\quad y>2
=x=y:\quad x+\ln(x-2)=a.`
  const derivative = first
    ? tex`=f(x)=1+\ln(a-x)-a+e^{x-1},
=f'(x)=\frac{(a-x)e^{x-1}-1}{a-x}.
=\big((a-x)e^{x-1}\big)'=(a-1-x)e^{x-1},
=\max_{x<a}(a-x)e^{x-1}=e^{a-2}\quad(x=a-1).`
    : tex`=f(x)=a-\ln(x-2)-2-e^{a-x},
=f'(x)=\frac{(x-2)e^{a-x}-1}{x-2}.
=\big((x-2)e^{a-x}\big)'=(3-x)e^{a-x},
=\max_{x>2}(x-2)e^{a-x}=e^{a-3}\quad(x=3).`
  const threshold = first ? 2 : 3
  const crossing = first
    ? tex`=a>2\Rightarrow x_0>1,\quad a-x_0=e^{x_0-1},
=f'(x_0)=e^{x_0-1}-e^{1-x_0}>0.
=\lim_{x\to-\infty}f(x)=+\infty,\quad\lim_{x\to a-0}f(x)=-\infty.`
    : tex`=a>3\Rightarrow x_0>3,\quad e^{a-x_0}=x_0-2,
=f'(x_0)=x_0-2-\frac1{x_0-2}>0.
=\lim_{x\to2+0}f(x)=+\infty,\quad\lim_{x\to+\infty}f(x)=-\infty.`

  exam7(variant, 4, 2, 'Симметричная система',
    tex`система
$\displaystyle ${question}$
имеет ровно три решения.`, plot,
    tex`# Пересечения графиков
${curves}
На диагонали всегда один корень $x_0$: левая часть возрастает от $-\infty$ до $+\infty$. Нужны ещё две симметричные точки.
@
На рисунке $a=${first ? '2' : '3'}{,}5$.
# Разность ординат
${derivative}
При $a\le${threshold}$ разность убывает. При $a>${threshold}$ производная имеет не более двух нулей, значит, пересечений не больше трёх.
# Переход через диагональ
${crossing}
В $x_0$ знак меняется с минуса на плюс. По непрерывности есть ещё по корню слева и справа.
!a>${threshold}`
  )
}
