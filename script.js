const canvas = document.getElementById("stars");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let estrelas = [];

for(let i=0;i<180;i++){

    estrelas.push({

        x:Math.random()*canvas.width,

        y:Math.random()*canvas.height,

        r:Math.random()*2,

        v:Math.random()*0.3

    });

}

function desenhar(){

    ctx.clearRect(0,0,canvas.width,canvas.height);

    ctx.fillStyle="white";

    estrelas.forEach(e=>{

        ctx.beginPath();

        ctx.arc(e.x,e.y,e.r,0,Math.PI*2);

        ctx.fill();

        e.y+=e.v;

        if(e.y>canvas.height){

            e.y=0;

            e.x=Math.random()*canvas.width;

        }

    });

    requestAnimationFrame(desenhar);

}

desenhar();

const botao = document.getElementById("start");

botao.addEventListener("click",()=>{

alert("Bem-vinda, Sarah 🤍");

});