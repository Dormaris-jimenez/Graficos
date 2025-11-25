
const ventasMensuales = {
 labels: ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio"],
 data: [1200, 1900, 3000, 2500, 3200, 4300]
};

let chartActual = null;


function generarGrafico() {
const tipo = document.getElementById("tipoGrafico").value;
const ctx = document.getElementById("grafico").getContext("2d");


if (chartActual) chartActual.destroy();
 chartActual = new Chart(ctx, {
 type: tipo,
 data: {
 labels: ventasMensuales.labels,
 datasets: [{
 label: "Ventas por Mes",
 data: ventasMensuales.data,
 borderWidth: 2,
 backgroundColor: tipo === "pie" ? undefined : "rgba(54, 162, 235, 0.4)",
 borderColor: "rgba(54, 162, 235, 1)"
 }]
},
options: {
 responsive: true,
 plugins: { legend: { display: true } }
 }
 });
}
