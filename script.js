// Guarda las opciones elegidas por página
let respuestas = {
    p1: null,
    p2: null,
    p3: null,
    p4: null,
    p5: null
};

// Diccionario de personajes
const personajes = {
    a: { nombre: "Clawdeen Wolf", imagen: "clawdeen.jpg" },
    b: { nombre: "Frankie Stein", imagen: "frankie.jpg" },
    c: { nombre: "Draculaura", imagen: "draculaura.jpg" },
    d: { nombre: "Lagoona Blue", imagen: "lagoona.jpg" },
    e: { nombre: "Cleo de Nile", imagen: "cleo.jpg" },
    f: { nombre: "Spectra Vondergeist", imagen: "spectra.jpg" }
};


// Cambiar página
function goTo(id) {
    document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
    document.getElementById(id).classList.add("active");
}

// Seleccionar opción
function selectOption(pagina, letra, boton) {
    respuestas[pagina] = letra;

    // quitar selección anterior
    const botones = document.querySelectorAll(`#${pagina} .option-btn`);
    botones.forEach(b => b.classList.remove("selected"));

    // seleccionar visualmente el nuevo botón
    boton.classList.add("selected");
}

// Validar antes de pasar a la siguiente página
function next(actual, siguiente) {
    if (!respuestas[actual]) {
        alert("Debes elegir una opción antes de continuar.");
        return;
    }
    goTo(siguiente);
}

// Calcular resultado
function showResult() {
    // Validar última página
    if (!respuestas.p5) {
        alert("Debes elegir una opción antes de continuar.");
        return;
    }

    // Contar
    let conteo = { a:0, b:0, c:0, d:0, e:0, f:0 };
    Object.values(respuestas).forEach(r => conteo[r]++);

    // obtener letra ganadora
    let resultado = Object.keys(conteo).reduce((a, b) =>
        conteo[a] > conteo[b] ? a : b
    );

    // mostrar
    document.getElementById("resultado-nombre").textContent = personajes[resultado].nombre;
    document.getElementById("resultado-img").src = "images/" + personajes[resultado].imagen;

    goTo("resultado");
}

// Reiniciar test
function restart() {
    respuestas = { p1:null, p2:null, p3:null, p4:null, p5:null };

    document.querySelectorAll(".option-btn").forEach(b => b.classList.remove("selected"));

    goTo("inicio");
}