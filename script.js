document.getElementById('kuderForm').addEventListener('submit', function (e) {
  e.preventDefault();

  // Obtener datos del formulario
  const nombre = document.getElementById('nombre').value;
  const respuestas = {};

  // Contar respuestas
  document.querySelectorAll('input[type="radio"]:checked').forEach((input) => {
    if (!respuestas[input.value]) {
      respuestas[input.value] = 0;
    }
    respuestas[input.value]++;
  });

  // Mapear respuestas a áreas vocacionales
  const areas = {
    Exterior: [2, 6, 13, 20, 56, 69, 71, 76, 81],
    Mecanica: [3, 19, 24, 32, 36, 57, 60, 65, 77],
    Calculo: [17, 28, 29, 31, 44, 50, 61, 70, 80],
    Cientifica: [4, 8, 33, 38, 47, 49, 51, 75],
    Persuasiva: [5, 11, 18, 23, 40, 45, 48, 67],
    Artistica: [7, 9, 12, 16, 27, 42, 78],
    Literaria: [10, 30, 35, 52, 53, 82, 83, 89],
    Musical: [1, 15, 22, 37, 58, 74, 79, 90],
    ServicioSocial: [14, 21, 34, 39, 59, 62, 66, 86],
    Oficina: [25, 26, 41, 43, 46, 63, 68, 72, 84, 87, 88],
  };

  const resultadosAreas = {};
  for (const area in areas) {
    resultadosAreas[area] = 0;
    areas[area].forEach((item) => {
      if (respuestas[item]) {
        resultadosAreas[area] += respuestas[item];
      }
    });
  }

  // Mostrar resultados
  mostrarResultados(nombre, resultadosAreas);
});

function mostrarResultados(nombre, resultadosAreas) {
  const resultadosDiv = document.getElementById('resultados');
  const nombreResultado = document.getElementById('nombreResultado');

  // Mostrar nombre
  nombreResultado.textContent = `Estudiante: ${nombre}`;

  // Crear gráfico
  const ctx = document.getElementById('graficoResultados').getContext('2d');
  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: Object.keys(resultadosAreas),
      datasets: [
        {
          label: 'Preferencias Vocacionales',
          data: Object.values(resultadosAreas),
          backgroundColor: ['#4CAF50', '#FF9800', '#03A9F4', '#E91E63', '#9C27B0', '#673AB7', '#3F51B5', '#2196F3', '#00BCD4', '#009688'],
          borderColor: ['#45a049', '#e68a00', '#0288d1', '#d81b60', '#8e24aa', '#5e35b1', '#3949ab', '#1e88e5', '#00acc1', '#00897b'],
          borderWidth: 1,
        },
      ],
    },
    options: {
      scales: {
        y: {
          beginAtZero: true,
        },
      },
    },
  });

  // Mostrar carreras sugeridas
  const carrerasPorArea = {
    Exterior: ['Ingeniería Agronómica', 'Ciencias Forestales', 'Veterinaria', 'Ecología', 'Turismo Rural'],
    Mecanica: ['Ingeniería Mecánica', 'Ingeniería Eléctrica', 'Tecnología Automotriz', 'Mantenimiento Industrial', 'Diseño Industrial'],
    Calculo: ['Ingeniería en Sistemas', 'Matemáticas', 'Ingeniería Civil', 'Finanzas', 'Contabilidad'],
    Cientifica: ['Biología', 'Química', 'Física', 'Medicina', 'Ingeniería Química'],
    Persuasiva: ['Administración de Empresas', 'Marketing', 'Comunicaciones', 'Relaciones Públicas', 'Psicología Organizacional'],
    Artistica: ['Diseño Gráfico', 'Arquitectura', 'Artes Visuales', 'Moda', 'Animación Digital'],
    Literaria: ['Literatura', 'Periodismo', 'Lingüística', 'Historia', 'Filosofía'],
    Musical: ['Música', 'Producción Musical', 'Arte Escénico', 'Danza', 'Composición Musical'],
    ServicioSocial: ['Trabajo Social', 'Psicología', 'Educación Especial', 'Enfermería', 'Nutrición'],
    Oficina: ['Secretariado Ejecutivo', 'Administración de Empresas', 'Gestión Documental', 'Recursos Humanos', 'Logística'],
  };

  // Encontrar el área con mayor puntaje
  let areaPrincipal = '';
  let maxPuntaje = 0;
  for (const area in resultadosAreas) {
    if (resultadosAreas[area] > maxPuntaje) {
      maxPuntaje = resultadosAreas[area];
      areaPrincipal = area;
    }
  }

  // Mostrar carreras sugeridas
  const carrerasSugeridas = carrerasPorArea[areaPrincipal];
  const carrerasTexto = carrerasSugeridas.join(', ');
  const carrerasElement = document.createElement('p');
  carrerasElement.innerHTML = `<strong>Carreras sugeridas:</strong> ${carrerasTexto}`;
  resultadosDiv.appendChild(carrerasElement);

  // Mostrar sección de resultados
  resultadosDiv.classList.remove('hidden');
}

// Descargar PDF
document.getElementById('descargarPDF').addEventListener('click', function () {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();

  // Añadir contenido al PDF
  const nombreResultado = document.getElementById('nombreResultado').textContent;

  // Agregar texto
  doc.text('Resultados Kuder Escala de Preferencias Vocacionales', 10, 10);
  doc.text(nombreResultado, 10, 20);

  // Convertir el gráfico a imagen y agregarlo al PDF
  const canvas = document.getElementById('graficoResultados');
  const imgData = canvas.toDataURL('image/png');
  doc.addImage(imgData, 'PNG', 10, 30, 180, 100); // Posición y tamaño del gráfico

  // Agregar carreras sugeridas al PDF
  const resultadosAreas = calcularResultados();
  let areaPrincipal = '';
  let maxPuntaje = 0;
  for (const area in resultadosAreas) {
    if (resultadosAreas[area] > maxPuntaje) {
      maxPuntaje = resultadosAreas[area];
      areaPrincipal = area;
    }
  }

  const carrerasPorArea = {
    Exterior: ['Ingeniería Agronómica', 'Ciencias Forestales', 'Veterinaria', 'Ecología', 'Turismo Rural'],
    Mecanica: ['Ingeniería Mecánica', 'Ingeniería Eléctrica', 'Tecnología Automotriz', 'Mantenimiento Industrial', 'Diseño Industrial'],
    Calculo: ['Ingeniería en Sistemas', 'Matemáticas', 'Ingeniería Civil', 'Finanzas', 'Contabilidad'],
    Cientifica: ['Biología', 'Química', 'Física', 'Medicina', 'Ingeniería Química'],
    Persuasiva: ['Administración de Empresas', 'Marketing', 'Comunicaciones', 'Relaciones Públicas', 'Psicología Organizacional'],
    Artistica: ['Diseño Gráfico', 'Arquitectura', 'Artes Visuales', 'Moda', 'Animación Digital'],
    Literaria: ['Literatura', 'Periodismo', 'Lingüística', 'Historia', 'Filosofía'],
    Musical: ['Música', 'Producción Musical', 'Arte Escénico', 'Danza', 'Composición Musical'],
    ServicioSocial: ['Trabajo Social', 'Psicología', 'Educación Especial', 'Enfermería', 'Nutrición'],
    Oficina: ['Secretariado Ejecutivo', 'Administración de Empresas', 'Gestión Documental', 'Recursos Humanos', 'Logística'],
  };

  const carrerasSugeridas = carrerasPorArea[areaPrincipal];
  const carrerasTexto = carrerasSugeridas.join(', ');
  doc.text(`Carreras sugeridas: ${carrerasTexto}`, 10, 140); // Ajusta la posición según sea necesario

  // Guardar PDF
  doc.save('resultados-kuder.pdf');
});

// Función para calcular los resultados (reutilizada para el PDF)
function calcularResultados() {
  const respuestas = {};
  document.querySelectorAll('input[type="radio"]:checked').forEach((input) => {
    if (!respuestas[input.value]) {
      respuestas[input.value] = 0;
    }
    respuestas[input.value]++;
  });

  const areas = {
    Exterior: [2, 6, 13, 20, 56, 69, 71, 76, 81],
    Mecanica: [3, 19, 24, 32, 36, 57, 60, 65, 77],
    Calculo: [17, 28, 29, 31, 44, 50, 61, 70, 80],
    Cientifica: [4, 8, 33, 38, 47, 49, 51, 75],
    Persuasiva: [5, 11, 18, 23, 40, 45, 48, 67],
    Artistica: [7, 9, 12, 16, 27, 42, 78],
    Literaria: [10, 30, 35, 52, 53, 82, 83, 89],
    Musical: [1, 15, 22, 37, 58, 74, 79, 90],
    ServicioSocial: [14, 21, 34, 39, 59, 62, 66, 86],
    Oficina: [25, 26, 41, 43, 46, 63, 68, 72, 84, 87, 88],
  };

  const resultadosAreas = {};
  for (const area in areas) {
    resultadosAreas[area] = 0;
    areas[area].forEach((item) => {
      if (respuestas[item]) {
        resultadosAreas[area] += respuestas[item];
      }
    });
  }

  return resultadosAreas;
}