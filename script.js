const medicalGraph = {
  "Fiebre": ["Gripe", "Neumonía", "COVID-19"],
  "Tos": ["Gripe", "Neumonía", "COVID-19"],
  "Dolor muscular": ["Gripe"],
  "Fatiga": ["Gripe", "COVID-19"],
  "Congestión nasal": ["Resfriado común", "Alergia estacional"],
  "Dolor de garganta": ["Resfriado común", "COVID-19"],
  "Estornudos": ["Resfriado común", "Alergia estacional"],
  "Dificultad para respirar": ["Neumonía"],
  "Pérdida de gusto/olfato": ["COVID-19"],
  "Dolor de cabeza": ["Migraña", "Gripe"]
};

window.onload = () => {
  const symptomList = document.getElementById('symptom-list');
  Object.keys(medicalGraph).forEach(symptom => {
    const label = document.createElement('label');
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.value = symptom;
    label.appendChild(checkbox);
    label.appendChild(document.createTextNode(symptom));
    symptomList.appendChild(label);
  });
};

function agenteBFS(graph, sintomasPaciente) {
  let visited = new Set();
  let queue = [...sintomasPaciente];
  let enfermedades = new Set();

  while (queue.length) {
    const node = queue.shift();
    if (!visited.has(node)) {
      visited.add(node);
      if (!sintomasPaciente.includes(node) && graph[node] === undefined) {
        enfermedades.add(node);
      }
      (graph[node] || []).forEach(neighbor => queue.push(neighbor));
    }
  }
  return enfermedades;
}

function mostrarDiagnostico() {
  const seleccionados = Array.from(document.querySelectorAll('input[type=checkbox]:checked')).map(el => el.value);
  if (seleccionados.length === 0) {
    alert("Por favor selecciona al menos un síntoma.");
    return;
  }

  const resultado = agenteBFS(medicalGraph, seleccionados);
  const resultadoTexto = resultado.size > 0
    ? "El paciente podría estar enfermo de: " + Array.from(resultado).join(", ")
    : "No se encontró ninguna enfermedad.";

  document.getElementById('resultado').textContent = resultadoTexto;
  document.getElementById('popup').style.display = 'flex';
}

function cerrarPopup() {
  document.getElementById('popup').style.display = 'none';
}
