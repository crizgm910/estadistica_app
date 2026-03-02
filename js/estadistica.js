/**
 * Lógica para cálculos estadísticos básicos
 */

const Estadistica = {
    // Media aritmética
    calcularMedia: function(datos) {
        if (datos.length === 0) return 0;
        const suma = datos.reduce((a, b) => a + b, 0);
        return (suma / datos.length).toFixed(2);
    },

    // Mediana
    calcularMediana: function(datos) {
        if (datos.length === 0) return 0;
        const ordenados = [...datos].sort((a, b) => a - b);
        const mitad = Math.floor(ordenados.length / 2);

        if (ordenados.length % 2 === 0) {
            return ((ordenados[mitad - 1] + ordenados[mitad]) / 2).toFixed(2);
        }
        return ordenados[mitad].toFixed(2);
    },

    // Moda
    calcularModa: function(datos) {
        if (datos.length === 0) return "N/A";
        const frecuencia = {};
        datos.forEach(d => frecuencia[d] = (frecuencia[d] || 0) + 1);

        let maxFrecuencia = 0;
        let modas = [];

        for (const dato in frecuencia) {
            if (frecuencia[dato] > maxFrecuencia) {
                maxFrecuencia = frecuencia[dato];
                modas = [dato];
            } else if (frecuencia[dato] === maxFrecuencia) {
                modas.push(dato);
            }
        }

        // Si todos los datos aparecen la misma cantidad de veces, no hay moda (amodal)
        if (modas.length === Object.keys(frecuencia).length && datos.length > 1) {
            return "Amodal";
        }

        return modas.join(", ");
    },

    // Mínimo
    calcularMinimo: function(datos) {
        if (datos.length === 0) return 0;
        return Math.min(...datos);
    },

    // Máximo
    calcularMaximo: function(datos) {
        if (datos.length === 0) return 0;
        return Math.max(...datos);
    },

    // Rango
    calcularRango: function(datos) {
        if (datos.length === 0) return 0;
        return (this.calcularMaximo(datos) - this.calcularMinimo(datos)).toFixed(2);
    }
};
