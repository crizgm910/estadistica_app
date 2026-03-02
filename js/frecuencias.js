/**
 * Lógica para la tabla de frecuencias
 */

const Frecuencias = {
    generarTabla: function(datos) {
        if (datos.length === 0) return [];

        const n = datos.length;
        const frecuencia = {};
        
        // Ordenar datos para que la tabla sea coherente
        const datosOrdenados = [...datos].sort((a, b) => a - b);
        
        datosOrdenados.forEach(d => frecuencia[d] = (frecuencia[d] || 0) + 1);

        const tabla = [];
        let fiAcumulada = 0;
        let frAcumulada = 0;

        for (const dato in frecuencia) {
            const fi = frecuencia[dato];
            const fr = (fi / n);
            fiAcumulada += fi;
            frAcumulada += fr;

            tabla.push({
                dato: dato,
                fi: fi,
                fr: fr.toFixed(4),
                Fi: fiAcumulada,
                Fr: frAcumulada.toFixed(4)
            });
        }

        return tabla;
    }
};
