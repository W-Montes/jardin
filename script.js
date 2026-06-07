// ==========================
// ELEMENTOS
// ==========================

const btn = document.getElementById("btnComenzar");

const inicio = document.getElementById("inicio");

const jardin = document.getElementById("jardin");

const mensaje = document.getElementById("mensaje");

const finalCard = document.getElementById("final");

const musica = document.getElementById("musica");

const btnMusica = document.getElementById("btnMusica");

const detalleSecreto =
document.getElementById("detalleSecreto");

// ==========================
// MENSAJES
// ==========================

const frases = [

    "Hola, Anahí 🌷",

    "Pensé que sería bonito crear un pequeño jardín especialmente para ti. 🌷",

    "Un lugar tranquilo lleno de flores, colores y buenos deseos. ✨",

    "A veces las personas llegan de forma inesperada y terminan alegrando más de un día. 🌷",

    "Espero que este pequeño detalle te saque una sonrisa. 💖",

    "Gracias por visitar este pequeño jardín, Anahí. ✨"

];

// ==========================
// INICIAR EXPERIENCIA
// ==========================

btn.addEventListener("click", () => {

    inicio.style.display = "none";
    jardin.style.display = "block";

    mostrarFrases();
    crearPetalos();
    crearLuciernagas();

    // 🎧 música automática suave
    musica.volume = 0.3;
    musica.play().catch(() => {});

});

// ==========================
// EFECTO MAQUINA ESCRIBIR
// ==========================

function escribirTexto(texto){

    mensaje.innerHTML = "";

    let i = 0;

    const efecto = setInterval(() => {

        mensaje.innerHTML += texto.charAt(i);

        i++;

        if(i >= texto.length){

            clearInterval(efecto);

        }

    },50);

}

// ==========================
// MOSTRAR FRASES
// ==========================

function mostrarFrases(){

    let indice = 0;

    escribirTexto(frases[indice]);

    const intervalo = setInterval(() => {

        indice++;

        if(indice < frases.length){

            escribirTexto(frases[indice]);

            // Convertir en noche
            if(indice === 3){

                convertirEnNoche();

                crearEstrellas();

            }

        }

        else{

            clearInterval(intervalo);

            setTimeout(() => {

                finalCard.classList.remove("oculto");

            },4000);

        }

    },6000);

}

// ==========================
// PETALOS
// ==========================

function crearPetalos(){

    setInterval(() => {

        const petalo =
        document.createElement("div");

        petalo.classList.add("petalo");

        const flores = [

            "🌸",
            "🌺",
            "🌷",
            "💮",
            "🌸",
            "🌺",
            "🌷",
            "💮"


        ];

        petalo.innerHTML =

        flores[
            Math.floor(
                Math.random()
                * flores.length
            )
        ];

        petalo.style.left =

        Math.random() * 100 + "vw";

        petalo.style.animationDuration =

        (Math.random() * 5 + 4) + "s";

        document.body.appendChild(petalo);

        setTimeout(() => {

            petalo.remove();

        },9000);

    },300);

}

// ==========================
// LUCIERNAGAS
// ==========================

function crearLuciernagas(){

    setInterval(() => {

        const luz =
        document.createElement("div");

        luz.classList.add("luciernaga");

        luz.style.left =

        Math.random() * 100 + "vw";

        luz.style.top =

        Math.random() * 100 + "vh";

        document.body.appendChild(luz);

        setTimeout(() => {

            luz.remove();

        },10000);

    },600);

}

// ==========================
// ESTRELLAS
// ==========================

function crearEstrellas(){

    const contenedor =
    document.getElementById("estrellas");

    if(!contenedor){
        return;
    }

    if(contenedor.children.length > 0){
        return;
    }

    for(let i = 0; i < 80; i++){

        const estrella =
        document.createElement("div");

        estrella.classList.add("estrella");

        estrella.innerHTML = "⭐";

        estrella.style.left =
        Math.random() * 100 + "vw";

        estrella.style.top =
        Math.random() * 60 + "vh";

        contenedor.appendChild(estrella);

    }

}

// ==========================
// CAMBIAR A NOCHE
// ==========================

function convertirEnNoche(){

    jardin.style.transition =
    "background 4s ease";

    jardin.style.background =
    "linear-gradient(180deg,#081120,#102542,#183a5d)";

    const sol =
    document.querySelector(".sol");

    const luna =
    document.querySelector(".luna");

    if(sol){

        sol.style.transition = "4s";

        sol.style.opacity = "0";

    }

    if(luna){

        luna.style.opacity = "1";

    }

    setTimeout(()=>{

        const nombre =
        document.getElementById(
            "nombreCielo"
        );

        if(nombre){

            nombre.style.opacity =
            "1";

        }

    },3000);

}
// ==========================
// BOTON SECRETO
// ==========================

detalleSecreto.addEventListener(

    "click",

    () => {

        const nube =
        document.getElementById(
            "nubeSecreta"
        );

        nube.classList.remove(
            "oculto"
        );

        setTimeout(()=>{

            nube.classList.add(
                "oculto"
            );

        },7000);

    }

);

// ==========================
// REINICIAR
// ==========================

function reiniciar(){

    location.reload();

}
let musicaActiva = false;

btnMusica.addEventListener("click", () => {

    if (!musicaActiva) {

        musica.volume = 0.5;

        musica.play().catch(err => {
            console.log("El navegador bloqueó el audio:", err);
        });

        btnMusica.classList.add("activo");

        btnMusica.innerText = "🔇 Pausar música";

        jardin.classList.add("musica-activa");

        musicaActiva = true;

    } else {

        musica.pause();

        btnMusica.classList.remove("activo");

        btnMusica.innerText = "🌷 Ambientar el jardín con música";

        jardin.classList.remove("musica-activa");

        musicaActiva = false;
    }

});