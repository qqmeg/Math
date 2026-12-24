{
  const answer = String.raw`!\begin{array}{c|l}p&x\\\hline p>0&(-\infty;p/2)\\\hdashline p\in(-2;0)&[1-\sqrt{-2p};\,p+1)\\\hdashline p\le-2\ \text{или}\ p=0&\varnothing\end{array}`
  algebraSheet8({
    id: '19',
    title: 'Переменное основание',
    source: 'Неравенство с параметром',
    question: String.raw`$\displaystyle\log_{p-x+1}(p^2-2px)\le2$`,
    plot: {
      bounds: [-1.65, 3.65, -.8, 5],
      vertex: [1, 0],
      factor: 1,
      level: 1,
      excluded: x => x <= -.25 || x >= .5,
      holes: [-.25, .5],
      guides: [2],
      points: [
        [1, '1', 0, 21],
        [0, '(0; 1)', -32, -10],
        [2, '(2; 1)', 32, -10]
      ],
      description: 'При p = −½ парабола y = (x − 1)² пересекает уровень 1 при x = 0 и x = 2'
    },
    solutions: [
      String.raw`# Когда основание больше единицы?
?p(p-2x)>0
Чтобы выбрать знак сравнения, выясним, с какой стороны от $p$ лежит $x$. Аргумент $p(p-2x)$ должен быть положителен. При $p=0$ это невозможно.
=p-x+1>1\iff p-x>0.
При $p>0$:
~-> :0 p
=p>0:\quad p(p-2x)>0.
~-> :0 \frac{p}{2}
=p>0,\quad x<\frac p2\quad\Longrightarrow\quad p-x+1>1.
Нужно доказать $p^2-2px\le(p-x+1)^2$.
=p^2-2px=(p-x)^2-x^2
=\le(p-x)^2<(p-x+1)^2.
Подходит вся ОДЗ: $x<\frac p2$.
# Основание меньше единицы
?x<p+1,\quad x\ne p
=p<0:\quad p(p-2x)>0.
~+> \frac{p}{2} :0
=\begin{cases}x>\frac p2,\\x<p+1\end{cases}\iff x\in(\tfrac p2;p+1).
Интервал непуст при $\frac p2<p+1$, то есть $p\in(-2;0)$.
=x>\frac p2>p\implies p-x+1\in(0;1).
Логарифм убывает, знак меняется:
=p^2-2px\ge(p-x+1)^2
=\iff x^2-2x+1+2p\le0
=\iff(x-1)^2\le-2p.
Схема при $p=-1$:
~+<= 1-\sqrt{-2p} :0 1+\sqrt{-2p}
Так как $x<p+1<1$, остаётся $x\ge1-\sqrt{-2p}$.
# Пересечение с ОДЗ
При $p\in(-2;0)$ обе части каждого сравнения перед возведением в квадрат положительны.
=\sqrt{-2p}<1-\frac p2\iff\left(1+\frac p2\right)^2>0.
=\sqrt{-2p}>-p\iff p(p+2)<0.
~+<p -2 0
=\frac p2<1-\sqrt{-2p}<p+1.
${answer}`,
      String.raw`# Рационализация
=\frac{\ln(p^2-2px)-\ln\big((p-x+1)^2\big)}{\ln(p-x+1)}\le0.
Логарифм возрастает, поэтому в числителе сравниваем аргументы, а в знаменателе — основание с единицей.
&\dfrac{p^2-2px-(p-x+1)^2}{p-x}\le0|x<p+1,\quad x\ne p|p(p-2x)>0
=(p-x+1)^2-(p^2-2px)=(x-1)^2+2p.
=\frac{(x-1)^2+2p}{p-x}\ge0.
# Знак знаменателя
При $p=0$ аргумент равен нулю. При $p>0$ из $p(p-2x)>0$ следует $x<p/2$.
=p>0:\quad\frac{\pos{(x-1)^2+2p}}{p-x}\ge0.
~->= :0 /p
Дробь положительна на всей ОДЗ.
При $p<0$ пересекаем условия на аргумент и основание:
=x\in(\tfrac p2;p+1),\qquad \frac p2<p+1\iff p>-2.
=p\in(-2;0)\implies x>\frac p2>p,\quad x<p+1<1.
=p-x<0\quad\Longrightarrow\quad (1-x)^2\le-2p
Схема при $p=-1$:
~+<= 1-\sqrt{-2p} :0 1+\sqrt{-2p}
=\iff 1-x\le\sqrt{-2p}\iff x\ge1-\sqrt{-2p}.
# Пересечение с ОДЗ
При $p\in(-2;0)$ имеем $\sqrt{-2p}\in(0;2)$. Выделим квадрат в разности левых границ:
=1-\sqrt{-2p}-\frac p2=\frac{(2-\sqrt{-2p})^2}{4}>0.
=p+\sqrt{-2p}=\sqrt{-2p}\left(1-\frac{\sqrt{-2p}}2\right)>0.
=\frac p2<1-\sqrt{-2p}<p+1.
${answer}`
    ]
  })
}
