/* document.getElementById("enviar").addEventListener("click", function () {
  const editor = document.getElementById("editor").value;
  const htmlcss = document.getElementById("htmlcss").value;
  const sistema = document.getElementById("sistema").value;
  const git = document.getElementById("git").value;

  const resumen = `
    <p><strong>Editor:</strong> ${editor}</p>
    <p><strong>HTML/CSS:</strong> ${htmlcss}</p>
    <p><strong>Sistema Operativo:</strong> ${sistema}</p>
    <p><strong>¿Usa Git/GitHub?:</strong> ${git}</p>
  `;
  

  document.getElementById("resultado").innerHTML = resumen;
}); */

/* document.getElementById("enviar").addEventListener("click", function () {
  const editor = document.getElementById("editor").value;
  const htmlcss = document.getElementById("htmlcss").value;
  const sistema = document.getElementById("sistema").value;
  const git = document.getElementById("git").value;

  const respuestas = {
    editor,
    htmlcss,
    sistema,
    git
  };

  localStorage.setItem("respuestasEncuesta", JSON.stringify(respuestas));

  mostrarResumen(respuestas);
});

function mostrarResumen(data) {
  const resumen = `
    <p><strong>Editor: </strong> ${data.editor}</p>
    <p><strong>HTML/CSS: </strong> ${data.htmlcss}</p>
    <p><strong>Sistema Operativo: </strong> ${data.sistema}</p>
    <p><strong>¿Usa Git/GitHub?: </strong> ${data.git}</p>
  `;
  document.getElementById("resultado").innerHTML = resumen;
}

// Mostrar resumen si ya existe en localStorage
window.addEventListener("load", () => {
  const guardado = localStorage.getItem("respuestasEncuesta");
  if (guardado) {
    const datos = JSON.parse(guardado);
    mostrarResumen(datos);
  }
}); */


/* base */

function mostrarMensaje() {
  const nombre = document.getElementById('nombre').value;
  const edad = document.getElementById('edad').value;
  const lenguaje = document.getElementById('lenguaje').value;

  const mensaje = `Hola ${nombre}, tienes ${edad} años y ya estás aprendiendo ${lenguaje}!`;
  document.getElementById('resultado').innerText = mensaje;

  setTimeout(() => {
    const gusto = prompt(`¿Te gusta estudiar ${lenguaje}? Responde con el número 1 para SÍ o 2 para NO.`);
    if (gusto === "1") {
      alert("¡Muy bien! Sigue estudiando y tendrás mucho éxito.");
    } else if (gusto === "2") {
      alert("Oh, qué pena... ¿Ya intentaste aprender otros lenguajes?");
    } else {
      alert("Respuesta no válida. Por favor, ingresa 1 para SÍ o 2 para NO.");
    }
  }, 500);
}