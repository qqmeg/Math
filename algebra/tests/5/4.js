{
  const add = testVariant(algebraTest5, 4)
  const tex = String.raw

  add(
    1,
    'Модуль и квадрат основания',
    tex`\log_{|x-2|}(\sqrt{7-x}+3)\ge2\log_{(x-2)^2}(11-2x)`,
    comparison(
      [-1, 7.5, -4, 14],
      x => Math.sqrt(7 - x) + 3,
      x => 11 - 2 * x,
      [[3, '(3; 5)', 30, -14]],
      'Сравнение аргументов при x = 3',
      { excluded: x => x >= 5.5 || [1, 2, 3].includes(x), holes: [1, 2, 3, 5.5] }
    ),
    tex`# Приведение к одному основанию
=\ln((x-2)^2)=2\ln|x-2|.
=2\log_{(x-2)^2}(11-2x)=\frac{2\ln(11-2x)}{2\ln|x-2|}.
=\log_{|x-2|}(\sqrt{7-x}+3)\ge\log_{|x-2|}(11-2x).
# Сравнение аргументов
?x\notin\{1,2,3\},\quad 11-2x>0
Вычтем $3$ из обоих аргументов.
=x\ge4:\quad\sqrt{7-x}>0\ge8-2x.
При $x<4$ обе части положительны. Сравним квадраты:
=7-x-(8-2x)^2=(x-3)\pos{(19-4x)}.
~+> 3
=\sqrt{7-x}+3\ge11-2x\iff x\ge3.
# Направление неравенства
=(x-2)^2-1=(x-1)(x-3)>0.
~+> 1 3
При $|x-2|>1$ логарифм возрастает, поэтому нужно $x\ge3$:
=\big((-\infty,1)\cup(3,+\infty)\big)\cap[3,+\infty)=(3,+\infty).
При $0<|x-2|<1$ логарифм убывает, поэтому нужно $x\le3$:
=(1,3)\setminus\{2\}=(1,2)\cup(2,3).`,
    tex`# Рационализация
=\ln((x-2)^2)=2\ln|x-2|.
=\frac{\ln(\sqrt{7-x}+3)-\ln(11-2x)}{\ln|x-2|}\ge0.
Домножим $|x-2|-1$ на положительное сопряжённое:
=(|x-2|-1)\pos{(|x-2|+1)}=(x-1)(x-3).
&\dfrac{\sqrt{7-x}+2x-8}{(x-1)(x-3)}\ge0|x\notin\{1,2,3\},\quad 11-2x>0
# Выделение множителя $x-3$
При $x=3$ корень равен $2$. Вычтем и прибавим $2$:
=\sqrt{7-x}+2x-8=(\sqrt{7-x}-2)+2(x-3).
=\sqrt{7-x}-2=\frac{3-x}{\sqrt{7-x}+2}.
=\sqrt{7-x}+2x-8=(x-3)\pos{\left(2-\frac1{\sqrt{7-x}+2}\right)}.
Сокращаем $x-3$ при уже исключённом $x=3$:
=\frac1{x-1}\ge0.
~+>= /1
=x>1.`,
    tex`=11-2x>0\iff x<\frac{11}2<7.
=|x-2|\notin\{0,1\}\iff x\notin\{1,2,3\}.
=(1,+\infty)\cap(-\infty,\tfrac{11}2)=(1,\tfrac{11}2).
!x\in(1,2)\cup(2,3)\cup(3,\tfrac{11}2)`
  )

  add(
    2,
    'Логарифм в знаменателе',
    tex`\frac{2}{\log_{x+\frac38}(\frac12-x)}\le1`,
    comparison(
      [-.7, .8, -.4, 1.4],
      x => (x + 3 / 8) ** 2,
      x => .5 - x,
      [[(6 * Math.SQRT2 - 7) / 8, 'x₂', -5, -14]],
      'Парабола и убывающая прямая',
      { excluded: x => x <= -3 / 8 || x >= .5, holes: [-3 / 8, .5] }
    ),
    tex`# Переворот логарифма
=\frac1{\log_{x+\frac38}(\frac12-x)}=\log_{\frac12-x}\left(x+\frac38\right).
=2\log_{\frac12-x}\left(x+\frac38\right)\le1
?x>-\frac38
=\log_{\frac12-x}\left(x+\frac38\right)^2\le1.
# Рационализация и выделение квадрата
=1=\log_{\frac12-x}\left(\frac12-x\right).
&\dfrac{(x+\frac38)^2-(\frac12-x)}{\frac12-x-1}\le0|x\in(-\tfrac38;\tfrac12)
=x>-\frac38\implies -x-\frac12<-\frac18<0.
Умножаем на отрицательный знаменатель:
=\left(x+\frac38\right)^2\ge\frac12-x
=\iff(8x+3)^2\ge32-64x
=\iff(8x+7)^2\ge72.
=8x+7>4>0\implies 8x+7\ge6\sqrt2.
=8x+7-6\sqrt2\ge0.
~+>= \frac{6\sqrt2-7}8
=x\ge\frac{6\sqrt2-7}8.`,
    tex`# Знак знаменателя и рационализация
=(x+\tfrac38)+(\tfrac12-x)=\tfrac78.
Оба слагаемых положительны, значит, оба меньше $1$.
=\log_{x+\frac38}\left(\frac12-x\right)=\frac{\ln(\frac12-x)}{\ln(x+\frac38)}>0.
Знак при умножении сохраняется:
=2\le\log_{x+\frac38}\left(\frac12-x\right).
=2=\log_{x+\frac38}\left(x+\frac38\right)^2.
&\dfrac{\frac12-x-(x+\frac38)^2}{x+\frac38-1}\ge0|x\in(-\tfrac38;\tfrac12)
=x<\frac12\implies x+\frac38-1<-\frac18<0.
Теперь знак меняется:
=\frac12-x\le\left(x+\frac38\right)^2.
# Квадратное неравенство
=64x^2+112x-23\ge0.
=D=112^2+4\cdot64\cdot23=18432=(96\sqrt2)^2.
=x_1=\frac{-7-6\sqrt2}8,\quad x_2=\frac{-7+6\sqrt2}8.
~+>= x_1 :0 x_2
=x\le x_1\quad\text{или}\quad x\ge x_2.`,
    tex`=0<x+\frac38<1,\quad 0<\frac12-x<1.
=\frac{-7-6\sqrt2}8<-\frac38<\frac{-7+6\sqrt2}8<\frac12.
!x\in[\tfrac{6\sqrt2-7}8,\tfrac12)`
  )

  add(
    3,
    'Степени с общим основанием',
    tex`(x^2-5x+7)^{4x^3+2x^2}\le(x^2-5x+7)^{2x^3+12x}`,
    comparison(
      [-.8, 5.5, -1, 9],
      x => x * x - 5 * x + 7,
      () => 1,
      [
        [2, '2', -8, 20],
        [3, '3', 8, 20]
      ],
      'Основание равно единице в точках 2 и 3'
    ),
    tex`# Рационализация степеней
=x^2-5x+7=\left(x-\frac52\right)^2+\frac34>0.
Логарифмируем обе части и переносим всё влево:
=(2x^3+2x^2-12x)\ln(x^2-5x+7)\le0.
&(x^2-5x+6)(2x^3+2x^2-12x)\le0|x^2-5x+7>0
# Метод интервалов
=x^2-5x+6=(x-2)(x-3),
=2x^3+2x^2-12x=2x(x+3)(x-2).
=\pos{2}x(x+3)(x-2)^2(x-3)\le0.
~+<= -3 0 *2 3
=x\in(-\infty;-3]\cup[0;3].`,
    tex`# Сравнение основания с единицей
=x^2-5x+7=(x-\tfrac52)^2+\tfrac34>0.
=x^2-5x+7-1=(x-2)(x-3).
~+> 2 3
Разность показателей:
=4x^3+2x^2-2x^3-12x=2x(x+3)(x-2).
# Сравнение показателей
При $x<2$ основание больше $1$. Левый показатель не должен превышать правый:
=2x(x+3)(x-2)\le0.
Делим на $2(x-2)<0$:
=x(x+3)\ge0.
~+>= -3 0
С учётом $x<2$ получаем $(-\infty,-3]\cup[0,2)$.
При $x>2$ разность показателей положительна:
=2x(x+3)(x-2)>0.
Степень с большим показателем меньше только при основании между $0$ и $1$:
=x^2-5x+7\in(0;1)\iff x\in(2;3).
При $x=3$ получаем равенство.`,
    tex`=x=2,\ 3:\quad x^2-5x+7=1\implies 1=1.
Обе точки входят в ответ.
!x\in(-\infty,-3]\cup[0,3]`
  )

  add(
    4,
    'Произведение логарифмов',
    tex`\log_3(3x^2+2x)\cdot\log_3\left(3+\frac2x\right)>\log_3(3x^2)`,
    comparison(
      [-1.5, 1, -3, 6],
      x => 9 * x * x + 6 * x - 1,
      null,
      [
        [(-1 - Math.SQRT2) / 3, 'x₁'],
        [(Math.SQRT2 - 1) / 3, 'x₂', 10]
      ],
      'Нули квадратного трёхчлена 9x² + 6x − 1',
      { excluded: x => x >= -2 / 3 && x <= 0, holes: [-2 / 3, 0] }
    ),
    tex`# Разложение на множители
=3x^2+2x=x^2\left(3+\frac2x\right).
=\log_3(3x^2+2x)=\log_3 x^2+\log_3\left(3+\frac2x\right).
=\log_3(3x^2)=1+\log_3 x^2.
Перенесём всё влево:
=\begin{gathered}\log_3^2\left(3+\frac2x\right)-1\\{}+\log_3 x^2\left(\log_3\left(3+\frac2x\right)-1\right)>0.\end{gathered}
Разложим разность квадратов и вынесем общую скобку:
=\begin{gathered}\left(\log_3(3+\tfrac2x)-1\right)\\{}\cdot\left(\log_3(3+\tfrac2x)+1+\log_3 x^2\right)>0.\end{gathered}
=\left(\log_3\left(3+\frac2x\right)-1\right)\left(\log_3(3x^2+2x)+1\right)>0.
# Знаки множителей
=\log_3(3+\tfrac2x)-1=\log_3(1+\tfrac{2}{3x}),
=\log_3(3x^2+2x)+1=\log_3(9x^2+6x).
Сравним каждый аргумент с $1$.
&\dfrac{\pos{2}(9x^2+6x-1)}{x}>0|3x^2+2x>0
=9x^2+6x-1=(3x+1)^2-2.
=x_1=\frac{-1-\sqrt2}3,\quad x_2=\frac{-1+\sqrt2}3.
~+> x_1 /0 x_2
=x\in(x_1,0)\cup(x_2,+\infty).`,
    tex`# Логарифм частного
=\frac{3x^2+2x}{3+\frac2x}=\frac{x^2(3+\frac2x)}{3+\frac2x}=x^2.
=\log_3(3x^2)=1+\log_3(3x^2+2x)-\log_3\left(3+\frac2x\right).
Перенесём слагаемые с первым логарифмом влево:
=\begin{gathered}\log_3(3x^2+2x)\left(\log_3\left(3+\frac2x\right)-1\right)\\{}>1-\log_3\left(3+\frac2x\right).\end{gathered}
# Деление с учётом знака
Справа стоит та же скобка с минусом. Найдём, где скобка положительна:
=\log_3\left(3+\frac2x\right)-1=\log_3\left(1+\frac{2}{3x}\right)>0.
&\dfrac{2}{3x}>0|3x^2+2x>0
~+> /0
При $x>0$ делим на положительную скобку:
=\log_3(3x^2+2x)>-1\iff 3x^2+2x>\frac13
=\iff 9x^2+6x-1>0\iff (3x+1)^2>2.
~+> \frac{-1-\sqrt2}3 \frac{-1+\sqrt2}3
=x>\frac{\sqrt2-1}3.
При $x<0$ делим на отрицательную скобку:
=\log_3(3x^2+2x)<-1\iff 3x^2+2x<\frac13
=\iff(3x+1)^2<2.
~+< \frac{-1-\sqrt2}3 \frac{-1+\sqrt2}3
=x\in(\tfrac{-1-\sqrt2}3;0).`,
    tex`=3+\frac2x=\frac{3x^2+2x}{x^2}.
При $x\ne0$ оба аргумента одного знака:
=x(3x+2)>0.
~+> -\frac23 0
=x<-\frac23\ \text{или}\ x>0.
!x\in(\tfrac{-1-\sqrt2}3,-\tfrac23)\cup(\tfrac{\sqrt2-1}3,+\infty)`
  )

  add(
    5,
    'Степень с корнем в показателе',
    tex`\left(\frac{4|3x+1|}{9x^2+10}\right)^{-x+\sqrt{x^2-4}}>1`,
    comparison(
      [-4, 4, -.4, 1.4],
      x => 4 * Math.abs(3 * x + 1) / (9 * x * x + 10),
      () => 1,
      [
        [-2, '−2', 0, 20],
        [2, '2', 0, 20]
      ],
      'Основание степени и уровень 1',
      { excluded: x => Math.abs(x) < 2, region: { bands: [[-2, 2]] } }
    ),
    tex`# Сравнение основания с единицей
При $3x+1\ge0$:
=9x^2+10-4(3x+1)=\pos{(3x-2)^2+2}.
При $3x+1<0$:
=9x^2+10+4(3x+1)=\pos{(3x+2)^2+10}.
При $x=-\frac13$ корень не определён. Значит, на ОДЗ
=0<\frac{4|3x+1|}{9x^2+10}<1.
# Знак показателя
Степень убывает по показателю. Сравним с нулевой степенью:
=-x+\sqrt{x^2-4}<0\iff\sqrt{x^2-4}<x.
Справа нужно $x>0$. Возводим в квадрат:
?x>0,\quad x^2-4\ge0
=x^2-4<x^2\iff -4<0.`,
    tex`# Оценка без раскрытия модуля
=4|3x+1|\le12|x|+4.
=9x^2+10-(12|x|+4)=\pos{(3|x|-2)^2+2}.
На ОДЗ $x\ne-\frac13$, поэтому
=0<\frac{4|3x+1|}{9x^2+10}<1.
Степень больше $1$, когда показатель отрицателен.
# Сопряжённое выражение
=(\sqrt{x^2-4}-x)(\sqrt{x^2-4}+x)=-4.
Множители разных знаков:
=\sqrt{x^2-4}-x<0\iff\sqrt{x^2-4}+x>0.
?x^2-4\ge0
=x<0:\quad\sqrt{x^2-4}<|x|=-x.
=x>0:\quad\sqrt{x^2-4}+x\ge x>0.
Подходит только $x>0$.`,
    tex`=x^2-4\ge0\iff(x-2)(x+2)\ge0.
~+>= -2 2
=(0,+\infty)\cap\big((-\infty,-2]\cup[2,+\infty)\big)=[2,+\infty).
!x\in[2,+\infty)`
  )

  add(
    6,
    'Обратный логарифм в показателе',
    tex`\log_{2x}(x+2)-(x+2)^{(\log_{\sin 2}\sqrt{x+2})^{-1}}<\cos^2 2`,
    comparison(
      [-.6, 4, -1, 7],
      x => x + 2,
      x => 2 * x,
      [[2, '(2; 4)', -32, -12]],
      'Графики y = x + 2 и y = 2x пересекаются при x = 2',
      { excluded: x => x <= 0 || x === .5, holes: [0, .5] }
    ),
    tex`# Показатель как логарифм
?x>0
=2x>0\implies\sqrt{x+2}>1.
=\frac\pi2<2<\pi\implies 0<\sin 2<1.
=\frac1{\log_{\sin 2}\sqrt{x+2}}=\log_{\sqrt{x+2}}\sin 2.
=x+2=(\sqrt{x+2})^2.
=(x+2)^{\log_{\sqrt{x+2}}\sin 2}
=\;=\left((\sqrt{x+2})^{\log_{\sqrt{x+2}}\sin 2}\right)^2=\sin^2 2.
# Сравнение с единицей
?x\ne\frac12
=\log_{2x}(x+2)<\sin^2 2+\cos^2 2=1.
=2x>1\iff2x-1>0.
~+> \frac12
=x\in(0;\tfrac12):\quad 2x\in(0;1),\quad x+2>1.
Логарифм отрицателен — подходит весь интервал.
При $x>\frac12$ логарифм возрастает:
=x+2<2x\iff x>2.`,
    tex`# Натуральный логарифм степени
?x>0
=2x>0\implies\ln(x+2)>0,\qquad 0<\sin 2<1.
=\ln\left((x+2)^{1/\log_{\sin 2}\sqrt{x+2}}\right)
=\;=\frac{\ln(x+2)\ln(\sin 2)}{\frac12\ln(x+2)}=2\ln(\sin 2).
=(x+2)^{1/\log_{\sin 2}\sqrt{x+2}}=e^{2\ln(\sin 2)}=\sin^2 2.
# Рационализация
=\log_{2x}(x+2)<\sin^2 2+\cos^2 2=1
=\iff\frac{\ln(x+2)-\ln(2x)}{\ln(2x)}<0
Логарифм возрастает: сравниваем $x+2$ с $2x$, а $2x$ — с единицей.
&\dfrac{2-x}{2x-1}<0|x>0|x\ne\frac12
~-< /\frac12 2
=x<\frac12\quad\text{или}\quad x>2.`,
    tex`=2x>0,\quad 2x\ne1\iff x>0,\quad x\ne\tfrac12.
=\sqrt{x+2}>1\implies\log_{\sin 2}\sqrt{x+2}\ne0.
!x\in(0,\tfrac12)\cup(2,+\infty)`
  )
}
