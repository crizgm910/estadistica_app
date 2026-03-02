/**
 * Lógica para operaciones con conjuntos
 */

const Conjuntos = {
    parseSet: function(input) {
        return new Set(input.split(',').map(s => s.trim()).filter(s => s !== ""));
    },

    union: function(setA, setB) {
        return new Set([...setA, ...setB]);
    },

    interseccion: function(setA, setB) {
        return new Set([...setA].filter(x => setB.has(x)));
    },

    diferencia: function(setA, setB) {
        return new Set([...setA].filter(x => !setB.has(x)));
    }
};
