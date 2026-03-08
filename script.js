function createPetal(){

let petal=document.createElement("div")
petal.className="petal"
petal.innerHTML="🌸"

petal.style.left=Math.random()*100+"vw"
petal.style.animationDuration=(5+Math.random()*5)+"s"

document.body.appendChild(petal)

setTimeout(()=>petal.remove(),10000)

}

setInterval(createPetal,500)