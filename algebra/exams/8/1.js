{
  const add = algebraExamVariant(1)
  const tex = String.raw

  add(1, 'Разложение на простые множители', tex`Выразите $\log_{180}450$ через $a=\log_2 3$ и $b=\log_3 5$.`,
    examCurve([-1, 650, -1, 10], x => Math.log2(x), 'Оба логарифма приведены к основанию 2', { marks: [180, 450], region: { bands: [[-1, 0]] } }),
    tex`# Основание 2 для обоих логарифмов
=\log_2 5=(\log_2 3)(\log_3 5)=ab.
=\log_{180}450=\frac{\log_2(2\cdot3^2\cdot5^2)}{\log_2(2^2\cdot3^2\cdot5)}
!\dfrac{1+2a+2ab}{2+2a+ab}`)

  add(2, 'Разность раскладывается на множители', tex`Сравните $13^{\lg169}$ и $12\cdot10^{\lg^2 13}+13$.`,
    examCurve([-2, 20, -40, 100], x => (x+1)*(x-13), 'Разность в зависимости от ъ', { horizontal: 'ъ', marks: [-1, 13] }),
    tex`# Квадрат одной и той же степени
=ъ=10^{(\lg13)^2}>10^{\lg13}=13,\qquad \lg13>1.
=13^{\lg169}=(10^{\lg13})^{2\lg13}=10^{2(\lg13)^2}=ъ^2.
=ъ^2-(12ъ+13)=(ъ+1)(ъ-13)>0.
!13^{\lg169}>12\cdot10^{\lg^2 13}+13.`)

  add(3, 'Корень и знак аргумента', tex`Найдите область определения $y=\log_{1{,}5-|x+2|}\bigl(\sqrt{3-|2x+6|}+x+3\bigr)$.`,
    examCurve([-5, 0.5, -2, 3], x => Math.sqrt(3-Math.abs(2*x+6))+x+3, 'Аргумент логарифма и границы ОДЗ', {
      holes: [-3.5, -2.5, -1.5], marks: [-3.5, -2.5, -1.5], excluded: x => !(x > -3.5 && x < -1.5 && x !== -2.5)
    }),
    tex`# Аргумент строго положителен
=ъ=x+3,\qquad \sqrt{3-2|ъ|}+ъ>0.
=ъ\ge0:\quad 3-2ъ\ge0\iff ъ\in[0;\tfrac32].
=ъ<0:\quad\sqrt{3+2ъ}>-ъ>0.
=3+2ъ>ъ^2\iff(ъ+1)(ъ-3)<0.
~+<ъ -1 3
=ъ\in(-1;0)\cup[0;\tfrac32]\iff x\in(-4;-\tfrac32].
# Основание положительно и не равно единице
=|x+2|<\tfrac32,\quad |x+2|\ne\tfrac12
=\iff x\in(-\tfrac72;-\tfrac12),\quad x\ne-\tfrac52,\,-\tfrac32.
@
!x\in(-\tfrac72;-\tfrac52)\cup(-\tfrac52;-\tfrac32).`)

  add(4, 'Амплитуда 15', tex`Найдите множество значений $y=\log_2(17-9\sin x+12\cos x)$.`,
    examCurve([-5, 5, -1, 6], x => Math.log2(17-9*Math.sin(x)+12*Math.cos(x)), 'Минимум 1 и максимум 5', { marks: [-Math.atan(3/4), Math.PI-Math.atan(3/4)] }),
    tex`# Сдвинутый косинус
=\sqrt{12^2+9^2}=15.
=12\cos x-9\sin x=15(\tfrac45\cos x-\tfrac35\sin x).
=17-9\sin x+12\cos x=17+15\cos(x+\alpha),
=\cos\alpha=\tfrac45,\qquad\sin\alpha=\tfrac35.
=17+15\cos(x+\alpha)\in[2;32].
@
!y\in[1;5]`)

  add(5, 'Знаменатель входит в разложение', tex`Решите $\dfrac{2\cos2x+3\sin2x+6\cos^2x}{\sin x+\cos x}=2(\sin x-\cos x)$.`,
    examTrig(x => (5*Math.cos(x)-2*Math.sin(x))/2.7, 'Нули 5 cos x − 2 sin x'),
    tex`# Вынесем общий множитель
?\sin x+\cos x\ne0
=2(\sin x-\cos x)(\sin x+\cos x)=-2\cos2x.
=4\cos2x+3\sin2x+6\cos^2x=0
=\iff 5\cos^2x+3\sin x\cos x-2\sin^2x=0
=\iff2(\sin x+\cos x)(5\cos x-2\sin x)=0.
# Остаётся линейное равенство
=\sin x=\tfrac52\cos x,\quad\cos x\ne0;
=\sin x+\cos x=\tfrac72\cos x\ne0.
!x=\arctan\tfrac52+\pi k,\quad k\in\mathbb Z.`)

  add(6, 'Отношение оснований 3 к 2', tex`Решите $9^{4x-x^2+1}+4^{4x-x^2+1}=13\cdot6^{4x-x^2}$.`,
    examCurve([-2, 6, -5, 5], x => 4*x-x*x, 'Парабола показателя: уровни 0 и −2', { other: () => -2, marks: [0, 4, 2-Math.sqrt(6), 2+Math.sqrt(6)] }),
    tex`# Взаимно обратные степени
=9\cdot9^{4x-x^2}+4\cdot4^{4x-x^2}=13\cdot6^{4x-x^2}\quad\big|:6^{4x-x^2}>0
=9\left(\tfrac32\right)^{4x-x^2}+4\left(\tfrac23\right)^{4x-x^2}=13.
=ъ=\bigl(\tfrac32\bigr)^{4x-x^2}>0,\qquad 9ъ+\frac4ъ=13.
=9ъ^2-13ъ+4=0\iff(ъ-1)(9ъ-4)=0.
# Два значения показателя
=\begin{aligned}ъ=1&\iff 4x-x^2=0\iff x\in\{0;4\},\\ъ=\tfrac49&\iff 4x-x^2=-2\iff (x-2)^2=6.\end{aligned}
!x\in\{2-\sqrt6;\,0;\,4;\,2+\sqrt6\}.`)

  add(7, 'Смена основания сокращает множитель', tex`Решите $\log_{x-4}(x-2)\cdot\log_7(x^2-8x+16)+\log_7((8-x)^2)=2$.`,
    examCurve([0, 10, -1, 19], x => Math.abs((x-2)*(8-x)), 'Модуль произведения и уровень 7', { other: () => 7, holes: [4, 5, 8], excluded: x => x<=4 || x===5 || x===8, marks: [5+Math.SQRT2, 9] }),
    tex`# Собираем логарифмы
?x>4,\quad x\ne5,\quad x\ne8
=\log_7((x-4)^2)=2\log_7(x-4).
=\frac{\log_7(x-2)}{\log_7(x-4)}\cdot2\log_7(x-4)=2\log_7(x-2).
=2\log_7(x-2)+2\log_7|8-x|=2
=\iff |(x-2)(8-x)|=7\iff |9-(x-5)^2|=7.
# Два квадрата
=(x-5)^2\in\{2;16\}\iff x\in\{1;\,5-\sqrt2;\,5+\sqrt2;\,9\}.
$1<4$, $5-\sqrt2<4$; $5+\sqrt2\in(6;7)$ и $9>8$ подходят.
!x\in\{5+\sqrt2;\,9\}.`)

  add(8, 'Одна ветвь отсекается знаменателем', tex`Решите $\dfrac{5\cos2x+4\cos x-1}{\sin2x-11\cos^2x+3}=0$.`,
    examTrig(Math.cos, 'Уровни косинуса −1 и 3/5', () => .6),
    tex`# Нули числителя
=5(2\cos^2x-1)+4\cos x-1=0
=\iff 5\cos^2x+2\cos x-3=0
=\iff(\cos x+1)(5\cos x-3)=0.
# Подставляем в знаменатель
=\cos x=-1:\quad 0-11+3=-8\ne0.
=\cos x=\tfrac35:\quad \sin x=\pm\tfrac45.
=\sin2x-11\cos^2x+3=\tfrac65\sin x-\tfrac{24}{25}.
=\tfrac65\sin x-\tfrac{24}{25}\ne0\iff\sin x\ne\tfrac45.
=\sin x=-\tfrac45,\qquad \cos x=\tfrac35.
!x=\begin{cases}\pi+2\pi k,\\-\arccos\tfrac35+2\pi k,\end{cases}\quad k\in\mathbb Z`)

  add(9, 'Произведение и сумма квадратов', tex`Решите систему $\begin{cases}\log_3(2-x)+\log_3(0{,}5y)=2,\\x^2+y^2=4x+41.\end{cases}$`,
    examCurve([-6.5, 4, -1, 9], x => 18/(2-x), 'Гипербола и верхняя дуга окружности', {
      other: x => Math.sqrt(45-(x-2)**2), marks: [-4, -1], region: { bands: [[2, 4]], below: 0 },
      excluded: (x, y) => x >= 2 || y <= 0
    }),
    tex`# Складываем квадраты
=\log_3\frac{(2-x)y}{2}=2\iff\frac{(2-x)y}{2}=9.
= (2-x)y=18,\qquad (2-x)^2+y^2=45.
?2-x>0,\quad y>0
=(2-x+y)^2=45+36=81\quad\Rightarrow\quad 2-x+y=9.
=(2-x-y)^2=45-36=9.
# Две перестановки
=2-x+y=9,\qquad 2-x-y=\pm3.
= (2-x,y)\in\{(3,6);\,(6,3)\}.
@
!(x,y)\in\{(-1,6);\,(-4,3)\}.`)

  add(10, 'Один знаменатель после замены', tex`Решите $\dfrac1{5^{-x}-1}\ge\dfrac{2-3\cdot5^{1-x}}{5^x-1}$.`,
    examCurve([-1, 6, -8, 8], x => (3-x)/(x-1), 'Знак дроби при ъ > 0', { horizontal: 'ъ', holes: [0, 1], excluded: x => x<=0 || x===1, marks: [3] }),
    tex`# Собираем разность
=ъ=5^x>0,\quad 5^{-x}=\frac1ъ,\quad 5^{1-x}=\frac5ъ.
?ъ\ne1
=\frac1{1/ъ-1}=-\frac{ъ}{ъ-1}.
=-\frac{ъ}{ъ-1}-\frac{2-15/ъ}{ъ-1}=\frac{-ъ^2-2ъ+15}{ъ(ъ-1)}.
=\frac{\pos{(ъ+5)}(3-ъ)}{\pos{ъ}(ъ-1)}\ge0.
~->=ъ /1 3
=ъ\in(1;3].
!x\in(0;\log_5 3].`)

  add(11, 'Основание меняет направление', tex`Решите $\log_{x+1}\bigl(\sqrt{x+4}+\tfrac34\bigr)\le1$.`,
    examCurve([-4, 5, -1, 6], x => Math.sqrt(x+4)+.75, 'Аргумент и основание равны при x = 9/4', { other: x => x+1, holes: [-1, 0], excluded: x => x<=-1 || x===0, marks: [2.25] }),
    tex`# Основание относительно единицы
?x>-1,\quad x\ne0
= (x+1)-1=x.
~+> 0
При $x\in(-1;0)$ логарифм убывает:
=\sqrt{x+4}+\tfrac34>1>x+1.
# Возрастающий логарифм
При $x>0$ сравниваем аргумент с основанием:
=\sqrt{x+4}\le x+\tfrac14
=\iff(x+\tfrac14)^2-(x+4)\ge0
=\iff(x+\tfrac74)(x-\tfrac94)\ge0.
Обе части перед возведением в квадрат положительны.
~+>= -\frac74 \frac94
= x\ge\tfrac94\quad (x>0).
!x\in(-1;0)\cup[\tfrac94;+\infty).`)

  add(12, 'Три множителя и проверка дроби', tex`Решите $\dfrac{\cos3x-\sin x}{\cos5x-\sin3x}=1$.`,
    examTrig(x => Math.sin(x)*Math.cos(2*x)*(2*Math.sin(2*x)+1), 'Нули трёх множителей'),
    tex`# Разность числителя и знаменателя
=\cos3x-\cos5x+\sin3x-\sin x=0.
=\cos3x-\cos5x=2\sin4x\sin x,
=\sin3x-\sin x=2\cos2x\sin x.
=2\sin x(\sin4x+\cos2x)=0
=\iff 2\sin x\cos2x(2\sin2x+1)=0.
# Исключённые серии
=\cos5x-\sin3x=\cos5x-\cos(\tfrac\pi2-3x).
=\cos5x-\sin3x=-2\sin(x+\tfrac\pi4)\sin(4x-\tfrac\pi4).
=x\ne-\tfrac\pi4+\pi n,\qquad x\ne\tfrac\pi{16}+\tfrac{\pi n}4.
=\begin{array}{c|c}\text{Условие}&x\bmod\pi\\\hline\sin x=0&0\\\cos2x=0&\tfrac\pi4,\ \cancel{-\tfrac\pi4}\\\sin2x=-\tfrac12&-\tfrac\pi{12},\ \tfrac{7\pi}{12}\end{array}
!x\in\{0;\tfrac\pi4;-\tfrac\pi{12};\tfrac{7\pi}{12}\}+\pi k,\quad k\in\mathbb Z.`)

  add(13, 'Деление на среднее геометрическое', tex`Решите $3\cdot2^{\log_x(3x-2)}+2\cdot3^{\log_x(3x-2)}-5\cdot6^{\log_{x^2}(3x-2)}=0$.`,
    examCurve([-.5, 3, -1, 4], x => (x-1)*(2*x-3), 'Корни 1 и 3/2 для ъ', { horizontal: 'ъ', marks: [1, 1.5], excluded: x => x<=0, holes: [0] }),
    tex`# Квадрат основания делит показатель пополам
?x>\tfrac23,\quad x\ne1
=\log_{x^2}(3x-2)=\tfrac12\log_x(3x-2).
=\begin{aligned}&3\cdot4^{\log_{x^2}(3x-2)}+2\cdot9^{\log_{x^2}(3x-2)}\\&\quad=5\cdot6^{\log_{x^2}(3x-2)}\quad\big|:6^{\log_{x^2}(3x-2)}>0\end{aligned}
=3(\tfrac23)^{\log_{x^2}(3x-2)}+2(\tfrac32)^{\log_{x^2}(3x-2)}=5.
=ъ=(\tfrac32)^{\log_{x^2}(3x-2)}>0.
=\tfrac3ъ+2ъ=5\iff(ъ-1)(2ъ-3)=0.
# Возвращаем x
=\begin{aligned}ъ=1&\iff3x-2=1\iff x=1\ \text{(исключено)},\\ъ=\tfrac32&\iff3x-2=x^2\iff(x-1)(x-2)=0.\end{aligned}
При $x=2$: $x^2=3x-2=4$.
!x=2.`)

  add(14, 'Две дроби с линейными знаменателями', tex`Решите $6\log_{2x}x+2\log_{4\sqrt{x}}(2x)\ge1$.`,
    examCurve([-6, 2, -10, 10], x => 9*x*(x+3)/((x+1)*(x+4)), 'Разность с единицей после замены', { horizontal: 'ъ', holes: [-4,-1], excluded: x => x===-4 || x===-1, marks: [-3,0] }),
    tex`# Переходим к основанию 2
?x>0,\quad x\ne\tfrac12,\quad x\ne\tfrac1{16}
=ъ=\log_2x,\qquad ъ\ne-1,\,-4.
=\log_{2x}x=\frac{ъ}{1+ъ},\quad\log_{4\sqrt x}(2x)=\frac{1+ъ}{2+ъ/2}.
=\frac{6ъ}{ъ+1}+\frac{4(ъ+1)}{ъ+4}-1\ge0.
Числитель после приведения к общему знаменателю:
=6ъ(ъ+4)+4(ъ+1)^2-(ъ+1)(ъ+4)
==9ъ^2+27ъ=9ъ(ъ+3).
=\frac{9ъ(ъ+3)}{(ъ+1)(ъ+4)}\ge0.
~+>=ъ /-4 -3 /-1 0
=ъ\in(-\infty;-4)\cup[-3;-1)\cup[0;+\infty).
!x\in(0;\tfrac1{16})\cup[\tfrac18;\tfrac12)\cup[1;+\infty).`)

  add(15, 'После квадрата остаётся один кандидат', tex`При каких $a$ уравнение $3^x-a=\sqrt{9^x-a}$ имеет единственный корень?`,
    examCurve([-2, 2, -1, 2], a => (a+1)/2, 'Кандидат 3ˣ = (a + 1)/2 должен быть выше 0 и не ниже a', {
      other: a => Math.max(0,a), horizontal: 'a', vertical: 'ъ', marks: [-1, 1]
    }),
    tex`# Знак перед возведением в квадрат
?3^x\ge a
=(3^x-a)^2=9^x-a
=\iff 9^x-2a\cdot3^x+a^2=9^x-a
=\iff a(a+1-2\cdot3^x)=0.
=9^x-a=(3^x-a)^2\ge0.
=a=0:\quad 3^x=\sqrt{9^x},\quad x\in\mathbb R.
# Положительная степень и условие знака
=a\ne0:\quad 3^x=\tfrac{a+1}{2},\qquad \tfrac{a+1}{2}>0,\quad\tfrac{a+1}{2}\ge a.
=a>-1,\quad a\le1,\quad a\ne0.
!a\in(-1;0)\cup(0;1].`)

  add(16, 'Уровень на правой ветви параболы', tex`При каких $a$ уравнение $3^{2x+2}+a\cdot4^x=6^{x+1}$ имеет единственное решение?`,
    examLevel([-.35, 1.25, -5, 2], [1/3, 1], -9, 1, 'Касание на уровне a = 1 и исключённая точка ъ = 0', {
      horizontal: 'ъ', vertical: 'a', slider: [-4, 1.5, .1], holes: [0], excluded: x => x<=0,
      region: { bands: [[-Infinity, 0]] }, exclusion: 'Степень положительна: $ъ>0$'
    }),
    tex`# Выносим множители из степеней
=3^{2x+2}=3^2(3^2)^x=9\cdot9^x,\quad 6^{x+1}=6\cdot6^x.
=9\cdot9^x+a\cdot4^x=6\cdot6^x\quad\big|:4^x>0
=9\left(\tfrac94\right)^x+a=6\left(\tfrac32\right)^x.
=ъ=\left(\tfrac32\right)^x>0,\qquad \left(\tfrac94\right)^x=ъ^2.
=9ъ^2-6ъ+a=0.
# Считаем пересечения
=a=6ъ-9ъ^2=1-(3ъ-1)^2.
=ъ>0,\qquad x=\log_{3/2}ъ.
@
=a=0:\quad 3ъ(3ъ-2)=0\Rightarrow ъ=\tfrac23.
=a=1:\quad (3ъ-1)^2=0\Rightarrow ъ=\tfrac13.
=\begin{array}{c|ccccc}a&<0&0&(0;1)&1&>1\\\hline\text{Корней}&1&1&2&1&0\end{array}
!a\in(-\infty;0]\cup\{1\}.`)

  add(17, 'Минимум должен быть выше основания', tex`Для каких $a$ неравенство $\log_{a^2-2}((a^2-1)x^2+2x+2)>1$ выполняется при всех $x\in\mathbb R$?`,
    examCurve([-2, 2, -1, 8], x => 2.4*x*x+2*x+2, 'Вершина параболы выше уровня основания при a² = 3,4', { other: () => 1.4, marks: [-1/2.4] }),
    tex`# Убывающее основание невозможно
?a^2>2,\quad a^2\ne3
=a^2\in(2;3),\quad x=0:\quad \log_{a^2-2}2<0.
# Сравниваем минимум с уровнем
=a^2>3:\quad (a^2-1)x^2+2x+2>a^2-2.
=ъ=a^2-1>2,\qquad a^2-2=ъ-1.
=ъ x^2+2x+2=ъ\left(x+\frac1ъ\right)^2+2-\frac1ъ.
=x_0=-\frac1ъ:\quad 2-\frac1ъ>ъ-1\quad\big|\cdot ъ>0
=2ъ-1>ъ^2-ъ
=\iff ъ^2-3ъ+1<0.
~+<ъ :0 \frac{3-\sqrt5}{2} \frac{3+\sqrt5}{2}
=a^2\in(3;\tfrac{5+\sqrt5}{2}).
!|a|\in\left(\sqrt3;\sqrt{\tfrac{5+\sqrt5}{2}}\right)`)

  add(18, 'Касание или один корень на луче', tex`Найдите $a$, при которых система $\begin{cases}\log_2(5x+y)=2+\log_2x,\\(x+a)^2+(y-a+x)^2=1\end{cases}$ имеет единственное решение. Найдите его.`,
    examHalfLine(1),
    tex`# Подставляем прямую
?x>0
=5x+y=4x\iff y=-x,\qquad 5x+y=4x>0.
=(x+a)^2+(-x-a+x)^2=1
=\iff x^2+2ax+2a^2-1=0.
=D/4=a^2-(2a^2-1)=1-a^2.
@
# Касание и два различных корня
=D=0:\quad a=\pm1,\quad x=-a>0\iff a=-1.
=D>0\iff |a|<1.
=x_{1,2}=-a\mp\sqrt{1-a^2},\qquad x_1x_2=2a^2-1.
Один положительный корень:
=x_1x_2<0\iff 2a^2-1<0.
~+<a -\frac{1}{\sqrt2} \frac{1}{\sqrt2}
=x_1x_2=0:\quad x_1=0,\quad x_2=-2a>0
=\Rightarrow a=-\tfrac1{\sqrt2}.
!\begin{array}{c|c}a&(x,y)\\\hline -1&(1,-1)\\\hdashline[-\tfrac1{\sqrt2};\tfrac1{\sqrt2})&(x,-x)\\&x=-a+\sqrt{1-a^2}\end{array}`)

  add(19, 'Парабола пересекается с двумя лучами', tex`Решите $\log_8(x^2-4x)+\log_8\dfrac{x-2}{x-4}\le a$ для всех $a$.`,
    examProduct(1),
    tex`# Сохраняем ограничения перед сокращением
=x(x-4)>0
~+> 0 4
?x\in(-\infty;0)\cup(4;+\infty)
На этих лучах $x-2$ и $x-4$ одного знака.
=x(x-4)\cdot\frac{x-2}{x-4}=x(x-2).
=\log_8(x(x-2))\le a\iff x^2-2x\le8^a
=\iff (x-1)^2\le1+8^a.
@
# Сравниваем правый конец с 4
=x_{1,2}=1\mp\sqrt{1+8^a},\qquad x_1<0.
=x\in[x_1;x_2],\qquad x_2>4\iff 8^a>8\iff a>1.
При $a=1$ точка $x_2=4$ исключена по ОДЗ.
!\begin{array}{c|l}a&x\\\hline a\le1&[x_1;0)\\\hdashline a>1&[x_1;0)\cup(4;x_2]\end{array}`)

  add(20, 'Средний член прогрессии', tex`При каких $a$ найдётся $x\in\mathbb R$, для которого числа $5^{x+1}+5^{1-x};\ 0{,}5a;\ 25^x+25^{-x}$ образуют арифметическую прогрессию?`,
    examProgression(5),
    tex`# Удвоенный средний член
=2\cdot0{,}5a=5(5^x+5^{-x})+25^x+25^{-x}.
=ъ=5^x+5^{-x}\ge2\sqrt{5^x\cdot5^{-x}}=2.
=ъ^2=25^x+2+25^{-x}.
При $x=0$ имеем $ъ=2$, при $x\to+\infty$ непрерывная сумма неограниченно растёт.
# Минимум на луче
=a=ъ^2+5ъ-2,\qquad ъ\ge2.
@
=a-12=(ъ-2)(ъ+7)\ge0.
!a\ge12`)
}
