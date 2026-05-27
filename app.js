function autoMarcarEncuestaUniversal() {
    let totalMarcados = 0;

    function buscarEnFrames(ventana) {
        try {
            // Buscamos todos los select del frame actual
            const selects = ventana.document.querySelectorAll('select');
            
            selects.forEach(select => {
                // Aseguramos que sea un select de la encuesta (que tenga la opción "3")
                if (select.querySelector('option[value="3"]')) {
                    select.value = "3";
                    select.dispatchEvent(new Event('change', { bubbles: true }));
                    totalMarcados++;
                }
            });
        } catch (e) {
            // Ignora errores de seguridad si intenta acceder a un frame externo
        }

        // Búsqueda recursiva en todos los sub-frames del SIIAU
        for (let i = 0; i < ventana.frames.length; i++) {
            buscarEnFrames(ventana.frames[i]);
        }
    }

    // Empezamos a buscar desde la ventana raíz (top)
    buscarEnFrames(window.top);

    console.log(`¡Listo! Se detectaron y marcaron ${totalMarcados} preguntas con 'DE ACUERDO'.`);
}

// Ejecución inmediata al pegar
autoMarcarEncuestaUniversal();