{
  const roots = String.raw`=x^2-x+a=0,\quad D=1-4a.
При $a\le\frac14$:
=x_1=\frac{1-\sqrt{1-4a}}2,\quad x_2=\frac{1+\sqrt{1-4a}}2.
Сравним корни с границей ОДЗ $x=a$. Поскольку $x_1\le x_2$, достаточно проверить $x_1$. Подставим его в уравнение:
=x_1^2-x_1+a=0\iff x_1=a+x_1^2.
При $a\ne0$ ноль не может быть корнем: подстановка $x=0$ даёт $a=0$. Значит, $x_1^2>0$ и
=a<a+x_1^2=x_1\le x_2.
При $a=0$ получаем $x_1=0=a$, $x_2=1$. Обе точки исключены по ОДЗ.`
  const negative = String.raw`=a<0\implies\sqrt{1-4a}>1\implies x_1<0<1<x_2.
При $x=-1$ основание $x^2$ равно $1$. Сравним с этой точкой левый корень:
=x_1<-1\iff\frac{1-\sqrt{1-4a}}2<-1
=\iff\sqrt{1-4a}>3\iff1-4a>9
=\iff -4a>8\iff a<-2.
=\begin{array}{c|c}a<-2&x_1<-1\\a=-2&x_1=-1,\quad x_2=2\\a\in(-2;0)&x_1\in(-1;0)\end{array}`

  const positive = String.raw`При $a\in(0;\frac14)$:
=x^2-x+a=(x-x_1)(x-x_2)>0.
~+> :0 x_1 x_2
При $a=\frac14$:
=\left(x-\frac12\right)^2>0.
~+> *\frac12`
  const answer = String.raw`# Пересечение с ОДЗ
=x\in(a,+\infty)\setminus\{-1,0,1\}.
При $a<-2$ уже имеем $x_1\in(a;-1)$. При $a\in(-2;0)$ пересекаем с лучом $x>a$:
=(-1;x_1)\cap(a;+\infty)
=\;=\begin{cases}(-1;x_1),&a\in(-2;-1],\\(a;x_1),&a\in(-1;0).\end{cases}
=x_1=\frac{1-\sqrt{1-4a}}2,\qquad x_2=\frac{1+\sqrt{1-4a}}2.
!\begin{array}{c|l}a&x\\\hline a<-2&(x_1;-1)\cup(1;x_2)\\\hdashline a=-2&(1;2)\\\hdashline a\in(-2;-1]&(-1;x_1)\cup(1;x_2)\\\hdashline a\in(-1;0)&(a;x_1)\cup(1;x_2)\\\hdashline a\in(0;\frac14]&(a;x_1)\cup(x_2;1)\\\hdashline a\in(\frac14;1)&(a;1)\\\hdashline a=0\ \text{или}\ a\ge1&\varnothing\end{array}`
  algebraSheet8({
    id: '18',
    title: 'Логарифм с основанием x²',
    source: 'Неравенство с параметром',
    question: String.raw`$\displaystyle\log_{x^2}(x-a)>1$`,
    plot: {
      bounds: [-1.55, 2.55, -2.9, 1],
      vertex: [.5, .25],
      factor: -1,
      level: -1,
      slider: [-2.4, .6, .05],
      excluded: (x, y, primary, a) => x <= a || [-1, 0, 1].includes(x),
      region: a => ({ bands: [[-Infinity, a]], vertical: [-1, 0, 1] }),
      exclusion: 'Вне ОДЗ: $x\\le a$ или $x\\in\\{-1;0;1\\}$',
      guides: [-1, 2],
      points: [
        [-1, '(−1; −2)', 0, 21],
        [2, '(2; −2)', 0, 21],
        [0, '0', -12, 17],
        [1, '1', 9, 17],
        [.5, '(½; ¼)', 10, -12]
      ],
      description: 'Пересечения параболы y = x − x² с горизонталью y = a'
    },
    solutions: [
      String.raw`# Сравнение аргументов
?x\notin\{-1,0,1\},\quad x>a
=1=\log_{x^2}x^2.
=x^2-1>0.
~+> -1 1
=|x|>1:\quad x-a>x^2\iff a<x-x^2.
=|x|\in(0;1):\quad x-a<x^2\iff x-x^2<a.
При $|x|>1$ нужна часть параболы выше горизонтали $y=a$. При $|x|\in(0;1)$ — ниже неё и правее $x=a$.
${roots}
@
# Сравнение $x_1$ с $-1$ при $a<0$
${negative}
$\mathbf{1.}\quad x<-1\implies x^2>1$. Знак сохраняется:
=x-a>x^2\iff(x-x_1)(x-x_2)<0.
~+< x_1 :0 x_2
=(x_1,x_2)\cap(-\infty,-1)
=\;=\begin{cases}(x_1;-1),&a<-2,\\\varnothing,&a\in[-2;0).\end{cases}
$\mathbf{2.}\quad x\in(-1;0)\implies x^2\in(0;1)$. Знак меняется:
=x-a<x^2\iff(x-x_1)(x-x_2)>0.
~+> x_1 :0 x_2
Так как $x_2>1$, луч $x>x_2$ не подходит.
=(-\infty,x_1)\cap(-1,0)
=\;=\begin{cases}\varnothing,&a\le-2,\\(-1;x_1),&a\in(-2;0).\end{cases}
$\mathbf{3.}$ При $x\in(0;1)$ нужно $x-a<x^2$, но
=x-a>x>x^2\implies\varnothing.
=x>1:\quad x-a>x^2\iff x\in(1;x_2).
# Неотрицательные значения параметра
При $a\ge0$ и $x>1$ решений нет:
=x-x^2<0\le a,\quad\text{а нужно }x-x^2>a.
При $x\in(0;1)$ учитываем $x>a$:
=x\in(a;1),\qquad x^2-x+a>0.
=a\in(0;\tfrac14]:\quad a<x_1\le x_2<1.
${positive}
=x\in(\tfrac14;\tfrac12)\cup(\tfrac12;1).
=a\in(\tfrac14;1):\quad D<0\implies x\in(a;1).
При $a=0$ на $(0,1)$ имеем $x^2-x<0$. При $a\ge1$ промежуток пуст.
${answer}`,
      String.raw`# Рационализация
=\log_{x^2}(x-a)-1=\frac{\ln(x-a)-\ln x^2}{\ln x^2}.
Так как $\ln$ возрастает, знак числителя совпадает со знаком $x-a-x^2$, а знак знаменателя — со знаком $x^2-1$.
&\dfrac{x-a-x^2}{x^2-1}>0|x>a,\quad x\notin\{-1,0,1\}
=\frac{x^2-x+a}{x^2-1}<0.
${roots}
# Метод интервалов при $a<0$
${negative}
=\frac{(x-x_1)(x-x_2)}{(x-1)(x+1)}<0.
=a<-2:\quad a<x_1<-1<0<1<x_2.
~+< x_1 /-1 :0 /1 x_2
=x\in(x_1,-1)\cup(1,x_2).
=a\in(-2;0):\quad -1<x_1<0<1<x_2.
~+< /-1 x_1 :0 /1 x_2
=x\in(-1,x_1)\cup(1,x_2).
При $a=-2$ множитель $x+1$ сокращается, но $x=-1$ исключён по ОДЗ:
=\frac{(x+1)(x-2)}{(x+1)(x-1)}<0.
~+< /*-1 /1 2
=x\in(1;2).
# Неотрицательные значения параметра
=a=0:\quad x>0,\quad\frac{x^2-x}{x^2-1}=\frac{x}{x+1}>0.
=a\in(0;\tfrac14]:\quad a<x_1\le x_2<1.
На $(a,1)$ знаменатель отрицателен. Нужен положительный числитель. При $x>1$ оба знака положительны.
${positive}
=x\in(a,x_1)\cup(x_2,1).
При $a>\frac14$ числитель всюду положителен. Остаётся $x\in(a;1)$, что возможно только при $a<1$.
${answer}`
    ]
  })
}
