/**
 * Lógica para permutaciones y combinaciones
 */

const Combinatoria = {
    // Calcular factorial
    factorial: function(n) {
        if (n < 0) return 0;
        if (n === 0 || n === 1) return 1;
        let resultado = 1;
        for (let i = 2; i <= n; i++) {
            resultado *= i;
        }
        return resultado;
    },

    // Permutación nPr = n! / (n - r)!
    permutacion: function(n, r) {
        if (n < r) return 0;
        return this.factorial(n) / this.factorial(n - r);
    },

    // Combinación nCr = n! / (r! * (n - r)!)
    combinacion: function(n, r) {
        if (n < r) return 0;
        return this.factorial(n) / (this.factorial(r) * this.factorial(n - r));
    }
};
