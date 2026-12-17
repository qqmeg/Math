{
const answer=String.raw`!\begin{array}{c|l}a&x\\\hline a\le0\ \text{или}\ a=1&\varnothing\\\hdashline 0<a\le3,\ a\ne1&-a-3\\\hdashline a>3&-a-3,\ a\end{array}`
register({
 id:'17',title:'Равенство логарифмов',source:'Уравнение с параметром',
 question:String.raw`$\displaystyle\log_a(x^2-3a)=\log_a(a^2-3x)$`,
 domain:String.raw`\begin{gathered}a>0,\quad a\ne1\\|x|>\sqrt{3a},\quad x<\frac{a^2}{3}\end{gathered}`,
 plot:{bounds:[-9,6,-9,40],vertex:[-1.5,-2.25],factor:1,axis:true,level:28,
  guides:[-7,4],points:[[-7,'−7',0,-10],[4,'4',0,-10],[-1.5,'−1,5',-25,20]],
  description:'Парабола y = x² + 3x при a = 4. Уровень 28 пересекает её в точках с абсциссами −7 и 4.'},
 first:String.raw`# Область допустимых значений
=a>0,\quad a\ne1.
=\begin{cases}x^2-3a>0,\\a^2-3x>0\end{cases}\iff\begin{cases}|x|>\sqrt{3a},\\x<\dfrac{a^2}{3}.\end{cases}
После приравнивания аргументов достаточно проверить положительность одного из них.`,
 solutions:[
 String.raw`# Разложение на множители
=x^2-3a=a^2-3x
=\iff x^2-a^2+3(x-a)=0
=\iff(x-a)(x+a+3)=0.
=x_1=-a-3,\qquad x_2=a.
# Проверка корней
=x_1=-a-3:\quad a^2-3x_1=a^2+3a+9>0.
=x_2=a:\quad a(a-3)>0\iff a>3.
${answer}`,
 String.raw`# Симметрия корней
=x^2+3x=a^2+3a
=\iff\left(x+\frac32\right)^2=\left(a+\frac32\right)^2.
У параболы $y=x^2+3x$ ось симметрии $x=-\frac32$. Горизонталь $y=a^2+3a$ проходит через точку с абсциссой $a$. Вторая точка на той же высоте лежит на таком же расстоянии по другую сторону оси.
=\frac{x_1+a}{2}=-\frac32\implies x_1=-3-a,\quad x_2=a.
При $a=4$ получаем $x_1=-7$, $x_2=4$.
@
# Проверка корней
=-3-a<0<\frac{a^2}{3}.
=a<\frac{a^2}{3}\iff a>3\quad(a>0).
${answer}`
 ]
})
}
