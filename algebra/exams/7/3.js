for (const variant of [1, 4]) {
  const first = variant === 1
  const tex = String.raw
  const b = first ? 3 : 5
  const square = first ? 8 : 32
  const root = tex`\sqrt{${square}-(x-a)^2}`
  const k = first ? '' : '3'
  const question = tex`уравнение
$\displaystyle\begin{aligned}&2^{${root}}+2^{|x|-${b}}\\&\quad+${k}${root}+${k}|x|-${first ? 3 : 15}\\&=2^{-${root}}+2^{${b}-|x|}\end{aligned}$
имеет ровно три различных корня.`

  const left = tex`$x\in[-${b};0]$:
=(x-a)^2+(x+${b})^2=${square}
=\iff(2x+${b}-a)^2=${2 * square}-(a+${b})^2.
=x_1\ne x_2\iff(a+${b})^2<${2 * square}\iff a<${first ? 1 : 3}.`
  const count = first
    ? tex`# Сколько точек слева
${left}
При $a\in[0;1]$ концы вне круга, середина корней $\tfrac{a-3}2\in(-3;0)$. При $a=1$ — касание, при $a>1$ слева точек нет.
# Справа — одна точка
Для $a\in[0;1]$, $x\in[0;3]$:
=(x-a)^2+(3-x)^2=8
=\iff(2x-3-a)^2=16-(3-a)^2>0.
Середина корней $\tfrac{3+a}2\in(0;3)$, $B$ снаружи. Из двух точек остаётся одна, когда $C$ внутри:
=OC<2\sqrt2\iff 3-a<2\sqrt2\iff a>3-2\sqrt2.
=\begin{array}{c|c|c|c}a&[0;3-2\sqrt2]&(3-2\sqrt2;1)&1\\\hline\text{Корней}&4&3&2\end{array}
!a\in(-1;2\sqrt2-3)\cup(3-2\sqrt2;1)`
    : tex`# Правая ветвь и общая вершина
=OB^2=a^2+25,\qquad OC=|5-a|.
При $a\le\sqrt7$ отрезок $BC$ внутри круга, возможная общая точка $B$ уже учтена слева.
При $a>\sqrt7$ справа не более одной точки: $B$ снаружи, а $C$ внутри до $a=5+4\sqrt2$. Дальше круг уходит за $C$.
# Два пересечения слева
${left}
При $a\in(\sqrt7;3)$ концы $AB$ вне круга, середина корней $\tfrac{a-5}2\in(-5;0)$, а $C$ внутри круга. Итого $2+1=3$. При $a=3$ слева касание.
!a\in(-3;-\sqrt7)\cup(\sqrt7;3)`

  exam7(variant, 3, 4, 'Полуокружность и ломаная', question, roofPlot(b, square),
    tex`# Полуокружность и ломаная
=f(t)=2^t-2^{-t}+${k}t\quad\text{строго возрастает}.
=f(${root})=f(${b}-|x|)
=\iff ${root}=${b}-|x|.
Симметрия $(x,a)\leftrightarrow(-x,-a)$: рассмотрим $a\ge0$.
@
${count}`
  )
}
