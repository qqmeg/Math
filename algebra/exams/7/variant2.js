{
  const tex = String.raw
  const ask = (formula, count) => tex`уравнение
$\displaystyle ${formula}$
имеет ровно ${count}.`
  const one = 'один корень'
  const two = 'два различных корня'
  const three = 'три различных корня'
  const answers = [
    tex`!a\in[-2;2]\cup\{\tfrac{10}3\}`,
    tex`!a\in(-\infty;1]\cup\{\tfrac32;\tfrac73;4\}\cup[5;+\infty)`,
    tex`!a\in\{-\tfrac{49}4;-12\}\cup[-10;-6)\cup(-6;0)`,
    tex`!a\in\{-\tfrac32;-\tfrac12\}`
  ]

  exam7(2, 1, null, 'Один корень на отрезке',
    ask('4^x-2a\\cdot2^x+a^2+3a-10=0', `${one} на отрезке $[1;2]$`),
    {
      ...comparison([-1, 6, -6, 8], x => (x - 3) ** 2 - 1, null,
        [[2, '2'], [4, '4']], 'Два корня на концах отрезка при a = 3'),
      roots: {
        bounds: [-1, 6, -6, 8], interval: [2, 4], axis: 'ъ',
        examples: [[2, 1, -4, 0], [3, 1, -6, 8], ['10/3', 1, -20 / 3, 100 / 9]],
        description: 'Один конец, оба конца и касание внутри отрезка'
      }
    },
    tex`# Парабола на отрезке
=ъ=2^x,\qquad x\in[1;2]\iff ъ\in[2;4].
=f(ъ)=(ъ-a)^2+3a-10=0.
@roots
=f(2)=(a+2)(a-3),\quad f(4)=(a-2)(a-3).
# Разные знаки на концах
=f(2)f(4)<0\iff(a+2)(a-2)(a-3)^2<0.
~+<a -2 2 *3
=a\in(-2;2).
# Концы и касание
=\begin{array}{c|c|c}a&ъ_1,\ ъ_2&ъ\in[2;4]\\\hline -2&-6,\ 2&2\\2&0,\ 4&4\\3&2,\ 4&2,\ 4\end{array}
При $a=3$ подходят оба конца. Касание:
=\begin{cases}3a-10=0,\\a\in(2;4)\end{cases}\iff a=\frac{10}3.
${answers[0]}`
  )

  exam7(2, 2, null, 'Два запрещённых значения основания',
    ask(tex`\log_{x+a}(x^2+(a-3)x-2a^2+9a-9)=0`, one),
    {
      description: 'Основания при двух корнях',
      exclusion: 'Вне ОДЗ: $x+a\\le0$ или $x+a=1$',
      draw: basePlot
    },
    tex`# Корни и основания
=x^2+(a-3)x-2a^2+9a-9=1
?x+a>0,\quad x+a\ne1
=\iff(x-a+2)(x+2a-5)=0.
=\begin{array}{c|c|c}x&x+a&\text{ОДЗ}\\\hline x_1=a-2&2a-2&a>1,\ a\ne\tfrac32\\x_2=5-2a&5-a&a<5,\ a\ne4\end{array}
@
# Одна ветвь или совпадение
=a\le1\ \text{или}\ a=\tfrac32:\quad x_2;
=a\ge5\ \text{или}\ a=4:\quad x_1.
=x_1=x_2\iff a=\tfrac73,\quad x+a=\tfrac83.
${answers[1]}`
  )

  exam7(2, 3, null, 'Логарифм и квадратный множитель',
    ask(tex`(x^2+7x-a)(\log_2(2x-a)-2)=0`, two),
    parameterPlot(2),
    tex`# Допустимая часть параболы
=\log_2(2x-a)=2\iff a=2x-4.
?2x-a>0
=a=x^2+7x\Rightarrow 2x-a=-x(x+5)>0.
~-> -5 0
=x\in(-5;0).
@
# Уровни и совпадения
=a=(x+\tfrac72)^2-\tfrac{49}4.
Концы $(-5;-10)$ и $(0;0)$ выколоты. На параболе одна точка при $a=-\tfrac{49}4$ или $a\in[-10;0)$.
=x^2+7x=2x-4\iff(x+1)(x+4)=0.
=a=-12:\ x=-4,-3;\qquad a=-6:\ x=-1.
При $a=-12$ добавляем уровень, при $a=-6$ исключаем.
${answers[2]}`
  )

  exam7(2, 4, null, 'Две параболы и касание',
    ask(tex`\log_2\frac{x^2+2x+4}{4|x-a|+1}=4|x-a|-x^2-2x-3`, three),
    {
      level: -.5, slider: [-3, 1, .05],
      description: 'Две параболы на плоскости (x, a) и горизонтальный уровень',
      draw(svg, a) {
        const { path, label, mark, finish } = examAxes(svg, 254, 79, 38, 40, 'a')
        for (const sign of [-1, 1]) {
          const h = -1 - 2 * sign
          const k = -1 - sign / 2
          path(Array.from({ length: 201 }, (_, i) => {
            const x = i / 20 - 6
            return [x, k + sign * (x - h) ** 2 / 4]
          }), sign > 0 ? 'var(--green)' : 'var(--ink)')
          label(h, k, sign > 0 ? '(−3; −1,5)' : '(1; −0,5)', sign * -43, sign * 17)
          if (sign * (a - k) >= 0) {
            const delta = 2 * Math.sqrt(sign * (a - k))
            mark(h - delta, a)
            mark(h + delta, a)
          }
        }
        path([[-7, a], [5, a]], '#adbcc4', '5 4')
        finish()
      }
    },
    tex`# Две параболы
Числитель и знаменатель положительны. Разность числителя и знаменателя противоположна правой части, поэтому равенство возможно только при дроби, равной $1$.
=x^2+2x+4=4|x-a|+1
=\iff(x+1)^2+2=4|x-a|.
=a=x\pm\frac{(x+1)^2+2}4.
=a=\frac{(x+3)^2}4-\frac32\quad\text{или}\quad a=-\frac{(x-1)^2}4-\frac12.
@
# Касание одной из ветвей
Параболы не пересекаются. Три точки дают только уровни вершин:
=a=-\tfrac32:\quad x=-3,\quad x=1\pm2.
=a=-\tfrac12:\quad x=1,\quad x=-3\pm2.
${answers[3]}`
  )
}
