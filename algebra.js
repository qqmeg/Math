// A quadratic is determined by its vertex and leading coefficient.
function graph(svg,plot,level=plot.level){
 const {bounds:[left,right,low,high],vertex:[h,k],factor}=plot
 const X=x=>12+406*(x-left)/(right-left),Y=y=>211-196*(y-low)/(high-low)
 const f=x=>factor*(x-h)**2+k
 const axes='#84939b',curve='var(--green)',accent='var(--orange)'
 let out=''
 function line(x,y,u,v,color=axes,dash=''){
  out+=`<line x1="${X(x)}" y1="${Y(y)}" x2="${X(u)}" y2="${Y(v)}" stroke="${color}" stroke-width="${color===accent?1.8:1}" stroke-dasharray="${dash}"/>`
 }
 function label(x,y,text,color,dx=0,dy=0){
  out+=`<text x="${X(x)+dx}" y="${Y(y)+dy}" fill="${color}" text-anchor="middle">${text}</text>`
 }
 function point(x,y,color){
  out+=`<circle cx="${X(x)}" cy="${Y(y)}" r="3.8" fill="${color}"/>`
 }
 svg.setAttribute('viewBox','0 0 430 226')
 line(left,0,right,0);line(0,low,0,high)
 out+=`<path d="M411 ${Y(0)-4}l7 4 -7 4 M${X(0)-4} 22l4 -7 4 7" stroke="${axes}" fill="none"/>`
 label(right,0,'x',ink,-6,-10);label(0,high,'y',ink,-13,8)
 for(const x of plot.guides||[])line(x,0,x,f(x),axes,'4 4')
 if(plot.axis)line(h,low,h,high,axes,'4 4')
 const span=Math.sqrt(((factor>0?high:low)-k)/factor)
 out+=`<path d="M${X(h-span)} ${Y(f(h-span))} Q${X(h)} ${Y(2*k-f(h-span))} ${X(h+span)} ${Y(f(h+span))}" fill="none" stroke="${curve}" stroke-width="2.6"/>`
 for(const [x,text,dx,dy] of plot.points){
  point(x,f(x),curve)
  label(x,f(x),text,ink,dx,dy)
 }
 for(const y of plot.both?[level,-level]:[level]){
  line(left,y,right,y,accent)
  label(left,y,plot.slider?'a':String(y).replace('-','−'),accent,17,y>0?-7:17)
  const square=(y-k)/factor
  if(square>=0)for(const x of [h-Math.sqrt(square),h+Math.sqrt(square)]){
   if(x>=left&&x<=right)point(x,y,accent)
  }
 }
 svg.innerHTML=out
}
function showGraph(container,plot){
 container.innerHTML=`<svg role="img" aria-label="${plot.description}"></svg>`
 const svg=container.firstElementChild
 if(!plot.slider)return graph(svg,plot)
 const [min,max,step]=plot.slider
 container.insertAdjacentHTML('beforeend',`<label><output></output><input aria-label="Параметр a" type="range" min="${min}" max="${max}" step="${step}" value="${plot.level}"></label>`)
 const input=container.querySelector('input')
 input.oninput=()=>{
  container.querySelector('output').textContent=`a = ${input.value.replace('.',',')}`
  graph(svg,plot,input.valueAsNumber)
 }
 input.oninput()
}
