{
  const add = algebraExamVariant(2)
  const tex = String.raw

  add(1, 'Разложение на простые множители', tex`Выразите $\log_{280}175$ через $a=\log_7 5$ и $b=\log_5 2$.`,
    examCurve([-1, 420, -1, 4], x => Math.log(x)/Math.log(7), 'Оба логарифма приведены к основанию 7', { marks: [175,280], region: { bands: [[-1,0]] } }),
    tex`# Основание 7 для обоих логарифмов
=\log_7 2=(\log_7 5)(\log_5 2)=ab.
=\log_{280}175=\frac{\log_7(7\cdot5^2)}{\log_7(7\cdot5\cdot2^3)}
!\dfrac{1+2a}{1+a+3ab}`)

  add(2, 'Разность раскладывается на множители', tex`Сравните $12^{\lg144}$ и $11\cdot10^{\lg^2 12}+12$.`,
    examCurve([-2, 19, -36, 100], x => (x+1)*(x-12), 'Разность в зависимости от ъ', { horizontal: 'ъ', marks: [-1,12] }),
    tex`# Квадрат одной и той же степени
=ъ=10^{(\lg12)^2}>10^{\lg12}=12,\qquad \lg12>1.
=12^{\lg144}=(10^{\lg12})^{2\lg12}=10^{2(\lg12)^2}=ъ^2.
=ъ^2-(11ъ+12)=(ъ+1)(ъ-12)>0.
!12^{\lg144}>11\cdot10^{\lg^2 12}+12.`)

  add(3, 'Корень и знак аргумента', tex`Найдите область определения $y=\log_{5-|x-4|}\bigl(\sqrt{15-|2x-6|}+x-3\bigr)$.`,
    examCurve([-5, 12, -6, 9], x => Math.sqrt(15-Math.abs(2*x-6))+x-3, 'Аргумент логарифма и границы ОДЗ', {
      holes: [0,8,9], marks: [0,8,9], excluded: x => !(x>0 && x<9 && x!==8)
    }),
    tex`# Аргумент строго положителен
=ъ=x-3,\qquad \sqrt{15-2|ъ|}+ъ>0.
=ъ\ge0:\quad 15-2ъ\ge0\iff ъ\in[0;\tfrac{15}2].
=ъ<0:\quad\sqrt{15+2ъ}>-ъ>0.
=15+2ъ>ъ^2\iff(ъ+3)(ъ-5)<0.
~+<ъ -3 5
=ъ\in(-3;0)\cup[0;\tfrac{15}2]\iff x\in(0;\tfrac{21}2].
# Основание положительно и не равно единице
=|x-4|<5,\quad |x-4|\ne4
=\iff x\in(-1;9),\quad x\ne0,\,8.
@
!x\in(0;8)\cup(8;9).`)

  add(4, 'Амплитуда 13', tex`Найдите множество значений $y=\log_3(14-5\sin x+12\cos x)$.`,
    examCurve([-5, 5, -.8, 3.8], x => Math.log(14-5*Math.sin(x)+12*Math.cos(x))/Math.log(3), 'Минимум 0 и максимум 3', { marks: [-Math.atan(5/12),Math.PI-Math.atan(5/12)] }),
    tex`# Сдвинутый косинус
=\sqrt{12^2+5^2}=13.
=12\cos x-5\sin x=13(\tfrac{12}{13}\cos x-\tfrac5{13}\sin x).
=14-5\sin x+12\cos x=14+13\cos(x+\alpha),
=\cos\alpha=\tfrac{12}{13},\qquad\sin\alpha=\tfrac5{13}.
=14+13\cos(x+\alpha)\in[1;27].
@
!y\in[0;3]`)

  add(5, 'Знаменатель входит в разложение', tex`Решите $\dfrac{\cos2x+2\sin2x-4\sin^2x}{\sin x-\cos x}=\sin x+\cos x$.`,
    examTrig(x => (Math.cos(x)+3*Math.sin(x))/1.6, 'Нули cos x + 3 sin x'),
    tex`# Вынесем общий множитель
?\sin x-\cos x\ne0
=(\sin x-\cos x)(\sin x+\cos x)=-\cos2x.
=2\cos2x+2\sin2x-4\sin^2x=0
=\iff \cos^2x+2\sin x\cos x-3\sin^2x=0
=\iff2(\cos x-\sin x)(\cos x+3\sin x)=0.
# Остаётся линейное равенство
=\sin x=-\tfrac13\cos x,\quad\cos x\ne0;
=\sin x-\cos x=-\tfrac43\cos x\ne0.
!x=-\arctan\tfrac13+\pi k,\quad k\in\mathbb Z.`)

  add(6, 'Отношение оснований 3 к 2', tex`Решите $4^{3x-x^2+1}+9^{3x-x^2+1}=13\cdot6^{3x-x^2}$.`,
    examCurve([-2, 5, -5, 4], x => 3*x-x*x, 'Парабола показателя: уровни 0 и −2', { other: () => -2, marks: [0,3,(3-Math.sqrt(17))/2,(3+Math.sqrt(17))/2] }),
    tex`# Взаимно обратные степени
=4\cdot4^{3x-x^2}+9\cdot9^{3x-x^2}=13\cdot6^{3x-x^2}\quad\big|:6^{3x-x^2}>0
=4\left(\tfrac23\right)^{3x-x^2}+9\left(\tfrac32\right)^{3x-x^2}=13.
=ъ=(\tfrac32)^{3x-x^2}>0,\qquad \frac4ъ+9ъ=13.
=9ъ^2-13ъ+4=0\iff(ъ-1)(9ъ-4)=0.
# Два значения показателя
=\begin{aligned}ъ=1&\iff 3x-x^2=0\iff x\in\{0;3\},\\ъ=\tfrac49&\iff 3x-x^2=-2\iff x^2-3x-2=0.\end{aligned}
!x\in\{\tfrac{3-\sqrt{17}}2;\,0;\,3;\,\tfrac{3+\sqrt{17}}2\}.`)

  add(7, 'Смена основания сокращает множитель', tex`Решите $\log_{\sqrt{x}}(2+x)\cdot\log_2 x+\log_2(x^2-12x+36)=4$.`,
    examCurve([-3, 8, -1, 20], x => Math.abs((x+2)*(x-6)), 'Модуль произведения и уровень 4', { other: () => 4, holes: [0,1,6], excluded: x => x<=0 || x===1 || x===6, marks: [2+2*Math.sqrt(3),2+2*Math.sqrt(5)] }),
    tex`# Собираем логарифмы
?x>0,\quad x\ne1,\quad x\ne6
=\log_2 x=2\log_2\sqrt{x}.
=\frac{\log_2(x+2)}{\log_2\sqrt x}\cdot2\log_2\sqrt x=2\log_2(x+2).
=2\log_2(x+2)+2\log_2|x-6|=4
=\iff |(x+2)(x-6)|=4\iff |(x-2)^2-16|=4.
# Два квадрата
=\begin{aligned}(x-2)^2=16-4&\iff x=2\pm2\sqrt3,\\(x-2)^2=16+4&\iff x=2\pm2\sqrt5.\end{aligned}
Корни с минусом отрицательны. $2+2\sqrt3\in(5;6)$, $2+2\sqrt5\in(6;7)$.
!x\in\{2+2\sqrt3;\,2+2\sqrt5\}.`)

  add(8, 'Одна ветвь отсекается знаменателем', tex`Решите $\dfrac{5\cos2x-2\sin x+3}{\sin2x+14\sin^2x-8}=0$.`,
    examTrig(Math.sin, 'Уровни синуса −1 и 4/5', () => .8),
    tex`# Нули числителя
=5(1-2\sin^2x)-2\sin x+3=0
=\iff5\sin^2x+\sin x-4=0
=\iff(\sin x+1)(5\sin x-4)=0.
# Подставляем в знаменатель
=\sin x=-1:\quad 0+14-8=6\ne0.
=\sin x=\tfrac45:\quad \cos x=\pm\tfrac35.
=\sin2x+14\sin^2x-8=\tfrac85\cos x+\tfrac{24}{25}.
=\tfrac85\cos x+\tfrac{24}{25}\ne0\iff\cos x\ne-\tfrac35.
=\cos x=\tfrac35,\qquad \sin x=\tfrac45.
!x=\begin{cases}-\tfrac\pi2+2\pi k,\\\arcsin\tfrac45+2\pi k,\end{cases}\quad k\in\mathbb Z`)

  add(9, 'Произведение и сумма квадратов', tex`Решите систему $\begin{cases}\log_4\dfrac{x}{7}+\log_4(2-2y)=1,\\x^2+y^2=2y+52.\end{cases}$`,
    examCurve([-1, 8.5, -8, 2.5], x => 1-14/x, 'Гипербола и нижняя дуга окружности', {
      other: x => 1-Math.sqrt(53-x*x), marks: [2,7], region: { bands: [[-1,0]], above: 1 },
      excluded: (x, y) => x <= 0 || y >= 1
    }),
    tex`# Складываем квадраты
=\log_4\frac{2x(1-y)}7=1\iff\frac{2x(1-y)}7=4.
=x(1-y)=14,\qquad x^2+(1-y)^2=53.
?x>0,\quad 1-y>0
=(x+1-y)^2=53+28=81\quad\Rightarrow\quad x+1-y=9.
=(x-(1-y))^2=53-28=25.
# Две перестановки
=x+(1-y)=9,\qquad x-(1-y)=\pm5.
=(x,1-y)\in\{(2,7);\,(7,2)\}.
@
!(x,y)\in\{(2,-6);\,(7,-1)\}.`)

  add(10, 'Сокращение после деления на степень', tex`Решите $15\cdot\dfrac{4^{x-2}}{4^x-3^x}>1+(\tfrac34)^x$.`,
    examCurve([-.5, 2, -3, 3], x => (x*x-1/16)/(1-x), 'Разность положительна при 1/4 < ъ < 1', { horizontal: 'ъ', holes: [0,1], excluded: x => x<=0 || x===1, marks: [.25] }),
    tex`# Общий знаменатель
=4^{x-2}=\frac{4^x}{16},\qquad 4^x-3^x=4^x\left(1-(\tfrac34)^x\right).
=\frac{15\cdot\pos{4^x}}{16\cdot\pos{4^x}(1-(\tfrac34)^x)}>1+(\tfrac34)^x.
=ъ=(\tfrac34)^x>0.
?ъ\ne1
=\frac{15}{16(1-ъ)}-(1+ъ)=\frac{15/16-(1-ъ^2)}{1-ъ}.
=\frac{\pos{(ъ+\tfrac14)}(ъ-\tfrac14)}{1-ъ}>0.
~->ъ \frac14 /1
=ъ\in(\tfrac14;1).
Степень с основанием $\tfrac34$ убывает.
!x\in(0;\log_{3/4}\tfrac14).`)

  add(11, 'Сравнение с квадратом основания', tex`Решите $\log_{\frac{x+5}{x+1}}(x+25)\le2$.`,
    examCurve([-25.5, 3, -1, 27], x => x+25, 'Сравнение аргумента с квадратом основания', {
      other: x => ((x+5)/(x+1))**2, holes: [-25,-5,-1], excluded: x => x<=-25 || (x>=-5 && x<=-1), marks: [-13-8*Math.SQRT2,0]
    }),
    tex`# Основание и его знак относительно единицы
?x>-25,\quad x\ne-1
=\frac{x+5}{x+1}>0
~+> -5 /-1
=x<-5\ \text{или}\ x>-1.
=\frac{x+5}{x+1}-1=\frac4{x+1}.
~+> /-1
Основание в $(0;1)$ при $x<-5$ и больше $1$ при $x>-1$.
# Разность после сравнения
=2=\log_{\frac{x+5}{x+1}}\left(\frac{x+5}{x+1}\right)^2.
=(x+25)(x+1)^2-(x+5)^2=x^3+26x^2+41x.
=x+25-\left(\frac{x+5}{x+1}\right)^2=\frac{x(x^2+26x+41)}{\pos{(x+1)^2}}.
=x^2+26x+41=0\iff (x+13)^2=128.
=x_{1,2}=-13\mp8\sqrt2.
~+>= -13-8\sqrt2 -13+8\sqrt2 0
=\begin{aligned}x\in(-25;-5):&\quad x+25\ge(\tfrac{x+5}{x+1})^2\Rightarrow x\in[x_1;-5),\\ x>-1:&\quad x+25\le(\tfrac{x+5}{x+1})^2\Rightarrow x\in(-1;0].\end{aligned}
!x\in[-13-8\sqrt2;-5)\cup(-1;0].`)

  add(12, 'Три множителя и проверка дроби', tex`Решите $\dfrac{\sin3x-\cos x}{\cos3x-\sin5x}=1$.`,
    examTrig(x => Math.cos(x)*Math.cos(2*x)*(2*Math.sin(2*x)-1), 'Нули трёх множителей'),
    tex`# Разность числителя и знаменателя
=\sin3x+\sin5x-\cos x-\cos3x=0.
=\sin3x+\sin5x=2\sin4x\cos x,
=\cos x+\cos3x=2\cos2x\cos x.
=2\cos x(\sin4x-\cos2x)=0
=\iff 2\cos x\cos2x(2\sin2x-1)=0.
# Исключённые серии
=\cos3x-\sin5x=\cos3x-\cos(\tfrac\pi2-5x).
=\cos3x-\sin5x=-2\sin(\tfrac\pi4-x)\sin(4x-\tfrac\pi4).
=x\ne\tfrac\pi4+\pi n,\qquad x\ne\tfrac\pi{16}+\tfrac{\pi n}4.
=\begin{array}{c|c}\text{Условие}&x\bmod\pi\\\hline\cos x=0&\tfrac\pi2\\\cos2x=0&\cancel{\tfrac\pi4},\ -\tfrac\pi4\\\sin2x=\tfrac12&\tfrac\pi{12},\ \tfrac{5\pi}{12}\end{array}
!x\in\{\tfrac\pi2;-\tfrac\pi4;\tfrac\pi{12};\tfrac{5\pi}{12}\}+\pi k,\quad k\in\mathbb Z.`)

  add(13, 'Деление на общую степень', tex`Решите $2\cdot7^{\log_{2x}(x^2-1)^2}-9\cdot14^{\log_{2x}(x^2-1)}+7\cdot4^{\log_{2x}(x^2-1)}=0$.`,
    examCurve([-.5,5,-4,12], x => (x-1)*(2*x-7), 'Корни 1 и 7/2 для ъ', { horizontal: 'ъ', marks: [1,3.5], excluded: x => x<=0, holes: [0] }),
    tex`# Удваиваем показатель и делим
?x>1
=\log_{2x}((x^2-1)^2)=2\log_{2x}(x^2-1).
=7^{2\log_{2x}(x^2-1)}=49^{\log_{2x}(x^2-1)}.
=\begin{aligned}&2\cdot49^{\log_{2x}(x^2-1)}-9\cdot14^{\log_{2x}(x^2-1)}\\&\quad+7\cdot4^{\log_{2x}(x^2-1)}=0\quad\big|:4^{\log_{2x}(x^2-1)}>0\end{aligned}
=2(\tfrac{49}4)^{\log_{2x}(x^2-1)}-9(\tfrac72)^{\log_{2x}(x^2-1)}+7=0.
=ъ=(\tfrac72)^{\log_{2x}(x^2-1)}>0.
=2ъ^2-9ъ+7=0\iff(ъ-1)(2ъ-7)=0.
# Возвращаем x
=\begin{aligned}ъ=1&\iff x^2-1=1\iff x=\sqrt2,\\ъ=\tfrac72&\iff x^2-1=2x\iff x=1+\sqrt2.\end{aligned}
Отрицательные корни не входят в $x>1$; для положительных аргументы равны соответственно $1$ и $2(1+\sqrt2)$.
!x\in\{\sqrt2;\,1+\sqrt2\}.`)

  add(14, 'Меняем местами основание степени и аргумент', tex`Решите $3^{\log_x(3x^2+2x-1)}\le(x^2+x)^{\log_x 9}$.`,
    examCurve([-.6,1.8,-1,12], x => (x*x+x)**2, 'Сравнение аргументов с учётом основания', {
      other: x => 3*x*x+2*x-1, holes: [1/3,1], excluded: x => x<=1/3 || x===1, marks: [Math.SQRT2-1,1]
    }),
    tex`# Сравниваем показатели при основании 3
=3x^2+2x-1=(3x-1)(x+1).
?x>\tfrac13,\quad x\ne1
=(x^2+x)^{\log_x9}=9^{\log_x(x^2+x)}
==3^{2\log_x(x^2+x)}=3^{\log_x((x^2+x)^2)}.
=\log_x(3x^2+2x-1)\le\log_x((x^2+x)^2).
=x-1>0\iff x>1.
~+> 1
# Метод рационализации
=(x^2+x)^2-(3x^2+2x-1)
==(x+1)(x^3+x^2-3x+1)
==(x+1)(x-1)(x^2+2x-1).
Множитель $x-1$ учитывает смену монотонности логарифма.
&\pos{(x-1)^2}\pos{(x+1)}(x^2+2x-1)\ge0|x>\tfrac13|x\ne1
~+>= -1-\sqrt2 :0 -1+\sqrt2
!x\in[\sqrt2-1;1)\cup(1;+\infty).`)

  add(15, 'После квадрата остаётся один кандидат', tex`При каких $a$ уравнение $5^x-2a=\sqrt{25^x-2a}$ имеет единственный корень?`,
    examCurve([-1,1,-1,2], a => a+.5, 'Кандидат 5ˣ = a + 1/2 должен быть выше 0 и не ниже 2a', {
      other: a => Math.max(0,2*a), horizontal: 'a', vertical: 'ъ', marks: [-.5,.5]
    }),
    tex`# Знак перед возведением в квадрат
?5^x\ge2a
=(5^x-2a)^2=25^x-2a
=\iff 25^x-4a\cdot5^x+4a^2=25^x-2a
=\iff 2a(2a+1-2\cdot5^x)=0.
=25^x-2a=(5^x-2a)^2\ge0.
=a=0:\quad 5^x=\sqrt{25^x},\quad x\in\mathbb R.
# Положительная степень и условие знака
=a\ne0:\quad5^x=a+\tfrac12,\qquad a+\tfrac12>0,\quad a+\tfrac12\ge2a.
=a>-\tfrac12,\quad a\le\tfrac12,\quad a\ne0.
!a\in(-\tfrac12;0)\cup(0;\tfrac12].`)

  add(16, 'Уровень на правой ветви параболы', tex`При каких $a$ уравнение $5^{2x}+(a-2)\cdot4^{x-1}=10^x$ имеет единственное решение?`,
    examLevel([-.45,1.65,-3,4], [.5,3], -4, 3, 'Касание на уровне a = 3 и исключённая точка ъ = 0', {
      horizontal: 'ъ', vertical: 'a', slider: [-2,3.5,.1], holes: [0], excluded: x => x<=0,
      region: { bands: [[-Infinity, 0]] }, exclusion: 'Степень положительна: $ъ>0$'
    }),
    tex`# Выносим множители из степеней
=5^{2x}=(5^2)^x=25^x,\qquad 4^{x-1}=\frac{4^x}{4}.
=25^x+\frac{a-2}{4}\cdot4^x=10^x\quad\big|:4^x>0
=\left(\tfrac{25}4\right)^x+\frac{a-2}{4}=\left(\tfrac52\right)^x.
=ъ=\left(\tfrac52\right)^x>0,\qquad \left(\tfrac{25}4\right)^x=ъ^2.
=ъ^2-ъ+\frac{a-2}{4}=0.
# Считаем пересечения
=a=2+4ъ-4ъ^2=3-(2ъ-1)^2.
=ъ>0,\qquad x=\log_{5/2}ъ.
@
=a=2:\quad ъ(ъ-1)=0\Rightarrow ъ=1.
=a=3:\quad (2ъ-1)^2=0\Rightarrow ъ=\tfrac12.
=\begin{array}{c|ccccc}a&<2&2&(2;3)&3&>3\\\hline\text{Корней}&1&1&2&1&0\end{array}
!a\in(-\infty;2]\cup\{3\}.`)

  add(17, 'Минимум равен трём', tex`Для каких $a$ неравенство $\log_{a^2-1}(a^2x^2-2ax+4)>1$ выполняется при всех $x\in\mathbb R$?`,
    examCurve([-2,2,-1,12], x => (Math.sqrt(3)*x-1)**2+3, 'Минимум параболы 3 выше уровня основания 2 при a² = 3', { other: () => 2, marks: [1/Math.sqrt(3)] }),
    tex`# Убывающее основание невозможно
?a^2>1,\quad a^2\ne2
=a^2x^2-2ax+4=(ax-1)^2+3\ge3.
=a^2\in(1;2),\quad x=0:\quad\log_{a^2-1}4<0.
# Сравниваем минимум с уровнем
=a^2>2:\quad \min_{x\in\mathbb R}((ax-1)^2+3)=3\quad(x=1/a).
=3>a^2-1\iff a^2<4.
!a\in(-2;-\sqrt2)\cup(\sqrt2;2).`)

  add(18, 'Касание или один корень на луче', tex`Найдите $a$, при которых система $\begin{cases}\log_2(x-y)=1+\log_2(-x),\\(x+a)^2+(y-a-3x)^2=1\end{cases}$ имеет единственное решение. Найдите его.`,
    examHalfLine(2),
    tex`# Подставляем прямую
?x<0
=x-y=-2x\iff y=3x,\qquad x-y=-2x>0.
=(x+a)^2+(3x-a-3x)^2=1
=\iff x^2+2ax+2a^2-1=0.
=D/4=a^2-(2a^2-1)=1-a^2.
@
# Касание и два различных корня
=D=0:\quad a=\pm1,\quad x=-a<0\iff a=1.
=D>0\iff |a|<1.
=x_{1,2}=-a\pm\sqrt{1-a^2},\qquad x_1x_2=2a^2-1.
Один отрицательный корень:
=x_1x_2<0\iff 2a^2-1<0.
~+<a -\frac{1}{\sqrt2} \frac{1}{\sqrt2}
=x_1x_2=0:\quad x_1=0,\quad x_2=-2a<0
=\Rightarrow a=\tfrac1{\sqrt2}.
!\begin{array}{c|c}a&(x,y)\\\hline 1&(-1,-3)\\\hdashline(-\tfrac1{\sqrt2};\tfrac1{\sqrt2}]&(x,3x)\\&x=-a-\sqrt{1-a^2}\end{array}`)

  add(19, 'Парабола пересекается с двумя лучами', tex`Решите $\log_2(x^2-4x+3)+\log_2\dfrac{x-2}{x-3}\ge a$ для всех $a$.`,
    examProduct(2),
    tex`# Сохраняем ограничения перед сокращением
=(x-1)(x-3)>0
~+> 1 3
?x\in(-\infty;1)\cup(3;+\infty)
На этих лучах $x-2$ и $x-3$ одного знака.
=(x-1)(x-3)\cdot\frac{x-2}{x-3}=(x-1)(x-2).
=\log_2((x-1)(x-2))\ge a\iff x^2-3x+2\ge2^a
=\iff (x-\tfrac32)^2\ge\tfrac14+2^a.
=x_1=\tfrac{3-\sqrt{1+4\cdot2^a}}2,\quad x_2=\tfrac{3+\sqrt{1+4\cdot2^a}}2.
=x\le x_1\quad\text{или}\quad x\ge x_2.
@
# Сравниваем границы с 1 и 3
=x_1<1,\qquad x_2>3\iff2^a>2\iff a>1.
При $a=1$ корень $x_2=3$ исключён по ОДЗ.
!\begin{array}{c|l}a&x\\\hline a\le1&(-\infty;x_1]\cup(3;+\infty)\\\hdashline a>1&(-\infty;x_1]\cup[x_2;+\infty)\end{array}`)

  add(20, 'Средний член прогрессии', tex`При каких $a$ найдётся $x\in\mathbb R$, для которого числа $2^{x+1}+2^{1-x};\ 0{,}5a;\ 4^x+4^{-x}$ образуют арифметическую прогрессию?`,
    examProgression(2),
    tex`# Удвоенный средний член
=2\cdot0{,}5a=2(2^x+2^{-x})+4^x+4^{-x}.
=ъ=2^x+2^{-x}\ge2\sqrt{2^x\cdot2^{-x}}=2.
=ъ^2=4^x+2+4^{-x}.
При $x=0$ имеем $ъ=2$, при $x\to+\infty$ непрерывная сумма неограниченно растёт.
# Минимум на луче
=a=ъ^2+2ъ-2,\qquad ъ\ge2.
@
=a-6=(ъ-2)(ъ+4)\ge0.
!a\ge6`)
}
