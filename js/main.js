// ===========================
// 1️⃣ Animación de pétalos cayendo de fondo con giro
// ===========================
const petalsContainer = document.getElementById("petals-container");

function createPetal() {
    const petal = document.createElement("div");
    petal.classList.add("petal");
    petal.style.position = "absolute";
    petal.style.width = "15px";
    petal.style.height = "15px";
    petal.style.backgroundColor = "#ffeb3b";
    petal.style.borderRadius = "50%";
    petal.style.left = Math.random() * window.innerWidth + "px";
    petal.style.top = "-20px";
    petal.style.opacity = Math.random();
    petal.style.transform = `rotate(${Math.random() * 360}deg)`;
    petalsContainer.appendChild(petal);

    let fall = 0;
    let rotation = Math.random() * 360;
    const interval = setInterval(() => {
        fall += 2 + Math.random() * 2;
        rotation += 2 + Math.random() * 2;
        petal.style.top = fall + "px";
        petal.style.left = parseFloat(petal.style.left) + Math.sin(fall / 10) * 2 + "px";
        petal.style.transform = `rotate(${rotation}deg)`;

        if (fall > window.innerHeight) {
            petalsContainer.removeChild(petal);
            clearInterval(interval);
        }
    }, 20);
}

setInterval(createPetal, 300);

// ===========================
// 2️⃣ Botón: explosión de flores amarillas hechas con CSS (centradas en el botón)
// ===========================
document.getElementById("flowerBtn").addEventListener("click", (e) => {
    const btn = e.currentTarget; // botón que se clickeó
    const rect = btn.getBoundingClientRect();
    // Posición central del botón en la página, considerando scroll
    const x = rect.left + rect.width / 2 + window.scrollX;
    const y = rect.top + rect.height / 2 + window.scrollY;

    for (let i = 0; i < 20; i++) {
        const flower = document.createElement("div");
        flower.classList.add("flower");

        // Crear pétalos
        for (let j = 0; j < 5; j++) {
            const petal = document.createElement("div");
            petal.classList.add("petal");
            flower.appendChild(petal);
        }

        // Crear centro
        const center = document.createElement("div");
        center.classList.add("center");
        flower.appendChild(center);

        flower.style.left = x + "px";
        flower.style.top = y + "px";
        flower.style.position = "absolute";
        flower.style.transform = "translate(0,0)";
        document.body.appendChild(flower);

        const angle = Math.random() * 2 * Math.PI;
        const distance = 150 + Math.random() * 150;
        const duration = 1500 + Math.random() * 1000;
        const targetX = distance * Math.cos(angle);
        const targetY = distance * Math.sin(angle);

        setTimeout(() => {
            flower.style.transition = `transform ${duration}ms ease-out, opacity ${duration}ms ease-out`;
            flower.style.transform = `translate(${targetX}px, ${targetY}px) rotate(${Math.random() * 720}deg)`;
            flower.style.opacity = 0;
        }, 50);

        setTimeout(() => {
            if (flower.parentElement) document.body.removeChild(flower);
        }, duration + 100);
    }
});

// ===========================
// 3️⃣ Mensaje oculto al pasar el mouse
// ===========================
const hoverMsg = document.getElementById("hoverMessage");
const hiddenMsg = document.getElementById("hiddenMessage");

hoverMsg.addEventListener("mouseenter", () => {
    hiddenMsg.style.display = "block";
});

hoverMsg.addEventListener("mouseleave", () => {
    hiddenMsg.style.display = "none";
});

// ===========================
// 4️⃣ Animación de la palabra intermedia en el header
// ===========================
const headerH1 = document.querySelector("header h1");
const words = ["papita", "tiacha", "amor", "cariño", "corazón"];
let wordIndex = 0;

function escribirPalabra() {
    const startText = "❤️❤️ Para ti ";
    const endText = " ❤️❤️";
    const changingWord = words[wordIndex];
    headerH1.textContent = startText;
    let i = 0;

    function type() {
        if (i <= changingWord.length) {
            headerH1.textContent = startText + changingWord.substring(0, i) + endText;
            i++;
            setTimeout(type, 100);
        } else {
            setTimeout(() => {
                wordIndex = (wordIndex + 1) % words.length;
                escribirPalabra();
            }, 2000);
        }
    }
    type();
}

window.onload = escribirPalabra;

// ===========================
// 5️⃣ Cursor como imagen de flor amarilla
// ===========================

// Ocultar cursor por defecto
document.body.style.cursor = "none";

// Crear img para el cursor
const cursorFlowerImg = document.createElement("img");
cursorFlowerImg.src = "img/floramarilla.png"; // tu ruta relativa
cursorFlowerImg.style.position = "fixed"; // <-- CAMBIO
cursorFlowerImg.style.width = "50px";
cursorFlowerImg.style.height = "50px";
cursorFlowerImg.style.pointerEvents = "none";
cursorFlowerImg.style.zIndex = 9999;
cursorFlowerImg.style.transform = "translate(-50%, -50%)"; // centrar la imagen

document.body.appendChild(cursorFlowerImg);

// Seguir el mouse
document.addEventListener("mousemove", (e) => {
    cursorFlowerImg.style.left = e.clientX + "px";
    cursorFlowerImg.style.top = e.clientY + "px";
});

// ===========================
// 6️⃣ Reproducir canción y escribir toda la letra
// ===========================

const playSongBtn = document.getElementById("playSongBtn");
const lyricsDiv = document.getElementById("lyrics");
const song = new Audio("audio/flores-amarillas.mp3"); // tu mp3

// Letras sincronizadas con oraciones y emoticonos
const lyricsTimed = [
    { time: 17000, text: "Él la estaba esperando con una flor amarilla 🌼" },
    { time: 25000, text: "Ella lo estaba soñando con la 🌞" },
    { time: 28000, text: "luz en su pupila 👀" },
    { time: 33000, text: "y el amarillo del sol iluminaba la esquina 🌅" },
    { time: 41000, text: "lo sentía tan cercano lo sentía desde niña 💛" },
    { time: 47000, text: "ella sabía que sabía que algún día pasaría 💌" },
    { time: 52000, text: "que vendría a buscarla con sus flores amarillas 🌼" },
    { time: 60000, text: "No te apures no detengas el instante del encuentro ⏳" },
    { time: 64000, text: "Está dicho que es un hecho, no la pierdas no hay derecho" },
    { time: 68000, text: "no te olvides que la vida casi nunca está dormida 🌸" },
    { time: 80000, text: "❤️❤️❤️TE AMO❤️❤️❤️" },
    { time: 94000, text: "en ese bar tan desierto los esperaba el encuentro 🍸" },
    { time: 102000, text: "ella llegó en limusina amarilla por supuesto 🚕" },
    { time: 110000, text: "él se acercó de repente y la miró tan de frente 💖" },
    { time: 118000, text: "toda una vida soñada y no pudo decir nada 😶" },
    { time: 124000, text: "ella sabía que sabía que algún día pasaría ❤️" },
    { time: 129000, text: "que vendría a buscarla con sus flores amarillas 🌼" },
    { time: 137000, text: "No te apures no detengas el instante del encuentro ⏳" },
    { time: 141000, text: "Está dicho que es un hecho, no la pierdas no hay derecho" },
    { time: 145000, text: "no te olvides que la vida casi nunca está dormida 🌸" },
    { time: 169000, text: "ella sabía que sabía que algún día pasaría 💌" },
    { time: 174000, text: "que vendría a buscarla con sus flores amarillas 🌼" },
    { time: 182000, text: "No te apures no detengas el instante del encuentro ⏳" },
    { time: 186000, text: "Está dicho que es un hecho, no la pierdas no hay derecho" },
    { time: 190000, text: "no te olvides que la vida casi nunca está dormida 🌸" },
    { time: 199000, text: "ella sabía que sabía que él sabia 💕" },
    { time: 202000, text: "él sabia, ella sabia 💕" },
    { time: 204000, text: "que él sabia, ella sabia 💕" },
    { time: 206000, text: "💛💛💛y no me olvide de tus flores amarillas 💛💛💛" },
];

let timeouts = [];
let isPlaying = false;

function typeWriter(text, element, speed = 50) {
    element.textContent = "";
    let i = 0;
    const interval = setInterval(() => {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
        } else {
            clearInterval(interval);
        }
    }, speed);
    return interval;
}

playSongBtn.addEventListener("click", () => {
    if (!isPlaying) {
        song.play();
        playSongBtn.textContent = "⏸️ Pausar canción";
        isPlaying = true;

        lyricsTimed.forEach(item => {
            const t = setTimeout(() => {
                typeWriter(item.text, lyricsDiv);
            }, item.time);
            timeouts.push(t);
        });

    } else {
        song.pause();
        playSongBtn.textContent = "▶️ Reproducir canción";
        isPlaying = false;

        // cancelar animaciones pendientes
        timeouts.forEach(t => clearTimeout(t));
        timeouts = [];
    }
});

let currentLyricIndex = 0;

song.addEventListener("timeupdate", () => {
    const currentTime = song.currentTime * 1000; // pasar a milisegundos
    if (
        currentLyricIndex < lyricsTimed.length &&
        currentTime >= lyricsTimed[currentLyricIndex].time
    ) {
        console.log(
            "Time actual:", Math.floor(currentTime / 1000) + "s",
            "| Línea:", lyricsTimed[currentLyricIndex].text
        );
        currentLyricIndex++;
    }
});

song.addEventListener("pause", () => {
    console.log("Canción pausada en:", Math.floor(song.currentTime), "s");
});

song.addEventListener("ended", () => {
    console.log("Canción terminada");
    currentLyricIndex = 0; // reiniciar índice
});
