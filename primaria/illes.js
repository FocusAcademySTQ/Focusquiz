const grades = ['1r','2n','3r','4t','5è','6è']
const worlds = ['El Bosc Màgic','La Vila dels Inventors','La Vall de les Cascades','L’Illa del Far','La Muntanya Gelada','El Regne del Coneixement']
const labels = ['Matemàtiques','Català','Castellà','Anglès','Medi','Reptes','Casa de la Foxi','Comença']
// Centres dels rètols de cada il·lustració en percentatge.
const points = [
 [[16,38],[34,37],[67,39],[85,42],[86,63],[52,55],[33,69],[70,92]],
 [[19,36],[40,33],[60,33],[79,36],[30,60],[53,58],[67,79],[64,93]],
 [[18,32],[36,28],[57,28],[75,30],[88,46],[27,55],[71,70],[68,93]],
 [[18,41],[37,39],[65,39],[84,43],[26,61],[49,59],[72,62],[65,93]],
 [[19,38],[42,40],[63,40],[86,49],[28,61],[53,63],[81,76],[63,92]],
 [[17,41],[38,40],[60,40],[28,59],[74,58],[50,63],[68,81],[61,92]]
]
const nav = document.querySelector('nav')
const map = document.querySelector('.map')
const dialog = document.querySelector('dialog')
grades.forEach((g,i)=>{
 const link = document.createElement('a')
 link.href = '#'+(i+1)
 link.textContent = g
 link.title = worlds[i]
 nav.append(link)
})
function render(){
 const i = /^[1-6]$/.test(location.hash.slice(1)) ? Number(location.hash.slice(1))-1 : 0
 dialog.close()
 nav.querySelectorAll('a').forEach((a,n)=>{
   if(n===i+1) a.setAttribute('aria-current','page')
   else a.removeAttribute('aria-current')
 })
 const img = map.querySelector('img')
 img.src = (i+1)+'.webp'
 img.alt = grades[i]+' · '+worlds[i]
 map.querySelectorAll('button').forEach(b=>b.remove())
 points[i].forEach(([x,y],j)=>{
   const b = document.createElement('button')
   b.className='hot'
   b.style.left=x+'%'
   b.style.top=y+'%'
   b.setAttribute('aria-label',labels[j])
   b.onclick=()=>openActivity(i,j)
   map.append(b)
 })
}
function openActivity(i,j){
 const text=dialog.querySelector('p')
 const options=dialog.querySelector('section')
 options.replaceChildren()
 dialog.querySelector('h2').textContent=grades[i]+' · '+labels[j]
 dialog.showModal()
 if(j===6){
   text.textContent='Soc la Foxi! Tria una assignatura al mapa o prem Comença per fer la missió.'
   return
 }
 const a=3+i*5, b=i+2
 const questions=[
   [i<2?a+' + '+b:a+' × '+b,String(i<2?a+b:a*b),String(a*b+1),String(a+b+2)],
   ['Quin és el plural de «bolet»?','bolets','boletes','bolet'],
   ['¿Cómo se escribe?','isla','hisla','ysla'],
   ['Com es diu «guineu» en anglès?','fox','wolf','bear'],
   ['Quin animal és un mamífer?','Dofí','Tauró','Sardina']
 ]
 const queue=j<5?[j]:j===5?[4,0,3]:[0,1,2,3,4]
 function next(){
   options.replaceChildren()
   if(!queue.length){text.textContent='Molt bé! Has completat l’activitat.';return}
   const [q,correct,...others]=questions[queue.shift()]
   text.textContent=q
   others.splice(Math.floor(Math.random()*3),0,correct)
   others.forEach(answer=>{
     const button=document.createElement('button')
     button.textContent=answer
     button.onclick=()=>{
       if(answer===correct) next()
       else {button.disabled=true;text.textContent=q+' · Torna-ho a provar!'}
     }
     options.append(button)
   })
 }
 next()
}
window.addEventListener('hashchange',render)
render()
