// 🔥 Inicializar Parse
Parse.initialize("TU_APP_ID", "TU_JS_KEY");
Parse.serverURL = "https://parseapi.back4app.com/";

// Clase de la tabla
const Puntos = Parse.Object.extend("Puntos");

// Botón
document.getElementById("botonSumar").addEventListener("click", sumar);

// 👉 SUMAR PUNTOS
async function sumar() {
  try {
    let nombre = document
      .getElementById("nombrePersona")
      .value
      .trim()
      .toUpperCase(); // 🔥 TODO A MAYÚSCULAS

    if (!nombre) {
      alert("Escribe un nombre");
      return;
    }

    const query = new Parse.Query(Puntos);
    query.equalTo("nombre", nombre);

    let persona = await query.first();

    // Crear si no existe
    if (!persona) {
      persona = new Puntos();
      persona.set("nombre", nombre);
      persona.set("puntos", 1);
    } else {
      persona.increment("puntos");
    }

    await persona.save();

    document.getElementById("nombrePersona").value = "";

    actualizarTabla();

  } catch (error) {
    console.error("Error guardando puntos:", error);
    alert("Hubo un error 😢");
  }
}

// 👉 CARGAR TABLA
async function actualizarTabla() {
  try {
    const query = new Parse.Query(Puntos);
    query.descending("puntos");

    const resultados = await query.find();

    const tabla = document.getElementById("tablaResultados");
    tabla.innerHTML = "";

    resultados.forEach((persona, index) => {
      const fila = document.createElement("tr");

      if (index === 0) {
        fila.style.backgroundColor = "#ffe0e0";
      }

      fila.innerHTML = `
        <td>${persona.get("nombre")}</td>
        <td>${persona.get("puntos")}</td>
      `;

      tabla.appendChild(fila);
    });

  } catch (error) {
    console.error("Error cargando tabla:", error);
  }
}

// 🔥 Cargar al iniciar
actualizarTabla();

// 🔥 Leaderboard casi realtime
setInterval(actualizarTabla, 3000);
