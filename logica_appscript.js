document.addEventListener("DOMContentLoaded", () => {
    const formulario = document.getElementById("cuestionario");
    const totalInput = document.getElementById("total_puntaje");

    formulario.addEventListener("submit", (e) => {
        let total = 0;

        // Sumamos los valores seleccionados de cada pregunta
        for (let i = 1; i <= 5; i++) {
            const seleccion = document.querySelector(`input[name="pregunta${i}"]:checked`);
            if (seleccion) {
                total += parseInt(seleccion.value);
            }
        }

        // Guardamos el total en el input oculto para enviar al formulario
        totalInput.value = total;
        // Opcional: debug en consola
        console.log("Total de puntos:", total);

        // Mostramos el resultado en el contenedor
        resultadoDiv.innerHTML = `Hola <strong>${nombre}</strong>, tu resultado es de <strong>${total_puntos}</strong> puntos.`;
        resultadoDiv.style.display = "block";

    });
});

