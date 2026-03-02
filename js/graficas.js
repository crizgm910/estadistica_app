/**
 * Lógica para generación de gráficas con Chart.js
 */

const Graficas = {
    charts: {},

    destruirSiExiste: function(id) {
        if (this.charts[id]) {
            this.charts[id].destroy();
        }
    },

    crearHistograma: function(id, tabla) {
        this.destruirSiExiste(id);
        const ctx = document.getElementById(id).getContext('2d');
        
        const labels = tabla.map(t => t.dato);
        const data = tabla.map(t => t.fi);

        this.charts[id] = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: labels,
                datasets: [{
                    label: 'Frecuencia Absoluta (fi)',
                    data: data,
                    backgroundColor: 'rgba(245, 179, 1, 0.6)',
                    borderColor: '#f5b301',
                    borderWidth: 1,
                    barPercentage: 1,
                    categoryPercentage: 1
                }]
            },
            options: {
                responsive: true,
                scales: { y: { beginAtZero: true } }
            }
        });
    },

    crearPoligonoFrecuencias: function(id, tabla) {
        this.destruirSiExiste(id);
        const ctx = document.getElementById(id).getContext('2d');
        
        const labels = tabla.map(t => t.dato);
        const data = tabla.map(t => t.fi);

        this.charts[id] = new Chart(ctx, {
            type: 'line',
            data: {
                labels: labels,
                datasets: [{
                    label: 'Polígono de Frecuencias',
                    data: data,
                    borderColor: '#f5b301',
                    backgroundColor: 'rgba(245, 179, 1, 0.2)',
                    fill: true,
                    tension: 0.1
                }]
            },
            options: {
                responsive: true,
                scales: { y: { beginAtZero: true } }
            }
        });
    },

    crearOjiva: function(id, tabla) {
        this.destruirSiExiste(id);
        const ctx = document.getElementById(id).getContext('2d');
        
        const labels = tabla.map(t => t.dato);
        const data = tabla.map(t => t.Fi);

        this.charts[id] = new Chart(ctx, {
            type: 'line',
            data: {
                labels: labels,
                datasets: [{
                    label: 'Ojiva (Frecuencia Acumulada Fi)',
                    data: data,
                    borderColor: '#f5b301',
                    pointBackgroundColor: '#f5b301',
                    fill: false,
                    tension: 0.1
                }]
            },
            options: {
                responsive: true,
                scales: { y: { beginAtZero: true } }
            }
        });
    },

    crearPareto: function(id, tabla) {
        this.destruirSiExiste(id);
        const ctx = document.getElementById(id).getContext('2d');
        
        // Ordenar datos para Pareto (de mayor a menor fi)
        const sorted = [...tabla].sort((a, b) => b.fi - a.fi);
        const labels = sorted.map(t => t.dato);
        const fiData = sorted.map(t => t.fi);
        
        // Calcular acumulado porcentual
        const total = fiData.reduce((a, b) => a + b, 0);
        let currentSum = 0;
        const cumulativePercentage = fiData.map(fi => {
            currentSum += fi;
            return ((currentSum / total) * 100).toFixed(2);
        });

        this.charts[id] = new Chart(ctx, {
            data: {
                labels: labels,
                datasets: [
                    {
                        type: 'bar',
                        label: 'Frecuencia (fi)',
                        data: fiData,
                        backgroundColor: 'rgba(245, 179, 1, 0.6)',
                        order: 2
                    },
                    {
                        type: 'line',
                        label: '% Acumulado',
                        data: cumulativePercentage,
                        borderColor: '#ffffff',
                        borderWidth: 2,
                        yAxisID: 'y1',
                        order: 1
                    }
                ]
            },
            options: {
                responsive: true,
                scales: {
                    y: {
                        beginAtZero: true,
                        position: 'left',
                    },
                    y1: {
                        beginAtZero: true,
                        max: 100,
                        position: 'right',
                        grid: { drawOnChartArea: false }
                    }
                }
            }
        });
    }
};
