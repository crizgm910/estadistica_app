/**
 * Controlador Principal - estadistica-app
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // --- ELEMENTOS DEL DOM ---
    const dataInput = document.getElementById('data-input');
    const btnProcesar = document.getElementById('btn-procesar');
    const btnAleatorio = document.getElementById('btn-aleatorio');
    const dataError = document.getElementById('data-error');
    const resultadosSection = document.getElementById('resultados-section');

    // Resultados Estadísticos
    const resMedia = document.getElementById('res-media');
    const resMediana = document.getElementById('res-mediana');
    const resModa = document.getElementById('res-moda');
    const resMinimo = document.getElementById('res-minimo');
    const resMaximo = document.getElementById('res-maximo');
    const resRango = document.getElementById('res-rango');

    // Tabla de Frecuencias
    const tablaFrecuenciasBody = document.querySelector('#tabla-frecuencias tbody');

    // Conjuntos
    const setAInput = document.getElementById('set-a');
    const setBInput = document.getElementById('set-b');
    const resConjuntos = document.getElementById('res-conjuntos');

    // Probabilidad
    const probFav = document.getElementById('prob-fav');
    const probTotal = document.getElementById('prob-total');
    const resProbBasica = document.getElementById('res-prob-basica');
    const probA = document.getElementById('prob-a');
    const probBA = document.getElementById('prob-b-a');
    const resProbMult = document.getElementById('res-prob-mult');

    // Combinatoria
    const combN = document.getElementById('comb-n');
    const combR = document.getElementById('comb-r');
    const resCombinatoria = document.getElementById('res-combinatoria');

    // --- FUNCIONES DE APOYO ---

    function obtenerDatos() {
        const raw = dataInput.value;
        return raw.split(',')
            .map(val => parseFloat(val.trim()))
            .filter(val => !isNaN(val));
    }

    function actualizarUI(datos) {
        if (datos.length < 2) {
            dataError.style.display = 'block';
            resultadosSection.style.display = 'none';
            return;
        }
        dataError.style.display = 'none';
        resultadosSection.style.display = 'block';

        // 1. Cálculos Estadísticos
        resMedia.innerText = Estadistica.calcularMedia(datos);
        resMediana.innerText = Estadistica.calcularMediana(datos);
        resModa.innerText = Estadistica.calcularModa(datos);
        resMinimo.innerText = Estadistica.calcularMinimo(datos);
        resMaximo.innerText = Estadistica.calcularMaximo(datos);
        resRango.innerText = Estadistica.calcularRango(datos);

        // 2. Tabla de Frecuencias
        const tabla = Frecuencias.generarTabla(datos);
        tablaFrecuenciasBody.innerHTML = '';
        tabla.forEach(fila => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${fila.dato}</td>
                <td>${fila.fi}</td>
                <td>${fila.fr}</td>
                <td>${fila.Fi}</td>
                <td>${fila.Fr}</td>
            `;
            tablaFrecuenciasBody.appendChild(tr);
        });

        // 3. Gráficas
        Graficas.crearHistograma('chart-histograma', tabla);
        Graficas.crearPoligonoFrecuencias('chart-poligono', tabla);
        Graficas.crearOjiva('chart-ojiva', tabla);
        Graficas.crearPareto('chart-pareto', tabla);
    }

    // --- EVENT LISTENERS ---

    // Procesar Datos
    btnProcesar.addEventListener('click', () => {
        const datos = obtenerDatos();
        actualizarUI(datos);
    });

    // Generar Aleatorios
    btnAleatorio.addEventListener('click', () => {
        const aleatorios = [];
        for (let i = 0; i < 20; i++) {
            aleatorios.push(Math.floor(Math.random() * 50) + 1);
        }
        dataInput.value = aleatorios.join(', ');
        actualizarUI(aleatorios);
    });

    // Conjuntos
    document.getElementById('btn-union').addEventListener('click', () => {
        const A = Conjuntos.parseSet(setAInput.value);
        const B = Conjuntos.parseSet(setBInput.value);
        const res = Conjuntos.union(A, B);
        resConjuntos.innerText = `{ ${Array.from(res).join(', ')} }`;
    });

    document.getElementById('btn-interseccion').addEventListener('click', () => {
        const A = Conjuntos.parseSet(setAInput.value);
        const B = Conjuntos.parseSet(setBInput.value);
        const res = Conjuntos.interseccion(A, B);
        resConjuntos.innerText = `{ ${Array.from(res).join(', ')} }`;
    });

    document.getElementById('btn-diferencia').addEventListener('click', () => {
        const A = Conjuntos.parseSet(setAInput.value);
        const B = Conjuntos.parseSet(setBInput.value);
        const res = Conjuntos.diferencia(A, B);
        resConjuntos.innerText = `{ ${Array.from(res).join(', ')} }`;
    });

    // Probabilidad
    document.getElementById('btn-calc-prob').addEventListener('click', () => {
        const res = Probabilidad.calcularProbabilidad(parseFloat(probFav.value), parseFloat(probTotal.value));
        resProbBasica.innerText = res;
    });

    document.getElementById('btn-calc-mult').addEventListener('click', () => {
        const res = Probabilidad.reglaMultiplicativa(parseFloat(probA.value), parseFloat(probBA.value));
        resProbMult.innerText = res;
    });

    // Combinatoria
    document.getElementById('btn-permutacion').addEventListener('click', () => {
        const n = parseInt(combN.value);
        const r = parseInt(combR.value);
        resCombinatoria.innerText = Combinatoria.permutacion(n, r).toLocaleString();
    });

    document.getElementById('btn-combinacion').addEventListener('click', () => {
        const n = parseInt(combN.value);
        const r = parseInt(combR.value);
        resCombinatoria.innerText = Combinatoria.combinacion(n, r).toLocaleString();
    });

    // Inicializar Diagrama de Árbol por defecto
    Probabilidad.generarDiagramaArbol('tree-diagram', [
        { nombre: "Evento A1", p: 0.6 },
        { nombre: "Evento A2", p: 0.4 }
    ]);

});
