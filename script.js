// JavaScript
// FUNCIÓN PARA LEER ARCHIVO
function leerArchivo() {
    try {
        const input = document.getElementById("archivo");
        const archivo = input.files[0];

        if (!archivo) {
            throw new Error("No se seleccionó ningún archivo.");
        }

        const lector = new FileReader();

        lector.onload = function (evento) {
            document.getElementById("contenido").textContent = evento.target.result;
        };

        lector.onerror = function () {
            throw new Error("Error al leer el archivo.");
        };

        lector.readAsText(archivo);

    } catch (error) {
        alert("Error: " + error.message);
    } finally {
        console.log("Proceso de lectura finalizado.");
    }
}

// FUNCIÓN PARA GUARDAR ARCHIVO (GUARDAR COMO REAL)
function guardarArchivo() {
    try {
        const texto = document.getElementById("texto").value;

        if (texto.trim() === "") {
            throw new Error("El texto está vacío.");
        }

        // Crear el archivo
        const blob = new Blob([texto], { type: "text/plain;charset=utf-8" });
        const enlace = document.createElement("a");

        enlace.href = URL.createObjectURL(blob);
        enlace.download = "Examen3erparcialDanielUrielAlcantaraLonginos.txt";

        // 🔴 CLAVE PARA QUE FUNCIONE EN TODOS LOS NAVEGADORES
        document.body.appendChild(enlace);
        enlace.click();
        document.body.removeChild(enlace);

        // Liberar memoria
        URL.revokeObjectURL(enlace.href);

        console.log("Archivo listo para guardarse");

    } catch (error) {
        alert("Error: " + error.message);
    } finally {
        console.log("Proceso de guardado finalizado.");
    }
}