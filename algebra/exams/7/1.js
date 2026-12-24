for (const variant of [1, 4]) {
  const first = variant === 1
  const tex = String.raw
  const sign = first ? '+' : '-'
  const opposite = first ? '-' : '+'
  const minus = first ? '-' : ''
  const reflected = first ? '' : '-'
  const base = first ? 'y+1' : '1-y'
  const restriction = first ? 'y>-1' : 'y<1'
  const answer = first
    ? tex`!a\in\left\{-\tfrac{11}2;-5;-1;-\tfrac12\right\}\cup[-3;-\tfrac32]`
    : tex`!a\in\left\{\tfrac12;1;5;\tfrac{11}2\right\}\cup[\tfrac32;3]`

  exam7(variant, 1, 4, 'Окружность и пучок прямых',
    tex`система
$\displaystyle\begin{cases}\log_{${base}}(x^2+y^2-4x${opposite}2y+1)=0,\\ax-y+a${sign}5=0\end{cases}$
имеет ровно одно решение.`, pencilPlot(first ? 1 : -1),
    tex`# Окружность и пучок прямых
=x^2+y^2-4x${opposite}2y+1=1
?${restriction},\quad y\ne0
=\begin{cases}(x-2)^2+(y${opposite}1)^2=5,\\y=a(x+1)${sign}5.\end{cases}
Все прямые проходят через $(-1;${reflected}5)$.
@
# Касание
=(x-2)^2+\big(a(x+1)${sign}4\big)^2=5,
=(1+a^2)x^2+2(a^2${sign}4a-2)x+(a${sign}4)^2-1=0.
=\frac D4=-(2a${sign}1)(2a${sign}11)=0.
=a=${minus}\tfrac12:\ (3;${reflected}3),\quad a=${minus}\tfrac{11}2:\ (-\tfrac15;${reflected}\tfrac35).
Обе допустимы.
# Секущие
=y=${minus}1\Rightarrow (x-2)^2=5-4=1\Rightarrow x=1,\ 3.
Секущая пересекает хорду — одна точка попадает на запрещённую дугу:
=a=\frac{${minus}6}{x+1},\quad x\in[1;3]
=\Rightarrow a\in${first ? '[-3;-\\tfrac32]' : '[\\tfrac32;3]'}.
На концах хорды вторые точки $(0;${reflected}2)$ и $(\tfrac7{13};${reflected}\tfrac{35}{13})$ допустимы.
=y=0\Rightarrow(x-2)^2=4\Rightarrow x=0,\ 4.
=a=\frac{${minus}5}{x+1}\in\{${minus}5;${minus}1\}.
Обе прямые проходят мимо запрещённой дуги и теряют по одной точке на оси.
${answer}`
  )
}
