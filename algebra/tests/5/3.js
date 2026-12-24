{
  const add = testVariant(algebraTest5, 3)
  const tex = String.raw

  const increasingBase = tex`Из положительности аргумента и основания следует $x+2>0$. Тогда
=\frac{x+4}{x+2}=1+\frac2{x+2}>1.`

  add(
    1,
    'Дробь в основании',
    tex`\log_{\frac{x+4}{x+2}}(x+4)\le2`,
    comparison(
      [-4.5, 2, -4, 8],
      x => x * (x + 3),
      null,
      [
        [-3, '−3'],
        [0, '0', 12]
      ],
      'График y = x(x + 3)',
      { excluded: x => x <= -2, holes: [-2] }
    ),
    tex`# Метод рационализации
${increasingBase}
=2=\log_{\frac{x+4}{x+2}}\left(\frac{x+4}{x+2}\right)^2.
&\dfrac{x+4-\left(\frac{x+4}{x+2}\right)^2}{\frac{x+4}{x+2}-1}\le0|x>-2
=\frac{(x+4)((x+2)^2-(x+4))}{2(x+2)}\le0.
=(x+2)^2-(x+4)=x^2+3x+\zero{4-4}.
=\frac{\pos{(x+4)}x(x+3)}{\pos{2(x+2)}}\le0.
=x(x+3)\le0.
~+<= -3 0
=x\in[-3;0].`,
    tex`# Выделение единицы
?x>-2
${increasingBase}
=x+4=\frac{x+4}{x+2}\cdot(x+2).
=1+\log_{\frac{x+4}{x+2}}(x+2)\le2
=\iff\log_{\frac{x+4}{x+2}}(x+2)\le1.
Основание больше единицы, знак сохраняется:
=x+2\le1+\frac2{x+2}.
Слева функция возрастает, справа убывает. Равенство при $x=0$:
=2=1+\frac22.
Значит, $x\in(-2;0]$.`,
    tex`Основание не равно единице ни при каком $x$. Ограничение $x>-2$ обеспечивает положительность обоих выражений.
=x\in(-2;+\infty)\cap(-\infty;0].
!x\in(-2,0]`
  )

  const rootComparison = tex`# Рационализация
=1=\log_{x+2}(x+2).
&\dfrac{\sqrt{x+5}+\frac34-(x+2)}{(x+2)-1}\le0|x>-2,\quad x\ne-1
=\frac{x+\frac54-\sqrt{x+5}}{x+1}\ge0.`

  add(
    2,
    'Корень под логарифмом',
    tex`\log_{x+2}\left(\sqrt{x+5}+\frac34\right)\le1`,
    comparison(
      [-2.8, 4, -1.7, 6],
      x => Math.sqrt(x + 5) + .75,
      x => x + 2,
      [[1.25, '(5/4; 13/4)', -44, -15]],
      'Корень и прямая пересекаются при x = 5/4',
      { excluded: x => x <= -2 || x === -1, holes: [-2, -1] }
    ),
    tex`${rootComparison}
# Два знака знаменателя
=x+1>0.
~+> -1
При $x\in(-2;-1)$ обе части дроби отрицательны:
=x+1<0,\qquad x+\frac54<\frac14<\sqrt{x+5}.
Поэтому подходит весь $(-2,-1)$.
При $x>-1$ знаменатель положителен:
=\sqrt{x+5}\le x+\frac54.
Обе части неотрицательны, так как $x+\frac54>\frac14$.
=x+5\le\left(x+\frac54\right)^2
=\iff 16x+80\le(4x+5)^2
=\iff(4x-5)(4x+11)\ge0.
~+>= -\frac{11}4 \frac54
На ветви $x>-1$ остаётся $x\ge\frac54$.`,
    tex`${rootComparison}
# Разложение по корню
=x+\frac54-\sqrt{x+5}
=\;=(\sqrt{x+5})^2-\sqrt{x+5}-\frac{15}4
=\;=\left(\sqrt{x+5}-\frac52\right)\pos{\left(\sqrt{x+5}+\frac32\right)}.
Домножим оставшийся множитель на положительное сопряжённое:
=\left(\sqrt{x+5}-\frac52\right)\pos{\left(\sqrt{x+5}+\frac52\right)}=x-\frac54.
=\frac{x-\frac54}{x+1}\ge0.
~+>= /-1 \frac54
=x<-1\ \text{или}\ x\ge\frac54.`,
    tex`=x>-2\ \Longrightarrow\ x+5>3,\quad\sqrt{x+5}+\frac34>0.
=x+2\ne1\iff x\ne-1.
!x\in(-2,-1)\cup[\tfrac54,+\infty)`
  )

  add(
    3,
    'Произведение и частное',
    tex`\log_{\frac{x^2-2}{4x-8}}\frac{(x^2-2)(4x-8)}9\ge1`,
    comparison(
      [-.7, 4.6, -5, 30],
      x => (4 * x - 8) ** 2,
      () => 9,
      [
        [1.25, '5/4', -20, -10],
        [2.75, '11/4', 22, -10]
      ],
      'Квадрат разности и уровень 9',
      { excluded: x => (x * x - 2) * (x - 2) <= 0, holes: [Math.SQRT2, 2] }
    ),
    tex`# Сравнение основания с единицей
=1=\log_{\frac{x^2-2}{4x-8}}\frac{x^2-2}{4x-8}.
Аргумент положителен, поэтому и основание положительно:
?(x^2-2)(4x-8)>0
=\frac{x^2-2}{4x-8}=\frac{(x^2-2)(4x-8)}{(4x-8)^2}>0.
=\frac{x^2-2}{4x-8}-1=\frac{\pos{(x-2)^2+2}}{4x-8}.
~+> /2
=x<2:\quad 0<\frac{x^2-2}{4x-8}<1.
=x>2:\quad \frac{x^2-2}{4x-8}>1.
# Сравнение аргументов
Выделим общий положительный множитель:
=\frac{(x^2-2)(4x-8)}9=\frac{x^2-2}{4x-8}\cdot\frac{(4x-8)^2}{9}.
При $x<2$ логарифм убывает — знак меняется:
=\pos{\frac{x^2-2}{4x-8}}\cdot\frac{(4x-8)^2}{9}\le\pos{\frac{x^2-2}{4x-8}}
=\iff (4x-8)^2-9\le0
=\iff(4x-8+3)(4x-8-3)\le0.
~+<= \frac54 \frac{11}4
=[\tfrac54,\tfrac{11}4]\cap(-\infty,2)=[\tfrac54,2).
При $x>2$ логарифм возрастает — знак сохраняется:
=\pos{\frac{x^2-2}{4x-8}}\cdot\frac{(4x-8)^2}{9}\ge\pos{\frac{x^2-2}{4x-8}}
=\iff (4x-8)^2\ge9\iff(4x-5)(4x-11)\ge0.
~+>= \frac54 \frac{11}4
=(2,+\infty)\cap[\tfrac{11}4,+\infty)=[\tfrac{11}4,+\infty).`,
    tex`# Выделение основания
=\frac{(x^2-2)(4x-8)}9=\frac{x^2-2}{4x-8}\left(\frac{4x-8}3\right)^2.
=1+2\log_{\frac{x^2-2}{4x-8}}\frac{|4x-8|}3\ge1.
=2\log_{\frac{x^2-2}{4x-8}}\frac{|4x-8|}3\ge0.
# Рационализация
=\frac{|4x-8|}3-1=\frac{|4x-8|-3}3,
=\frac{x^2-2}{4x-8}-1=\frac{(x-2)^2+2}{4x-8}.
&\left(\lvert4x-8\rvert-3\right)\dfrac{\pos{(x-2)^2+2}}{4x-8}\ge0|\dfrac{x^2-2}{4x-8}>0,\quad x\ne2
Уберём модуль через разность квадратов:
=(|4x-8|-3)\pos{(|4x-8|+3)}=(4x-8)^2-9.
=\frac{(4x-5)(4x-11)}{x-2}\ge0.
~+>= \frac54 /2 \frac{11}4
=x\in[\tfrac54,2)\cup[\tfrac{11}4,+\infty).`,
    tex`=(x-2)^2+2>0\implies\frac{x^2-2}{4x-8}\ne1\quad(x\ne2).
Условия положительности основания и аргумента совпадают:
=\frac{x^2-2}{4x-8}>0\iff (x^2-2)(x-2)>0.
~+> -\sqrt2 \sqrt2 2
=\iff x\in(-\sqrt2,\sqrt2)\cup(2,+\infty).
=[\tfrac54,2)\cap(-\sqrt2,\sqrt2)=[\tfrac54,\sqrt2).
!x\in[\tfrac54,\sqrt2)\cup[\tfrac{11}4,+\infty)`
  )

  add(
    4,
    'Знаки двух логарифмов',
    tex`\log_{x^2-5x+4}(x+3)^2\cdot\log_{-x^2+2x+3}(2-x)^3\le0`,
    comparison(
      [-1.5, 1.6, -2, 6],
      x => x * x - 5 * x + 3,
      x => -x * x + 2 * x + 2,
      [[0, '3', -14, -6]],
      'Разности оснований и единицы на интервале от −1 до 1',
      { excluded: x => Math.abs(x) >= 1, holes: [-1, 1 - Math.sqrt(3), (5 - Math.sqrt(13)) / 2, 1] }
    ),
    tex`# Положительность оснований
=x^2-5x+4=(x-1)(x-4)>0.
~+> 1 4
=-x^2+2x+3=(3-x)(x+1)>0.
~-> -1 3
=\big((-\infty,1)\cup(4,+\infty)\big)\cap(-1,3)=(-1,1).
?x\in(-1;1)
=(x+3)^2>4,\qquad(2-x)^3>1.
# Противоположные знаки
Оба аргумента больше единицы. Чтобы логарифмы имели разные знаки, основания должны лежать по разные стороны от $1$.
&(x^2-5x+3)(-x^2+2x+2)<0|x\in(-1;1)
=x^2-5x+3=0\iff x=\frac{5\pm\sqrt{13}}2.
=-x^2+2x+2=0\iff x=1\pm\sqrt3.
~-< 1-\sqrt3 :0 \frac{5-\sqrt{13}}2 1+\sqrt3 \frac{5+\sqrt{13}}2
На $(-1,1)$ остаётся
=x<1-\sqrt3\quad\text{или}\quad x>\frac{5-\sqrt{13}}2.`,
    tex`# Переход к натуральным логарифмам
=\frac{6\ln|x+3|\cdot\ln(2-x)}{\ln(x^2-5x+4)\cdot\ln(-x^2+2x+3)}\le0.
=\begin{cases}(x-1)(x-4)>0,\\(3-x)(x+1)>0\end{cases}\iff x\in(-1;1).
?x\in(-1;1)
=x+3>2,\quad 2-x>1.
=\Longrightarrow\quad 6\ln|x+3|\ln(2-x)>0.
# Отрицательный знаменатель
=\ln(x^2-5x+4)\cdot\ln(-x^2+2x+3)<0.
Один из множителей заведомо положителен:
=x\le0:\quad x^2-5x+4\ge4,
=x\ge0:\quad -x^2+2x+3\ge3.
При $x\le0$ нужен отрицательный второй логарифм:
=-x^2+2x+3<1\iff (1-x)^2>3.
=1-x>\sqrt3\iff x<1-\sqrt3.
При $x\ge0$ нужен отрицательный первый:
=x^2-5x+4<1\iff(5-2x)^2<13.
=0<5-2x<\sqrt{13}\iff x>\frac{5-\sqrt{13}}2.`,
    tex`При $x=1-\sqrt3$ или $x=\frac{5-\sqrt{13}}2$ одно из оснований равно $1$. Обе точки исключаем.
!x\in(-1,1-\sqrt3)\cup(\tfrac{5-\sqrt{13}}2,1)`
  )

  add(
    5,
    'Перестановка основания и аргумента',
    tex`(e-2)^{\ln(x^2-3x)}\le(3-x)^{\ln(e-2)}`,
    comparison(
      [-2.2, 4.2, -4, 10],
      x => x * x - 3 * x,
      x => 3 - x,
      [
        [-1, '(−1; 4)', -30, -10],
        [3, '3', 12]
      ],
      'Графики y = x² − 3x и y = 3 − x',
      { excluded: x => x >= 0, holes: [0] }
    ),
    tex`# Одинаковые показатели
Переставим множители в показателе:
=(e-2)^{\ln(x^2-3x)}=e^{\ln(x^2-3x)\cdot\ln(e-2)}
=\;=(x^2-3x)^{\ln(e-2)}.
=(x^2-3x)^{\ln(e-2)}\le(3-x)^{\ln(e-2)}.
# Убывающая степень
?3-x>0,\quad x^2-3x>0
=0<e-2<1\ \Longrightarrow\ \ln(e-2)<0.
Степень с отрицательным показателем убывает:
=x^2-3x\ge3-x\iff(x-3)(x+1)\ge0.
~+>= -1 3
=x\le-1\quad\text{или}\quad x\ge3.`,
    tex`# Логарифмирование
Применим возрастающую функцию $\ln$:
=\ln(x^2-3x)\ln(e-2)\le\ln(e-2)\ln(3-x).
=\ln(e-2)\big(\ln(x^2-3x)-\ln(3-x)\big)\le0.
# Сокращение под логарифмом
?3-x>0
=0<e-2<1\ \Longrightarrow\ \ln(e-2)<0.
Делим на отрицательное число, меняя знак:
=\ln\frac{x^2-3x}{3-x}\ge0.
=\frac{x^2-3x}{3-x}=\frac{-x(3-x)}{3-x}=-x.
=\ln(-x)\ge0.
&-x-1\ge0|x<0
~->= -1
=x\le-1.`,
    tex`Для логарифма требуется
=x(x-3)>0.
~+> 0 3
=3-x>0\iff x<3.
=\big((-\infty,0)\cup(3,+\infty)\big)\cap(-\infty,3)=(-\infty,0).
!x\in(-\infty,-1]`
  )

  add(
    6,
    'Один аргумент, разные основания',
    tex`\log_{x^2+\frac4{x^2}}\left(x-\frac2x\right)>\log_{x+\frac2x}\left(x-\frac2x\right)`,
    comparison(
      [-1, 4, -3, 4],
      x => x > 0 ? x - 2 / x : NaN,
      () => 1,
      [
        [Math.SQRT2, '√2', -18, 18],
        [2, '(2; 1)', 28, -10]
      ],
      'Аргумент пересекает уровень 1 при x = 2 на положительной полуоси',
      { excluded: x => x <= Math.SQRT2, holes: [Math.SQRT2] }
    ),
    tex`# Сравнение оснований
?x>0
=x+\frac2x=\frac{\pos{x^2+2}}x>0\iff x>0.
=x+\frac2x\ge2\sqrt2>1.
=2\left(x^2+\frac4{x^2}\right)-\left(x+\frac2x\right)^2=\left(x-\frac2x\right)^2\ge0.
=x^2+\frac4{x^2}\ge\frac12\left(x+\frac2x\right)^2>x+\frac2x.
# Знак общего числителя
=\frac{\ln(x-\frac2x)}{\ln(x^2+\frac4{x^2})}>\frac{\ln(x-\frac2x)}{\ln(x+\frac2x)}.
Оба знаменателя положительны, левый больше. Значит, общий числитель отрицателен:
=\ln\left(x-\frac2x\right)<0.
&x-\dfrac2x-1<0|x-\dfrac2x>0
=x^2>2,\qquad(x-2)(x+1)<0.
~+< -1 2`,
    tex`# Разность логарифмов
?x>0
=x+\frac2x=\frac{x^2+2}x>0\iff x>0.
=x+\frac2x\ge2\sqrt2>1,\quad x^2+\frac4{x^2}\ge4>1.
Умножим на произведение положительных знаменателей:
=\ln\left(x-\frac2x\right)\left(\ln\left(x+\frac2x\right)-\ln\left(x^2+\frac4{x^2}\right)\right)>0.
=\ln\left(x-\frac2x\right)\cdot\ln\frac{x+2/x}{x^2+4/x^2}>0.
# Знак второго множителя
=x^2+\frac4{x^2}-x-\frac2x
=\;=(x-1)^2+\left(\frac2x-1\right)^2+x+\frac2x-2>0.
=0<\frac{x+2/x}{x^2+4/x^2}<1\implies\ln\frac{x+2/x}{x^2+4/x^2}<0.
Чтобы произведение было положительно, первый множитель тоже отрицателен:
=\ln\left(x-\frac2x\right)<0.
Сравним аргумент с единицей и умножим на $x>0$:
&(x-2)(x+1)<0|x-\frac2x>0
~+< -1 2`,
    tex`Проверим положительность аргумента:
=\frac{x^2-2}{x}>0.
~+> -\sqrt2 /0 \sqrt2
=(0,+\infty)\cap\big((-\sqrt2,0)\cup(\sqrt2,+\infty)\big)=(\sqrt2,+\infty).
=(-1,2)\cap(\sqrt2,+\infty)=(\sqrt2,2).
!x\in(\sqrt2,2)`
  )
}
