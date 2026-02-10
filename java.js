const data = {
facil:[
"El perro corre en el parque bajo el sol",
"La casa es grande y tiene ventanas azules"
],
medio:[
"La programación requiere práctica constante y lógica clara",
"JavaScript permite crear aplicaciones dinámicas en la web"
],
dificil:[
"Optimizar algoritmos mejora el rendimiento y la eficiencia del sistema",
"La asincronía y manipulación del DOM requieren experiencia"
]
};

const pasajeDiv = document.getElementById("pasaje");
const input = document.getElementById("input");
const tiempoEl = document.getElementById("tiempo");
const ppmEl = document.getElementById("ppm");
const accEl = document.getElementById("acc");
const msg = document.getElementById("msg");

let texto = "";
let timer = null;
let segundos = 0;
let errores = 0;
let iniciado = false;

function nuevoPasaje(){
  const nivel = nivelSel.value;
  const arr = data[nivel];
  texto = arr[Math.floor(Math.random()*arr.length)];
  renderTexto("");
}

function renderTexto(user){
  pasajeDiv.innerHTML = texto.split("").map((c,i)=>{
    if(i < user.length){
      if(user[i] === c) return `<span class="correct">${c}</span>`;
      errores++;
      return `<span class="error">${c}</span>`;
    }
    if(i === user.length) return `<span class="cursor">${c}</span>`;
    return c;
  }).join("");
}

function calcStats(){
  const palabras = input.value.trim().split(/\s+/).length;
  const ppm = Math.round(palabras / (segundos/60 || 1));
  const acc = Math.max(0, Math.round((1 - errores/texto.length)*100));
  ppmEl.textContent = ppm;
  accEl.textContent = acc;
  return ppm;
}

function iniciar(){
  clearInterval(timer);
  segundos = 0;
  errores = 0;
  iniciado = true;
  msg.textContent = "";
  timer = setInterval(()=>{
    segundos++;
    tiempoEl.textContent = segundos;
    calcStats();
    if(modoSel.value==="tiempo" && segundos>=60) finalizar();
  },1000);
}

function finalizar(){
  clearInterval(timer);
  iniciado=false;
  const score = calcStats();
  const best = localStorage.getItem("best") || 0;

  if(best == 0){
    msg.textContent = "¡Línea base establecida!";
    localStorage.setItem("best", score);
  } else if(score > best){
    msg.textContent = "🎉 ¡Puntuación alta superada!";
    localStorage.setItem("best", score);
    lanzarConfeti();
  }
}

function lanzarConfeti(){
  for(let i=0;i<60;i++){
    const d = document.createElement("div");
    d.className="confetti";
    d.style.left=Math.random()*100+"vw";
    d.style.background=`hsl(${Math.random()*360},100%,50%)`;
    d.style.animationDuration=(Math.random()+0.5)+"s";
    document.body.appendChild(d);
    setTimeout(()=>d.remove(),1000);
  }
}

input.addEventListener("input", e=>{
  if(!iniciado) iniciar();
  errores = 0;
  renderTexto(input.value);
  calcStats();
  if(modoSel.value==="pasaje" && input.value === texto) finalizar();
});

start.onclick = ()=>{
  input.value="";
  nuevoPasaje();
  iniciar();
};

reset.onclick = ()=>{
  input.value="";
  clearInterval(timer);
  tiempoEl.textContent="0";
  ppmEl.textContent="0";
  accEl.textContent="100";
  iniciado=false;
  nuevoPasaje();
};

const nivelSel = document.getElementById("nivel");
const modoSel = document.getElementById("modo");

nuevoPasaje();