/**
 * Lógica para probabilidad y diagrama de árbol
 */

const Probabilidad = {
    // Probabilidad básica: Casos favorables / Casos totales
    calcularProbabilidad: function(favorables, totales) {
        if (totales <= 0) return 0;
        return (favorables / totales).toFixed(4);
    },

    // Regla multiplicativa (Eventos independientes o dependientes)
    reglaMultiplicativa: function(pA, pB_dado_A) {
        return (pA * pB_dado_A).toFixed(4);
    },

    // Generar representación visual de un diagrama de árbol simple
    generarDiagramaArbol: function(containerId, eventos) {
        const container = document.getElementById(containerId);
        container.innerHTML = "";
        
        const root = document.createElement("div");
        root.className = "tree-root";
        root.innerText = "Inicio";
        container.appendChild(root);

        const branchesContainer = document.createElement("div");
        branchesContainer.className = "branches-container";
        
        eventos.forEach(ev => {
            const branch = document.createElement("div");
            branch.className = "branch";
            branch.innerHTML = `
                <div class="branch-line"></div>
                <div class="branch-label">${ev.nombre} (${ev.p})</div>
            `;
            branchesContainer.appendChild(branch);
        });

        container.appendChild(branchesContainer);
    }
};
