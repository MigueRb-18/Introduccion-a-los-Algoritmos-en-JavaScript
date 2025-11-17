function addResultado(titulo, contenidoHtml, textoConsola = null) {
    const container = document.getElementById("resultados");
    const bloque = document.createElement("div");
    bloque.className = "resultado-bloque";
    bloque.innerHTML = `<h3>${titulo}</h3><div>${contenidoHtml}</div>`;
    container.appendChild(bloque);
    if (textoConsola) console.log(`[${titulo}] ${textoConsola}`);
}

function mostrarBienvenida() {
    const nombre = document.getElementById("nombre").value.trim();
    if (!nombre) {
        alert("Por favor, ingresa tu nombre.");
        console.warn("[Mensaje de bienvenida] No se ingresó nombre.");
        return; 
    }
    const mensaje = `¡Hola, ${nombre}! Bienvenido a tu programa en JavaScript.`;
    addResultado("Mensaje de bienvenida", `<p>${mensaje}</p>`, mensaje);
}

function sumarNumeros() {
    const n1 = parseFloat(document.getElementById("num1").value);
    const n2 = parseFloat(document.getElementById("num2").value);
    if (isNaN(n1) || isNaN(n2)) {
        alert("Por favor, ingresa dos números válidos.");
        return;
    }
    const suma = n1 + n2;
    addResultado(
      "Suma de dos números",
      `<p>La suma de ${n1} y ${n2} es: ${suma}</p>`,
      `La suma de ${n1} y ${n2} es ${suma}`
    );
}

function calcularArea() {
    const base = parseFloat(document.getElementById("base").value);
    const altura = parseFloat(document.getElementById("altura").value);
    if (isNaN(base) || isNaN(altura)) {
        alert("Por favor, ingresa valores válidos.");
        return;
    }
    const area = base * altura;
    addResultado(
      "Área de un rectángulo",
      `<p>Base: ${base}, Altura: ${altura} → Área = ${area}</p>`,
      `Área del rectángulo: ${area}`
    );
}

function calcularPromedio() {
    const n1 = parseFloat(document.getElementById("nota1").value);
    const n2 = parseFloat(document.getElementById("nota2").value);
    const n3 = parseFloat(document.getElementById("nota3").value);
    if (isNaN(n1) || isNaN(n2) || isNaN(n3)) {
        alert("Por favor, ingresa tres notas válidas.");
        return;
    }
    const promedio = (n1 + n2 + n3) / 3;
    const estado = promedio >= 3.0 ? "aprueba" : "reprueba";
    addResultado(
      "Promedio de tres notas",
      `<p>Promedio: ${promedio.toFixed(2)} → El estudiante ${estado}.</p>`,
      `Promedio: ${promedio.toFixed(2)}, Estado: ${estado}`
    );
}

function parOImpar() {
    const num = parseInt(document.getElementById("numero").value);
    if (isNaN(num)) {
        alert("Por favor, ingresa un número válido.");
        return;
    }
    const tipo = num % 2 === 0 ? "par" : "impar";
    addResultado("Número par o impar", `<p>${num} es un número ${tipo}.</p>`, `${num} es ${tipo}`);
}

function clasificacionPorEdad() {
    const edad = parseInt(document.getElementById("edad").value);
    if (isNaN(edad) || edad < 0) {
        alert("Por favor, ingresa una edad válida.");
        return;
    }
    let clasificacion = "";
    if (edad <= 12) clasificacion = "Niño(a)";
    else if (edad <= 17) clasificacion = "Adolescente";
    else if (edad <= 64) clasificacion = "Adulto(a)";
    else clasificacion = "Adulto mayor";
    addResultado("Clasificación por edad", `<p>Edad: ${edad} → ${clasificacion}</p>`, `Edad ${edad}, Clasificación: ${clasificacion}`);
}

function contarNumeros() {
    const numeros = Array.from({ length: 10 }, (_, i) => i + 1);
    addResultado("Contador del 1 al 10", `<p>${numeros.join(", ")}</p>`, numeros.join(", "));
}

function tablaMultiplicar() {
    const tabla = Array.from({ length: 10 }, (_, i) => `5 x ${i + 1} = ${5 * (i + 1)}`);
    addResultado("Tabla de multiplicar del 5", `<pre>${tabla.join("\n")}</pre>`, tabla.join(" | "));
}

function sumaAcumulativa() {
    let suma = 0;
    const pasos = [];
    for (let i = 1; i <= 5; i++) {
        suma += i; 
        pasos.push(`Suma hasta ${i}: ${suma}`);
    }
    addResultado("Suma acumulativa (1 a 5)", `<pre>${pasos.join("\n")}\nTotal: ${suma}</pre>`, `Total: ${suma}`);
}

function ejecutarMenu() {
    const opcion = document.getElementById("opcion").value;
    switch (opcion) {
        case "1":
            mostrarBienvenida();
            break;
        case "2":
            calcularPromedio();
            break;
        case "3":
            const msg = "Has elegido salir. Cerrando página...";
            addResultado("Menú", `<p>${msg}</p>`, msg);
            console.log(msg);
            setTimeout(() => {
                window.close();
                if (!window.closed) {
                    window.location.href = "about:blank";
                }
            }, 1000);
            break;
        default:
            alert("Opción no válida.");
    }
}
