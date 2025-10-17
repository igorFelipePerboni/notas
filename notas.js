const form = document.getElementById("formNotas");
const tituloAluno = document.getElementById("tituloAluno");
const ctx = document.getElementById("grafico");

let grafico;

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const nome = document.getElementById("nome").value;
  const nota1 = parseFloat(document.getElementById("nota1").value);
  const nota2 = parseFloat(document.getElementById("nota2").value);
  const nota3 = parseFloat(document.getElementById("nota3").value);

  tituloAluno.textContent = `Desenvolvimento de ${nome}`;

  if (grafico) {
    grafico.destroy();
  }

  grafico = new Chart(ctx, {
    type: 'line',
    data: {
      labels: ['1º Trimestre', '2º Trimestre', '3º Trimestre'],
      datasets: [{
        label: 'Notas',
        data: [nota1, nota2, nota3],
        borderColor: 'rgb(75, 192, 192)',
        tension: 0.3,
        fill: false,
        pointBackgroundColor: 'rgb(75, 192, 192)',
        pointRadius: 5
      }]
    },
    options: {
      scales: {
        y: {
          beginAtZero: true,
          max: 10
        }
      }
    }
  });
});
